<script setup>
import { techStack } from '@/data/portfolio.js'

const categories = [
  { label: 'Lenguajes & Frontend', row: techStack.row1 },
  { label: 'Bases de Datos & Cloud', row: techStack.row2 },
  { label: 'Tools & DevOps', row: techStack.row3 },
]
</script>

<template>
  <section id="techstack" class="section techstack">
    <div class="container">
      <h2 class="section-heading">Stack Tecnológico</h2>
      <p class="techstack__sub">
        Tecnologías que uso para convertir datos en decisiones
      </p>

      <div class="techstack__group" v-for="cat in categories" :key="cat.label">
        <p class="techstack__cat-label">{{ cat.label }}</p>
        <div class="techstack__row">
          <div
            v-for="tech in cat.row"
            :key="tech.name"
            class="tech-badge reveal"
          >
            <div class="tech-badge__icon">
              <img :src="tech.icon" :alt="tech.name" />
            </div>
            <span class="tech-badge__label">{{ tech.name }}</span>
          </div>
        </div>
      </div>

      <!-- Orbit graphic -->
      <div class="orbit reveal" aria-hidden="true">
        <div class="orbit__ring orbit__ring--1"></div>
        <div class="orbit__ring orbit__ring--2"></div>
        <div class="orbit__ring orbit__ring--3"></div>
        <div class="orbit__center">⚡</div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.techstack {
  background: var(--color-bg-secondary);
  text-align: center;
}

.techstack__sub {
  font-size: 1rem;
  color: var(--color-text-muted);
  margin-bottom: 3rem;
}

/* ── Category label ── */
.techstack__group {
  margin-bottom: 2.5rem;
}
.techstack__cat-label {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-purple-light);
  margin-bottom: 1rem;
}

/* ── Icon row ── */
.techstack__row {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 1.2rem;
}

/* ── Badge ── */
.tech-badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  cursor: default;
}

.tech-badge__icon {
  width: 58px;
  height: 58px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  transition:
    transform var(--transition-base),
    border-color var(--transition-base),
    box-shadow var(--transition-base),
    background var(--transition-base);
}
.tech-badge__icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: grayscale(20%);
  transition: filter var(--transition-base);
}
.tech-badge:hover .tech-badge__icon {
  transform: translateY(-5px);
  border-color: var(--color-purple-light);
  box-shadow: 0 8px 30px var(--color-purple-glow);
  background: rgba(124, 58, 237, 0.1);
}
.tech-badge:hover .tech-badge__icon img {
  filter: grayscale(0%);
}

.tech-badge__label {
  font-size: 0.72rem;
  color: var(--color-text-muted);
  font-weight: 500;
  transition: color var(--transition-fast);
}
.tech-badge:hover .tech-badge__label {
  color: var(--color-text);
}

/* ── Orbit ── */
.orbit {
  position: relative;
  width: 500px;
  height: 200px;
  margin: 3rem auto 0;
}
.orbit__ring {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  border: 1px solid rgba(124, 58, 237, 0.2);
  border-radius: 50%;
}
.orbit__ring--1 { width: 200px; height: 90px; }
.orbit__ring--2 { width: 340px; height: 130px; }
.orbit__ring--3 { width: 480px; height: 170px; }
.orbit__center {
  position: absolute;
  top: 50%; left: 50%;
  transform: translate(-50%, -50%);
  width: 80px; height: 80px;
  background: radial-gradient(circle at 40% 40%, #9333ea, #4c1d95);
  border-radius: 50%;
  box-shadow: var(--shadow-glow);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
}

@media (max-width: 640px) {
  .orbit { width: 300px; height: 140px; }
  .orbit__ring--1 { width: 140px; height: 60px; }
  .orbit__ring--2 { width: 220px; height: 90px; }
  .orbit__ring--3 { width: 295px; height: 120px; }
  .orbit__center  { width: 60px; height: 60px; font-size: 1.5rem; }
}
</style>