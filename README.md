# WSApi.Client (TypeScript SDK)

A TypeScript/JavaScript SDK for integrating with the WSApi API, enabling developers to send WhatsApp messages, manage groups and chats, and receive real-time events via Webhooks or Server-Sent Events (SSE).

## Features

- **HTTP Client**: Simple, strongly-typed client for all API commands (messages, groups, chats, contacts, etc).
- **Events**: Receive real-time events from the API via:
  - **Webhooks**: Configure your endpoint to receive HTTP POST events.
  - **SSE**: Use the built-in SSE client to receive events over a persistent connection.
- **TypeScript Support**: Full type safety with comprehensive TypeScript definitions.
- **Dual Error Handling**: Both throwing and non-throwing method variants for flexible error handling.
- **Cross-Platform**: Works in Node.js, browsers, and other JavaScript environments.

---

## Getting Started

### Prerequisites

- Node.js 20 or later (for Node.js environments)
- Modern browser with fetch API support (for browser environments)
- Access to the WSApi API (Valid instance with ID and API key)

### Installation

#### From NPM

```bash
npm install @wsapichat/client
```

Or using Yarn:

```bash
yarn add @wsapichat/client
```

---

## Usage

### 1. Basic Setup

```typescript
import { WSApiClient } from '@wsapichat/client';

const client = new WSApiClient({
  baseUrl: 'https://api.wsapi.chat',
  apiKey: 'your-api-key',
  instanceId: 'your-instance-id',
});

// Send a text message
const result = await client.messages.sendTextAsync({
  to: '1234567890@s.whatsapp.net', // Phone number in WhatsApp format
  text: 'Hello from TypeScript SDK!',
});

console.log('Message sent with ID:', result.id);
```

### 2. Error Handling

The SDK provides two methods for each API call to handle different error scenarios. The examples use the `client` created above.

#### Exception-based (throws on error)

```typescript
import { ApiException } from '@wsapichat/client';

try {
  const result = await client.messages.sendTextAsync({
    to: '1234567890@s.whatsapp.net',
    text: 'Hello!',
  });
  console.log('Message sent with ID:', result.id);
} catch (error) {
  if (error instanceof ApiException) {
    console.log('Failed to send message:', error.problem.detail);
  }
}
```

#### ApiResponse-based (no exceptions)

```typescript
const response = await client.messages.trySendTextAsync({
  to: '1234567890@s.whatsapp.net',
  text: 'Hello!',
});
if (response.isSuccess) {
  console.log('Message sent with ID:', response.result?.id);
} else {
  console.log('Failed to send message:', response.error?.detail);
}
```

### 3. Receiving Events via SSE

```typescript
import { WSApiClient } from '@wsapichat/client';

const client = new WSApiClient({
  baseUrl: 'https://api.wsapi.chat',
  apiKey: 'your-api-key',
  instanceId: 'your-instance-id',
});

client.onEvent((event) => {
  switch (event.eventType) {
    case 'message':
      console.log('Message received:', event.text);
      break;

    case 'logged_in':
      console.log('Session logged in');
      break;

    // Handle other event types as needed
  }
});

client.sse.onConnectionStateChanged((args) => {
  console.log('Connection state changed to:', args.state);
  if (args.error) {
    console.error('Connection error:', args.error);
  }
});

// Start receiving events
await client.connect();
```

The event stream is served only on `https://ws.wsapi.chat`, not on the API host. With `https://api.wsapi.chat` as `baseUrl`, the client connects to it automatically. With any other `baseUrl` (local, proxy or self-hosted), the stream uses that same URL. Set `sseOptions.sseConfig.baseUrl` to override it.

### 4. Verifying Webhook Signatures

When receiving events via webhooks, verify the `X-Webhook-Signature` header to ensure the payload is authentic. The signature is an HMAC-SHA256 digest of the raw request body, using your instance's signing secret.

```typescript
import { verifySignature, EventFactory } from '@wsapichat/client';

const SIGNING_SECRET = process.env.WEBHOOK_SIGNING_SECRET!;

// In your HTTP handler — use the raw body bytes, not a re-parsed version
const signature = req.headers['x-webhook-signature'] as string | undefined;
const isValid = verifySignature(rawBody, SIGNING_SECRET, signature);

if (!isValid) {
  res.writeHead(401);
  res.end('Invalid signature');
  return;
}

const event = EventFactory.parseEvent(rawBody.toString());
```

