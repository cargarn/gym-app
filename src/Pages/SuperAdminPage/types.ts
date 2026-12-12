import type { components } from '../../api/schema';

export type AdminGym = components['schemas']['AdminGymResponseDto'];
export type AdminUser = components['schemas']['AdminUserResponseDto'];
export type AuthenticatedUser =
  components['schemas']['AuthenticatedUserResponseDto'];
export type UserTier = AdminUser['tier'];
export type ConnectionStatus =
  'checking' | 'connected' | 'unavailable' | 'unknown';
export type SuperAdminPageState =
  'loading' | 'signed-out' | 'forbidden' | 'ready' | 'error';
