<script setup lang="ts">
import { Check, ChevronDown, Globe, Menu, X } from 'lucide-vue-next';

const { locale, locales, t } = useI18n();
const switchLocalePath = useSwitchLocalePath();
const route = useRoute();

const mobileMenuOpen = ref(false);
const langMenuOpen = ref(false);
const langMenuRef = ref<HTMLElement | null>(null);

interface LocaleEntry {
  code: string;
  name?: string;
}

const availableLocales = computed<LocaleEntry[]>(() =>
  (locales.value as Array<string | LocaleEntry>).map((entry) =>
    typeof entry === 'string' ? { code: entry, name: entry.toUpperCase() } : entry,
  ),
);

const currentLocaleName = computed(() => {
  const active = availableLocales.value.find((item) => item.code === locale.value);
  return active?.name || locale.value.toUpperCase();
});

function closeAllMenus() {
  mobileMenuOpen.value = false;
  langMenuOpen.value = false;
}

function handleDocumentClick(event: MouseEvent) {
  if (langMenuRef.value && !langMenuRef.value.contains(event.target as Node)) {
    langMenuOpen.value = false;
  }
}

function handleKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    langMenuOpen.value = false;
    mobileMenuOpen.value = false;
  }
}

watch(
  () => route.fullPath,
  () => {
    closeAllMenus();
  },
);

onMounted(() => {
  document.addEventListener('click', handleDocumentClick);
  window.addEventListener('keydown', handleKeydown);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleDocumentClick);
  window.removeEventListener('keydown', handleKeydown);
});
</script>

<template>
<div ref="langMenuRef" class="relative">
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-lg border border-[#D4D3CC] bg-white px-3.5 py-2 text-xs font-semibold text-[#111113] transition-colors duration-150 hover:border-[#111113] hover:bg-[#F2F1EC] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            :aria-expanded="langMenuOpen"
            aria-haspopup="listbox"
            :aria-label="t('nav.languageSelector')"
            @click="langMenuOpen = !langMenuOpen"
          >
            <Globe class="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
            <span>{{ currentLocaleName }}</span>
            <ChevronDown
              class="h-3.5 w-3.5 text-[#52525B] transition-transform duration-150"
              :class="langMenuOpen ? 'rotate-180' : ''"
              aria-hidden="true"
            />
          </button>

          <div
            v-if="langMenuOpen"
            role="listbox"
            :aria-label="t('nav.languageSelector')"
            class="absolute right-0 mt-2 w-40 overflow-hidden rounded-xl border border-[#E4E3DD] bg-white py-1 shadow-lg"
          >
            <NuxtLink
              v-for="loc in availableLocales"
              :key="loc.code"
              :to="switchLocalePath(loc.code as 'en' | 'es' | 'zh')"
              role="option"
              :aria-selected="loc.code === locale"
              class="flex items-center justify-between px-3.5 py-2.5 text-xs font-medium transition-colors duration-150 hover:bg-[#FAF9F6]"
              :class="loc.code === locale ? 'text-[#1D4ED8] font-semibold bg-[#FAF9F6]' : 'text-[#111113]'"
              @click="langMenuOpen = false"
            >
              <span>{{ loc.name || loc.code.toUpperCase() }}</span>
              <Check v-if="loc.code === locale" class="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
            </NuxtLink>
          </div>
        </div>
</template>
