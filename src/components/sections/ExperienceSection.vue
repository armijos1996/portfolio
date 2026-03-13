<script setup>
import { experiences } from '@/data/portfolio.js'
</script>

<template>
  <section id="experience" class="section">
    <div class="container">
      <h2 class="section-heading">Experiencia Profesional</h2>

      <div class="exp__grid">
        <article
          v-for="exp in experiences"
          :key="exp.id"
          class="exp-card reveal"
        >
          <div class="exp-card__icon" aria-hidden="true">{{ exp.icon }}</div>

          <div class="exp-card__body">
            <h3 class="exp-card__title">{{ exp.title }}</h3>
            <p class="exp-card__meta">{{ exp.company }} · {{ exp.period }}</p>
            <ul class="exp-card__bullets">
              <li
                v-for="(bullet, i) in exp.bullets"
                :key="i"
                v-html="bullet"
              > </li>
            </ul>
            
           <!--  <a :href="exp.url" class="exp-card__link">LEARN MORE →</a> -->
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>

.exp-card__bullets {
  list-style: none;
  padding: 0;
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.exp-card__bullets li {
  font-size: 0.85rem;
  color: var(--color-text-muted);
  line-height: 1.7;
  padding-left: 1rem;
  position: relative;
}

.exp-card__bullets li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--color-purple-light);
  font-weight: 700;
}

/* Para el bold dentro de los bullets */
.exp-card__bullets li :deep(strong) {
  color: var(--color-text);
  font-weight: 600;
}


.exp__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
}

.exp-card {
  background: var(--color-bg-card);
  border: 1px solid var(--color-purple-border);
  border-radius: var(--radius-lg);
  padding: 2rem;
  display: flex;
  gap: 1.2rem;
  align-items: flex-start;
  position: relative;
  overflow: hidden;
  transition: border-color var(--transition-base),
              transform var(--transition-base),
              box-shadow var(--transition-base);
}
.exp-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: var(--radius-lg);
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.06) 0%, transparent 60%);
  pointer-events: none;
}
.exp-card:hover {
  border-color: var(--color-purple-light);
  transform: translateY(-4px);
  box-shadow: var(--shadow-purple);
}

.exp-card__icon {
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  background: var(--color-purple-dim);
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}
.exp-card__title {
  font-size: 1.05rem;
  font-weight: 700;
  margin-bottom: 0.2rem;
}
.exp-card__meta {
  font-size: 0.78rem;
  color: var(--color-purple-light);
  margin-bottom: 0.6rem;
  font-weight: 500;
}
.exp-card__desc {
  font-size: 0.88rem;
  color: var(--color-text-muted);
  line-height: 1.7;
  margin-bottom: 1rem;
}
/* .exp-card__link {
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: var(--color-text);
  transition: color var(--transition-fast);
}
.exp-card__link:hover { color: var(--color-purple-light); } */

@media (max-width: 768px) {
  .exp__grid { grid-template-columns: 1fr; }
}
</style>
