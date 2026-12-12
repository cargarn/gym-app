import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import type { ServiceStatusFooterProps } from './types';

const ServiceStatusFooter: FC<ServiceStatusFooterProps> = ({
  connectionStatus,
  onRefresh,
}) => {
  const { t } = useTranslation();
  const statuses = [
    { label: t('service.api'), status: connectionStatus.api },
    { label: t('service.database'), status: connectionStatus.database },
  ];

  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        borderTop: 1,
        borderColor: 'divider',
        bgcolor: '#fbfcfb',
      }}
    >
      <Container maxWidth="xl">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            py: 2,
          }}
        >
          <Typography color="text.secondary" sx={{ fontSize: 10 }}>
            {t('footer.platformAdministration')}
          </Typography>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Stack
              aria-live="polite"
              direction="row"
              role="status"
              sx={{ flexWrap: 'wrap', gap: 1.5 }}
            >
              {statuses.map(({ label, status }) => (
                <Stack
                  direction="row"
                  key={label}
                  spacing={0.75}
                  sx={{ alignItems: 'center' }}
                >
                  <Box
                    aria-hidden="true"
                    sx={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      bgcolor:
                        status === 'connected'
                          ? 'success.main'
                          : status === 'checking'
                            ? 'warning.main'
                            : 'error.main',
                    }}
                  />
                  <Typography color="text.secondary" sx={{ fontSize: 10 }}>
                    {label} {t(`service.${status}`)}
                  </Typography>
                </Stack>
              ))}
            </Stack>
            <Button onClick={onRefresh} size="small">
              {t('actions.check')}
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default ServiceStatusFooter;
