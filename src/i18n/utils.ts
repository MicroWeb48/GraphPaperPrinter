import { ui, defaultLang, showDefaultLang, languages, type Lang } from './ui';
import { PRESETS, type PresetItem } from '../lib/presets';
import { LOCALIZED_PRESETS, SEO_TRANSLATIONS } from './translations';

/**
 * Extracts language code from URL pathname (e.g. /es/grid/... -> 'es')
 */
export function getLangFromUrl(url: URL | string): Lang {
  const pathname = typeof url === 'string' ? url : url.pathname;
  const segments = pathname.split('/').filter(Boolean);
  const potentialLang = segments[0] as Lang;
  if (potentialLang && potentialLang in ui) {
    return potentialLang;
  }
  return defaultLang;
}

/**
 * Strips the language prefix from a pathname (e.g. /es/grid/5mm -> /grid/5mm)
 */
export function stripLangFromPath(pathname: string): string {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length > 0 && segments[0] in ui) {
    segments.shift();
  }
  return '/' + segments.join('/');
}

/**
 * Translation function generator
 */
export function useTranslations(lang: Lang) {
  const currentDict = ui[lang] || ui[defaultLang];
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return (currentDict as Record<string, string>)[key] ?? (ui[defaultLang] as Record<string, string>)[key] ?? key;
  };
}

/**
 * Helper to build translated URL paths
 */
export function useTranslatedPath(lang: Lang) {
  return function translatePath(path: string, targetLang: Lang = lang): string {
    const rawPath = stripLangFromPath(path);
    const normalized = rawPath === '/' ? '' : rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;

    if (!showDefaultLang && targetLang === defaultLang) {
      return normalized === '' ? '/' : normalized;
    }
    return `/${targetLang}${normalized === '' ? '' : normalized}`;
  };
}

export interface HreflangLink {
  lang: string;
  hreflang: string;
  href: string;
}

/**
 * Generates all canonical and alternate hreflang tags for SEO
 */
export function getHreflangLinks(currentUrl: URL | string, baseUrl: string = "https://graph-paper-printer.com"): HreflangLink[] {
  const pathname = typeof currentUrl === 'string' ? currentUrl : currentUrl.pathname;
  const rawPath = stripLangFromPath(pathname);
  const normalized = rawPath === '/' ? '' : rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;

  const links: HreflangLink[] = [];

  // x-default points to default English route
  links.push({
    lang: 'x-default',
    hreflang: 'x-default',
    href: `${baseUrl}${normalized === '' ? '/' : normalized}`
  });

  // Each supported language
  for (const lang of Object.keys(languages) as Lang[]) {
    let href = '';
    if (lang === defaultLang) {
      href = `${baseUrl}${normalized === '' ? '/' : normalized}`;
    } else {
      href = `${baseUrl}/${lang}${normalized === '' ? '/' : normalized}`;
    }

    links.push({
      lang,
      hreflang: lang,
      href
    });
  }

  return links;
}

/**
 * Returns preset item merged with localized translations
 */
export function getLocalizedPreset(slug: string, lang: Lang): PresetItem | undefined {
  const basePreset = PRESETS.find(p => p.slug === slug);
  if (!basePreset) return undefined;

  const loc = LOCALIZED_PRESETS[slug]?.[lang];
  if (!loc) return basePreset;

  return {
    ...basePreset,
    name: loc.name,
    shortName: loc.shortName,
    tagline: loc.tagline,
    description: loc.description,
    features: loc.features,
    useCases: loc.useCases
  };
}

/**
 * Returns localized SEO metadata
 */
export function getLocalizedSeo(lang: Lang) {
  return SEO_TRANSLATIONS[lang] || SEO_TRANSLATIONS[defaultLang];
}
