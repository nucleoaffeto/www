// Textos do site por idioma. Use: const t = useTranslations(locale); t.nav.home
import { pt, type Dictionary } from './pt.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import { LOCALES, DEFAULT_LOCALE, type Locale } from './routes.ts';

export * from './routes.ts';
export type { Dictionary };

const DICTIONARIES: Record<Locale, Dictionary> = { 'pt-BR': pt, 'en-US': en, 'es-ES': es };

/**
 * Confere, no build, se todos os idiomas têm exatamente as mesmas chaves e listas do mesmo tamanho
 * que o português. Se faltar uma tradução, o build para com a lista do que falta.
 */
function checkDictionaries() {
  const problems: string[] = [];
  const compare = (ref: unknown, other: unknown, path: string, locale: string) => {
    if (typeof ref === 'string') {
      if (typeof other !== 'string') problems.push(`${locale}: "${path}" deveria ser texto`);
      else if (ref.trim() !== '' && other.trim() === '') problems.push(`${locale}: "${path}" está vazio`);
      return;
    }
    if (Array.isArray(ref)) {
      if (!Array.isArray(other) || other.length !== ref.length) {
        problems.push(`${locale}: "${path}" deveria ser uma lista com ${ref.length} itens`);
        return;
      }
      ref.forEach((item, i) => compare(item, other[i], `${path}[${i}]`, locale));
      return;
    }
    if (ref && typeof ref === 'object') {
      if (!other || typeof other !== 'object') {
        problems.push(`${locale}: "${path}" está faltando`);
        return;
      }
      for (const key of Object.keys(ref)) compare((ref as any)[key], (other as any)[key], path ? `${path}.${key}` : key, locale);
      for (const key of Object.keys(other)) if (!(key in ref)) problems.push(`${locale}: "${path ? `${path}.` : ''}${key}" não existe em pt.ts`);
    }
  };
  for (const locale of LOCALES) if (locale !== DEFAULT_LOCALE) compare(pt, DICTIONARIES[locale], '', locale);
  if (problems.length) throw new Error(`Traduções incompletas em src/i18n/:\n  - ${problems.join('\n  - ')}`);
}
checkDictionaries();

export function useTranslations(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

/** Converte Astro.currentLocale (ex.: 'en-US') no idioma do site; qualquer outro valor cai no português. */
export function toLocale(value: string | undefined): Locale {
  return (LOCALES as readonly string[]).includes(value ?? '') ? (value as Locale) : DEFAULT_LOCALE;
}
