import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';

const Home = lazy(() => import('../pages/Home'));
const Guide = lazy(() => import('../pages/Guide'));
const Scenarios = lazy(() => import('../pages/Scenarios'));
const Practice = lazy(() => import('../pages/Practice'));
const Resources = lazy(() => import('../pages/Resources'));
const Dashboard = lazy(() => import('../pages/Dashboard'));
const AboutContact = lazy(() => import('../pages/AboutContact'));
const PrintChecklist = lazy(() => import('../pages/PrintChecklist'));
const PrintFullGuide = lazy(() => import('../pages/PrintFullGuide'));
const PrintCertificate = lazy(() => import('../pages/PrintCertificate'));

function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]" role="status">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-sea-600" />
      <span className="sr-only">Loading...</span>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/guide" element={<Guide />} />
        <Route path="/scenarios" element={<Scenarios />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/about" element={<AboutContact />} />
        <Route path="/print/checklist" element={<PrintChecklist />} />
        <Route path="/print/guide" element={<PrintFullGuide />} />
        <Route path="/print/certificate" element={<PrintCertificate />} />
      </Routes>
    </Suspense>
  );
}
