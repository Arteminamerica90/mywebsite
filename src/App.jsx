import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
// Главная и кейсы нужны сразу: на главной панель кейса встроена в страницу.
import AboutPage from './pages/AboutPage';
import CasePage from './pages/CasePage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Breadcrumbs from './components/Breadcrumbs';
import Seo from './components/Seo';
import CookieConsent from './components/CookieConsent';
import ContactChat from './components/ContactChat';
import AnalyticsEvents from './components/AnalyticsEvents';
import './App.css';

// Остальные страницы грузим отдельными чанками: это убирает из первого
// бандла framer-motion (стартапы), 20 A/B-вариантов и служебные страницы.
const WorkPage = lazy(() => import('./pages/WorkPage'));
const ServicesIndexPage = lazy(() => import('./pages/ServicesIndexPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const ServiceAudit = lazy(() => import('./pages/ServiceAudit'));
const ServiceDev = lazy(() => import('./pages/ServiceDev'));
const ServiceAnalysis = lazy(() => import('./pages/ServiceAnalysis'));
const CareerPage = lazy(() => import('./pages/CareerPage'));
const servicePages = () => import('./pages/ServicePages');
const AppStorePage = lazy(() => servicePages().then((m) => ({ default: m.AppStorePage })));
const AppSalesPage = lazy(() => servicePages().then((m) => ({ default: m.AppSalesPage })));
const WebSalesPage = lazy(() => servicePages().then((m) => ({ default: m.WebSalesPage })));
const HrPage = lazy(() => servicePages().then((m) => ({ default: m.HrPage })));
const StartupsPage = lazy(() => import('./pages/StartupsPage'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const abPages = () => import('./pages/AbPage');
const AbPage = lazy(abPages);
const AbIndex = lazy(() => abPages().then((m) => ({ default: m.AbIndex })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const NO_BREADCRUMBS = new Set([
  '/', '/about', '/login', '/admin',
  '/course', '/course/login', '/course/dashboard', '/ab',
]);

function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    // Обычные внутренние ссылки должны открывать новую страницу с начала.
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return undefined;
    }

    let secondFrame;
    const firstFrame = requestAnimationFrame(() => {
      secondFrame = requestAnimationFrame(() => {
        const id = decodeURIComponent(hash.slice(1));
        document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
    });

    return () => {
      cancelAnimationFrame(firstFrame);
      if (secondFrame) cancelAnimationFrame(secondFrame);
    };
  }, [pathname, hash, key]);

  return null;
}

function SiteChrome() {
  const { pathname } = useLocation();
  const isAbPage = /^\/ab\/\d+$/.test(pathname);
  const showBreadcrumbs = !NO_BREADCRUMBS.has(pathname) && !isAbPage;

  return (
    <>
      <Navbar />
      <div className="site-top-spacer" aria-hidden="true" />
      {showBreadcrumbs && (
        <div className="container site-breadcrumbs">
          <Breadcrumbs />
        </div>
      )}

      <div className="site-content">
        <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
          <Routes>
            <Route path="/" element={<AboutPage />} />
            <Route path="/cases" element={<WorkPage />} />
            <Route path="/work" element={<Navigate to="/cases" replace />} />
            <Route path="/login" element={<Navigate to="/" replace />} />
            <Route path="/services" element={<ServicesIndexPage />} />
            <Route path="/services/audit" element={<ServiceAudit />} />
            <Route path="/services/dev" element={<ServiceDev />} />
            <Route path="/services/analysis" element={<ServiceAnalysis />} />
            <Route path="/cases/:id" element={<CasePage />} />
            <Route path="/services/appstore" element={<AppStorePage />} />
            <Route path="/services/app-sales" element={<AppSalesPage />} />
            <Route path="/services/web-sales" element={<WebSalesPage />} />
            <Route path="/services/hr" element={<HrPage />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/career" element={<CareerPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/startups" element={<StartupsPage />} />
            <Route path="/course" element={<Navigate to="/#contact" replace />} />
            <Route path="/course/login" element={<Navigate to="/course" replace />} />
            <Route path="/course/dashboard" element={<Navigate to="/course" replace />} />
            <Route path="/admin" element={<Navigate to="/" replace />} />
            <Route path="/privacy" element={<LegalPage section="privacy" />} />
            <Route path="/terms" element={<LegalPage section="terms" />} />
            <Route path="/cookies" element={<LegalPage section="cookies" />} />
            <Route path="/requisites" element={<LegalPage section="requisites" />} />
            <Route path="/ab" element={<Navigate to="/" replace />} />
            <Route path="/ab/:variant" element={<AbPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </div>

      <Footer />
      <ContactChat />
    </>
  );
}

function App() {
  return (
    <Router>
      <ScrollManager />
      <Seo />
      <AnalyticsEvents />
      <CookieConsent />
      <SiteChrome />
    </Router>
  );
}

export default App;
