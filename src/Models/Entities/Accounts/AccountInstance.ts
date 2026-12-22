import type { ConnectionStatus } from '../../Constants/ConnectionStatuses.js';

export interface AccountInstance {
  id: string;
  created?: string;
  name?: string;
  useCustomDefaults?: boolean;
  status?: string;
  deviceId?: string | null;
  expiredAt?: string | null;
  trialEndsAt?: string | null;
  isInTrial?: boolean;
  hasApiKey?: boolean;

  /**
   * Whether the instance is connected to WhatsApp (`status` tells whether it is paired).
   * `null` if it is not paired or has not been checked yet. See `ConnectionStatuses`.
   */
  connectionStatus?: ConnectionStatus | null;

  /** When `connectionStatus` was detected, accurate to about a minute; `null` if `connectionStatus` is `null` */
  connectionStatusSince?: string | null;
}
