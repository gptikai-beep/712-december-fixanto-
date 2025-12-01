import { Routes, Route } from 'react-router-dom';
import Hero from './components/Hero';
import Services from './components/Services';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import Pricing from './components/Pricing';
import Tipy from './components/Tipy';
import TipyPage from './components/TipyPage';
import Contact from './components/Contact';
import LegalInfoPage from './components/LegalInfoPage';
import PrivacyPage from './components/PrivacyPage';
import VopPage from './components/VopPage';
import ReklamaciePage from './components/ReklamaciePage';
import Footer from './components/Footer';

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <HowItWorks />
      <Benefits />
      <Pricing />
      <Tipy />
      <Contact />
      <LegalInfoPage />
      <Footer />
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/tipy" element={<TipyPage />} />
      <Route path="/ochrana-osobnych-udajov" element={<PrivacyPage />} />
      <Route path="/vseobecne-obchodne-podmienky" element={<VopPage />} />
      <Route path="/reklamacny-poriadok" element={<ReklamaciePage />} />
    </Routes>
  );
}

export default App;
