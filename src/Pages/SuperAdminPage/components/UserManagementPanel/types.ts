import type { AdminUser, UserTier } from '../../types';

export interface UserManagementPanelProps {
  users: AdminUser[];
  isSaving: boolean;
  onUpdateTier: (userId: string, tier: UserTier) => Promise<boolean>;
}
