import type { ConnectionStatus } from '../../Constants/ConnectionStatuses.js';
import { AccountInstanceSettings } from './AccountInstanceSettings.js';

export interface AccountInstanceDetail {
  name?: string;
  hasApiKey?: boolean;
  settings?: AccountInstanceSettings;
  status?: string;
  deviceId?: string | null;
  created?: string;

  /**
   * Whether the instance is connected to WhatsApp (`status` tells whether it is paired).
   * `null` if it is not paired or has not been checked yet. See `ConnectionStatuses`.
   */
  connectionStatus?: ConnectionStatus | null;

  /** When `connectionStatus` was detected, accurate to about a minute; `null` if `connectionStatus` is `null` */
  connectionStatusSince?: string | null;
}
