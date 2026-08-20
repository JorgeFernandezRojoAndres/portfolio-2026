<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects, categories, type CategoryId } from '../data/projects';
import { useI18n } from '../i18n';

gsap.registerPlugin(ScrollTrigger);

const { t } = useI18n();
const activeCategory = ref<CategoryId>('all');
const projectsRef = ref<HTMLElement | null>(null);
const showAll = ref(false);
const ITEMS_PER_PAGE = 9;

const filteredProjects = computed(() => {
  if (activeCategory.value === 'all') {
    return projects;
  }
  return projects.filter(p => p.category === activeCategory.value);
});

const featuredProjects = computed(() => {
  return filteredProjects.value.filter(p => p.featured);
});

const otherProjects = computed(() => {
  const others = filteredProjects.value.filter(p => !p.featured);
  return showAll.value ? others : others.slice(0, ITEMS_PER_PAGE);
});

const hasMoreProjects = computed(() => {
  const others = filteredProjects.value.filter(p => !p.featured);
  return others.length > ITEMS_PER_PAGE;
});

const showMoreProjects = () => {
  showAll.value = true;
};

onMounted(() => {
  if (projectsRef.value) {
    gsap.from(projectsRef.value.children, {
      scrollTrigger: {
        trigger: projectsRef.value,
        start: 'top 80%',
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    });
  }
});

const setCategory = (category: CategoryId) => {
  activeCategory.value = category;
};

const getCategoryLabel = (categoryId: string): string => {
  const key = categoryId as keyof typeof t.value.projects;
  return t.value.projects[key] || categoryId;
};
</script>

<template>
  <section id="projects" class="projects">
    <div class="projects-container">
      <div class="section-header">
        <span class="section-label">Portfolio</span>
        <h2 class="section-title">{{ t.projects.title }}</h2>
        <p class="section-subtitle">
          {{ t.projects.subtitle }}
        </p>
      </div>

      <div class="filters">
        <button
          v-for="category in categories"
          :key="category.id"
          :class="['filter-btn', { active: activeCategory === category.id }]"
          @click="setCategory(category.id)"
        >
          {{ getCategoryLabel(category.id) }}
        </button>
      </div>

      <div ref="projectsRef" class="projects-grid">
        <!-- Featured Projects -->
        <article
          v-for="project in featuredProjects"
          :key="project.id"
          :class="['project-card', 'project-featured', `project-${project.category}`]"
        >
          <div class="project-header">
            <div class="project-icon">
              <span v-if="project.category === 'web'">🌐</span>
              <span v-else-if="project.category === 'mobile'">📱</span>
              <span v-else-if="project.category === 'ai'">🤖</span>
              <span v-else-if="project.category === 'tool'">🛠️</span>
              <span v-else-if="project.category === 'game'">🎮</span>
            </div>
            <div class="project-links">
              <a v-if="project.github" :href="project.github" target="_blank" class="project-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a v-if="project.url" :href="project.url" target="_blank" class="project-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>
          
          <h3 class="project-title">{{ project.title }}</h3>
          <p class="project-description">{{ project.description }}</p>
          
          <div class="project-tags">
            <span v-for="tag in project.tags" :key="tag" class="tag">
              {{ tag }}
            </span>
          </div>
          
          <div class="project-meta">
            <span class="project-language">{{ project.language }}</span>
            <span v-if="project.isPrivate" class="project-badge private">
              🔒 {{ t.projects.private }}
            </span>
            <span v-else class="project-badge public">
              🌐 {{ t.projects.public }}
            </span>
          </div>
        </article>

        <!-- Other Projects -->
        <article
          v-for="project in otherProjects"
          :key="project.id"
          :class="['project-card', `project-${project.category}`]"
        >
          <div class="project-header">
            <div class="project-icon">
              <span v-if="project.category === 'web'">🌐</span>
              <span v-else-if="project.category === 'mobile'">📱</span>
              <span v-else-if="project.category === 'ai'">🤖</span>
              <span v-else-if="project.category === 'tool'">🛠️</span>
              <span v-else-if="project.category === 'game'">🎮</span>
            </div>
            <div class="project-links">
              <a v-if="project.github" :href="project.github" target="_blank" class="project-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
              <a v-if="project.url" :href="project.url" target="_blank" class="project-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                  <polyline points="15 3 21 3 21 9"></polyline>
                  <line x1="10" y1="14" x2="21" y2="3"></line>
                </svg>
              </a>
            </div>
          </div>
          
          <h3 class="project-title">{{ project.title }}</h3>
          <p class="project-description">{{ project.description }}</p>
          
          <div class="project-tags">
            <span v-for="tag in project.tags" :key="tag" class="tag">
              {{ tag }}
            </span>
          </div>
          
          <div class="project-meta">
            <span class="project-language">{{ project.language }}</span>
            <span v-if="project.isPrivate" class="project-badge private">
              🔒 {{ t.projects.private }}
            </span>
            <span v-else class="project-badge public">
              🌐 {{ t.projects.public }}
            </span>
          </div>
        </article>
      </div>
      
      <!-- Show More Button -->
      <div v-if="hasMoreProjects && !showAll" class="show-more-container">
        <button @click="showMoreProjects" class="show-more-btn">
          <span>Ver todos los proyectos ({{ filteredProjects.length }})</span>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.projects {
  padding: 6rem 2rem;
  background: #09090b;
}

.projects-container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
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
  margin: 0.5rem 0;
}

