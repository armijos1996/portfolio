<script setup>
import { profile, typewriterRoles } from '@/data/portfolio.js'
import { useTypewriter } from '@/composables/useTypewriter.js'
import BaseButton from '@/components/ui/BaseButton.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const { displayed } = useTypewriter(typewriterRoles)
</script>

<template>
  <section id="hero" class="section hero">
    <div class="container hero__grid">

      <!-- Avatar -->
      <div class="hero__avatar" aria-hidden="true">
        <div class="avatar-card">
          <img src="/avatar3.jpg" :alt="profile.fullName" class="avatar-img" />
          <div class="avatar-overlay"></div>

          <!-- Badge disponible -->
          <div class="avatar-badge">
            <span class="badge-dot"></span>
            ⚡ Disponible
          </div>

          <!-- Stats flotantes -->
          <div class="avatar-stat avatar-stat--top">
            <span class="stat-number">4+</span>
            <span class="stat-label">Años exp.</span>
          </div>
          <div class="avatar-stat avatar-stat--bottom">
            <span class="stat-number">200+</span>
            <span class="stat-label">Procesos ETL</span>
          </div>
        </div>

        <!-- Stat externo -->
        <div class="hero__stat-pill">
          <span class="stat-pill-number">40%</span>
          <span class="stat-pill-text">reducción tiempo de análisis</span>
        </div>
      </div>

      <!-- Content -->
      <div class="hero__content">
        <p class="hero__greeting">
          Hola soy
          <span class="hero__name-highlight">{{ profile.fullName }}</span>
        </p>

        <p class="hero__subtitle">Un ingeniero de datos</p>

        <h1 class="hero__title">
          Convierte datos en decisiones que
          <span class="hero__underline">generen valor</span>
        </h1>

        <p class="hero__phrase">{{ profile.phrase }}</p>

        <!-- Typewriter -->
        <div class="hero__typewriter" aria-live="polite">
          {{ displayed }}<span class="cursor" aria-hidden="true" />
        </div>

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

/* ── Avatar Card ── */
.hero__avatar {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.2rem;
}

.avatar-card {
  position: relative;
  width: 360px;
  height: 460px;
  border-radius: 24px;
  overflow: hidden;
  border: 1px solid rgba(124, 58, 237, 0.3);
  box-shadow:
    0 0 0 1px rgba(124, 58, 237, 0.1),
    0 20px 60px rgba(0, 0, 0, 0.5),
    0 0 80px rgba(124, 58, 237, 0.15);
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

.avatar-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    transparent 50%,
    rgba(10, 8, 20, 0.7) 100%
  );
  pointer-events: none;
}

/* Badge disponible */
.avatar-badge {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(10, 8, 20, 0.85);
  border: 1px solid rgba(124, 58, 237, 0.5);
  backdrop-filter: blur(10px);
  border-radius: 999px;
  padding: 0.4rem 1rem;
  font-size: 0.78rem;
  font-weight: 600;
  color: #fff;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 0.4rem;
}

.badge-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 6px #22c55e;
  animation: pulse-dot 2s infinite;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; transform: scale(1); }
  50%       { opacity: 0.6; transform: scale(1.3); }
}

/* Stats flotantes sobre la card */
.avatar-stat {
  position: absolute;
  background: rgba(10, 8, 20, 0.85);
  border: 1px solid rgba(124, 58, 237, 0.4);
  backdrop-filter: blur(10px);
  border-radius: 14px;
  padding: 0.5rem 0.9rem;
  text-align: center;
  min-width: 72px;
}

.avatar-stat--top {
  top: 16px;
  right: -18px;
}

.avatar-stat--bottom {
  top: 90px;
  right: -22px;
}

.stat-number {
  display: block;
  font-size: 1.1rem;
  font-weight: 800;
  color: var(--color-purple-light);
  line-height: 1;
}

.stat-label {
  display: block;
  font-size: 0.65rem;
  color: var(--color-text-muted);
  margin-top: 2px;
}

/* Pill externo */
.hero__stat-pill {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: var(--color-purple-dim, rgba(124,58,237,0.1));
  border: 1px solid rgba(124, 58, 237, 0.3);
  border-radius: 999px;
  padding: 0.5rem 1.2rem;
}

.stat-pill-number {
  font-size: 1.3rem;
  font-weight: 900;
  color: var(--color-purple-light);
}

.stat-pill-text {
  font-size: 0.78rem;
  color: var(--color-text-muted);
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
  .avatar-card { width: 280px; height: 360px; }
  .avatar-stat--top  { right: -10px; }
  .avatar-stat--bottom { right: -14px; }
}
</style>