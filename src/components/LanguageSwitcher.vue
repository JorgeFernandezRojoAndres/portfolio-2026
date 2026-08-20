<script setup lang="ts">
import { useI18n } from '../i18n';

const { locale, toggleLocale } = useI18n();
</script>

<template>
  <button 
    class="lang-switcher" 
    @click="toggleLocale" 
    :title="locale === 'es' ? 'Switch to English' : 'Cambiar a Español'"
  >
    <span class="lang-icon">🌐</span>
    <span class="lang-text">{{ locale === 'es' ? 'EN' : 'ES' }}</span>
  </button>
</template>

<style scoped>
.lang-switcher {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.4rem 0.75rem;
  background: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 100px;
  color: #e4e4e7;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.lang-switcher:hover {
  background: #6366f1;
  border-color: #6366f1;
  transform: scale(1.05);
}

.lang-icon {
  font-size: 1rem;
}

.lang-text {
  letter-spacing: 0.05em;
}
</style>
