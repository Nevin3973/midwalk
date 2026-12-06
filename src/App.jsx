import { useRoute, useSEO } from './routerUtils';
import { HOME_SEO, SEO_PAGES } from './pages/seoPagesData';
import DedicatedSEOPage from './pages/DedicatedSEOPage';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CustomerLogos from './components/CustomerLogos';
import Services from './components/Services';
import VideoReels from './components/VideoReels';
import CampaignGallery from './components/CampaignGallery';
import NetworkCoverage from './components/NetworkCoverage';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

function HomePage() {
  useSEO(HOME_SEO);

  return (
    <>
      <Hero />
      <CustomerLogos />
      <Services />
      <VideoReels />
      <CampaignGallery />
      <NetworkCoverage />
    </>
  );
}

export default function App() {
  const pathname = useRoute();
  const activePage = SEO_PAGES[pathname];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar currentPath={pathname} />
      <main style={{ flexGrow: 1 }}>
        {activePage ? <DedicatedSEOPage page={activePage} /> : <HomePage />}
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
