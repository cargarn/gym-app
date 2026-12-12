import createClient from 'openapi-fetch';
import type { paths } from './schema';

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').replace(
  /\/+$/,
  '',
);

export const apiDocsUrl = apiBaseUrl ? `${apiBaseUrl}/api/docs` : '/api/docs';

const api = createClient<paths>({
  baseUrl: apiBaseUrl,
  fetch: (request) =>
    fetch(request, { cache: 'no-store', credentials: 'include' }),
});

export default api;

export async function endpointIsAvailable(
  path: '/api/v1/health' | '/api/v1/health/ready',
): Promise<boolean> {
  try {
    const { response } = await api.GET(path);
    return response.ok;
  } catch {
    return false;
  }
}
