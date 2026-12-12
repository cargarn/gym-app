import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import {
  AppBar,
  Box,
  Button,
  Container,
  Stack,
  Toolbar,
  Typography,
} from '@mui/material';
import { LanguageSwitcher } from '../../../../components/LanguageSwitcher';
import type { SuperAdminHeaderProps } from './types';

const SuperAdminHeader: FC<SuperAdminHeaderProps> = ({
  currentUser,
  onSignOut,
}) => {
  const { t } = useTranslation();

  return (
    <AppBar
      color="transparent"
      component="header"
      elevation={0}
      position="static"
      sx={{ borderBottom: 1, borderColor: 'divider' }}
    >
      <Container maxWidth="xl">
        <Toolbar disableGutters sx={{ minHeight: 82, gap: 2 }}>
          <Stack
            component="a"
            direction="row"
            href="/"
            spacing={1.5}
            sx={{
              alignItems: 'center',
              color: 'text.primary',
              flexGrow: 1,
              textDecoration: 'none',
            }}
            aria-label={t('header.homeLabel')}
          >
            <Box
              aria-hidden="true"
              sx={{
                width: 38,
                height: 38,
                display: 'grid',
                placeItems: 'center',
                borderRadius: 2,
                color: 'common.white',
                bgcolor: 'primary.main',
                fontSize: 19,
                fontWeight: 750,
              }}
            >
              G
            </Box>
            <Box>
              <Typography sx={{ fontWeight: 760, letterSpacing: '-0.035em' }}>
                {t('header.brandName')}
              </Typography>
              <Typography
                color="text.secondary"
                sx={{ fontSize: 9, fontWeight: 750, letterSpacing: '0.13em' }}
              >
                {t('header.controlRoom')}
              </Typography>
            </Box>
          </Stack>
          <LanguageSwitcher />
          {currentUser ? (
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Box sx={{ textAlign: 'right' }}>
                <Typography sx={{ fontSize: 13, fontWeight: 700 }}>
                  {currentUser.displayName}
                </Typography>
                <Typography
                  color="primary.dark"
                  sx={{ fontSize: 11, fontWeight: 650 }}
                >
                  {t('header.superAdmin')}
                </Typography>
              </Box>
              <Button onClick={onSignOut} size="small" variant="outlined">
                {t('header.signOut')}
              </Button>
            </Stack>
          ) : (
            <Typography
              color="text.secondary"
              sx={{
                display: { xs: 'none', sm: 'block' },
                fontSize: 10,
                fontWeight: 760,
                letterSpacing: '0.08em',
              }}
            >
              {t('header.platformAdmin')}
            </Typography>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default SuperAdminHeader;
