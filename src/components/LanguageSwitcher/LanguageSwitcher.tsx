import type { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { ToggleButton, ToggleButtonGroup } from '@mui/material';
import i18n from '../../i18n';
import type { LanguageSwitcherProps } from './types';

const LanguageSwitcher: FC<LanguageSwitcherProps> = ({ className }) => {
  const { t } = useTranslation();

  return (
    <ToggleButtonGroup
      aria-label={t('language.label')}
      className={className}
      exclusive
      onChange={(_, language: string | null) => {
        if (language === 'en' || language === 'es') {
          void i18n.changeLanguage(language);
        }
      }}
      size="small"
      value={i18n.resolvedLanguage || 'en'}
    >
      <ToggleButton value="en">{t('language.english')}</ToggleButton>
      <ToggleButton value="es">{t('language.spanish')}</ToggleButton>
    </ToggleButtonGroup>
  );
};

export default LanguageSwitcher;
