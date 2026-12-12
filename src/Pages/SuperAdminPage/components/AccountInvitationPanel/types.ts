import type { components } from '../../../../api/schema';
import type { AdminGym } from '../../types';

export type AccountInvitationRole =
  components['schemas']['CreateAccountInvitationDto']['role'];
export type AccountProvisionResult =
  components['schemas']['AccountProvisionResponseDto'];

export interface AccountInvitationPanelProps {
  gyms: AdminGym[];
  isSaving: boolean;
  onCreateInvitation: (
    gymId: string,
    invitation: components['schemas']['CreateAccountInvitationDto'],
  ) => Promise<AccountProvisionResult | null>;
}
