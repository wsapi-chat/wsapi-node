import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { WSApiClient } from '../../src/ApiClient/WSApiClient';

describe('WSApiClient event handlers', () => {
  let client: WSApiClient;

  // Feed the SSE client the way the stream does.
  function receive(eventType: string, eventData: unknown = {}) {
    const envelope = {
      eventId: 'evt_1',
      instanceId: 'ins_1',
      receivedAt: '2026-12-22T16:08:00Z',
      eventType,
      eventData,
    };
    client.sse['handleRawEvent'](JSON.stringify(envelope));
  }

  beforeEach(() => {
    client = new WSApiClient({ baseUrl: 'https://api.example.test', apiKey: 'key', instanceId: 'ins_1' });
  });

  afterEach(async () => {
    await client.dispose();
  });

  it('delivers unknown events to general handlers and handlers of that type only', () => {
    const general = vi.fn();
    const byType = vi.fn();
    const message = vi.fn();
    client.onEvent(general);
    client.onEvent('brand_new_event', byType);
    client.onMessage(message);

    receive('brand_new_event', { a: 1 });

    const expected = expect.objectContaining({ eventType: 'brand_new_event', eventId: 'evt_1', eventData: { a: 1 } });
    expect(general).toHaveBeenCalledExactlyOnceWith(expected);
    expect(byType).toHaveBeenCalledExactlyOnceWith(expected);
    expect(message).not.toHaveBeenCalled();
  });

  it('delivers connection events to their handlers', () => {
    const lost = vi.fn();
    const restored = vi.fn();
    client.onConnectionLost(lost);
    const registration = client.onConnectionRestored(restored);

    receive('connection_lost', { disconnectedAt: '2026-12-22T16:03:00Z' });
    expect(lost).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ disconnectedAt: '2026-12-22T16:03:00Z' }));
    expect(restored).not.toHaveBeenCalled();

    receive('connection_restored', { connectedAt: '2026-12-22T16:20:00Z' });
    registration.remove();
    receive('connection_restored', { connectedAt: '2026-12-22T16:20:00Z' });
    expect(restored).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ connectedAt: '2026-12-22T16:20:00Z' }));
    expect(lost).toHaveBeenCalledTimes(1);
  });
});
