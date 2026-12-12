import { useState, type FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Container, Stack, Typography } from '@mui/material';
import { Helmet } from 'react-helmet-async';
import api from '../../api/client';
import { formatApiFailure } from '../../api/errors';
import { LanguageSwitcher } from '../../components/LanguageSwitcher';
import { InvitationAcceptancePanel } from './components/InvitationAcceptancePanel';
import type { InvitationAcceptancePageProps } from './types';

const InvitationAcceptancePage: FC<InvitationAcceptancePageProps> = ({
  token,
}) => {
  const { t } = useTranslation();
  const [error, setError] = useState('');

  async function acceptInvitation(password: string): Promise<boolean> {
    setError('');
    try {
      const { data, response } = await api.POST(
        '/api/v1/auth/invitations/accept',
        { body: { token: token ?? '', password } },
      );
      if (!response.ok) {
        throw new Error(
          formatApiFailure({
            response,
            actionKey: 'errors.invitationAccepted',
            messageKey: 'errors.requestFailed',
          }),
        );
      }
      if (!data?.accepted) throw new Error(t('errors.emptyResponse'));
      return true;
    } catch (requestError) {
      setError(
        requestError instanceof Error
          ? requestError.message
          : t('errors.invitationAcceptFailed'),
      );
      return false;
    }
  }

  return (
    <Box component="main" sx={{ minHeight: '100vh', bgcolor: '#f7f9f7' }}>
      <Helmet>
        <title>{t('invitationAcceptance.pageTitle')}</title>
        <meta
          name="description"
          content={t('invitationAcceptance.description')}
        />
      </Helmet>
      <Container maxWidth="xl">
        <Stack
          direction="row"
          sx={{
            minHeight: 82,
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <Typography
            component="a"
            href="/"
            sx={{
              color: 'text.primary',
              fontSize: 20,
              fontWeight: 760,
              letterSpacing: '-0.04em',
              textDecoration: 'none',
            }}
          >
            {t('header.brandName')}
          </Typography>
          <LanguageSwitcher />
        </Stack>
      </Container>
      <InvitationAcceptancePanel
        error={error}
        onAccept={acceptInvitation}
        token={token}
      />
    </Box>
  );
};

export default InvitationAcceptancePage;
