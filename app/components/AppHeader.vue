<script setup lang="ts">
import LanguageSwitcher from "./LanguageSwitcher.vue";
const { loggedIn } = useUserSession();
const { t } = useI18n();
</script>

<template>
  <nav>
    <h1 class="mb-8 text-xl font-bold ml-4">
      <NuxtLink to="/" class="link link-hover" active-class="menu-active">Affirm</NuxtLink>
    </h1>
    <ul class="mb-8 menu menu-lg w-full p-0">
      <li>
        <NuxtLink to="/" class="link link-hover" active-class="menu-active">{{ t("nav.home") }}</NuxtLink>
      </li>
      <li>
        <NuxtLink to="/about" class="link link-hover" active-class="menu-active">{{ t("nav.about") }}</NuxtLink>
      </li>
      <li>
        <NuxtLink to="/list" class="link link-hover" active-class="menu-active">{{ t("nav.list") }}</NuxtLink>
      </li>
      <li v-if="loggedIn">
        <NuxtLink to="/me" class="link link-hover" active-class="menu-active">{{ t("nav.me") }}</NuxtLink>
      </li>
      <li v-else>
        <NuxtLink to="/login" class="link link-hover" active-class="menu-active">{{ t("nav.login") }}</NuxtLink>
      </li>
    </ul>
    <LanguageSwitcher />
  </nav>
</template>
