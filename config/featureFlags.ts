/**
 * Leadoosia Central Feature Flags
 * Controls public visibility of platform modules.
 * Disabled modules are hidden from navigation and guarded against direct URL access.
 */

export interface FeatureFlags {
  /** Kolkata Resale residential property (Core active focus) */
  resaleProperty: boolean;
  /** IVF & Fertility healthcare vertical */
  ivf: boolean;
  /** Specialized B2B and Digital Performance Agency services */
  b2b: boolean;
  /** New Construction / Builder developer projects */
  newProjects: boolean;
  /** International / NRI full-service execution promises (remains soft interest-capture only) */
  intlServices: boolean;
  /** CMS Blog, Case Studies, and Agency Resources */
  resources: boolean;
  /** Pre-launch safety mode: adds noindex meta tags and suppresses unverified public claims */
  publicLaunch: boolean;
}

export const featureFlags: FeatureFlags = {
  resaleProperty: true,
  ivf: false,
  b2b: false,
  newProjects: false,
  intlServices: false,
  resources: false,
  publicLaunch: process.env.NEXT_PUBLIC_LAUNCH === 'true',
};

/**
 * Helper to check if a route path is disabled by feature flags.
 */
export function isRouteDisabled(pathname: string): boolean {
  if (!pathname) return false;

  // IVF routes
  if (!featureFlags.ivf && (pathname.startsWith('/ivf') || pathname === '/partners/ivf')) {
    return true;
  }

  // Builder / New Construction routes
  if (
    !featureFlags.newProjects &&
    (pathname.startsWith('/real-estate/projects') ||
      pathname === '/partner/builder' ||
      pathname === '/partners/builders')
  ) {
    return true;
  }

  // B2B & Agency routes
  if (
    !featureFlags.b2b &&
    (pathname.startsWith('/services') ||
      pathname.startsWith('/campaigns') ||
      pathname.startsWith('/industries') ||
      pathname.startsWith('/business') ||
      pathname === '/growth-audit' ||
      pathname === '/book-a-call' ||
      pathname === '/pricing')
  ) {
    return true;
  }

  // Resources / Blog / Case Studies / Results / Process
  if (
    !featureFlags.resources &&
    (pathname.startsWith('/blog') ||
      pathname.startsWith('/case-studies') ||
      pathname.startsWith('/resources') ||
      pathname === '/results' ||
      pathname === '/process')
  ) {
    return true;
  }

  return false;
}
