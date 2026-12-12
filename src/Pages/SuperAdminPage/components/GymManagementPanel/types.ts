import type { AdminGym } from '../../types';

export interface GymManagementPanelProps {
  gyms: AdminGym[];
  isSaving: boolean;
  onCreateGym: (name: string, slug: string) => Promise<boolean>;
}
