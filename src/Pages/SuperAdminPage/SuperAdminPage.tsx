import { useCallback, useEffect, useRef, useState, type FC } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from '@mui/material';
import { Helmet } from 'react-helmet-async';
import api, { apiDocsUrl, endpointIsAvailable } from '../../api/client';
import { formatApiFailure } from '../../api/errors';
import { AccountInvitationPanel } from './components/AccountInvitationPanel';
import { GymManagementPanel } from './components/GymManagementPanel';
import { PlatformOverview } from './components/PlatformOverview';
import { ServiceStatusFooter } from './components/ServiceStatusFooter';
import { SuperAdminHeader } from './components/SuperAdminHeader';
import { SuperAdminSignInPanel } from './components/SuperAdminSignInPanel';
import { UserManagementPanel } from './components/UserManagementPanel';
import type {
  AccountInvitationRole,
  AccountProvisionResult,
} from './components/AccountInvitationPanel/types';
import type {
  AdminGym,
  AdminUser,
  AuthenticatedUser,
  ConnectionStatus,
  SuperAdminPageState,
  UserTier,
} from './types';

const SuperAdminPage: FC = () => {
  const { t } = useTranslation();
  const initialSessionStarted = useRef(false);
  const [pageState, setPageState] = useState<SuperAdminPageState>('loading');
  const [currentUser, setCurrentUser] = useState<AuthenticatedUser | null>(
    null,
  );
  const [gyms, setGyms] = useState<AdminGym[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [pageError, setPageError] = useState('');
  const [actionMessage, setActionMessage] = useState<
    '' | 'feedback.gymCreated' | 'feedback.tierUpdated'
  >('');
  const [connectionStatus, setConnectionStatus] = useState<{
    api: ConnectionStatus;
    database: ConnectionStatus;
  }>({ api: 'checking', database: 'checking' });

  const checkServices = useCallback(async () => {
    const [apiAvailable, databaseAvailable] = await Promise.all([
      endpointIsAvailable('/api/v1/health'),
      endpointIsAvailable('/api/v1/health/ready'),
    ]);
    setConnectionStatus({
      api: apiAvailable ? 'connected' : 'unavailable',
      database: !apiAvailable
        ? 'unknown'
        : databaseAvailable
          ? 'connected'
          : 'unavailable',
    });
  }, []);

  const loadAdminData = useCallback(async () => {
    const [gymResult, userResult] = await Promise.all([
      api.GET('/api/v1/admin/gyms'),
      api.GET('/api/v1/admin/users'),
    ]);

    if (!gymResult.response.ok) {
      throw new Error(
        formatApiFailure({
          response: gymResult.response,
          actionKey: 'errors.loadingGyms',
          messageKey: 'errors.requestFailed',
        }),
      );
    }
    if (!userResult.response.ok) {
      throw new Error(
        formatApiFailure({
          response: userResult.response,
          actionKey: 'errors.loadingUsers',
          messageKey: 'errors.requestFailed',
        }),
      );
    }
    if (!gymResult.data || !userResult.data) {
      throw new Error(t('errors.emptyResponse'));
    }

    setGyms(gymResult.data);
    setUsers(userResult.data);
  }, [t]);

  const loadSession = useCallback(async () => {
    try {
      const { data, response } = await api.GET('/api/v1/auth/me');
      if (response.status === 401) {
        setCurrentUser(null);
        setPageState('signed-out');
        return;
      }
      if (!response.ok || !data) {
        throw new Error(
          formatApiFailure({
            response,
            actionKey: 'errors.checkingSession',
            messageKey: 'errors.requestFailed',
          }),
        );
      }

      setCurrentUser(data.user);
      if (!data.user.platformRoles.includes('SUPER_ADMIN')) {
        setPageState('forbidden');
        return;
      }

      await loadAdminData();
      setPageState('ready');
    } catch (error) {
      setPageError(
        error instanceof Error ? error.message : t('errors.loadPage'),
      );
      setPageState('error');
    }
  }, [loadAdminData, t]);

  useEffect(() => {
    if (initialSessionStarted.current) return;
    initialSessionStarted.current = true;
    void Promise.resolve().then(loadSession);
  }, [loadSession]);

  useEffect(() => {
    void Promise.resolve().then(checkServices);
  }, [checkServices]);

  const signInWithPassword = useCallback(
    async (email: string, password: string) => {
      setPageError('');
      setIsSaving(true);

      try {
        const { response } = await api.POST('/api/v1/auth/password', {
          body: { email, password },
        });
        if (!response.ok) {
          throw new Error(
            formatApiFailure({
              response,
              actionKey: 'errors.signIn',
              messageKey: 'errors.requestFailed',
            }),
          );
        }
        setPageState('loading');
        await loadSession();
      } catch (error) {
        setPageError(
          error instanceof Error ? error.message : t('errors.signInFailed'),
        );
      } finally {
        setIsSaving(false);
      }
    },
    [loadSession, t],
  );

  const createGym = useCallback(
    async (name: string, slug: string): Promise<boolean> => {
      setActionMessage('');
      setPageError('');
      setIsSaving(true);

      try {
        const { response } = await api.POST('/api/v1/admin/gyms', {
          body: { name: name.trim(), slug: slug.trim() },
        });
        if (!response.ok) {
          throw new Error(
            formatApiFailure({
              response,
              actionKey: 'errors.createGym',
              messageKey: 'errors.requestFailed',
            }),
          );
        }

        setActionMessage('feedback.gymCreated');
        await loadAdminData();
        return true;
      } catch (error) {
        setPageError(
          error instanceof Error ? error.message : t('errors.createGymFailed'),
        );
        return false;
      } finally {
        setIsSaving(false);
      }
    },
    [loadAdminData, t],
  );

  const createInvitation = useCallback(
    async (
      gymId: string,
      invitation: {
        email: string;
        displayName: string;
        role: AccountInvitationRole;
      },
    ): Promise<AccountProvisionResult | null> => {
      setPageError('');
      setIsSaving(true);

      try {
        const { data, response } = await api.POST(
          '/api/v1/admin/gyms/{gymId}/invitations',
          {
            params: { path: { gymId } },
            body: invitation,
          },
        );
        if (!response.ok) {
          throw new Error(
            formatApiFailure({
              response,
              actionKey: 'errors.invitation',
              messageKey: 'errors.requestFailed',
            }),
          );
        }
        if (!data) throw new Error(t('errors.emptyResponse'));

        try {
          await loadAdminData();
        } catch (error) {
          setPageError(
            error instanceof Error ? error.message : t('errors.loadPage'),
          );
        }
        return data;
      } catch (error) {
        setPageError(
          error instanceof Error ? error.message : t('errors.invitationFailed'),
        );
        return null;
      } finally {
        setIsSaving(false);
      }
    },
    [loadAdminData, t],
  );

  const updateUserTier = useCallback(
    async (userId: string, tier: UserTier): Promise<boolean> => {
      setActionMessage('');
      setPageError('');
      setIsSaving(true);

      try {
        const { response } = await api.PATCH(
          '/api/v1/admin/users/{userId}/tier',
          {
            params: { path: { userId } },
            body: { tier },
          },
        );
        if (!response.ok) {
          throw new Error(
            formatApiFailure({
              response,
              actionKey: 'errors.updateTier',
              messageKey: 'errors.requestFailed',
            }),
          );
        }

        setActionMessage('feedback.tierUpdated');
        await loadAdminData();
        return true;
      } catch (error) {
        setPageError(
          error instanceof Error ? error.message : t('errors.updateTierFailed'),
        );
        return false;
      } finally {
        setIsSaving(false);
      }
    },
    [loadAdminData, t],
  );

  const signOut = useCallback(async () => {
    const { response } = await api.POST('/api/v1/auth/logout');
    if (!response.ok) {
      setPageError(
        formatApiFailure({
          response,
          actionKey: 'errors.signOut',
          messageKey: 'errors.requestFailed',
        }),
      );
      return;
    }
    setCurrentUser(null);
    setPageState('signed-out');
  }, []);

  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#f7f9f7',
      }}
    >
      <Helmet>
        <title>{t('app.title')}</title>
        <meta name="description" content={t('app.description')} />
      </Helmet>
      <SuperAdminHeader
        currentUser={pageState === 'ready' ? currentUser : null}
        onSignOut={signOut}
      />

      <>
        {pageState === 'loading' && (
          <Container maxWidth="xl">
            <Stack
              direction="row"
              role="status"
              spacing={1.5}
              sx={{ minHeight: 240, alignItems: 'center' }}
            >
              <CircularProgress size={20} />
              <Typography color="text.secondary" sx={{ fontSize: 13 }}>
                {t('page.checkingAccess')}
              </Typography>
            </Stack>
          </Container>
        )}

        {pageState === 'signed-out' && (
          <SuperAdminSignInPanel
            error={pageError}
            isSigningIn={isSaving}
            onSignIn={signInWithPassword}
          />
        )}

        {pageState === 'forbidden' && (
          <Container maxWidth="sm">
            <Paper sx={{ my: 8, p: { xs: 3, md: 4 } }}>
              <Stack spacing={2}>
                <Typography
                  color="error.main"
                  sx={{
                    fontSize: 10,
                    fontWeight: 780,
                    letterSpacing: '0.14em',
                  }}
                >
                  {t('access.deniedEyebrow')}
                </Typography>
                <Typography
                  component="h1"
                  sx={{ fontSize: 28, fontWeight: 720 }}
                >
                  {t('access.deniedHeading')}
                </Typography>
                <Typography color="text.secondary">
                  {t('access.deniedDescription')}
                </Typography>
                {pageError && <Alert severity="error">{pageError}</Alert>}
                <Button onClick={() => void signOut()} variant="outlined">
                  {t('header.signOut')}
                </Button>
              </Stack>
            </Paper>
          </Container>
        )}

        {pageState === 'error' && (
          <Container maxWidth="sm">
            <Paper sx={{ my: 8, p: { xs: 3, md: 4 } }}>
              <Stack spacing={2}>
                <Typography
                  color="error.main"
                  sx={{
                    fontSize: 10,
                    fontWeight: 780,
                    letterSpacing: '0.14em',
                  }}
                >
                  {t('errors.serviceUnavailableEyebrow')}
                </Typography>
                <Typography
                  component="h1"
                  sx={{ fontSize: 28, fontWeight: 720 }}
                >
                  {t('errors.loadPageHeading')}
                </Typography>
                <Alert severity="error">{pageError}</Alert>
                <Button
                  onClick={() => {
                    setPageError('');
                    setPageState('loading');
                    void loadSession();
                  }}
                  variant="contained"
                >
                  {t('actions.retry')}
                </Button>
              </Stack>
            </Paper>
          </Container>
        )}

        {pageState === 'ready' && (
          <Container maxWidth="xl" sx={{ py: { xs: 4, md: 6 }, flexGrow: 1 }}>
            <Stack spacing={3}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={2}
                sx={{
                  alignItems: { xs: 'flex-start', sm: 'flex-end' },
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Typography
                    color="primary.dark"
                    sx={{
                      fontSize: 10,
                      fontWeight: 780,
                      letterSpacing: '0.14em',
                    }}
                  >
                    {t('overview.eyebrow')}
                  </Typography>
                  <Typography
                    component="h1"
                    sx={{
                      mt: 0.75,
                      fontSize: { xs: 30, md: 42 },
                      fontWeight: 740,
                      letterSpacing: '-0.055em',
                    }}
                  >
                    {t('overview.heading')}
                  </Typography>
                  <Typography
                    color="text.secondary"
                    sx={{ mt: 0.75, fontSize: 13 }}
                  >
                    {t('overview.description')}
                  </Typography>
                </Box>
                <Button
                  component="a"
                  href={apiDocsUrl}
                  rel="noreferrer"
                  target="_blank"
                  variant="outlined"
                >
                  {t('overview.apiReference')}{' '}
                  <Box component="span" sx={{ ml: 0.75 }} aria-hidden="true">
                    ↗
                  </Box>
                </Button>
              </Stack>

              {pageError && <Alert severity="error">{pageError}</Alert>}
              {actionMessage && (
                <Alert severity="success">{t(actionMessage)}</Alert>
              )}

              <PlatformOverview gyms={gyms} users={users} />

              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: {
                    xs: '1fr',
                    lg: 'minmax(285px, 0.8fr) minmax(0, 1.8fr)',
                  },
                  gap: 2,
                  alignItems: 'start',
                }}
              >
                <Stack spacing={2}>
                  <GymManagementPanel
                    gyms={gyms}
                    isSaving={isSaving}
                    onCreateGym={createGym}
                  />
                  <AccountInvitationPanel
                    gyms={gyms}
                    isSaving={isSaving}
                    onCreateInvitation={createInvitation}
                  />
                </Stack>
                <UserManagementPanel
                  isSaving={isSaving}
                  onUpdateTier={updateUserTier}
                  users={users}
                />
              </Box>

              <Alert severity="info">{t('security.note')}</Alert>
            </Stack>
          </Container>
        )}
      </>

      <ServiceStatusFooter
        connectionStatus={connectionStatus}
        onRefresh={() => {
          setConnectionStatus({ api: 'checking', database: 'checking' });
          void checkServices();
        }}
      />
    </Box>
  );
};

export default SuperAdminPage;
