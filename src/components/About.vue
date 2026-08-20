<script setup lang="ts">
import { ref, onMounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '../i18n';

gsap.registerPlugin(ScrollTrigger);

const { t } = useI18n();
const aboutRef = ref<HTMLElement | null>(null);

const skills = [
  { name: 'Java', level: 90 },
  { name: 'JavaScript', level: 85 },
  { name: 'TypeScript', level: 80 },
  { name: 'Python', level: 75 },
  { name: 'C#', level: 70 },
  { name: 'HTML/CSS', level: 90 },
  { name: 'Vue', level: 75 },
  { name: 'Node.js', level: 70 },
];

const tools = [
  'Git', 'GitHub', 'VS Code', 'Android Studio', 
  'PostgreSQL', 'MySQL', 'Docker', 'Firebase'
];

onMounted(() => {
  if (aboutRef.value) {
    gsap.from(aboutRef.value.children, {
      scrollTrigger: {
        trigger: aboutRef.value,
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
    });
  }
});
</script>

<template>
  <section id="about" class="about">
    <div class="about-container" ref="aboutRef">
      <div class="about-content">
        <span class="section-label">About</span>
        <h2 class="section-title">{{ t.about.title }}</h2>
        <p class="about-text">
          {{ t.about.text1 }}
        </p>
        <p class="about-text">
          {{ t.about.text2 }}
        </p>
        
        <div class="about-stats">
          <div class="stat">
            <span class="stat-number">70+</span>
            <span class="stat-label">{{ t.about.projects }}</span>
          </div>
          <div class="stat">
            <span class="stat-number">8+</span>
            <span class="stat-label">{{ t.about.technologies }}</span>
          </div>
          <div class="stat">
            <span class="stat-number">3+</span>
            <span class="stat-label">{{ t.about.experience }}</span>
          </div>
        </div>
      </div>
      
      <div class="about-skills">
        <h3 class="skills-title">{{ t.about.skills }}</h3>
        <div class="skills-list">
          <div v-for="skill in skills" :key="skill.name" class="skill-item">
            <div class="skill-header">
              <span class="skill-name">{{ skill.name }}</span>
              <span class="skill-level">{{ skill.level }}%</span>
            </div>
            <div class="skill-bar">
              <div class="skill-progress" :style="{ width: skill.level + '%' }"></div>
            </div>
          </div>
        </div>
        
        <h3 class="skills-title">{{ t.about.tools }}</h3>
        <div class="tools-list">
          <span v-for="tool in tools" :key="tool" class="tool-tag">
            {{ tool }}
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  padding: 6rem 2rem;
  background: #09090b;
}

.about-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.section-label {
  color: #6366f1;
  font-weight: 600;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.section-title {
  font-size: 2.5rem;
  font-weight: 800;
  color: #fff;
  margin: 0.5rem 0 1.5rem 0;
}

.about-text {
  color: #a1a1aa;
  font-size: 1.05rem;
  line-height: 1.7;
  margin-bottom: 1rem;
}

.about-stats {
  display: flex;
  gap: 3rem;
  margin-top: 2rem;
  padding-top: 2rem;
  border-top: 1px solid #27272a;
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat-number {
  font-size: 2rem;
  font-weight: 800;
  color: #6366f1;
}

.stat-label {
  color: #71717a;
  font-size: 0.9rem;
  margin-top: 0.25rem;
}

.skills-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #fff;
  margin: 0 0 1.5rem 0;
}

.skills-list {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-bottom: 2.5rem;
}

.skill-item {
  width: 100%;
}

.skill-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.skill-name {
  color: #e4e4e7;
  font-size: 0.95rem;
  font-weight: 500;
}

.skill-level {
  color: #71717a;
  font-size: 0.85rem;
}

.skill-bar {
  height: 6px;
  background: #27272a;
  border-radius: 100px;
  overflow: hidden;
}

.skill-progress {
  height: 100%;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  border-radius: 100px;
  transition: width 1s ease-out;
}

.tools-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tool-tag {
  padding: 0.5rem 1rem;
  background: #27272a;
  color: #a1a1aa;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.tool-tag:hover {
  background: #6366f1;
  color: #fff;
}

@media (max-width: 768px) {
  .about-container {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  
  .about-stats {
    gap: 2rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
}
</style>
