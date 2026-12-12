import { useState, type FC } from 'react';
import type { FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Box,
  Button,
  Chip,
  Divider,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import type { GymManagementPanelProps } from './types';

function slugFromName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

const GymManagementPanel: FC<GymManagementPanelProps> = ({
  gyms,
  isSaving,
  onCreateGym,
}) => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');

  async function submitGym(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const created = await onCreateGym(name, slug);
    if (created) {
      setName('');
      setSlug('');
    }
  }

  return (
    <Paper sx={{ overflow: 'hidden' }}>
      <Stack
        direction="row"
        sx={{
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2.5,
          py: 2,
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Box>
          <Typography
            color="primary.dark"
            sx={{ fontSize: 10, fontWeight: 780, letterSpacing: '0.14em' }}
          >
            {t('gyms.eyebrow')}
          </Typography>
          <Typography
            component="h2"
            sx={{ mt: 0.5, fontSize: 19, fontWeight: 720 }}
          >
            {t('gyms.title')}
          </Typography>
        </Box>
        <Chip
          color="primary"
          label={gyms.length}
          size="small"
          variant="outlined"
        />
      </Stack>

      <Box
        component="form"
        onSubmit={(event) => void submitGym(event)}
        sx={{
          p: 2.5,
          bgcolor: '#fbfcfb',
          borderBottom: 1,
          borderColor: 'divider',
        }}
      >
        <Stack spacing={1.5}>
          <TextField
            autoComplete="organization"
            slotProps={{ htmlInput: { maxLength: 120 } }}
            label={t('gyms.nameLabel')}
            onChange={(event) => {
              setName(event.target.value);
              setSlug(slugFromName(event.target.value));
            }}
            placeholder={t('gyms.namePlaceholder')}
            required
            size="small"
            value={name}
          />
          <TextField
            slotProps={{
              htmlInput: {
                maxLength: 80,
                minLength: 2,
                pattern: '[a-z0-9]+(?:-[a-z0-9]+)*',
              },
            }}
            label={t('gyms.slugLabel')}
            onChange={(event) => setSlug(event.target.value)}
            placeholder={t('gyms.slugPlaceholder')}
            required
            size="small"
            value={slug}
          />
          <Button disabled={isSaving} type="submit" variant="contained">
            {t('actions.createGym')}
          </Button>
        </Stack>
      </Box>

      <Stack divider={<Divider flexItem />} sx={{ px: 2.5 }}>
        {gyms.length === 0 ? (
          <Typography color="text.secondary" sx={{ py: 2.5, fontSize: 12 }}>
            {t('gyms.empty')}
          </Typography>
        ) : (
          gyms.map((gym) => {
            const count = gym.membershipCount ?? 0;
            return (
              <Stack
                direction="row"
                key={gym.id}
                spacing={1.5}
                sx={{ minHeight: 68, alignItems: 'center' }}
              >
                <Box
                  aria-hidden="true"
                  sx={{
                    width: 35,
                    height: 35,
                    display: 'grid',
                    placeItems: 'center',
                    borderRadius: 2,
                    color: 'primary.dark',
                    bgcolor: '#eaf4ed',
                    fontSize: 14,
                    fontWeight: 750,
                  }}
                >
                  {gym.name.slice(0, 1).toUpperCase()}
                </Box>
                <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                  <Typography noWrap sx={{ fontSize: 12, fontWeight: 700 }}>
                    {gym.name}
                  </Typography>
                  <Typography
                    color="text.secondary"
                    noWrap
                    sx={{ fontSize: 10 }}
                  >
                    {gym.slug}
                  </Typography>
                </Box>
                <Typography color="text.secondary" noWrap sx={{ fontSize: 10 }}>
                  {t(
                    count === 1 ? 'gyms.memberSingular' : 'gyms.memberPlural',
                    {
                      count,
                    },
                  )}
                </Typography>
              </Stack>
            );
          })
        )}
      </Stack>
    </Paper>
  );
};

export default GymManagementPanel;
