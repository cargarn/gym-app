import type { ConnectionStatus } from '../../types';

export interface ServiceStatusFooterProps {
  connectionStatus: {
    api: ConnectionStatus;
    database: ConnectionStatus;
  };
  onRefresh: () => void;
}
