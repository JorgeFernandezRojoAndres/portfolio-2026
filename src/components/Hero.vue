<script setup lang="ts">
import { ref, onMounted } from 'vue';
import gsap from 'gsap';
import { useI18n } from '../i18n';

const { t } = useI18n();

const title = ref<HTMLElement | null>(null);
const subtitle = ref<HTMLElement | null>(null);
const cta = ref<HTMLElement | null>(null);
const animationContainer = ref<HTMLElement | null>(null);

onMounted(() => {
  const tl = gsap.timeline({ delay: 0.3 });
  
  // Animate text elements
  tl.from(title.value, {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
  })
  .from(subtitle.value, {
    y: 40,
    opacity: 0,
    duration: 0.8,
    ease: 'power3.out',
  }, '-=0.5')
  .from(cta.value, {
    y: 30,
    opacity: 0,
    duration: 0.6,
    ease: 'power3.out',
  }, '-=0.4');
  
  // Animate floating elements
  if (animationContainer.value) {
    gsap.from(animationContainer.value, {
      x: 100,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.5,
    });
  }
});
</script>

<template>
  <section id="home" class="hero">
    <div class="hero-bg">
      <div class="hero-gradient"></div>
      <div class="hero-grid"></div>
      <!-- Floating animated elements -->
      <div class="floating-elements">
        <div class="float-element float-2">
          <div class="code-block">
            <span class="code-line">&lt;div&gt;</span>
            <span class="code-line">&nbsp;&nbsp;Hello World</span>
            <span class="code-line">&lt;/div&gt;</span>
          </div>
        </div>
        <div class="float-element float-3">
          <div class="bracket">{ }</div>
        </div>
      </div>
    </div>
    
    <div class="hero-content">
      <div class="hero-left">
        <div class="hero-badge">
          <span class="badge-dot"></span>
          {{ t.hero.available }}
        </div>
        
        <h1 ref="title" class="hero-title">
          <span class="hero-greeting">{{ t.hero.greeting }}</span>
          <span class="hero-name-line">Jorge Andre</span>
          <span class="hero-lastname">Fernandez Rojo</span>
          <span class="hero-role">{{ t.hero.role }}</span>
        </h1>
        
        <p ref="subtitle" class="hero-subtitle">
          {{ t.hero.subtitle }}
        </p>
        
        <div ref="cta" class="hero-cta">
          <a href="#projects" class="btn btn-primary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="3" width="7" height="7"></rect>
              <rect x="14" y="3" width="7" height="7"></rect>
              <rect x="14" y="14" width="7" height="7"></rect>
              <rect x="3" y="14" width="7" height="7"></rect>
            </svg>
            {{ t.hero.viewProjects }}
          </a>
          <a href="#contact" class="btn btn-secondary">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
            </svg>
            {{ t.hero.contact }}
          </a>
        </div>
      </div>
      
      <div ref="animationContainer" class="hero-right">
        <div class="code-visual">
          <div class="code-window main-window">
            <div class="code-dots">
              <span></span><span></span><span></span>
            </div>
            <pre v-pre><code><span class="keyword">const</span> <span class="var">developer</span> = {
  <span class="prop">name</span>: <span class="string">"Jorge Andre"</span>,
  <span class="prop">role</span>: <span class="string">"Software Dev"</span>,
  <span class="prop">skills</span>: [
    <span class="string">"Vue"</span>,
    <span class="string">"TypeScript"</span>,
    <span class="string">"Java"</span>,
    <span class="string">"Python"</span>
  ],
  <span class="prop">passion</span>: <span class="string">"Create"</span>
};</code></pre>
          </div>
          <div class="floating-icon icon-1">🚀</div>
          <div class="floating-icon icon-2">⚡</div>
          <div class="floating-icon icon-3">💻</div>
          <div class="floating-icon icon-4">🎨</div>
          <div class="floating-icon icon-5">☕</div>
        </div>
      </div>
    </div>
    
    <div class="scroll-indicator">
      <span class="scroll-text">{{ t.hero.scrollDown }}</span>
      <div class="scroll-arrow">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M12 5v14M19 12l-7 7-7-7"/>
        </svg>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  padding: 6rem 2rem 2rem;
}

.hero-bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.hero-gradient {
  position: absolute;
  width: 100%;
  height: 100%;
  background: 
    radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99, 102, 241, 0.15), transparent),
    radial-gradient(ellipse 60% 40% at 80% 50%, rgba(139, 92, 246, 0.1), transparent);
}

