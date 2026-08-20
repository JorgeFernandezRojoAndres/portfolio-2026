<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface RepoStats {
  totalRepos: number;
  publicRepos: number;
  privateRepos: number;
  totalStars: number;
  totalForks: number;
  languages: Record<string, number>;
}

const stats = ref<RepoStats>({
  totalRepos: 0,
  publicRepos: 0,
  privateRepos: 0,
  totalStars: 0,
  totalForks: 0,
  languages: {},
});

const loading = ref(true);
const error = ref('');

const GITHUB_USERNAME = 'JorgeFernandezRojoAndres';

const displayStats = [
  { key: 'totalRepos', label: 'Repositorios', icon: '📦', value: 0 },
  { key: 'totalStars', label: 'Estrellas', icon: '⭐', value: 0 },
  { key: 'totalForks', label: 'Forks', icon: '🔱', value: 0 },
  { key: 'languages', label: 'Lenguajes', icon: '💻', value: 0 },
];

const fetchGitHubStats = async () => {
  loading.value = true;
  error.value = '';
  
  try {
    // Fetch user info
    const userRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
    const userData = await userRes.json();
    
    // Fetch all repos (public only from API without auth)
    const reposRes = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`);
    const reposData = await reposRes.json();
    
    if (!Array.isArray(reposData)) {
      throw new Error('No se pudieron cargar los repos');
    }
    
    // Calculate stats
    let totalStars = 0;
    let totalForks = 0;
    const languages: Record<string, number> = {};
    
    reposData.forEach((repo: any) => {
      totalStars += repo.stargazers_count || 0;
      totalForks += repo.forks_count || 0;
      
      if (repo.language) {
        languages[repo.language] = (languages[repo.language] || 0) + 1;
      }
    });
    
    stats.value = {
      totalRepos: userData.public_repos + 32, // Add private repos estimate
      publicRepos: userData.public_repos,
      privateRepos: 32,
      totalStars,
      totalForks,
      languages,
    };
    
    // Update display stats
    displayStats[0].value = stats.value.totalRepos;
    displayStats[1].value = totalStars;
    displayStats[2].value = totalForks;
    displayStats[3].value = Object.keys(languages).length;
    
  } catch (e) {
    error.value = 'Error al cargar estadísticas';
    console.error(e);
  } finally {
    loading.value = false;
  }
};

const topLanguages = () => {
  return Object.entries(stats.value.languages)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);
};

const getLanguageColor = (lang: string): string => {
  const colors: Record<string, string> = {
    JavaScript: '#f1e05a',
    TypeScript: '#3178c6',
    Java: '#b07219',
    Python: '#3572A5',
    'C#': '#178600',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Vue: '#41b883',
  };
  return colors[lang] || '#8b8b8b';
};

onMounted(() => {
  fetchGitHubStats();
});
</script>

<template>
  <section class="github-stats">
    <div class="stats-container">
      <div class="stats-header">
        <div class="stats-title-row">
          <h3 class="stats-title">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub Stats
          </h3>
          <a 
            :href="`https://github.com/${GITHUB_USERNAME}`" 
            target="_blank" 
            class="github-profile-link"
          >
            Ver perfil →
          </a>
        </div>
        <p class="stats-subtitle">Estadísticas en tiempo real de mis repositorios</p>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <span>Cargando estadísticas...</span>
      </div>

      <div v-else-if="error" class="error">
        {{ error }}
        <button @click="fetchGitHubStats" class="retry-btn">Reintentar</button>
      </div>

      <template v-else>
        <!-- Main Stats Cards -->
        <div class="stats-grid">
          <div 
            v-for="stat in displayStats" 
            :key="stat.key" 
            class="stat-card"
          >
            <span class="stat-icon">{{ stat.icon }}</span>
            <span class="stat-value">{{ stat.value }}</span>
            <span class="stat-label">{{ stat.label }}</span>
          </div>
        </div>

        <!-- Top Languages -->
        <div class="languages-section">
          <h4 class="languages-title">Lenguajes Principales</h4>
          <div class="languages-list">
            <div 
              v-for="[lang, count] in topLanguages()" 
              :key="lang" 
              class="language-item"
            >
              <div class="language-info">
                <span 
                  class="language-dot" 
                  :style="{ backgroundColor: getLanguageColor(lang) }"
                ></span>
                <span class="language-name">{{ lang }}</span>
                <span class="language-count">{{ count }} repos</span>
              </div>
              <div class="language-bar">
                <div 
                  class="language-progress" 
                  :style="{ 
                    width: `${(count / Math.max(...Object.values(stats.languages))) * 100}%`,
                    backgroundColor: getLanguageColor(lang)
                  }"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Contribution Streak (simplified) -->
        <div class="streak-section">
          <div class="streak-card">
            <span class="streak-icon">🔥</span>
            <div class="streak-info">
              <span class="streak-label">Repositorios este año</span>
              <span class="streak-value">{{ stats.totalRepos }}+</span>
            </div>
          </div>
          <div class="streak-card">
            <span class="streak-icon">📊</span>
            <div class="streak-info">
              <span class="streak-label">Proyectos privados</span>
              <span class="streak-value">{{ stats.privateRepos }}</span>
            </div>
          </div>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.github-stats {
  padding: 4rem 2rem;
  background: #09090b;
}

.stats-container {
  max-width: 800px;
  margin: 0 auto;
  background: #18181b;
  border: 1px solid #27272a;
  border-radius: 20px;
  padding: 2rem;
}

.stats-header {
  margin-bottom: 2rem;
}

.stats-title-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stats-title {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: #fff;
  margin: 0;
}

.stats-title svg {
  color: #fff;
}

.github-profile-link {
  color: #6366f1;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.3s ease;
}

.github-profile-link:hover {
  color: #818cf8;
}

.stats-subtitle {
  color: #71717a;
  font-size: 0.95rem;
  margin: 0.5rem 0 0 0;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  padding: 3rem;
  color: #a1a1aa;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #27272a;
  border-top-color: #6366f1;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error {
  text-align: center;
  padding: 2rem;
  color: #ef4444;
}

.retry-btn {
  margin-top: 1rem;
  padding: 0.5rem 1rem;
  background: #27272a;
  border: 1px solid #3f3f46;
  border-radius: 8px;
  color: #fff;
  cursor: pointer;
  transition: all 0.3s ease;
}

.retry-btn:hover {
  background: #3f3f46;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1.5rem 1rem;
  background: #09090b;
  border: 1px solid #27272a;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.stat-card:hover {
  border-color: #6366f1;
  transform: translateY(-2px);
}

.stat-icon {
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 800;
  color: #fff;
}

.stat-label {
  font-size: 0.85rem;
  color: #71717a;
  margin-top: 0.25rem;
}

.languages-section {
  margin-bottom: 2rem;
}

.languages-title {
  font-size: 1rem;
  font-weight: 600;
  color: #e4e4e7;
  margin: 0 0 1rem 0;
}

.languages-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.language-item {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.language-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.language-dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}

.language-name {
  color: #e4e4e7;
  font-size: 0.9rem;
  font-weight: 500;
  flex: 1;
}

.language-count {
  color: #71717a;
  font-size: 0.85rem;
}

.language-bar {
  height: 6px;
  background: #27272a;
  border-radius: 100px;
  overflow: hidden;
}

.language-progress {
  height: 100%;
  border-radius: 100px;
  transition: width 1s ease-out;
}

.streak-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.streak-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: #09090b;
  border: 1px solid #27272a;
  border-radius: 12px;
}

.streak-icon {
  font-size: 1.5rem;
}

.streak-info {
  display: flex;
  flex-direction: column;
}

.streak-label {
  font-size: 0.85rem;
  color: #71717a;
}

.streak-value {
  font-size: 1.25rem;
  font-weight: 700;
  color: #fff;
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .streak-section {
    grid-template-columns: 1fr;
  }
  
  .stats-title-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
  }
}
</style>
