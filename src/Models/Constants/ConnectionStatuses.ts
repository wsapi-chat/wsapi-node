/**
 * Constants for the WhatsApp connection status of an instance
 * (`connectionStatus` from `GET /account/instances` and `GET /account/instances/{id}`).
 */
export const ConnectionStatuses = {
  /**
   * The instance is connected to WhatsApp
   */
  CONNECTED: 'connected',

  /**
   * The instance is paired but not connected to WhatsApp
   */
  DISCONNECTED: 'disconnected',

  /**
   * The connection could not be checked
   */
  UNKNOWN: 'unknown',
} as const;

/**
 * Type for connection status values. Other strings are accepted because the service may add values later.
 */
export type ConnectionStatus =
  | (typeof ConnectionStatuses)[keyof typeof ConnectionStatuses]
  | (string & Record<never, never>);