> **Important:** The signature must be verified against the raw request body bytes, before any JSON parsing. Use constant-time comparison (handled internally by the SDK) to prevent timing attacks.

### 5. Passkey Pairing

Some WhatsApp accounts ask the owner to verify with their passkey (WebAuthn) before a device is linked. While that step is pending, `getLoginQRCodeAsync()`, `getLoginQRImageAsync()` and `getLoginPairCodeAsync()` fail with HTTP 409 (`ApiException.problem.status`, or `response.error?.status` on the `try*` variants) — stop polling them and poll the passkey state instead. `getSessionStatusAsync()` also reports it as `passkeyStatus`.

```typescript
import { PasskeyStatuses } from '@wsapichat/client';

const state = await client.session.getPasskeyStateAsync();
// or start a passkey-only link: await client.session.requestPasskeyAsync();

if (state.status === PasskeyStatuses.REQUIRED) {
  // Sign state.challenge with navigator.credentials.get() on state.origin (https://web.whatsapp.com),
  // e.g. from a browser extension, then send the result of credential.toJSON():
  const updated = await client.session.submitPasskeyAsync(assertion);
  if (updated.status === PasskeyStatuses.CONFIRMATION_REQUIRED) {
    // Show updated.confirmationCode so the owner can compare it and approve on their phone.
    // The confirmation is sent automatically; confirmPasskeyAsync() exists only for compatibility.
  }
}
```

The step expires 5 minutes after it is requested (`expiresAt`); after that the status becomes `error` and a new QR or pair code must be generated.

### 6. Connection Events

Two system events report WhatsApp connection outages. They are always sent, regardless of event filters:

- `connection_lost`: a paired instance has been disconnected for 5 minutes in a row. Sent once per outage, with `disconnectedAt`.
- `connection_restored`: the connection is back, with `disconnectedAt` and `connectedAt`. Sent only after a `connection_lost`. If the instance is unpaired during the outage it is not sent; the outage ends with `logged_out`.

An event may be delivered more than once, always with the same `eventId`; use it to discard duplicates.

```typescript
client.onConnectionLost((event) => {
  console.log(`${event.instanceId} disconnected since ${event.disconnectedAt}`);
});

client.onConnectionRestored((event) => {
  console.log(`${event.instanceId} back online at ${event.connectedAt}`);
});
```

The same information can be polled: the instances returned by `client.account.listInstancesAsync()` and `client.account.getInstanceAsync(id)` have `connectionStatus` and `connectionStatusSince`. `status` tells whether the instance is paired; `connectionStatus` tells whether it is connected: `connected`, `disconnected`, `unknown` (could not be checked) or `null` (not paired, or not checked yet). Both fields are optional, and values added later are passed through unchanged.

### 7. Unknown Events

The service may add event types that your SDK version does not know. Since 3.3.0 `EventFactory.parseEvent()` and `parseRawEvent()` return them as an `UnknownEvent` (full envelope, original `eventType` and uninterpreted `eventData`) instead of throwing, so a webhook can answer with a 2xx status. `client.onEvent(handler)` receives them too. `eventData` may be `null` in an unknown event. An invalid envelope still throws, as does a known event with a `null` payload.

```typescript
import { EventFactory, isUnknownEvent } from '@wsapichat/client';

const event = EventFactory.parseEvent(rawBody.toString());

if (isUnknownEvent(event)) {
  console.log('Ignoring event', event.eventType, event.eventId, event.eventData);
} else if (event.eventType === 'message') {
  console.log('Message received:', event.text);
}
```

`UnknownEvent` is not part of the `WSApiEvent` union, so that `eventType` checks keep narrowing. If your code assumes every event is one of the known types (for example, a `default` branch that throws), check `isUnknownEvent(event)` first.

## License

MIT

## Scope

The SDK covers the current REST routes and payloads, optional ad attribution on message/history events, and the optional name when creating a Cloud subscription instance. See [CHANGELOG.md](CHANGELOG.md) for compatibility details. Cloud Account management and SSE are not the OSS administrative API; OSS uses `/admin/instances` and webhook/Redis event delivery.
