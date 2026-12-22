import type { BaseEvent } from './BaseEvent';
import { EventTypes } from '../Models/Constants/EventTypes';

const knownEventTypes: ReadonlySet<string> = new Set(Object.values(EventTypes));

/**
 * Event whose `eventType` this SDK version does not know.
 *
 * `EventFactory` returns it instead of throwing, so events added to the service later do not break existing
 * consumers. It is not part of the `WSApiEvent` union: a plain `string` event type there would stop
 * `event.eventType === '...'` checks from narrowing. Use `isUnknownEvent()` to detect it.
 */
export interface UnknownEvent extends Omit<BaseEvent, 'eventType'> {
  /** The event type exactly as the service sent it */
  eventType: string;

  /** The event payload exactly as the service sent it, not interpreted; may be `null` */
  eventData: unknown;
}

/**
 * Checks whether a parsed event has a type this SDK version does not know
 * @param event Event returned by `EventFactory` or received in an event handler
 * @returns True if the event is an `UnknownEvent`
 */
export function isUnknownEvent(event: { eventType: string }): event is UnknownEvent {
  return !knownEventTypes.has(event.eventType);
}