.hero-grid {
  position: absolute;
  inset: 0;
  background-image: 
    linear-gradient(rgba(99, 102, 241, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(99, 102, 241, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(ellipse 60% 60% at 50% 50%, black, transparent);
}

/* Floating animated elements */
.floating-elements {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.float-element {
  position: absolute;
  opacity: 0.6;
}

.float-2 {
  bottom: 25%;
  left: 8%;
  animation: float 8s ease-in-out infinite 1s;
}

.float-3 {
  top: 40%;
  right: 25%;
  animation: float 7s ease-in-out infinite 0.5s;
}

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(5deg); }
}

.code-block {
  background: rgba(24, 24, 27, 0.8);
  border: 1px solid rgba(99, 102, 241, 0.3);
  border-radius: 8px;
  padding: 1rem;
  font-family: 'Monaco', 'Consolas', monospace;
  font-size: 0.8rem;
}

.code-line {
  display: block;
  color: #a1a1aa;
}

.code-line:first-child {
  color: #6366f1;
}

.bracket {
  font-size: 3rem;
  font-weight: 800;
  color: rgba(99, 102, 241, 0.3);
  font-family: 'Monaco', 'Consolas', monospace;
}

.hero-content {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  z-index: 1;
  position: relative;
}

.hero-left {
  max-width: 600px;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(34, 197, 94, 0.3);
  border-radius: 100px;
  color: #22c55e;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 2rem;
}

.badge-dot {
  width: 8px;
  height: 8px;
  background: #22c55e;
  border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(1.2); }
}

.hero-title {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-bottom: 1.5rem;
}

.hero-greeting {
  font-size: 1.2rem;
  color: #6366f1;
  font-weight: 500;
}

.hero-name-line {
  font-size: 3.5rem;
  font-weight: 800;
  color: #fff;
  line-height: 1.1;
}

.hero-lastname {
  font-size: 3.5rem;
  font-weight: 800;
  line-height: 1.1;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #a855f7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 0.5rem;
}

.hero-role {
  font-size: 1.4rem;
  color: #71717a;
  font-weight: 400;
}

.hero-subtitle {
  font-size: 1.1rem;
  color: #a1a1aa;
  line-height: 1.7;
  margin-bottom: 2rem;
}

.hero-cta {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  border-radius: 100px;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: all 0.3s ease;
  cursor: pointer;
  border: none;
}

.btn-primary {
  background: #6366f1;
  color: #fff;
}

.btn-primary:hover {
  background: #4f46e5;
  transform: translateY(-2px);
  box-shadow: 0 10px 40px rgba(99, 102, 241, 0.4);
}

.btn-secondary {
  background: transparent;
  color: #fff;
  border: 2px solid #3f3f46;
}

.btn-secondary:hover {
  border-color: #6366f1;
  color: #6366f1;
  transform: translateY(-2px);
}

.hero-right {
  display: flex;
  justify-content: center;
  align-items: center;
}

.code-visual {
  position: relative;
  width: 420px;
  height: 350px;
}

/* Main code window */
.main-window {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(2deg);
  animation: floatWindow 5s ease-in-out infinite;
}

@keyframes floatWindow {
  0%, 100% { transform: translate(-50%, -50%) rotate(2deg) translateY(0); }
  50% { transform: translate(-50%, -50%) rotate(-1deg) translateY(-15px); }
}

.code-window {
  background: #18181b;
  border: 1px solid #27272a;
  border-radius: 12px;
  padding: 16px;
  font-family: 'Monaco', 'Consolas', monospace;
  font-size: 0.8rem;
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5), 0 0 100px rgba(99, 102, 241, 0.1);
}

.code-dots {
  display: flex;
  gap: 6px;
  margin-bottom: 12px;
}

.code-dots span {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.code-dots span:nth-child(1) { background: #ef4444; }
.code-dots span:nth-child(2) { background: #f59e0b; }
.code-dots span:nth-child(3) { background: #22c55e; }

pre {
  margin: 0;
  color: #a1a1aa;
  line-height: 1.6;
}

.keyword { color: #c084fc; }
.var { color: #60a5fa; }
.prop { color: #34d399; }
.string { color: #fbbf24; }

/* Floating icons */
.floating-icon {
  position: absolute;
  font-size: 2rem;
  animation: floatIcon 4s ease-in-out infinite;
  filter: drop-shadow(0 0 20px rgba(99, 102, 241, 0.3));
}

.icon-1 {
  top: 20px;
  left: 30px;
  animation-delay: 0s;
}

.icon-2 {
  top: 60px;
  right: 30px;
  animation-delay: 0.8s;
}

.icon-3 {
  bottom: 80px;
  left: 50px;
  animation-delay: 1.6s;
}

.icon-4 {
  bottom: 120px;
  right: 50px;
  animation-delay: 2.4s;
}

.icon-5 {
  top: 150px;
  left: 10px;
  animation-delay: 3.2s;
}

@keyframes floatIcon {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-20px) scale(1.1); }
}

.scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: #52525b;
  animation: bounce 2s ease-in-out infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(10px); }
}

.scroll-text {
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.scroll-arrow {
  animation: arrowBounce 1.5s ease-in-out infinite;
}

@keyframes arrowBounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(5px); }
}

@media (max-width: 900px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2rem;
  }
  
  .hero-left {
    order: 2;
  }
  
  .hero-right {
    order: 1;
  }
  
  .animation-wrapper {
    width: 280px;
    height: 280px;
  }
  
  .hero-name-line,
  .hero-lastname {
    font-size: 2.5rem;
  }
  
  .hero-cta {
    justify-content: center;
  }
  
  .floating-elements {
    display: none;
  }
}

@media (max-width: 480px) {
  .hero-name-line,
  .hero-lastname {
    font-size: 2rem;
  }
  
  .btn {
    width: 100%;
    justify-content: center;
  }
  
  .scroll-indicator {
    display: none;
  }
}
</style>
