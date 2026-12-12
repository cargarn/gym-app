import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Container, Paper, Stack, Typography } from '@mui/material';
import { Helmet } from 'react-helmet-async';
import { LanguageSwitcher } from '../../components/LanguageSwitcher';
import type { HomePageFeature } from './types';

const HomePage: FC = () => {
  const { t } = useTranslation();

  const features: HomePageFeature[] = [
    {
      number: '01',
      title: t('home.independentTitle'),
      description: t('home.independentDescription'),
    },
    {
      number: '02',
      title: t('home.gymTitle'),
      description: t('home.gymDescription'),
    },
    {
      number: '03',
      title: t('home.progressTitle'),
      description: t('home.progressDescription'),
    },
  ];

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
        <title>{t('home.title')}</title>
        <meta name="description" content={t('home.description')} />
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

        <Box sx={{ py: { xs: 7, md: 12 } }}>
          <Typography
            color="primary.dark"
            sx={{ fontSize: 10, fontWeight: 780, letterSpacing: '0.14em' }}
          >
            {t('home.eyebrow')}
          </Typography>
          <Typography
            component="h1"
            sx={{
              maxWidth: 760,
              mt: 1.5,
              fontSize: { xs: 42, md: 68 },
              fontWeight: 740,
              letterSpacing: '-0.065em',
              lineHeight: 1.04,
            }}
          >
            {t('home.heading')}
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ maxWidth: 580, mt: 2, fontSize: { xs: 15, md: 17 } }}
          >
            {t('home.description')}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
            gap: 2,
            pb: { xs: 7, md: 10 },
          }}
        >
          {features.map((feature) => (
            <Paper
              key={feature.number}
              sx={{
                minHeight: 190,
                p: { xs: 2.5, md: 3 },
                border: 1,
                borderColor: 'divider',
              }}
            >
              <Typography
                color="primary.dark"
                sx={{ fontSize: 11, fontWeight: 750, letterSpacing: '0.1em' }}
              >
                {feature.number}
              </Typography>
              <Typography
                component="h2"
                sx={{ mt: 4, fontSize: 19, fontWeight: 720 }}
              >
                {feature.title}
              </Typography>
              <Typography color="text.secondary" sx={{ mt: 1, fontSize: 13 }}>
                {feature.description}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;
