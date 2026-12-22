import { EventTypes, EventType } from './Constants/EventTypes';

// Import all event types
import {
  SessionLoggedInEvent,
  SessionLoggedOutEvent,
  SessionLoggedErrorEvent,
  InitialSyncFinishedEvent,
  ConnectionLostEvent,
  ConnectionRestoredEvent,
} from './Session/SessionEvents';
import {
  MessageEvent,
  MessageDeleteEvent,
  MessageHistorySyncEvent,
  MessageReadEvent,
  MessageStarEvent,
} from './Messages/MessageEvents';
import {
  ChatPresenceEvent,
  ChatSettingEvent,
  ChatPushNameEvent,
  ChatStatusEvent,
  ChatPictureEvent,
} from './Chats/ChatEvents';
import { ContactEvent } from './Contacts/ContactEvents';
import { UserPresenceEvent } from './Users/UserEvents';
import { CallOfferEvent, CallAcceptEvent, CallTerminateEvent } from './Calls/CallEvents';
import { GroupEvent } from './Groups/GroupEvents';
import { NewsletterEvent } from './Newsletters/NewsletterEvents.js';
import type { UnknownEvent } from './UnknownEvent';

/**
 * Union type of all WhatsApp Business API events known to this SDK version.
 * At runtime the parser can also return an `UnknownEvent`; detect it with `isUnknownEvent()`.
 */
export type WSApiEvent =
  | SessionLoggedInEvent
  | SessionLoggedOutEvent
  | SessionLoggedErrorEvent
  | InitialSyncFinishedEvent
  | ConnectionLostEvent
  | ConnectionRestoredEvent
  | MessageEvent
  | MessageDeleteEvent
  | MessageHistorySyncEvent
  | MessageReadEvent
  | MessageStarEvent
  | ChatPresenceEvent
  | ChatSettingEvent
  | ChatPushNameEvent
  | ChatStatusEvent
  | ChatPictureEvent
  | ContactEvent
  | UserPresenceEvent
  | GroupEvent
  | CallOfferEvent
  | CallAcceptEvent
  | CallTerminateEvent
  | NewsletterEvent;

/**
 * Raw event data structure from SSE/Webhook
 */
export interface RawEventData {
  receivedAt: string;
  instanceId: string;
  eventType: string;
  eventData: any;
  eventId?: string;
}

/**
 * Factory for parsing raw WhatsApp Business API events into typed event objects
 */
