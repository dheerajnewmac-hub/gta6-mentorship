import { Sparkles } from 'lucide-react';
import { AppPage, RESULTS_ROUTE } from '../utils/navigation';

interface FooterProps {
  currentPage: AppPage;
  onNavigate: (page: AppPage, sectionHash?: string) => void;
}

const FOOTER_LINKS: {
  id: string;
  href: string;
  label: string;
  page: AppPage;
  hash?: string;
}[] = [
  { id: 'pricing', href: '/#pricing', label: 'Plans', page: 'home', hash: '#pricing' },
  { id: 'proof-vault', href: RESULTS_ROUTE, label: 'Results (8)', page: 'results' },
  { id: 'reviews', href: '/#reviews', label: 'Reviews (12)', page: 'home', hash: '#reviews' },
  { id: 'modules', href: '/#modules', label: 'Modules', page: 'home', hash: '#modules' },
  { id: 'faq', href: '/#faq', label: 'FAQ', page: 'home', hash: '#faq' },
];

export function Footer({ currentPage, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.07] bg-[#05030B] pb-24 pt-12 md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 text-white ring-1 ring-white/20">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white">
                RewardHub Pro
              </p>
              <p className="text-xs text-zinc-500">
                India · Pakistan · Global Creators (UPI / USDT TRC-20 / Telegram)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-zinc-400">
            {FOOTER_LINKS.map((link) => {
              const isResultsActive = currentPage === 'results' && link.page === 'results';
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isResultsActive ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(link.page, link.hash);
                  }}
                  className={isResultsActive ? 'text-amber-300' : 'hover:text-white'}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>

        <p className="mt-8 border-t border-white/[0.06] pt-6 text-[11px] leading-relaxed text-zinc-500">
          Disclaimer: Displayed payout screenshots represent real historical
          Content Rewards &amp; verified brand campaign settlements. Individual
          earnings depend on consistent execution, content quality, and
          platform campaign guidelines. Independent creator mentorship platform.
        </p>
      </div>
    </footer>
  );
}
