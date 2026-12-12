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
import type { SuperAdminSignInPanelProps } from './types';

const SuperAdminSignInPanel: FC<SuperAdminSignInPanelProps> = ({
  error,
  isSigningIn,
  onSignIn,
}) => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitCredentials = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void onSignIn(email.trim(), password);
  };

  return (
    <Container maxWidth="lg">
      <Box
        sx={{
          minHeight: 'min(680px, calc(100vh - 150px))',
          py: { xs: 6, md: 10 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.7fr' },
          alignItems: 'center',
          gap: { xs: 4, md: 9 },
        }}
      >
        <Box>
          <Typography
            color="primary.dark"
            sx={{ fontSize: 10, fontWeight: 780, letterSpacing: '0.14em' }}
          >
            {t('auth.eyebrow')}
          </Typography>
          <Typography
            component="h1"
            sx={{
              mt: 1.5,
              maxWidth: 570,
              fontSize: { xs: 42, md: 68 },
              fontWeight: 720,
              letterSpacing: '-0.065em',
              lineHeight: 1.05,
            }}
          >
            {t('auth.heading')}
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 2, maxWidth: 450 }}>
            {t('auth.description')}
          </Typography>
        </Box>

        <Paper
          component="form"
          onSubmit={submitCredentials}
          sx={{ p: { xs: 3, md: 4 }, border: 1, borderColor: 'divider' }}
        >
          <Stack spacing={2.25}>
            <Box>
              <Typography
                color="primary.dark"
                sx={{ fontSize: 10, fontWeight: 780, letterSpacing: '0.14em' }}
              >
                {t('auth.cardLabel')}
              </Typography>
              <Typography
                component="h2"
                sx={{ mt: 1, fontSize: 22, fontWeight: 720 }}
              >
                {t('auth.cardHeading')}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1, fontSize: 13 }}>
                {t('auth.cardDescription')}
              </Typography>
            </Box>
            {error && <Alert severity="error">{error}</Alert>}
            <TextField
              autoComplete="username"
              autoFocus
              fullWidth
              label={t('auth.email')}
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
            <TextField
              autoComplete="current-password"
              fullWidth
              label={t('auth.password')}
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
            <Button
              disabled={isSigningIn}
              fullWidth
              type="submit"
              variant="contained"
            >
              {isSigningIn ? t('auth.signingIn') : t('auth.submit')}
            </Button>
          </Stack>
        </Paper>
      </Box>
    </Container>
  );
};

export default SuperAdminSignInPanel;