export class EventFactory {
  /**
   * Map of event types to their constructors/parsers
   */
  private static readonly eventTypeMap: Record<
    string,
    (data: any, instanceId: string, receivedAt: Date, eventType: EventType, eventId?: string) => WSApiEvent
  > = {
    // Session events
    [EventTypes.LOGGED_IN]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as SessionLoggedInEvent,

    [EventTypes.LOGGED_OUT]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as SessionLoggedOutEvent,

    [EventTypes.LOGGED_ERROR]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as SessionLoggedErrorEvent,

    [EventTypes.INITIAL_SYNC_FINISHED]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as InitialSyncFinishedEvent,

    [EventTypes.CONNECTION_LOST]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as ConnectionLostEvent,

    [EventTypes.CONNECTION_RESTORED]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as ConnectionRestoredEvent,

    // Message events
    [EventTypes.MESSAGE]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as MessageEvent,

    [EventTypes.MESSAGE_DELETE]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as MessageDeleteEvent,

    [EventTypes.MESSAGE_HISTORY_SYNC]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as MessageHistorySyncEvent,

    [EventTypes.MESSAGE_READ]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as MessageReadEvent,

    [EventTypes.MESSAGE_STAR]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as MessageStarEvent,

    // Chat events
    [EventTypes.CHAT_PRESENCE]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as ChatPresenceEvent,

    [EventTypes.CHAT_SETTING]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as ChatSettingEvent,

    [EventTypes.CHAT_PUSH_NAME]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as ChatPushNameEvent,

    [EventTypes.CHAT_STATUS]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as ChatStatusEvent,

    [EventTypes.CHAT_PICTURE]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as ChatPictureEvent,

    // Contact events
    [EventTypes.CONTACT]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as ContactEvent,

    // User events
    [EventTypes.USER_PRESENCE]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as UserPresenceEvent,

    // Group events
    [EventTypes.GROUP]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as GroupEvent,

    // Call events
    [EventTypes.CALL_OFFER]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as CallOfferEvent,

    [EventTypes.CALL_ACCEPT]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as CallAcceptEvent,

    [EventTypes.CALL_TERMINATE]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        ...data,
        instanceId,
        receivedAt,
        eventType,
        eventId,
      }) as CallTerminateEvent,

    // Newsletter events
    [EventTypes.NEWSLETTER]: (data, instanceId, receivedAt, eventType, eventId) =>
      ({
        instanceId,
        receivedAt,
        eventType,
        eventId,
        id: data.id,
        action: data.action,
        name: data.name,
        role: data.role,
        mute: data.mute,
      }) as NewsletterEvent,
  };

  /**
   * Parses a raw JSON event string into a typed event object
   * @param json Raw JSON string from SSE/webhook
   * @returns Parsed typed event object, or an `UnknownEvent` if this SDK version does not know the event type
   * @throws Error if JSON or the event envelope is invalid
   */
  public static parseEvent(json: string): WSApiEvent {
    if (!json || json.trim() === '') {
      throw new Error('JSON cannot be null or empty');
    }

    let rawData: RawEventData;
    try {
      rawData = JSON.parse(json);
    } catch (error) {
      throw new Error(`Invalid JSON format: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }

    return this.parseRawEvent(rawData);
  }

  /**
   * Parses a raw event data object into a typed event object
   * @param rawData Raw event data object
   * @returns Parsed typed event object, or an `UnknownEvent` if this SDK version does not know the event type
   * @throws Error if required properties are missing or invalid
   */
  public static parseRawEvent(rawData: RawEventData): WSApiEvent {
    // Validate required properties
    if (!rawData.receivedAt) {
      throw new Error('Missing required property: receivedAt');
    }

    if (!rawData.instanceId) {
      throw new Error('Missing required property: instanceId');
    }

    if (!rawData.eventType) {
      throw new Error('Missing required property: eventType');
    }

    // A null payload is only accepted for event types this SDK version does not know
    if (
      rawData.eventData === undefined ||
      (rawData.eventData === null && this.isEventTypeSupported(rawData.eventType))
    ) {
      throw new Error('Missing required property: eventData');
    }

    // Parse dates
    const receivedAt = new Date(rawData.receivedAt);
    if (isNaN(receivedAt.getTime())) {
      throw new Error('Invalid receivedAt date format');
    }

    if (typeof rawData.eventType !== 'string') {
      throw new Error(`Unknown event type: ${rawData.eventType}`);
    }

    // Event types this SDK version does not know are returned as is
    const eventParser = this.isEventTypeSupported(rawData.eventType) ? this.eventTypeMap[rawData.eventType] : undefined;
    if (!eventParser) {
      const unknownEvent: UnknownEvent = {
        instanceId: rawData.instanceId,
        receivedAt,
        eventType: rawData.eventType,
        eventData: rawData.eventData,
        ...(rawData.eventId !== undefined && { eventId: rawData.eventId }),
      };
      // Kept out of the declared return type so existing consumers still compile; see UnknownEvent
      return unknownEvent as unknown as WSApiEvent;
    }

    // Parse the event
    try {
      return eventParser(
        rawData.eventData,
        rawData.instanceId,
        receivedAt,
        rawData.eventType as EventType,
        rawData.eventId,
      );
    } catch (error) {
      throw new Error(
        `Failed to parse ${rawData.eventType} event: ${error instanceof Error ? error.message : 'Unknown error'}`,
      );
    }
  }

  /**
   * Checks if an event type is supported
   * @param eventType Event type to check
   * @returns True if the event type is supported
   */
  public static isEventTypeSupported(eventType: string): eventType is EventType {
    return Object.prototype.hasOwnProperty.call(this.eventTypeMap, eventType);
  }

  /**
   * Gets all supported event types
   * @returns Array of all supported event type strings
   */
  public static getSupportedEventTypes(): EventType[] {
    return Object.keys(this.eventTypeMap) as EventType[];
  }
}
