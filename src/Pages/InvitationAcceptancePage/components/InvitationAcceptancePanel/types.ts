export interface InvitationAcceptancePanelProps {
  error: string;
  token: string | null;
  onAccept: (password: string) => Promise<boolean>;
}
