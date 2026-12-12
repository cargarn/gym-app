import { HomePage } from './Pages/HomePage';
import { InvitationAcceptancePage } from './Pages/InvitationAcceptancePage';
import { SuperAdminPage } from './Pages/SuperAdminPage';

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(window.location.search);

  if (path === '/superadmin') return <SuperAdminPage />;
  if (path === '/invite' || (path === '/' && params.has('invite'))) {
    return (
      <InvitationAcceptancePage
        token={params.get(path === '/invite' ? 'token' : 'invite')}
      />
    );
  }

  return <HomePage />;
}
