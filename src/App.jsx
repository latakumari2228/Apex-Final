// The whole site. Each address shows one page from src/pages/.
// Pages load on their own (lazy), so a visitor only downloads the page they open.
import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { PAGES } from './config/pages.js';

const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const PagesThatSellPage = lazy(() => import('./pages/PagesThatSellPage.jsx'));
const OnboardingPage = lazy(() => import('./pages/OnboardingPage.jsx'));

// Sets the browser tab title, search description and robots tag for each page.
function PageMeta({ page, children }) {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = page.title;
    const set = (name, content) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!content) { if (el) el.remove(); return; }
      if (!el) { el = document.createElement('meta'); el.name = name; document.head.appendChild(el); }
      el.content = content;
    };
    set('description', page.description);
    set('robots', page.noindex ? 'noindex' : '');
    window.scrollTo(0, 0);
  }, [page, pathname]);
  return children;
}

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/" element={<PageMeta page={PAGES.home}><HomePage /></PageMeta>} />
        <Route path="/pages-that-sell" element={<PageMeta page={PAGES.pagesThatSell}><PagesThatSellPage /></PageMeta>} />
        <Route path="/onboarding" element={<PageMeta page={PAGES.onboarding}><OnboardingPage /></PageMeta>} />
        {/* Any other address (including the old /hook-house/) goes to the home page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}
