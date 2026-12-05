import { routing } from '@/i18n/routing';

export const getHomeRoutes = (): string[] => {
  return routing.locales.map((locale) => `/${locale}`);
};

export const getBookRoutes = (path?: string): string[] => {
  return routing.locales.map((locale) => {
    return path ? `/${locale}/books/${path}` : `/${locale}/books`;
  });
};

export const getAwardRoutes = (path?: string): string[] => {
  return routing.locales.map((locale) => {
    return path ? `/${locale}/awards/${path}` : `/${locale}/awards`;
  });
};

export const getMediaContributionRoutes = (path?: string): string[] => {
  return routing.locales.map((locale) => {
    return path ? `/${locale}/media-contributions/${path}` : `/${locale}/media-contributions`;
  });
};

export const getExperienceRoutes = (path?: string): string[] => {
  return routing.locales.map((locale) => {
    return path ? `/${locale}/experiences/${path}` : `/${locale}/experiences`;
  });
};
