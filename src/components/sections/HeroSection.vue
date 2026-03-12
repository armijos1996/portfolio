<script setup>
import { profile, typewriterRoles } from '@/data/portfolio.js'
import { useTypewriter } from '@/composables/useTypewriter.js'
import BaseButton from '@/components/ui/BaseButton.vue'

const { displayed } = useTypewriter(typewriterRoles)
</script>

<template>
  <section id="hero" class="section hero">
    <div class="container hero__grid">

      <!-- Avatar -->
      <div class="hero__avatar" aria-hidden="true">
        <div class="avatar-glow">
          <img
            src="/avatar.jpeg"
            :alt="profile.fullName"
            class="avatar-img"
          />
        </div>
      </div>

      <!-- Content -->
      <div class="hero__content">
        <p class="hero__greeting">
          Hola soy
          <span class="hero__name-highlight">{{ profile.fullName }}</span>
        </p>

        <p class="hero__subtitle">Un ingeniero datos</p>

        <h1 class="hero__title">
          Convierte datos en decisiones que <span class="hero__underline"> generen valor</span>
        </h1>

        <p class="hero__phrase">{{ profile.phrase }}</p>

        <!-- Typewriter -->
        <div class="hero__typewriter" aria-live="polite">
           {{ displayed }}<span class="cursor" aria-hidden="true" />
        </div>

        <p class="hero__company">
          Actualmente trabajando en&nbsp;
          <span class="hero__company-name">{{ profile.company }}</span>
        </p>

        <p class="hero__bio">{{ profile.bio }}</p>

        <div class="hero__ctas">
          <BaseButton href="#projects" variant="primary">Ver Proyectos</BaseButton>
          <BaseButton href="#contact"  variant="outline">Contactar</BaseButton>
        </div>
      </div>

    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 6rem;
}

.hero__grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  align-items: center;
  gap: 4rem;
}

/* ── Avatar ── */
.hero__avatar {
  display: flex;
  justify-content: center;
}
.avatar-glow {
  width: 380px;
  height: 380px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(124, 58, 237, 0.4) 0%, transparent 70%);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.avatar-glow::after {
  content: '';
  position: absolute;
  inset: -2px;
  border-radius: 50%;
  border: 2px solid rgba(124, 58, 237, 0.2);
}

.avatar-img {
  width: 110%;
  height: 110%;
  object-fit: cover;       /* recorta sin deformar */
  border-radius: 50%;      /* hace la imagen circular */
  border: 3px solid rgba(124, 58, 237, 0.5);
}
/* ── Text ── */
.hero__greeting {
  font-size: 0.9rem;
  color: var(--color-text-muted);
  margin-bottom: 0.3rem;
}
.hero__name-highlight {
  color: var(--color-purple-light);
  font-weight: 600;
}
.hero__subtitle {
  font-size: 1rem;
  color: var(--color-text-muted);
  margin-bottom: 0.3rem;
}
.hero__title {
  font-size: clamp(2.2rem, 4.5vw, 3.6rem);
  font-weight: 900;
  line-height: 1.1;
  margin-bottom: 0.8rem;
}
.hero__underline {
  color: var(--color-purple-light);
  position: relative;
  display: inline-block;
}
.hero__underline::after {
  content: '';
  position: absolute;
  bottom: 4px;
  left: 0; right: 0;
  height: 2px;
  background: var(--color-purple-light);
  border-radius: 2px;
}
.hero__phrase {
  font-size: 0.9rem;
  font-style: italic;
  color: var(--color-text-muted);
  margin-bottom: 1.5rem;
}

/* Typewriter */
.hero__typewriter {
  font-size: 1.7rem;
  font-weight: 800;
  margin-bottom: 0.6rem;
  display: flex;
  align-items: center;
  min-height: 2.4rem;
}
.cursor {
  display: inline-block;
  width: 3px;
  height: 1.5rem;
  background: var(--color-purple-light);
  margin-left: 3px;
  animation: blink 1s steps(1) infinite;
  vertical-align: middle;
}
@keyframes blink { 0%, 100% { opacity: 1 } 50% { opacity: 0 } }

.hero__company {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  margin-bottom: 1.2rem;
}
.hero__company-name {
  color: var(--color-purple-light);
  font-weight: 600;
}
.hero__bio {
  font-size: 0.95rem;
  color: var(--color-text-muted);
  line-height: 1.8;
  max-width: 500px;
  margin-bottom: 2rem;
}
.hero__ctas {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .hero__grid {
    grid-template-columns: 1fr;
    text-align: center;
  }
  .hero__bio { margin: 0 auto 2rem; }
  .hero__ctas { justify-content: center; }
  .avatar-glow { width: 200px; height: 200px; }
  .avatar-emoji { font-size: 6rem; }
}
</style>