.section-subtitle {
  color: #71717a;
  font-size: 1.1rem;
  max-width: 600px;
  margin: 0 auto;
}

.filters {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-bottom: 3rem;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 0.5rem 1.25rem;
  border-radius: 100px;
  border: 1px solid #27272a;
  background: transparent;
  color: #a1a1aa;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;
}

.filter-btn:hover {
  border-color: #6366f1;
  color: #6366f1;
}

.filter-btn.active {
  background: #6366f1;
  border-color: #6366f1;
  color: #fff;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.show-more-container {
  display: flex;
  justify-content: center;
  margin-top: 3rem;
}

.show-more-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  background: transparent;
  border: 2px solid #6366f1;
  border-radius: 100px;
  color: #6366f1;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.show-more-btn:hover {
  background: #6366f1;
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
}

.show-more-btn svg {
  transition: transform 0.3s ease;
}

.show-more-btn:hover svg {
  transform: translateY(3px);
}

.project-card {
  background: #18181b;
  border: 1px solid #27272a;
  border-radius: 16px;
  padding: 1.5rem;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.project-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, #6366f1, #8b5cf6);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: #3f3f46;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.project-card:hover::before {
  opacity: 1;
}

.project-featured {
  grid-column: span 1;
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.project-icon {
  font-size: 2rem;
  line-height: 1;
}

.project-links {
  display: flex;
  gap: 0.5rem;
}

.project-link {
  color: #71717a;
  transition: color 0.3s ease;
  padding: 0.25rem;
}

.project-link:hover {
  color: #6366f1;
}

.project-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #fff;
  margin: 0 0 0.75rem 0;
}

.project-description {
  color: #a1a1aa;
  font-size: 0.95rem;
  line-height: 1.6;
  margin: 0 0 1rem 0;
}

.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.tag {
  padding: 0.25rem 0.75rem;
  background: #27272a;
  color: #a1a1aa;
  border-radius: 100px;
  font-size: 0.8rem;
  font-weight: 500;
}

.project-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid #27272a;
}

.project-language {
  color: #71717a;
  font-size: 0.85rem;
}

.project-badge {
  padding: 0.25rem 0.75rem;
  border-radius: 100px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.project-badge.private {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

.project-badge.public {
  background: rgba(34, 197, 94, 0.1);
  color: #22c55e;
}

/* Category colors */
.project-web { border-left: 3px solid #6366f1; }
.project-mobile { border-left: 3px solid #06b6d4; }
.project-ai { border-left: 3px solid #8b5cf6; }
.project-tool { border-left: 3px solid #f59e0b; }
.project-game { border-left: 3px solid #10b981; }

@media (max-width: 1200px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
  
  .project-featured {
    grid-column: span 1;
  }
  
  .section-title {
    font-size: 2rem;
  }
}
</style>
