import { useState } from 'react';
import { LoginPage } from './sections/LoginPage';
import { Dashboard } from './sections/Dashboard';
import { HomepageEditor } from './sections/HomepageEditor';
import { SectionPlaceholder } from './sections/SectionPlaceholder';
import { SlideshowPage } from './sections/SlideshowPage';
import { ClientsPage } from './sections/ClientsPage';
import { NewsPage } from './sections/NewsPage';
import { BannerSheet } from './sections/BannerSheet';
import { OurHistorySheet } from './sections/OurHistorySheet';
import { CEOProfileSheet } from './sections/CEOProfileSheet';
import { OurTeamPage } from './sections/OurTeamPage';
import { CityBusPage } from './sections/CityBusPage';
import { TukTukPage } from './sections/TukTukPage';
import { BillboardPage } from './sections/BillboardPage';
import { AdsBoxPage } from './sections/AdsBoxPage';
import { LedPage } from './sections/LedPage';
import { WetMarketPage } from './sections/WetMarketPage';
import { SellingPointsPage } from './sections/SellingPointsPage';
import { CoveragePage } from './sections/CoveragePage';
import { MessageSheet } from './sections/MessageSheet';
import { ContactInfoSheet } from './sections/ContactInfoSheet';
import { LocationSheet } from './sections/LocationSheet';
import { TopNav } from './components/TopNav';
import { Footer } from './components/Footer';
import { ThemeProvider } from './contexts/ThemeContext';
import './i18n';

type Page = 'dashboard' | 'homepage' | 'slideshow' | 'clients' | 'news' | 'about' | 'aboutBanner' | 'ourHistory' | 'ceoProfile' | 'ourTeam' | 'oohMedia' | 'cityBus' | 'tukTuk' | 'billboard' | 'adsBox' | 'led' | 'wetMarket' | 'productPrinting' | 'materialsRenting' | 'premiumItem' | 'mediaPlanning' | 'sellingPoints' | 'coverage' | 'contact' | 'message' | 'contactInfo' | 'location' | 'extraLogo' | 'extraFooter';

type SheetOverlay = 'banner' | 'ourHistory' | 'ceoProfile' | 'message' | 'contactInfo' | 'location' | null;

function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [overlaySheet, setOverlaySheet] = useState<SheetOverlay>(null);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleBackToDashboard = () => {
    setCurrentPage('dashboard');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            onPageChange={setCurrentPage}
            onOpenSheet={(type) => setOverlaySheet(type)}
          />
        );
      case 'homepage':
        return <HomepageEditor onBack={handleBackToDashboard} />;
      case 'slideshow':
        return <SlideshowPage onBack={handleBackToDashboard} />;
      case 'clients':
        return <ClientsPage onBack={handleBackToDashboard} />;
      case 'news':
        return <NewsPage onBack={handleBackToDashboard} />;
      case 'about':
        return <SectionPlaceholder title="About" onBack={handleBackToDashboard} />;
      case 'ourTeam':
        return <OurTeamPage onBack={handleBackToDashboard} />;
      case 'oohMedia':
        return <SectionPlaceholder title="OOH Media" onBack={handleBackToDashboard} />;
      case 'cityBus':
        return <CityBusPage onBack={handleBackToDashboard} />;
      case 'tukTuk':
        return <TukTukPage onBack={handleBackToDashboard} />;
      case 'billboard':
        return <BillboardPage onBack={handleBackToDashboard} />;
      case 'adsBox':
        return <AdsBoxPage onBack={handleBackToDashboard} />;
      case 'led':
        return <LedPage onBack={handleBackToDashboard} />;
      case 'wetMarket':
        return <WetMarketPage onBack={handleBackToDashboard} />;
      case 'productPrinting':
        return <SectionPlaceholder title="Product Printing" onBack={handleBackToDashboard} />;
      case 'materialsRenting':
        return <SectionPlaceholder title="Materials Renting" onBack={handleBackToDashboard} />;
      case 'premiumItem':
        return <SectionPlaceholder title="Premium Item" onBack={handleBackToDashboard} />;
      case 'mediaPlanning':
        return <SectionPlaceholder title="Media Planning" onBack={handleBackToDashboard} />;
      case 'sellingPoints':
        return <SellingPointsPage onBack={handleBackToDashboard} />;
      case 'coverage':
        return <CoveragePage onBack={handleBackToDashboard} />;
      case 'contact':
        return <SectionPlaceholder title="Contact" onBack={handleBackToDashboard} />;
      case 'extraLogo':
        return <SectionPlaceholder title="Logo" onBack={handleBackToDashboard} />;
      case 'extraFooter':
        return <SectionPlaceholder title="Footer" onBack={handleBackToDashboard} />;
      default:
        return <Dashboard onPageChange={setCurrentPage} />;
    }
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'hsl(var(--background))' }}>
      <TopNav onLogout={handleLogout} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer />
      <BannerSheet isOpen={overlaySheet === 'banner'} onClose={() => setOverlaySheet(null)} />
      <OurHistorySheet isOpen={overlaySheet === 'ourHistory'} onClose={() => setOverlaySheet(null)} />
      <CEOProfileSheet isOpen={overlaySheet === 'ceoProfile'} onClose={() => setOverlaySheet(null)} />
      <MessageSheet isOpen={overlaySheet === 'message'} onClose={() => setOverlaySheet(null)} />
      <ContactInfoSheet isOpen={overlaySheet === 'contactInfo'} onClose={() => setOverlaySheet(null)} />
      <LocationSheet isOpen={overlaySheet === 'location'} onClose={() => setOverlaySheet(null)} />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
