<script setup lang="ts">
import { ref, onMounted } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useI18n } from '../i18n';

gsap.registerPlugin(ScrollTrigger);

const { t } = useI18n();
const contactRef = ref<HTMLElement | null>(null);
const isSubmitting = ref(false);
const submitSuccess = ref(false);

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/JorgeFernandezRojoAndres', icon: 'github' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/feed/', icon: 'linkedin' },
  { name: 'Email', url: 'mailto:jf_wolf_887@hotmail.com', icon: 'mail' },
];

onMounted(() => {
  if (contactRef.value) {
    gsap.from(contactRef.value.children, {
      scrollTrigger: {
        trigger: contactRef.value,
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

const handleSubmit = async () => {
  isSubmitting.value = true;
  
  // Simulate form submission
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  isSubmitting.value = false;
  submitSuccess.value = true;
  
  // Reset after 3 seconds
  setTimeout(() => {
    submitSuccess.value = false;
  }, 3000);
};
</script>

<template>
  <section id="contact" class="contact">
    <div class="contact-container" ref="contactRef">
      <div class="contact-content">
        <span class="section-label">Contact</span>
        <h2 class="section-title">{{ t.contact.title }}</h2>
        <p class="contact-text">
          {{ t.contact.text }}
        </p>
        
        <div class="social-links">
          <a
            v-for="link in socialLinks"
            :key="link.name"
            :href="link.url"
            target="_blank"
            class="social-link"
          >
            <span v-if="link.icon === 'github'" class="social-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </span>
            <span v-else-if="link.icon === 'linkedin'" class="social-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </span>
            <span v-else-if="link.icon === 'mail'" class="social-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </span>
            <span class="social-name">{{ link.name }}</span>
          </a>
        </div>
      </div>
      
      <form class="contact-form" @submit.prevent="handleSubmit">
        <div class="form-group">
          <label for="name" class="form-label">{{ t.contact.name }}</label>
          <input 
            type="text" 
            id="name" 
            class="form-input" 
            :placeholder="t.contact.namePlaceholder" 
            required 
          />
        </div>
        <div class="form-group">
          <label for="email" class="form-label">{{ t.contact.email }}</label>
          <input 
            type="email" 
            id="email" 
            class="form-input" 
            :placeholder="t.contact.emailPlaceholder" 
            required 
          />
        </div>
        <div class="form-group">
          <label for="message" class="form-label">{{ t.contact.message }}</label>
          <textarea 
            id="message" 
            class="form-input form-textarea" 
            :placeholder="t.contact.messagePlaceholder" 
            rows="5" 
            required
          ></textarea>
        </div>
        <button 
          type="submit" 
          class="btn btn-primary"
          :disabled="isSubmitting"
        >
          <span v-if="isSubmitting" class="spinner"></span>
          <span v-else>{{ t.contact.send }}</span>
        </button>
        
        <div v-if="submitSuccess" class="success-message">
          ✅ {{ t.contact.thankYou }}
        </div>
      </form>
    </div>
  </section>
</template>

<style scoped>
.contact {
  padding: 6rem 2rem;
  background: #09090b;
}

.contact-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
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

.contact-text {
  color: #a1a1aa;
  font-size: 1.05rem;
  line-height: 1.7;
  margin-bottom: 2rem;
}

.social-links {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.social-link {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.5rem;
  background: #18181b;
  border: 1px solid #27272a;
  border-radius: 12px;
  text-decoration: none;
  transition: all 0.3s ease;
}

.social-link:hover {
  border-color: #6366f1;
  transform: translateX(8px);
}

.social-icon {
  color: #6366f1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.social-name {
  color: #e4e4e7;
  font-weight: 500;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  color: #a1a1aa;
  font-size: 0.9rem;
  font-weight: 500;
}

.form-input {
  padding: 1rem;
  background: #18181b;
  border: 1px solid #27272a;
  border-radius: 8px;
  color: #fff;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: #6366f1;
}

.form-input::placeholder {
  color: #52525b;
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  cursor: pointer;
  border: none;
  transition: all 0.3s ease;
  min-height: 52px;
}

.btn-primary {
  background: #6366f1;
  color: #fff;
}

.btn-primary:hover:not(:disabled) {
  background: #4f46e5;
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(99, 102, 241, 0.3);
}

.btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.spinner {
  width: 20px;
  height: 20px;
  border: 2px solid #fff;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.success-message {
  padding: 1rem;
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(34, 197, 94, 0.3);
  border-radius: 8px;
  color: #22c55e;
  text-align: center;
  font-weight: 500;
}

@media (max-width: 768px) {
  .contact-container {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  
  .section-title {
    font-size: 2rem;
  }
}
</style>
