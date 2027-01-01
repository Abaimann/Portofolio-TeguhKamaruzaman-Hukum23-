import { MotionConfig } from 'framer-motion';
import Preloader from './components/Preloader';
import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import HeroParallax from './components/HeroParallax';
import AboutSection from './components/AboutSection';
import TimelineSection from './components/TimelineSection';
import GlassFolders from './components/GlassFolders';
import ZoomTransition from './components/ZoomTransition';
import PortfolioSection from './components/PortfolioSection';
import FlyThroughGallery from './components/FlyThroughGallery';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <SmoothScroll />
      <Navbar />
      <main>
        <HeroParallax />
        <AboutSection />
        <TimelineSection />
        <GlassFolders />
        <ZoomTransition />
        <PortfolioSection />
        <FlyThroughGallery />
        <ContactSection />
      </main>
      <Footer />
    </MotionConfig>
  );
}
