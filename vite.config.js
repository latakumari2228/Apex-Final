import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// One React app. Pages and their addresses are set in src/App.jsx:
//   /                  src/pages/HomePage.jsx
//   /pages-that-sell   src/pages/PagesThatSellPage.jsx
//   /onboarding        src/pages/OnboardingPage.jsx
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // React is shared by every page, so browsers download it once.
        manualChunks: (id) => (/node_modules\/(react|react-dom|react-router|react-router-dom|scheduler|@remix-run)\//.test(id) ? 'react' : undefined),
      },
    },
  },
});
