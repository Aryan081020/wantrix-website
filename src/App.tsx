import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ParallaxBackground from './components/ParallaxBackground';
import PageTransition from './components/PageTransition';
import FloatingElements from './components/FloatingElements';
import ChatWidget from './components/ChatWidget';

import Home from './pages/Home';

const ServicesPage = lazy(() => import('./pages/Services'));
const ResultsPage = lazy(() => import('./pages/Results'));
const PricingPage = lazy(() => import('./pages/Pricing'));
const AboutPage = lazy(() => import('./pages/About'));
const ContactPage = lazy(() => import('./pages/Contact'));
const PrivacyPage = lazy(() => import('./pages/Privacy'));
const TermsPage = lazy(() => import('./pages/Terms'));
const CookiesPage = lazy(() => import('./pages/Cookies'));

function App() {
  return (
    <Router>
      <div className="min-h-screen">

        <CustomCursor />
        <ParallaxBackground />
        <FloatingElements />
        <Navbar />

        <PageTransition>
          <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-apple-blue border-t-transparent rounded-full animate-spin"></div>
            </div>
          }>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/cookies" element={<CookiesPage />} />
            </Routes>
          </Suspense>
        </PageTransition>

        <Footer />

        <ChatWidget />

      </div>
    </Router>
  );
}

export default App;