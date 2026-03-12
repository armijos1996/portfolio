<script setup>
import { ref, computed } from 'vue'
import { reviews } from '@/data/portfolio.js'

const current = ref(0)
const total = reviews.length

const canPrev = computed(() => current.value > 0)
const canNext = computed(() => current.value < total - 1)

function prev() { if (canPrev.value) current.value-- }
function next() { if (canNext.value) current.value++ }

function goTo(i) { current.value = i }

// Iniciales como fallback si no hay foto
function initials(name) {
  return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase()
}
</script>

<template>
  <section id="reviews" class="section reviews">
    <div class="container">

      <div class="reviews__header">
        <p class="section-label">TESTIMONIOS</p>
        <h2 class="section-heading">Lo que dicen de mí</h2>
      </div>

      <!-- Carrusel -->
      <div class="reviews__stage">

        <!-- Botón izquierda -->
        <button
          class="reviews__nav reviews__nav--prev"
          :class="{ 'reviews__nav--disabled': !canPrev }"
          @click="prev"
          aria-label="Anterior"
        >‹</button>

        <!-- Cards -->
        <div class="reviews__track">
          <div
            v-for="(review, i) in reviews"
            :key="review.id"
            class="review-card"
            :class="{
              'review-card--active':  i === current,
              'review-card--prev':    i === current - 1,
              'review-card--next':    i === current + 1,
              'review-card--hidden':  Math.abs(i - current) > 1,
            }"
          >
            <!-- Comilla decorativa -->
            <div class="review-card__quote" aria-hidden="true">"</div>

            <!-- Estrellas -->
            <div class="review-card__stars" :aria-label="`${review.rating} de 5 estrellas`">
              <span
                v-for="n in 5"
                :key="n"
                class="star"
                :class="{ 'star--filled': n <= review.rating }"
              >★</span>
            </div>

            <!-- Texto -->
            <p class="review-card__text">{{ review.text }}</p>

            <!-- Autor -->
            <div class="review-card__author">
              <!-- Avatar -->
              <div class="review-card__avatar">
                <img
                  v-if="review.avatar"
                  :src="review.avatar"
                  :alt="review.name"
                  class="review-card__img"
                  @error="$event.target.style.display='none'"
                />
 <!--                <span class="review-card__initials">{{ initials(review.name) }}</span> -->
              </div>

              <!-- Info -->
              <div class="review-card__info">
                <strong class="review-card__name">{{ review.name }}</strong>
                <span class="review-card__role">{{ review.role }}</span>
                <span class="review-card__company">{{ review.company }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Botón derecha -->
        <button
          class="reviews__nav reviews__nav--next"
          :class="{ 'reviews__nav--disabled': !canNext }"
          @click="next"
          aria-label="Siguiente"
        >›</button>

      </div>

      <!-- Dots -->
      <div class="reviews__dots">
        <button
          v-for="(_, i) in reviews"
          :key="i"
          class="reviews__dot"
          :class="{ 'reviews__dot--active': i === current }"
          @click="goTo(i)"
          :aria-label="`Ir a reseña ${i + 1}`"
        />
      </div>

      <!-- Contador -->
      <p class="reviews__counter">{{ current + 1 }} / {{ total }}</p>

    </div>
  </section>
</template>

<style scoped>
.reviews {
  background: var(--color-bg);
  overflow: hidden;
}

.reviews__header {
  text-align: center;
  margin-bottom: 3rem;
}
.section-label {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.15em;
  color: var(--color-purple-light);
  margin-bottom: 0.5rem;
}

/* ── Stage ── */
.reviews__stage {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  position: relative;
}

/* ── Nav buttons ── */
.reviews__nav {
  flex-shrink: 0;
  width: 48px; height: 48px;
  border-radius: 50%;
  background: var(--color-bg-card);
  border: 1px solid var(--color-purple-border);
  color: var(--color-text);
  font-size: 1.8rem;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  transition: all var(--transition-base);
  z-index: 10;
}
.reviews__nav:hover:not(.reviews__nav--disabled) {
  background: var(--color-purple);
  border-color: var(--color-purple);
  transform: scale(1.1);
}
.reviews__nav--disabled {
  opacity: 0.25;
  cursor: not-allowed;
}

/* ── Track ── */
.reviews__track {
  flex: 1;
  position: relative;
  height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ── Cards ── */
.review-card {
  position: absolute;
  width: 100%;
  max-width: 680px;
  background: var(--color-bg-card);
  border: 1px solid var(--color-purple-border);
  border-radius: 20px;
  padding: 2.5rem;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Activa */
.review-card--active {
  opacity: 1;
  transform: translateX(0) scale(1);
  z-index: 3;
  border-color: rgba(124, 58, 237, 0.5);
  box-shadow:
    0 0 0 1px rgba(124, 58, 237, 0.15),
    0 30px 80px rgba(0, 0, 0, 0.4),
    0 0 40px rgba(124, 58, 237, 0.15);
}

/* Anterior */
.review-card--prev {
  opacity: 0.3;
  transform: translateX(-85%) scale(0.88);
  z-index: 2;
  pointer-events: none;
}

/* Siguiente */
.review-card--next {
  opacity: 0.3;
  transform: translateX(85%) scale(0.88);
  z-index: 2;
  pointer-events: none;
}

/* Ocultas */
.review-card--hidden {
  opacity: 0;
  transform: translateX(0) scale(0.7);
  z-index: 1;
  pointer-events: none;
}

/* ── Quote ── */
.review-card__quote {
  font-size: 5rem;
  line-height: 0.6;
  color: var(--color-purple-light);
  opacity: 0.4;
  font-family: Georgia, serif;
  margin-bottom: 0.8rem;
  display: block;
}

/* ── Stars ── */
.review-card__stars {
  display: flex;
  gap: 0.2rem;
  margin-bottom: 1.2rem;
}
.star {
  font-size: 1.2rem;
  color: rgba(255, 255, 255, 0.15);
  transition: color var(--transition-fast);
}
.star--filled { color: #f59e0b; }

/* ── Text ── */
.review-card__text {
  font-size: 1rem;
  color: var(--color-text-muted);
  line-height: 1.8;
  margin-bottom: 2rem;
  font-style: italic;
}

/* ── Author ── */
.review-card__author {
  display: flex;
  align-items: center;
  gap: 1rem;
}

/* Avatar */
.review-card__avatar {
  position: relative;
  width: 70px; height: 70px;
  border-radius: 50%;
  flex-shrink: 0;
  background: var(--color-purple-dim);
  border: 2px solid var(--color-purple-border);
  overflow: hidden;
  display: flex; align-items: center; justify-content: center;
}
.review-card__img {
  position: absolute;
  inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  border-radius: 50%;
}
.review-card__initials {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-purple-light);
  z-index: 1;
}

/* Info */
.review-card__info {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}
.review-card__name {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--color-text);
}
.review-card__role {
  font-size: 0.8rem;
  color: var(--color-purple-light);
}
.review-card__company {
  font-size: 0.78rem;
  color: var(--color-text-subtle);
}

/* ── Dots ── */
.reviews__dots {
  display: flex;
  justify-content: center;
  gap: 0.5rem;
  margin-top: 2rem;
}
.reviews__dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.15);
  border: none;
  cursor: pointer;
  transition: all var(--transition-base);
}
.reviews__dot--active {
  background: var(--color-purple-light);
  transform: scale(1.4);
  width: 24px;
  border-radius: 4px;
}

/* Contador */
.reviews__counter {
  text-align: center;
  margin-top: 1rem;
  font-size: 0.8rem;
  color: var(--color-text-subtle);
  font-variant-numeric: tabular-nums;
}

/* ── Responsive ── */
@media (max-width: 640px) {
  .reviews__stage { gap: 0.5rem; }
  .reviews__nav   { width: 36px; height: 36px; font-size: 1.3rem; }
  .review-card    { padding: 1.5rem; }
  .reviews__track { height: 380px; }
  .review-card--prev { transform: translateX(-75%) scale(0.85); }
  .review-card--next { transform: translateX(75%) scale(0.85); }
}
</style>