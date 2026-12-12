import { useState, type FC } from 'react';
import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import type { InvitationAcceptancePanelProps } from './types';

const InvitationAcceptancePanel: FC<InvitationAcceptancePanelProps> = ({
  error,
  token,
  onAccept,
}) => {
  const { t } = useTranslation();
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [validationError, setValidationError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [accepted, setAccepted] = useState(false);

  async function submitPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError('');
    if (password !== confirmation) {
      setValidationError(t('errors.invitationPasswordMismatch'));
      return;
    }

    setIsSubmitting(true);
    try {
      setAccepted(await onAccept(password));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Container maxWidth="sm">
      <Box sx={{ py: { xs: 6, md: 10 } }}>
        <Paper
          component="form"
          onSubmit={(event) => void submitPassword(event)}
          sx={{ p: { xs: 3, md: 4 }, border: 1, borderColor: 'divider' }}
        >
          <Stack spacing={2}>
            <Box>
              <Typography
                color="primary.dark"
                sx={{ fontSize: 10, fontWeight: 780, letterSpacing: '0.14em' }}
              >
                {t('invitationAcceptance.eyebrow')}
              </Typography>
              <Typography
                component="h1"
                sx={{ mt: 1, fontSize: 28, fontWeight: 720 }}
              >
                {t('invitationAcceptance.heading')}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1, fontSize: 13 }}>
                {t('invitationAcceptance.description')}
              </Typography>
            </Box>
            {!token && (
              <Alert severity="error">
                {t('invitationAcceptance.missingToken')}
              </Alert>
            )}
            {(error || validationError) && (
              <Alert severity="error">{validationError || error}</Alert>
            )}
            {accepted ? (
              <>
                <Alert severity="success">
                  {t('invitationAcceptance.accepted')}
                </Alert>
                <Button component="a" href="/" variant="contained">
                  {t('auth.submit')}
                </Button>
              </>
            ) : (
              <>
                <TextField
                  autoComplete="new-password"
                  helperText={t('invitationAcceptance.passwordRequirements')}
                  label={t('invitationAcceptance.password')}
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  slotProps={{ htmlInput: { minLength: 12, maxLength: 128 } }}
                  type="password"
                  value={password}
                />
                <TextField
                  autoComplete="new-password"
                  label={t('invitationAcceptance.confirmPassword')}
                  onChange={(event) => setConfirmation(event.target.value)}
                  required
                  slotProps={{ htmlInput: { minLength: 12, maxLength: 128 } }}
                  type="password"
                  value={confirmation}
                />
                <Button
                  disabled={!token || isSubmitting}
                  type="submit"
                  variant="contained"
                >
                  {isSubmitting
                    ? t('invitationAcceptance.submitting')
                    : t('invitationAcceptance.submit')}
                </Button>
              </>
            )}
          </Stack>
        </Paper>
      </Box>
    </Container>
  );
};

export default InvitationAcceptancePanel;
