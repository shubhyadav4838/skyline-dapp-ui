import { useEffect, useState } from 'react';
import DashboardPrototype from './components/DashboardPrototype';
import DashboardPrototypeV2 from './components/DashboardPrototypeV2';
import DashboardPrototypeV3 from './components/DashboardPrototypeV3';
import DashboardPrototypeV4 from './components/DashboardPrototypeV4';
import DashboardPrototypeV5 from './components/DashboardPrototypeV5';
import TeamPage from './features/team/TeamPage';
import IncomePage from './features/income/IncomePage';
import ActivationsPage from './features/activations/ActivationsPage';
import PayoutsPage from './features/payouts/PayoutsPage';
import ProfilePage from './features/profile/ProfilePage';
import OffersHubPage from './features/offers/OffersHubPage';
import type { OffersTabKey } from './features/offers/types';

type PrototypeRoute =
  | '/'
  | '/offers'
  | '/prototype-v2'
  | '/prototype-v3'
  | '/prototype-v4'
  | '/prototype-v5'
  | '/dapp/team'
  | '/dapp/income'
  | '/dapp/activations'
  | '/dapp/payouts'
  | '/dapp/profile';

function resolveRoute(pathname: string): PrototypeRoute {
  if (pathname.startsWith('/dapp/offers') || pathname.startsWith('/offers'))
    return '/offers';
  if (pathname.startsWith('/dapp/profile') || pathname === '/profile')
    return '/dapp/profile';
  if (pathname.startsWith('/dapp/payouts') || pathname === '/payouts')
    return '/dapp/payouts';
  if (pathname.startsWith('/dapp/activations') || pathname === '/activations')
    return '/dapp/activations';
  if (pathname.startsWith('/dapp/income') || pathname === '/income') return '/dapp/income';
  if (pathname.startsWith('/dapp/team') || pathname === '/team') return '/dapp/team';
  if (pathname.startsWith('/prototype-v5')) return '/prototype-v5';
  if (pathname.startsWith('/prototype-v4')) return '/prototype-v4';
  if (pathname.startsWith('/prototype-v3')) return '/prototype-v3';
  if (pathname.startsWith('/prototype-v2')) return '/prototype-v2';
  return '/';
}

function resolveOffersTab(search: string): OffersTabKey {
  const params = new URLSearchParams(search);
  return params.get('tab') === 'offers' ? 'offers' : 'reels';
}

const ROUTE_TITLES: Record<PrototypeRoute, string> = {
  '/': 'SKY LINE — Institutional 3D Vault Dashboard',
  '/offers': 'SKY LINE — Reels & Offers Hub (/offers)',
  '/prototype-v2': 'SKY LINE — Bullion Terminal (/prototype-v2)',
  '/prototype-v3': 'SKY LINE — Swiss Private Bank (/prototype-v3)',
  '/prototype-v4': 'SKY LINE — Smoked Glass (/prototype-v4)',
  '/prototype-v5': 'SKY LINE — Monochrome Widgets (/prototype-v5)',
  '/dapp/team': 'SKY LINE — Team & Referral Network (/dapp/team)',
  '/dapp/income': 'SKY LINE — Income & Dual-Wallet Ledger (/dapp/income)',
  '/dapp/activations': 'SKY LINE — Activations & Package Vault (/dapp/activations)',
  '/dapp/payouts': 'SKY LINE — Payouts & On-Chain Settlement (/dapp/payouts)',
  '/dapp/profile': 'SKY LINE — Profile & Account Security (/dapp/profile)',
};

export default function App() {
  const [route, setRoute] = useState<PrototypeRoute>(() =>
    resolveRoute(window.location.pathname)
  );
  const [offersInitialTab, setOffersInitialTab] = useState<OffersTabKey>(() =>
    resolveOffersTab(window.location.search)
  );

  useEffect(() => {
    const normalized = resolveRoute(window.location.pathname);
    if (window.location.pathname !== normalized) {
      window.history.replaceState({}, '', normalized + window.location.search);
    }
    document.title = ROUTE_TITLES[normalized];

    const onPopState = () => {
      const next = resolveRoute(window.location.pathname);
      setRoute(next);
      setOffersInitialTab(resolveOffersTab(window.location.search));
      document.title = ROUTE_TITLES[next];
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = (next: PrototypeRoute, search = '') => {
    const targetUrl = `${next}${search}`;
    if (`${window.location.pathname}${window.location.search}` !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(next);
    document.title = ROUTE_TITLES[next];
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleOpenOffers = (tab: OffersTabKey = 'reels') => {
    setOffersInitialTab(tab);
    navigateTo('/offers', tab === 'offers' ? '?tab=offers' : '');
  };

  const handleNavKey = (key: string) => {
    if (key === 'Offers') {
      handleOpenOffers('reels');
      return;
    }
    if (key === 'Profile') navigateTo('/dapp/profile');
    if (key === 'Payouts') navigateTo('/dapp/payouts');
    if (key === 'Activations') navigateTo('/dapp/activations');
    if (key === 'Income') navigateTo('/dapp/income');
    if (key === 'Team') navigateTo('/dapp/team');
    if (key === 'Dashboard') navigateTo('/');
  };

  if (route === '/offers')
    return <OffersHubPage onNavigate={handleNavKey} initialTab={offersInitialTab} />;
  if (route === '/dapp/profile') return <ProfilePage onNavigate={handleNavKey} />;
  if (route === '/dapp/payouts') return <PayoutsPage onNavigate={handleNavKey} />;
  if (route === '/dapp/activations') return <ActivationsPage onNavigate={handleNavKey} />;
  if (route === '/dapp/income') return <IncomePage onNavigate={handleNavKey} />;
  if (route === '/dapp/team') return <TeamPage onNavigate={handleNavKey} />;
  if (route === '/prototype-v5') return <DashboardPrototypeV5 />;
  if (route === '/prototype-v4') return <DashboardPrototypeV4 />;
  if (route === '/prototype-v3') return <DashboardPrototypeV3 />;
  if (route === '/prototype-v2') return <DashboardPrototypeV2 />;
  return (
    <DashboardPrototype onNavigate={handleNavKey} onOpenOffers={handleOpenOffers} />
  );
}
