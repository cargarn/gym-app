import type { AuthenticatedUser } from '../../types';

export interface SuperAdminHeaderProps {
  currentUser: AuthenticatedUser | null;
  onSignOut: () => void;
}
