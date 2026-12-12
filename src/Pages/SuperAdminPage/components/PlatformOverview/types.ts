import type { AdminGym, AdminUser } from '../../types';

export interface PlatformOverviewProps {
  gyms: AdminGym[];
  users: AdminUser[];
}
