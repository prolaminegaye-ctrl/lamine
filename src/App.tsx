import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileTabBar from '@/components/layout/MobileTabBar';
import ScrollAssist from '@/components/layout/ScrollAssist';
import ScrollToTop from '@/components/layout/ScrollToTop';
import Home from '@/pages/Home';
import EspaceCandidat from '@/pages/EspaceCandidat';
import Offres from '@/pages/Offres';
import CreationEntreprise from '@/pages/CreationEntreprise';
import MaturiteProjet from '@/pages/MaturiteProjet';
import BusinessPlan from '@/pages/BusinessPlan';
import EspaceConseiller from '@/pages/EspaceConseiller';
import Paiement from '@/pages/Paiement';
import Login from './pages/Login';
import NotFound from './pages/NotFound';
import Contact from '@/pages/Contact';
import LegalPage from '@/pages/LegalPage';

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <ScrollToTop />
      <ScrollAssist />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/espace-candidat" element={<EspaceCandidat />} />
          <Route path="/offres" element={<Offres />} />
          <Route path="/creation-entreprise" element={<CreationEntreprise />} />
          <Route path="/creation-entreprise/maturite" element={<MaturiteProjet />} />
          <Route path="/creation-entreprise/business-plan" element={<BusinessPlan />} />
          <Route path="/espace-conseiller" element={<EspaceConseiller />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mentions-legales" element={<LegalPage type="mentions" />} />
          <Route path="/confidentialite" element={<LegalPage type="privacy" />} />
          <Route path="/cgu" element={<LegalPage type="terms" />} />
          {/* Zone sensible (paiement) : conservée telle quelle, non liée dans la navigation. */}
          <Route path="/paiement" element={<Paiement />} />
          {/* Anciennes URL du catalogue : redirigées (Login/Paiement pointent encore vers /formations). */}
          <Route path="/formations" element={<Navigate to="/espace-candidat" replace />} />
          <Route path="/formations/:id" element={<Navigate to="/espace-candidat" replace />} />
          <Route path="/bilan-vae" element={<Navigate to="/creation-entreprise" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
      <MobileTabBar />
    </div>
  );
}

export default App;
