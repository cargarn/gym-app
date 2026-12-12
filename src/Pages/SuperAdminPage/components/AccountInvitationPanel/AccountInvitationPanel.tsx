import { useState, type FC } from 'react';
import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import type {
  AccountInvitationRole,
  AccountInvitationPanelProps,
  AccountProvisionResult,
} from './types';

const AccountInvitationPanel: FC<AccountInvitationPanelProps> = ({
  gyms,
  isSaving,
  onCreateInvitation,
}) => {
  const { t } = useTranslation();
  const [gymId, setGymId] = useState('');
  const [email, setEmail] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [role, setRole] = useState<AccountInvitationRole>('MEMBER');
  const [result, setResult] = useState<AccountProvisionResult | null>(null);
  const [copyStatus, setCopyStatus] = useState<'copied' | 'error' | null>(null);

  async function submitInvitation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(null);
    setCopyStatus(null);
    const response = await onCreateInvitation(gymId || gyms[0]?.id || '', {
      email: email.trim(),
      displayName: displayName.trim(),
      role,
    });
    setResult(response);
  }

  const invitationUrl = result?.invitation
    ? new URL(
        `/invite?token=${encodeURIComponent(result.invitation.token)}`,
        window.location.origin,
      ).toString()
    : '';

  async function copyInvitationUrl() {
    try {
      await navigator.clipboard.writeText(invitationUrl);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  }

  return (
    <Paper sx={{ overflow: 'hidden' }}>
      <Box sx={{ px: 2.5, py: 2, borderBottom: 1, borderColor: 'divider' }}>
        <Typography
          color="primary.dark"
          sx={{ fontSize: 10, fontWeight: 780, letterSpacing: '0.14em' }}
        >
          {t('invitations.eyebrow')}
        </Typography>
        <Typography
          component="h2"
          sx={{ mt: 0.5, fontSize: 19, fontWeight: 720 }}
        >
          {t('invitations.title')}
        </Typography>
      </Box>

      <Stack
        component="form"
        onSubmit={(event) => void submitInvitation(event)}
        spacing={1.5}
        sx={{ p: 2.5 }}
      >
        {gyms.length === 0 ? (
          <Alert severity="info">{t('invitations.emptyGyms')}</Alert>
        ) : (
          <>
            <FormControl fullWidth required size="small">
              <InputLabel id="invitation-gym-label">
                {t('invitations.gym')}
              </InputLabel>
              <Select
                label={t('invitations.gym')}
                labelId="invitation-gym-label"
                onChange={(event) => setGymId(event.target.value)}
                value={gymId || gyms[0].id}
              >
                {gyms.map((gym) => (
                  <MenuItem key={gym.id} value={gym.id}>
                    {gym.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              autoComplete="name"
              label={t('invitations.displayName')}
              onChange={(event) => setDisplayName(event.target.value)}
              required
              size="small"
              value={displayName}
            />
            <TextField
              autoComplete="email"
              label={t('invitations.email')}
              onChange={(event) => setEmail(event.target.value)}
              required
              size="small"
              type="email"
              value={email}
            />
            <FormControl fullWidth required size="small">
              <InputLabel id="invitation-role-label">
                {t('invitations.role')}
              </InputLabel>
              <Select<AccountInvitationRole>
                label={t('invitations.role')}
                labelId="invitation-role-label"
                onChange={(event) => {
                  const selectedRole = event.target.value;
                  if (
                    selectedRole === 'GYM_ADMIN' ||
                    selectedRole === 'TRAINER' ||
                    selectedRole === 'MEMBER'
                  ) {
                    setRole(selectedRole);
                  }
                }}
                value={role}
              >
                <MenuItem value="GYM_ADMIN">
                  {t('invitations.gymAdmin')}
                </MenuItem>
                <MenuItem value="TRAINER">{t('invitations.trainer')}</MenuItem>
                <MenuItem value="MEMBER">{t('invitations.member')}</MenuItem>
              </Select>
            </FormControl>
            <Button
              disabled={isSaving || gyms.length === 0}
              type="submit"
              variant="contained"
            >
              {t('invitations.create')}
            </Button>
          </>
        )}

        {result?.accountAlreadyExists && (
          <Alert severity="success">{t('invitations.accountAssigned')}</Alert>
        )}
        {result?.invitation && (
          <Stack spacing={1}>
            <TextField
              slotProps={{ input: { readOnly: true } }}
              label={t('invitations.inviteLink')}
              size="small"
              value={invitationUrl}
            />
            <Button onClick={() => void copyInvitationUrl()} size="small">
              {t('invitations.copyLink')}
            </Button>
            {copyStatus === 'copied' && (
              <Alert severity="success">{t('invitations.linkCopied')}</Alert>
            )}
            {copyStatus === 'error' && (
              <Alert severity="error">{t('errors.copyInvitation')}</Alert>
            )}
          </Stack>
        )}
      </Stack>
    </Paper>
  );
};

export default AccountInvitationPanel;
