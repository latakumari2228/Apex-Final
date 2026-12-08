// Apex Home page (Annual Report Vol. 07). One component per section, in page order.
import '../styles/home.css';
import '../styles/home.tailwind.css'; // Tailwind comes after the page CSS
import { useEffect } from 'react';
import SvgSprites from '../components/home/SvgSprites.jsx';
import TopBar from '../components/home/TopBar.jsx';
import Hero from '../components/home/Hero.jsx';
import ProofStrip from '../components/home/ProofStrip.jsx';
import Portfolio from '../components/home/Portfolio.jsx';
import SharkTank from '../components/home/SharkTank.jsx';
import CreativeArchive from '../components/home/CreativeArchive.jsx';
import MarketOverview from '../components/home/MarketOverview.jsx';
import WhyApex from '../components/home/WhyApex.jsx';
import Results from '../components/home/Results.jsx';
import Phases from '../components/home/Phases.jsx';
import Process from '../components/home/Process.jsx';
import Questions from '../components/home/Questions.jsx';
import RiskFactors from '../components/home/RiskFactors.jsx';
import FounderLetter from '../components/home/FounderLetter.jsx';
import FinalCta from '../components/home/FinalCta.jsx';
import Footer from '../components/home/Footer.jsx';
import RevenueTracker from '../components/home/RevenueTracker.jsx';
import StickyBar from '../components/home/StickyBar.jsx';
import Toast from '../components/home/Toast.jsx';
import BookingModal from '../components/home/BookingModal.jsx';
import initHome from '../lib/initHome.js';

export default function HomePage() {
  // The page script (animations, story player, pop-ups) starts once everything is on screen.
  useEffect(() => { initHome(); }, []);
  return (
    <>
      <SvgSprites />
      <TopBar />
      <Hero />
      <ProofStrip />
      <Portfolio />
      <SharkTank />
      <CreativeArchive />
      <MarketOverview />
      <WhyApex />
      <Results />
      <Phases />
      <Process />
      <Questions />
      <RiskFactors />
      <FounderLetter />
      <FinalCta />
      <Footer />
      <RevenueTracker />
      <StickyBar />
      <Toast />
      <BookingModal />
    </>
  );
}
