export interface SuperAdminSignInPanelProps {
  error: string;
  isSigningIn: boolean;
  onSignIn: (email: string, password: string) => Promise<void>;
}
