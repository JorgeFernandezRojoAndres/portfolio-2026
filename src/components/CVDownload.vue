<script setup lang="ts">
import { ref } from 'vue';
import { useI18n } from '../i18n';

const { t } = useI18n();
const showMenu = ref(false);

// CV file path - HTML that can be printed as PDF
const CV_PATH = '/cv-jorge-fernandez.html';

const openCV = () => {
  window.open(CV_PATH, '_blank');
  showMenu.value = false;
};

const downloadCV = () => {
  const link = document.createElement('a');
  link.href = CV_PATH;
  link.download = 'CV_Jorge_Fernandez.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showMenu.value = false;
};

const toggleMenu = () => {
  showMenu.value = !showMenu.value;
};

const closeMenu = () => {
  showMenu.value = false;
};
</script>

<template>
  <div class="cv-dropdown" @mouseleave="closeMenu">
    <button class="cv-button" @click="toggleMenu">
      <svg 
        width="18" 
        height="18" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2"
        stroke-linecap="round" 
        stroke-linejoin="round"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
      </svg>
      <span>{{ t.cv.download }}</span>
      <svg 
        width="14" 
        height="14" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        stroke-width="2"
        :class="['chevron', { open: showMenu }]"
      >
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </button>
    
    <div :class="['dropdown-menu', { show: showMenu }]">
      <button class="dropdown-item" @click="openCV">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
          <polyline points="15 3 21 3 21 9"></polyline>
          <line x1="10" y1="14" x2="21" y2="3"></line>
        </svg>
        <span>Abrir en nueva pestaña</span>
      </button>
      <button class="dropdown-item" @click="downloadCV">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        <span>Descargar HTML</span>
      </button>
      <div class="dropdown-hint">
        💡 En el navegador: Ctrl+P → Guardar como PDF
      </div>
    </div>
  </div>
</template>

<style scoped>
.cv-dropdown {
  position: relative;
  display: inline-block;
}

.cv-button {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 1rem;
  background: transparent;
  border: 2px solid #6366f1;
  border-radius: 100px;
  color: #6366f1;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.cv-button:hover {
  background: #6366f1;
  color: #fff;
  transform: translateY(-1px);
  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.3);
}

.chevron {
  transition: transform 0.3s ease;
}

.chevron.open {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  width: 240px;
  background: #18181b;
  border: 1px solid #27272a;
  border-radius: 12px;
  padding: 0.5rem;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.2s ease;
  z-index: 100;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.dropdown-menu.show {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 0.75rem 1rem;
  background: transparent;
  border: none;
  border-radius: 8px;
  color: #e4e4e7;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;
}

.dropdown-item:hover {
  background: #27272a;
  color: #6366f1;
}

.dropdown-item svg {
  flex-shrink: 0;
  color: #71717a;
}

.dropdown-item:hover svg {
  color: #6366f1;
}

.dropdown-hint {
  padding: 0.75rem 1rem;
  font-size: 0.75rem;
  color: #71717a;
  border-top: 1px solid #27272a;
  margin-top: 0.25rem;
}

@media (max-width: 768px) {
  .cv-button span {
    display: none;
  }
  
  .cv-button {
    padding: 0.5rem;
  }
  
  .dropdown-menu {
    right: auto;
    left: 0;
  }
}
</style>
