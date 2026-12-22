// Core API infrastructure
export { ApiException } from './ApiClient/ApiException.js';
export { type ApiResponse, ApiResponseImpl } from './ApiClient/ApiResponse.js';
export {
  HttpClient,
  type HttpClientOptions,
  DEFAULT_WSAPI_BASE_URL,
  DEFAULT_WSAPI_SSE_BASE_URL,
} from './ApiClient/HttpClient.js';
export { HttpClientExtensions } from './ApiClient/HttpClientExtensions.js';
export { type ProblemDetails } from './ApiClient/ProblemDetails.js';

// Main WSApi Client
export { WSApiClient } from './ApiClient/WSApiClient.js';
export { type IWSApiClient, type WSApiClientOptions } from './ApiClient/IWSApiClient.js';

// API Clients
export { type IMessagesClient } from './ApiClient/IMessagesClient.js';
export { MessagesClient } from './ApiClient/MessagesClient.js';
export { type IGroupsClient } from './ApiClient/IGroupsClient.js';
export { GroupsClient } from './ApiClient/GroupsClient.js';
export { type ICommunitiesClient } from './ApiClient/ICommunitiesClient.js';
export { CommunitiesClient } from './ApiClient/CommunitiesClient.js';
export { type IContactsClient } from './ApiClient/IContactsClient.js';
export { ContactsClient } from './ApiClient/ContactsClient.js';
export { type IChatsClient } from './ApiClient/IChatsClient.js';
export { ChatsClient } from './ApiClient/ChatsClient.js';
export { type IAccountClient } from './ApiClient/IAccountClient.js';
export { AccountClient } from './ApiClient/AccountClient.js';
export { type IUsersClient } from './ApiClient/IUsersClient.js';
export { UsersClient } from './ApiClient/UsersClient.js';
export { type IMediaClient } from './ApiClient/IMediaClient.js';
export { MediaClient } from './ApiClient/MediaClient.js';
export { type INewslettersClient } from './ApiClient/INewslettersClient.js';
export { NewslettersClient } from './ApiClient/NewslettersClient.js';
export { type ISessionClient } from './ApiClient/ISessionClient.js';
export { SessionClient } from './ApiClient/SessionClient.js';
export { type IStatusClient } from './ApiClient/IStatusClient.js';
export { StatusClient } from './ApiClient/StatusClient.js';
export { type ICallsClient } from './ApiClient/ICallsClient.js';
export { CallsClient } from './ApiClient/CallsClient.js';

// Models (Constants, Requests, Entities)
export * from './Models/index.js';

// SSE (Server-Sent Events)
export * from './SSE/index.js';

// Webhook utilities
export { verifySignature } from './Webhook/index.js';

// Events (Event Factory and specific event types)
export { EventFactory, type RawEventData, type WSApiEvent } from './Events/EventFactory.js';
export { type BaseEvent } from './Events/BaseEvent.js';
export { isUnknownEvent, type UnknownEvent } from './Events/UnknownEvent.js';

// Session events
export type {
  SessionLoggedInEvent,
  SessionLoggedOutEvent,
  SessionLoggedErrorEvent,
  InitialSyncFinishedEvent,
  ConnectionLostEvent,
  ConnectionRestoredEvent,
} from './Events/Session/SessionEvents.js';

// Message events
export type {
  MessageEvent,
  MessageDeleteEvent,
  MessageHistorySyncEvent,
  MessageReadEvent,
  MessageStarEvent,
  MessageType,
  ReceiptType,
} from './Events/Messages/MessageEvents.js';

// Chat events
export type {
  ChatPresenceEvent,
  ChatSettingEvent,
  ChatPushNameEvent,
  ChatStatusEvent,
  ChatPictureEvent,
  ChatPresenceState,
  ChatSettingType,
  EphemeralExpiration,
  ChatMuteSetting,
  ChatPinSetting,
  ChatReadSetting,
  ChatArchiveSetting,
  ChatEphemeralSetting,
} from './Events/Chats/ChatEvents.js';

// Contact events
export type { ContactEvent } from './Events/Contacts/ContactEvents.js';

// User events
export type { UserPresenceEvent, UserPresenceStatus } from './Events/Users/UserEvents.js';

// Group events
export type { GroupEvent, GroupDescriptionChange } from './Events/Groups/GroupEvents.js';

// Call events
export type {
  CallOfferEvent,
  CallAcceptEvent,
  CallTerminateEvent,
  CallTerminateReason,
} from './Events/Calls/CallEvents.js';

// Newsletter events
export type { NewsletterEvent } from './Events/Newsletters/NewsletterEvents.js';

export type { AdReferral } from './Models/Entities/Messages/AdReferral.js';
