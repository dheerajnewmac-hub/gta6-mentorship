import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { AppPage, HOME_ROUTE, RESULTS_ROUTE } from '../utils/navigation';
import { PlanId } from '../utils/pricing';

interface HeaderProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage, sectionHash?: string) => void;
  onEnrollClick: (plan?: PlanId) => void;
}

interface NavLinkItem {
  id: string;
  href: string;
  label: string;
  page: AppPage;
  hash?: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'pricing', href: '/#pricing', label: 'Plans', page: 'home', hash: '#pricing' },
  { id: 'proof-vault', href: RESULTS_ROUTE, label: 'Results (8)', page: 'results' },
  { id: 'reviews', href: '/#reviews', label: 'Reviews', page: 'home', hash: '#reviews' },
  { id: 'modules', href: '/#modules', label: 'Modules', page: 'home', hash: '#modules' },
  { id: 'faq', href: '/#faq', label: 'FAQ', page: 'home', hash: '#faq' },
];

export function Header({ currentPage, onNavigate, onEnrollClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    link: NavLinkItem,
  ) => {
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(link.page, link.hash);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#07050F]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href={HOME_ROUTE}
          onClick={(event) => {
            event.preventDefault();
            setMobileMenuOpen(false);
            onNavigate('home');
          }}
          className="shrink-0 whitespace-nowrap font-display text-lg font-extrabold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
        >
          RewardHub <span className="text-amber-400">Pro</span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Text Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => {
            const isResultsActive = currentPage === 'results' && link.page === 'results';
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isResultsActive ? 'page' : undefined}
                onClick={(event) => handleLinkClick(event, link)}
                className={`shrink-0 whitespace-nowrap text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400 ${
                  isResultsActive
                    ? 'text-amber-300 underline decoration-amber-400 underline-offset-8'
                    : 'text-zinc-300 hover:text-white hover:underline hover:decoration-amber-400/70 hover:underline-offset-8'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="hidden shrink-0 items-center md:flex">
          <motion.button
            type="button"
            onClick={() => onEnrollClick('pro')}
            whileHover={{ y: -1, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 440, damping: 24 }}
            className="btn-sheen violet-cta-glow inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
          >
            <span>Enroll Now</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-zinc-200 transition-colors hover:bg-white/10 hover:text-white md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0B0816]/95 backdrop-blur-xl md:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4"
            >
              {NAV_LINKS.map((link) => {
                const isResultsActive = currentPage === 'results' && link.page === 'results';
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    aria-current={isResultsActive ? 'page' : undefined}
                    onClick={(event) => handleLinkClick(event, link)}
                    className={`rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isResultsActive
                        ? 'bg-amber-400/10 text-amber-300'
                        : 'text-zinc-200 hover:bg-white/[0.07] hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onEnrollClick('pro');
                }}
                className="btn-sheen gold-cta-glow mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold"
              >
                <span>Enroll Now</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
