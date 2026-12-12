import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Paper, Typography } from '@mui/material';
import type { PlatformOverviewProps } from './types';

const PlatformOverview: FC<PlatformOverviewProps> = ({ gyms, users }) => {
  const { t, i18n } = useTranslation();
  const premiumUsers = users.filter((user) => user.tier === 'PREMIUM').length;
  const formatCount = (count: number) =>
    new Intl.NumberFormat(i18n.language).format(count);

  const cards = [
    {
      label: t('overview.registeredUsers'),
      value: users.length,
      description: t('overview.registeredUsersDescription'),
      accent: false,
    },
    {
      label: t('overview.gyms'),
      value: gyms.length,
      description: t('overview.gymsDescription'),
      accent: false,
    },
    {
      label: t('overview.premiumUsers'),
      value: premiumUsers,
      description: t('overview.premiumUsersDescription'),
      accent: true,
    },
  ];

  return (
    <Box
      aria-label={t('overview.totalsLabel')}
      component="section"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' },
        gap: 2,
      }}
    >
      {cards.map((card) => (
        <Paper
          key={card.label}
          sx={{
            p: 2.5,
            border: 1,
            borderColor: card.accent ? '#d3e6d9' : 'divider',
            bgcolor: card.accent ? '#f0f7f2' : 'background.paper',
          }}
        >
          <Typography
            color="text.secondary"
            sx={{ fontSize: 12, fontWeight: 620 }}
          >
            {card.label}
          </Typography>
          <Typography
            color={card.accent ? 'primary.dark' : 'text.primary'}
            sx={{ fontSize: 34, fontWeight: 720, letterSpacing: '-0.06em' }}
          >
            {formatCount(card.value)}
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: 11 }}>
            {card.description}
          </Typography>
        </Paper>
      ))}
    </Box>
  );
};

export default PlatformOverview;
