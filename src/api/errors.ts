import i18n from '../i18n';
import type en from '../i18n/locales/en';

type ApiFailureActionKey =
  `errors.${Exclude<keyof typeof en.errors, 'requestFailed'>}`;

type ApiFailureOptions = {
  response: Response;
  actionKey: ApiFailureActionKey;
  messageKey: 'errors.requestFailed';
};

export function formatApiFailure({
  response,
  actionKey,
  messageKey,
}: ApiFailureOptions): string {
  const action = i18n.t(actionKey);
  return i18n.t(messageKey, { action, status: response.status });
}
