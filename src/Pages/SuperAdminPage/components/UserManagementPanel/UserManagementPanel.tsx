import { useMemo, useState, type FC } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Box,
  Button,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import type { AdminUser, UserTier } from '../../types';
import type { UserManagementPanelProps } from './types';

const UserManagementPanel: FC<UserManagementPanelProps> = ({
  users,
  isSaving,
  onUpdateTier,
}) => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [pendingTiers, setPendingTiers] = useState<Record<string, UserTier>>(
    {},
  );

  const filteredUsers = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) {
      return users;
    }
    return users.filter(
      (user) =>
        user.displayName.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term),
    );
  }, [search, users]);

  async function saveTier(user: AdminUser) {
    const tier = pendingTiers[user.id];
    if (!tier || !(await onUpdateTier(user.id, tier))) {
      return;
    }

    setPendingTiers((current) => {
      const next = { ...current };
      delete next[user.id];
      return next;
    });
  }

  return (
    <Paper sx={{ minWidth: 0, overflow: 'hidden' }}>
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
            {t('users.eyebrow')}
          </Typography>
          <Typography
            component="h2"
            sx={{ mt: 0.5, fontSize: 19, fontWeight: 720 }}
          >
            {t('users.title')}
          </Typography>
        </Box>
        <Chip
          color="primary"
          label={users.length}
          size="small"
          variant="outlined"
        />
      </Stack>

      <Box sx={{ p: 2 }}>
        <TextField
          fullWidth
          slotProps={{ htmlInput: { 'aria-label': t('users.searchLabel') } }}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t('users.searchPlaceholder')}
          size="small"
          type="search"
          value={search}
        />
      </Box>

      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow sx={{ bgcolor: '#fafbfa' }}>
              <TableCell>{t('users.account')}</TableCell>
              <TableCell>{t('users.gymAccess')}</TableCell>
              <TableCell>{t('users.tier')}</TableCell>
              <TableCell />
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredUsers.map((user) => {
              const selectedTier = pendingTiers[user.id] ?? user.tier;
              const hasTierChange = selectedTier !== user.tier;
              return (
                <TableRow key={user.id}>
                  <TableCell sx={{ minWidth: 155 }}>
                    <Typography noWrap sx={{ fontSize: 12, fontWeight: 700 }}>
                      {user.displayName}
                    </Typography>
                    <Typography
                      color="text.secondary"
                      noWrap
                      sx={{ fontSize: 10 }}
                    >
                      {user.email}
                    </Typography>
                  </TableCell>
                  <TableCell sx={{ maxWidth: 180 }}>
                    <Typography color="text.secondary" sx={{ fontSize: 11 }}>
                      {user.memberships.length === 0
                        ? t('users.independent')
                        : user.memberships
                            .map((membership) => membership.gymName)
                            .join(', ')}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <FormControl size="small">
                      <InputLabel id={`tier-label-${user.id}`}>
                        {t('users.tierLabel', { email: user.email })}
                      </InputLabel>
                      <Select
                        label={t('users.tier')}
                        labelId={`tier-label-${user.id}`}
                        onChange={(event) =>
                          setPendingTiers((current) => ({
                            ...current,
                            [user.id]:
                              event.target.value === 'PREMIUM'
                                ? 'PREMIUM'
                                : 'NORMAL',
                          }))
                        }
                        value={selectedTier}
                      >
                        <MenuItem value="NORMAL">{t('users.normal')}</MenuItem>
                        <MenuItem value="PREMIUM">
                          {t('users.premium')}
                        </MenuItem>
                      </Select>
                    </FormControl>
                  </TableCell>
                  <TableCell>
                    <Button
                      aria-label={t('users.saveTierLabel', {
                        email: user.email,
                      })}
                      disabled={!hasTierChange || isSaving}
                      onClick={() => void saveTier(user)}
                      size="small"
                    >
                      {t('actions.save')}
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
            {filteredUsers.length === 0 && (
              <TableRow>
                <TableCell align="center" colSpan={4} sx={{ py: 3 }}>
                  <Typography color="text.secondary" sx={{ fontSize: 12 }}>
                    {t('users.noMatches')}
                  </Typography>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default UserManagementPanel;
