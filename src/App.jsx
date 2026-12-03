import React, { useEffect, Suspense, lazy } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Work from './pages/Work';
import { prefetchPortfolio } from './utils/portfolioStore';

const About = lazy(() => import('./pages/About'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const Contact = lazy(() => import('./pages/Contact'));
const Admin = lazy(() => import('./pages/Admin'));
const TermsPage = lazy(() => import('./pages/TermsPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

import WhatsAppButton from './components/WhatsAppButton';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (hash === '#terms' && pathname !== '/terms') {
      navigate('/terms', { replace: true });
      return;
    }

    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      const scrollToElement = (el) => {
        const yOffset = -110; // Clear fixed navbar
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      };

      if (element) {
        scrollToElement(element);
        return;
      }
      
      // Fallback for slower renders
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          scrollToElement(el);
        }
      }, 100);
      return () => clearTimeout(timer);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, navigate]);
  return null;
}

// Separate component that re-runs reveal observer on every route change
function RevealObserver() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Small delay to let React finish rendering the new route's DOM
    const timer = setTimeout(() => {
      const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -60px 0px',
        }
      );

      revealElements.forEach((el) => {
        // Reset elements so they animate in fresh on each navigation
        el.classList.remove('active');
        observer.observe(el);
      });

      return () => observer.disconnect();
    }, 50);

    return () => clearTimeout(timer);
  }, [pathname]);

  return null;
}

export default function App() {
  // Handle static preloader fade-out
  useEffect(() => {
    const timer = setTimeout(() => {
      const preloader = document.getElementById('preloader');
      if (preloader) {
        // Fade out and scale up slightly for a premium exit effect
        preloader.style.opacity = '0';
        preloader.style.transform = 'scale(1.05)';
        preloader.style.pointerEvents = 'none';

        // Unlock scroll and remove from DOM after transition completes
        setTimeout(() => {
          preloader.remove();
          document.body.style.overflow = '';
        }, 600);
      } else {
        document.body.style.overflow = '';
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Background-warm portfolio JSON, R2 TLS preconnect, and top images while user is on landing view
  useEffect(() => {
    let idleId = null;
    let timeoutId = null;

    const warm = () => {
      prefetchPortfolio({ imageLimit: 6 });
    };

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(warm, { timeout: 1200 });
    } else {
      timeoutId = setTimeout(warm, 400);
    }

    return () => {
      if (idleId !== null && typeof window !== 'undefined' && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="relative bg-[#F9F6F0] text-[#393E41] min-h-screen selection:bg-[#B68631] selection:text-[#F9F6F0] overflow-x-clip">

      {/* Subtle Grain Overlay over the whole site */}
      <div className="grain-overlay" aria-hidden="true"></div>

      {/* Floating Header Navbar */}
      <Navbar />

      <main>
        <ScrollToTop />
        <RevealObserver />
        <Suspense fallback={<div className="min-h-screen bg-[#F9F6F0]" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/work" element={<Work />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>

      {/* Structured Footer */}
      <Footer />

      {/* Fixed WhatsApp Floating CTA Button */}
      <WhatsAppButton />

    </div>
  );
}

