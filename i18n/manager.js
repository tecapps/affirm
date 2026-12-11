import { nextTick } from "vue";

const localeModules = import.meta.glob("./locales/*.json");
let supportedLocalesCache = null;
let _i18n = null;
const loadedLocales = new Set();
const loadingPromises = new Map();

const I18nManager = {
  async setLocale(newLocale) {
    if (!_i18n) throw new Error("I18nManager.setLocale called before init");

    const current = _i18n.global.locale.value;

    await this.loadLocaleMessages(newLocale);

    if (current !== newLocale) {
      _i18n.global.locale.value = newLocale;
    }

    document.documentElement.lang = newLocale;
    localStorage.setItem("user-locale", newLocale);
  },

  async loadLocaleMessages(locale) {
    if (!_i18n) throw new Error("I18nManager.loadLocaleMessages called before init");

    if (loadedLocales.has(locale)) return;
    if (loadingPromises.has(locale)) return loadingPromises.get(locale);

    const key = `./locales/${locale}.json`;
    const loader = localeModules[key];
    if (!loader) throw new Error(`Locale file not found: ${locale}`);

    const p = (async () => {
      const messages = (await loader()).default;
      _i18n.global.setLocaleMessage(locale, messages);
      loadedLocales.add(locale);
      await nextTick();
    })().finally(() => loadingPromises.delete(locale));

    loadingPromises.set(locale, p);
    return p;
  },

  get supportedLocales() {
    return Object.keys(localeModules)
      .map((file) => file.match(/\.\/locales\/([^/]+)\.json$/)?.[1])
      .filter(Boolean);
  },

  isLocaleSupported(locale) {
    const normalized = this.normalizeLocale(locale);
    return !!normalized && this.supportedLocales.includes(normalized);
  },

  resolveLocale(locale) {
    const normalized = this.normalizeLocale(locale);
    if (!normalized) return null;

    if (this.isLocaleSupported(normalized)) return normalized;

    const base = normalized.split("_")[0];
    if (this.isLocaleSupported(base)) return base;

    return null;
  },

  normalizeLocale(locale) {
    if (!locale) return null;

    return locale.toLowerCase().replace("-", "_").replace(/\s+/g, "");
  },
};

export default I18nManager;
