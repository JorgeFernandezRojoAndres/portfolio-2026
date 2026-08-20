<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useI18n } from '../i18n';
import LanguageSwitcher from './LanguageSwitcher.vue';
import CVDownload from './CVDownload.vue';

const { t } = useI18n();
const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);
const activeSection = ref('home');

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
  
  // Update active section based on scroll position
  const sections = ['home', 'projects', 'about', 'github', 'contact'];
  for (const section of sections.reverse()) {
    const element = document.getElementById(section);
    if (element && window.scrollY >= element.offsetTop - 200) {
      activeSection.value = section;
      break;
    }
  }
};

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
  <header :class="['header', { scrolled: isScrolled }]">
    <div class="header-container">
      <a href="#" class="logo" @click.prevent="closeMobileMenu">
        <span class="logo-bracket">&lt;</span>
        <span class="logo-text">Jorge</span>
        <span class="logo-dot">.</span>
        <span class="logo-bracket">/&gt;</span>
      </a>
      
      <nav class="nav">
        <a 
          v-for="link in [
            { href: '#home', key: 'home' },
            { href: '#projects', key: 'projects' },
            { href: '#about', key: 'about' },
            { href: '#github', key: 'github' },
            { href: '#contact', key: 'contact' },
          ]"
          :key="link.key"
          :href="link.href" 
          :class="['nav-link', { active: activeSection === link.key }]"
          @click="closeMobileMenu"
        >
          {{ t.nav[link.key as keyof typeof t.nav] }}
        </a>
      </nav>
      
      <div class="header-actions">
        <LanguageSwitcher />
        <CVDownload />
      </div>
      
      <button 
        class="mobile-menu-btn" 
        @click="toggleMobileMenu"
        aria-label="Toggle menu"
      >
        <span :class="['menu-icon', { open: isMobileMenuOpen }]">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
    </div>
    
    <!-- Mobile Menu -->
    <div :class="['mobile-menu', { open: isMobileMenuOpen }]">
      <nav class="mobile-nav">
        <a 
          v-for="link in [
            { href: '#home', key: 'home' },
            { href: '#projects', key: 'projects' },
            { href: '#about', key: 'about' },
            { href: '#github', key: 'github' },
            { href: '#contact', key: 'contact' },
          ]"
          :key="link.key"
          :href="link.href" 
          class="mobile-nav-link"
          @click="closeMobileMenu"
        >
          {{ t.nav[link.key as keyof typeof t.nav] }}
        </a>
      </nav>
      <div class="mobile-actions">
        <LanguageSwitcher />
        <CVDownload />
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 1rem 2rem;
  transition: all 0.3s ease;
  background: transparent;
}

.header.scrolled {
  background: rgba(9, 9, 11, 0.9);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #27272a;
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-family: 'Monaco', 'Consolas', monospace;
  font-size: 1.5rem;
  font-weight: 700;
  text-decoration: none;
  display: flex;
  align-items: center;
}

.logo-bracket {
  color: #6366f1;
}

.logo-text {
  color: #fff;
}

.logo-dot {
  color: #6366f1;
}

.nav {
  display: flex;
  gap: 2rem;
}

.nav-link {
  color: #a1a1aa;
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  transition: color 0.3s ease;
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: #6366f1;
  transition: width 0.3s ease;
}

.nav-link:hover,
.nav-link.active {
  color: #fff;
}

.nav-link:hover::after,
.nav-link.active::after {
  width: 100%;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
}

.menu-icon {
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 24px;
}

.menu-icon span {
  display: block;
  width: 100%;
  height: 2px;
  background: #fff;
  transition: all 0.3s ease;
}

.menu-icon.open span:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.menu-icon.open span:nth-child(2) {
  opacity: 0;
}

.menu-icon.open span:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

.mobile-menu {
  display: none;
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  bottom: 0;
  background: #09090b;
  padding: 2rem;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s ease;
}

.mobile-menu.open {
  opacity: 1;
  visibility: visible;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.mobile-nav-link {
  color: #e4e4e7;
  text-decoration: none;
  font-size: 1.25rem;
  font-weight: 600;
  padding: 0.5rem 0;
  border-bottom: 1px solid #27272a;
  transition: color 0.3s ease;
}

.mobile-nav-link:hover {
  color: #6366f1;
}

.mobile-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

@media (max-width: 768px) {
  .nav {
    display: none;
  }
  
  .header-actions {
    display: none;
  }
  
  .mobile-menu-btn {
    display: block;
  }
  
  .mobile-menu {
    display: block;
  }
}
</style>
