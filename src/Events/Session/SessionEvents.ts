import { BaseEvent } from '../BaseEvent';

/**
 * Event fired when a session successfully logs in
 */
export interface SessionLoggedInEvent extends BaseEvent {
  eventType: 'logged_in';

  /** The device ID of the logged in session */
  deviceId?: string;
}

/**
 * Event fired when a session logs out
 */
export interface SessionLoggedOutEvent extends BaseEvent {
  eventType: 'logged_out';

  /** The reason for being logged out */
  reason?: string;
}

/**
 * Event fired when a session encounters a login error
 */
export interface SessionLoggedErrorEvent extends BaseEvent {
  eventType: 'login_error';

  /** Error message describing what went wrong */
  error?: string;

  /** The device ID */
  id?: string;
}

/**
 * Event fired when the initial sync is finished
 */
export interface InitialSyncFinishedEvent extends BaseEvent {
  eventType: 'initial_sync_finished';
  // Empty payload - event signals sync completion
}

/**
 * Event fired when a paired instance has been disconnected from WhatsApp for 5 minutes in a row.
 * Sent once per outage. It may be delivered more than once, always with the same `eventId`.
 */
export interface ConnectionLostEvent extends BaseEvent {
  eventType: 'connection_lost';

  /** When the connection was lost (ISO 8601) */
  disconnectedAt: string;
}

/**
 * Event fired when the connection is back after a `connection_lost` event.
 * Not sent if the instance is unpaired during the outage; that outage ends with `logged_out`.
 * It may be delivered more than once, always with the same `eventId`.
 */
export interface ConnectionRestoredEvent extends BaseEvent {
  eventType: 'connection_restored';

  /** When the connection was lost (ISO 8601) */
  disconnectedAt: string;

  /** When the connection came back (ISO 8601) */
  connectedAt: string;
}
