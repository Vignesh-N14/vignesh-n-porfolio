export const PORTFOLIO_LIKE_STORAGE_KEY = 'vignesh-portfolio-liked';

export function resolveStoredLike(savedValue: string | null | undefined): boolean {
  return savedValue === 'true';
}

export function togglePortfolioLike(current: boolean): boolean {
  return !current;
}

export function readStoredPortfolioLike(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  try {
    return resolveStoredLike(window.localStorage.getItem(PORTFOLIO_LIKE_STORAGE_KEY));
  } catch {
    return false;
  }
}

export function writeStoredPortfolioLike(liked: boolean): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    if (liked) {
      window.localStorage.setItem(PORTFOLIO_LIKE_STORAGE_KEY, 'true');
    } else {
      window.localStorage.removeItem(PORTFOLIO_LIKE_STORAGE_KEY);
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
}
