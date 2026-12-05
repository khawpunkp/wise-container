// src/i18n/useLang.ts
import { messages, type Lang } from '../translations';

const STORAGE_KEY = 'lang';
const lang = ref<Lang>('th');

// Prerendered HTML is Thai; apply the saved language only after hydration (call from onMounted).
export function restoreSavedLang() {
   const saved = localStorage.getItem(STORAGE_KEY);
   if (saved === 'th' || saved === 'en') lang.value = saved;
}

export function useLang() {
   function setLang(next: Lang) {
      lang.value = next;
      localStorage.setItem(STORAGE_KEY, next);
   }
   function t(key: string) {
      return messages[lang.value][key] ?? key;
   }
   return {
      lang: computed(() => lang.value),
      setLang,
      t,
   };
}
