import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import WorkPage from './pages/WorkPage';
import ServiceAudit from './pages/ServiceAudit';
import ServiceDev from './pages/ServiceDev';
import ServiceAnalysis from './pages/ServiceAnalysis';
import CasePage from './pages/CasePage';
import CareerPage from './pages/CareerPage';
import { AppStorePage, AppSalesPage, WebSalesPage, HrPage } from './pages/ServicePages';
import StartupsPage from './pages/StartupsPage';
import CoursePage from './pages/CoursePage';
import LegalPage from './pages/LegalPage';
import AboutPage from './pages/AboutPage';
import Seo from './components/Seo';
import CookieConsent from './components/CookieConsent';
import './App.css';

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

function App() {
  return (
    <Router>
      <ScrollManager />
      <Seo />
      <CookieConsent />
      <Routes>
        <Route path="/" element={<AboutPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/services/audit" element={<ServiceAudit />} />
        <Route path="/services/dev" element={<ServiceDev />} />
        <Route path="/services/analysis" element={<ServiceAnalysis />} />
        <Route path="/cases/:id" element={<CasePage />} />
        <Route path="/services/appstore" element={<AppStorePage />} />
        <Route path="/services/app-sales" element={<AppSalesPage />} />
        <Route path="/services/web-sales" element={<WebSalesPage />} />
        <Route path="/services/hr" element={<HrPage />} />
        <Route path="/career" element={<CareerPage />} />
        <Route path="/about" element={<Navigate to="/" replace />} />
        <Route path="/startups" element={<StartupsPage />} />
        <Route path="/course" element={<Navigate to="/#contact" replace />} />
        <Route path="/course/login" element={<Navigate to="/course" replace />} />
        <Route path="/course/dashboard" element={<Navigate to="/course" replace />} />
        <Route path="/admin" element={<Navigate to="/" replace />} />
        <Route path="/privacy" element={<LegalPage section="privacy" />} />
        <Route path="/terms" element={<LegalPage section="terms" />} />
        <Route path="/cookies" element={<LegalPage section="cookies" />} />
        <Route path="/requisites" element={<LegalPage section="requisites" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
