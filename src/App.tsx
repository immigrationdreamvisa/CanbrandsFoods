import React, { useState, useEffect } from 'react';
import { PageId, ProductCategory } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ContractManufacturingPage } from './pages/ContractManufacturingPage';
import { ProductDevelopmentPage } from './pages/ProductDevelopmentPage';
import { TurnkeySolutionsPage } from './pages/TurnkeySolutionsPage';
import { ProductCapabilitiesPage } from './pages/ProductCapabilitiesPage';
import { SpecialtyDietsPage } from './pages/SpecialtyDietsPage';
import { QualityCertificationsPage } from './pages/QualityCertificationsPage';
import { ContactPage } from './pages/ContactPage';
import { CareersPage } from './pages/CareersPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [activeProductModal, setActiveProductModal] = useState<ProductCategory | null>(null);
  const [contactPreselectedCategory, setContactPreselectedCategory] = useState<string | undefined>(undefined);
  const [capabilitiesFilter, setCapabilitiesFilter] = useState<string>('all');

  // Handle URL hash changes for deep linking
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').trim();
      if (!hash) {
        setCurrentPage('home');
        return;
      }
      
      const validPages: PageId[] = [
        'home',
        'about',
        'contract-manufacturing',
        'product-development',
        'turnkey-solutions',
        'capabilities',
        'specialty-diets',
        'quality',
        'contact',
        'careers',
        'verify-offer'
      ];

      if (validPages.includes(hash as PageId)) {
        setCurrentPage(hash as PageId);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (page: PageId, categoryId?: string) => {
    setCurrentPage(page);
    window.location.hash = page;
    if (page === 'capabilities' && categoryId) {
      setCapabilitiesFilter(categoryId);
    } else if (page === 'capabilities') {
      setCapabilitiesFilter('all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquireFromProduct = (categoryName: string) => {
    setContactPreselectedCategory(categoryName);
    navigateTo('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#14223B]">
      {/* Universal Top Navigation Header */}
      <Header
        currentPage={currentPage}
        onNavigate={navigateTo}
      />

      {/* Main Content Area: Renders the active page */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={navigateTo}
            onOpenProduct={(product) => setActiveProductModal(product)}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage onNavigate={navigateTo} />
        )}

        {currentPage === 'contract-manufacturing' && (
          <ContractManufacturingPage
            onNavigate={navigateTo}
            onOpenProduct={(product) => setActiveProductModal(product)}
          />
        )}

        {currentPage === 'product-development' && (
          <ProductDevelopmentPage onNavigate={navigateTo} />
        )}

        {currentPage === 'turnkey-solutions' && (
          <TurnkeySolutionsPage onNavigate={navigateTo} />
        )}

        {currentPage === 'capabilities' && (
          <ProductCapabilitiesPage
            onNavigate={navigateTo}
            onOpenProduct={(product) => setActiveProductModal(product)}
            initialFilter={capabilitiesFilter}
          />
        )}

        {currentPage === 'specialty-diets' && (
          <SpecialtyDietsPage onNavigate={navigateTo} />
        )}

        {currentPage === 'quality' && (
          <QualityCertificationsPage onNavigate={navigateTo} />
        )}

        {currentPage === 'contact' && (
          <ContactPage
            onNavigate={navigateTo}
            preselectedCategory={contactPreselectedCategory}
          />
        )}

        {currentPage === 'careers' && (
          <CareersPage onNavigate={navigateTo} initialTab="jobs" />
        )}

        {currentPage === 'verify-offer' && (
          <CareersPage onNavigate={navigateTo} initialTab="verify" />
        )}
      </main>

      {/* Universal Deep Navy Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Interactive Product Specification Modal */}
      <ProductModal
        product={activeProductModal}
        onClose={() => setActiveProductModal(null)}
        onInquire={handleInquireFromProduct}
      />
    </div>
  );
}
