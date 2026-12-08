// Apex client onboarding brief. One component per part of the page.
import '../styles/onboarding.css';
import '../styles/onboarding.tailwind.css'; // Tailwind comes after the page CSS
import { useEffect } from 'react';
import SvgSprites from '../components/onboarding/SvgSprites.jsx';
import Cover from '../components/onboarding/Cover.jsx';
import TopBar from '../components/onboarding/TopBar.jsx';
import Contents from '../components/onboarding/Contents.jsx';
import Stage from '../components/onboarding/Stage.jsx';
import BrandFile from '../components/onboarding/BrandFile.jsx';
import Confetti from '../components/onboarding/Confetti.jsx';
import initOnboarding from '../lib/initOnboarding.js';

export default function OnboardingPage() {
  // The brief (cover, questions, autosave, brand file) starts once everything is on screen.
  useEffect(() => {
    document.body.dataset.view = 'intro';
    initOnboarding();
  }, []);
  return (
    <>
      <SvgSprites />
      <Cover />
      <div className="ws">
        <TopBar />
        <div className="grid">
          <Contents />
          <Stage />
          <BrandFile />
        </div>
      </div>
      <Confetti />
    </>
  );
}
