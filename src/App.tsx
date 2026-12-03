import { useCallback, useEffect, useRef, useState } from 'react';
import { BlueprintSection } from './components/BlueprintSection';
import { CheckoutModal } from './components/CheckoutModal';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LiveBuyerToast } from './components/LiveBuyerToast';
import { MobileStickyBar } from './components/MobileStickyBar';
import { ModulesSection } from './components/ModulesSection';
import { PricingSection } from './components/PricingSection';
import { ProofLightbox } from './components/ProofLightbox';
import { ProofVault } from './components/ProofVault';
import { StudentReviewsSection } from './components/StudentReviewsSection';
import {
  AppPage,
  getPageMetadata,
  getPathForPage,
  resolveInitialSectionHash,
  resolvePageFromPathname,
  scrollToHashTarget,
} from './utils/navigation';
import { CurrencyCode, PlanId } from './utils/pricing';
import { ProofItem } from './utils/proofFilter';

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(() =>
    typeof window !== 'undefined'
      ? resolvePageFromPathname(window.location.pathname)
      : 'home',
  );
  const [currency, setCurrency] = useState<CurrencyCode>('INR');
  const [selectedProof, setSelectedProof] = useState<ProofItem | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<PlanId>('pro');
  const pendingHashRef = useRef<string | null>(
    typeof window !== 'undefined'
      ? resolveInitialSectionHash(window.location.pathname, window.location.hash)
      : null,
  );

  const openCheckout = (planId: PlanId = 'pro') => {
    setSelectedPlan(planId);
    setCheckoutOpen(true);
  };

  const navigateToPage = useCallback(
    (targetPage: AppPage, sectionHash?: string) => {
      const nextPath = getPathForPage(targetPage, sectionHash);
      if (typeof window !== 'undefined') {
        const currentFullPath = `${window.location.pathname}${window.location.hash}`;
        if (currentFullPath !== nextPath) {
          window.history.pushState({ page: targetPage }, '', nextPath);
        }
      }

      if (targetPage === currentPage) {
        if (sectionHash) {
          scrollToHashTarget(sectionHash);
        } else if (typeof window !== 'undefined') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      pendingHashRef.current = sectionHash ?? null;
      setCurrentPage(targetPage);
    },
    [currentPage],
  );

  useEffect(() => {
    document.title = getPageMetadata(currentPage).title;

    const pendingHash = pendingHashRef.current;
    pendingHashRef.current = null;

    if (pendingHash && currentPage === 'home') {
      const frame = window.requestAnimationFrame(() => {
        scrollToHashTarget(pendingHash);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    return undefined;
  }, [currentPage]);

  useEffect(() => {
    const handlePopState = () => {
      const nextPage = resolvePageFromPathname(window.location.pathname);
      pendingHashRef.current = nextPage === 'home' ? window.location.hash || null : null;
      setCurrentPage(nextPage);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  return (
    <div className="min-h-screen bg-[#07050F] text-white selection:bg-violet-500/40 selection:text-white">
      <Header
        currentPage={currentPage}
        onNavigate={navigateToPage}
        onEnrollClick={openCheckout}
      />

      {currentPage === 'results' ? (
        <main>
          {/* Dedicated 2nd Page: My & My Students' Verified Payment & Analytics Proofs (8) */}
          <ProofVault
            currency={currency}
            onSelectProof={setSelectedProof}
            onBackHome={() => navigateToPage('home')}
            onEnrollClick={openCheckout}
          />
        </main>
      ) : (
        <main>
          {/* 1st: Top Headline + All Mentorship Plans & Full Plan Info Immediately Visible */}
          <PricingSection
            currency={currency}
            onCurrencyChange={setCurrency}
            onSelectPlan={openCheckout}
            onOpenResultsPage={() => navigateToPage('results')}
          />

          {/* 2nd: 12 Student Reviews with Photos & 4.9/5 Mentorship Rating (Back on Main Page) */}
          <StudentReviewsSection onEnrollClick={openCheckout} />

          {/* Additional Details: 8 Course Modules + Free Insta Software + Blueprint + FAQ */}
          <ModulesSection currency={currency} onSelectPlan={openCheckout} />
          <BlueprintSection currency={currency} onEnrollClick={openCheckout} />
          <FaqSection onEnrollClick={openCheckout} />
        </main>
      )}

      <Footer currentPage={currentPage} onNavigate={navigateToPage} />

      <LiveBuyerToast
        currency={currency}
        isPaused={checkoutOpen || selectedProof !== null}
        onSelectPlan={openCheckout}
      />

      <MobileStickyBar currency={currency} onEnrollClick={openCheckout} />

      <ProofLightbox
        item={selectedProof}
        currency={currency}
        onClose={() => setSelectedProof(null)}
        onEnrollClick={openCheckout}
      />

      <CheckoutModal
        isOpen={checkoutOpen}
        initialPlan={selectedPlan}
        currency={currency}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}
