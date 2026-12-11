/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { VellionaProvider, useVelliona } from './context/VellionaContext';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { HotelsPage } from './pages/HotelsPage';
import { HotelDetailPage } from './pages/HotelDetailPage';
import { RestaurantsPage } from './pages/RestaurantsPage';
import { RestaurantDetailPage } from './pages/RestaurantDetailPage';
import { DestinationsPage } from './pages/DestinationsPage';
import { DestinationDetailPage } from './pages/DestinationDetailPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { WhyVellionaPage } from './pages/WhyVellionaPage';
import { PartnersPage } from './pages/PartnersPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { AccountPage } from './pages/AccountPage';
import { AdminPage } from './pages/AdminPage';

const RouteDispatcher: React.FC = () => {
  const { currentPath } = useVelliona();
  const cleanPath = currentPath.replace(/\/+$/, '') || '/';
  const segments = cleanPath.split('/').filter(Boolean);

  if (cleanPath === '/') return <HomePage />;
  if (cleanPath === '/about') return <AboutPage />;

  if (cleanPath === '/hotels') return <HotelsPage />;
  if (segments[0] === 'hotels' && segments[1]) {
    return <HotelDetailPage slug={segments[1]} />;
  }

  if (cleanPath === '/restaurants') return <RestaurantsPage />;
  if (segments[0] === 'restaurants' && segments[1]) {
    return <RestaurantDetailPage slug={segments[1]} />;
  }

  if (cleanPath === '/destinations') return <DestinationsPage />;
  if (segments[0] === 'destinations' && segments[1]) {
    return <DestinationDetailPage slug={segments[1]} />;
  }

  if (cleanPath === '/experiences') return <ExperiencesPage />;
  if (cleanPath === '/why-velliona') return <WhyVellionaPage />;
  if (cleanPath === '/partners') return <PartnersPage />;
  if (cleanPath === '/contact') return <ContactPage />;
  if (cleanPath === '/faq') return <FaqPage />;
  if (cleanPath === '/account') return <AccountPage />;
  if (cleanPath === '/admin') return <AdminPage />;

  return <HomePage />;
};

export default function App() {
  return (
    <ErrorBoundary>
      <VellionaProvider>
        <Layout>
          <RouteDispatcher />
        </Layout>
      </VellionaProvider>
    </ErrorBoundary>
  );
}
