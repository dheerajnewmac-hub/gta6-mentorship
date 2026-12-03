export type AppPage = 'home' | 'results';

export const HOME_ROUTE = '/';
export const RESULTS_ROUTE = '/results';

const RESULTS_ALIASES = new Set(['/results', '/proofs', '/payment-proofs']);
const LEGACY_REVIEWS_ALIASES = new Set(['/reviews', '/student-reviews']);

/**
 * Resolve which top-level page should render from a URL pathname.
 */
export function resolvePageFromPathname(pathname: string): AppPage {
  const normalized = pathname.trim().toLowerCase().replace(/\/+$/, '') || HOME_ROUTE;
  return RESULTS_ALIASES.has(normalized) ? 'results' : 'home';
}

/**
 * Resolve an initial section hash when loading `/` or legacy `/reviews` bookmarks.
 */
export function resolveInitialSectionHash(pathname: string, hash: string): string | null {
  const trimmedHash = hash.trim();
  if (trimmedHash) {
    return trimmedHash;
  }
  const normalized = pathname.trim().toLowerCase().replace(/\/+$/, '') || HOME_ROUTE;
  if (LEGACY_REVIEWS_ALIASES.has(normalized)) {
    return '#reviews';
  }
  return null;
}

/**
 * Build a clean URL path for a given page and optional section hash.
 */
export function getPathForPage(page: AppPage, sectionHash?: string): string {
  const basePath = page === 'results' ? RESULTS_ROUTE : HOME_ROUTE;
  if (!sectionHash || page === 'results') {
    return basePath;
  }
  const cleanHash = sectionHash.trim().replace(/^#+/, '');
  if (!cleanHash) {
    return basePath;
  }
  return `${HOME_ROUTE}#${cleanHash}`;
}

/**
 * Return document metadata tailored to the active page.
 */
export function getPageMetadata(page: AppPage): { title: string } {
  if (page === 'results') {
    return {
      title: 'Verified Student Payment Proofs & Results — RewardHub Pro',
    };
  }
  return {
    title: 'RewardHub Pro — Brand Content Rewards & Viral Automation Mentorship',
  };
}

/**
 * Smoothly scroll to a DOM element matching the provided section hash.
 */
export function scrollToHashTarget(sectionHash: string): boolean {
  if (typeof document === 'undefined') {
    return false;
  }
  const id = sectionHash.trim().replace(/^#+/, '');
  if (!id) {
    return false;
  }
  const element = document.getElementById(id);
  if (!element) {
    return false;
  }
  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return true;
}
