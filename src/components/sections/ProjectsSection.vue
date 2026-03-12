<script setup>
import { ref } from 'vue'
import { projects } from '@/data/portfolio.js'

// Carrusel — índice activo por proyecto
const activeSlide = ref(Object.fromEntries(projects.map(p => [p.id, 0])))

function prev(project) {
  const len = project.images?.length ?? 0
  if (len <= 1) return
  activeSlide.value[project.id] = (activeSlide.value[project.id] - 1 + len) % len
}
function next(project) {
  const len = project.images?.length ?? 0
  if (len <= 1) return
  activeSlide.value[project.id] = (activeSlide.value[project.id] + 1) % len
}

// Lightbox
const lightbox = ref({ open: false, src: '' })
function openLightbox(src) { lightbox.value = { open: true, src } }
function closeLightbox()   { lightbox.value.open = false }
</script>

<template>
  <section id="projects" class="section">
    <div class="container">

      <div
        v-for="(project, index) in projects"
        :key="project.id"
        class="project reveal"
      >
        <div class="project__inner" :class="{ 'project__inner--reverse': index % 2 !== 0 }">

          <!-- ── Info ── -->
          <div class="project__info">
            <p class="project__label">{{ project.label }}</p>
            <h3 class="project__title">{{ project.title }}</h3>
            <div class="project__desc">{{ project.desc }}</div>
            <ul class="project__tags">
              <li v-for="tag in project.tags" :key="tag" class="project__tag">{{ tag }}</li>
            </ul>
<!--             <div class="project__links">
              <a :href="project.demoUrl" class="project__link-btn" target="_blank" rel="noopener" aria-label="Demo">🌐</a>
              <a :href="project.repoUrl" class="project__link-btn" target="_blank" rel="noopener" aria-label="GitHub">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                </svg>
              </a>
            </div> -->
          </div>

          <!-- ── Mockup + Carrusel ── -->
          <div class="mockup">
            <div class="mockup__bar" aria-hidden="true">
              <span class="dot dot--red"></span>
              <span class="dot dot--yellow"></span>
              <span class="dot dot--green"></span>
            </div>

            <!-- Con imágenes -->
            <div v-if="project.images?.length" class="carousel">
              <!-- Imagen activa -->
              <div class="carousel__track">
                <img
                  v-for="(img, i) in project.images"
                  :key="img"
                  :src="img"
                  :alt="`${project.title} - imagen ${i + 1}`"
                  class="carousel__img"
                  :class="{ 'carousel__img--active': i === activeSlide[project.id] }"
                  @click="openLightbox(img)"
                />
              </div>

              <!-- Controles (solo si hay más de 1 imagen) -->
              <template v-if="project.images.length > 1">
                <button class="carousel__btn carousel__btn--prev" @click="prev(project)" aria-label="Anterior">‹</button>
                <button class="carousel__btn carousel__btn--next" @click="next(project)" aria-label="Siguiente">›</button>

                <!-- Dots -->
                <div class="carousel__dots">
                  <span
                    v-for="(_, i) in project.images"
                    :key="i"
                    class="carousel__dot"
                    :class="{ 'carousel__dot--active': i === activeSlide[project.id] }"
                    @click="activeSlide[project.id] = i"
                  />
                </div>
              </template>
            </div>

            <!-- Sin imagen — fallback emoji -->
            <div v-else class="mockup__body">
              <span class="mockup__emoji">{{ project.emoji }}</span>
              <span class="mockup__name">{{ project.title }}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>

  <!-- ── Lightbox ── -->
  <Teleport to="body">
    <div v-if="lightbox.open" class="lightbox" @click.self="closeLightbox">
      <button class="lightbox__close" @click="closeLightbox" aria-label="Cerrar">✕</button>
      <img :src="lightbox.src" alt="Imagen ampliada" class="lightbox__img" />
    </div>
  </Teleport>
</template>

<style scoped>
.project { margin-bottom: 5rem; }
.project:last-child { margin-bottom: 0; }

.project__inner {
  display: grid;
  grid-template-columns: 1fr 1.3fr;
  gap: 3rem;
  align-items: center;
}
.project__inner--reverse { grid-template-columns: 1.3fr 1fr; }
.project__inner--reverse .mockup { order: -1; }

/* ── Info ── */
.project__label {
  font-size: 0.78rem; font-weight: 700;
  color: var(--color-purple-light);
  letter-spacing: 0.05em; margin-bottom: 0.5rem;
}
.project__title {
  font-size: clamp(1.3rem, 2.5vw, 1.9rem);
  font-weight: 800; line-height: 1.2; margin-bottom: 1rem;
}
.project__desc {
  background: rgba(20,16,40,0.9);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: var(--radius-md);
  padding: 1.2rem; font-size: 0.9rem;
  color: var(--color-text-muted);
  line-height: 1.8; margin-bottom: 1.2rem;
}
.project__tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.2rem; }
.project__tag {
  font-size: 0.75rem; font-weight: 600;
  padding: 0.3rem 0.8rem;
  border-radius: var(--radius-full);
  background: var(--color-purple-dim);
  border: 1px solid var(--color-purple-border);
  color: var(--color-purple-light);
}
.project__links { display: flex; gap: 0.8rem; }
.project__link-btn {
  width: 40px; height: 40px; border-radius: 50%;
  background: rgba(255,255,255,0.06);
  border: 1px solid rgba(255,255,255,0.1);
  display: flex; align-items: center; justify-content: center;
  font-size: 1.1rem; color: var(--color-text);
  transition: background var(--transition-base), border-color var(--transition-base);
}
.project__link-btn:hover { background: var(--color-purple); border-color: var(--color-purple); }

/* ── Mockup ── */
.mockup {
  background: linear-gradient(135deg, #1a1035, #0d0b1e);
  border: 1px solid rgba(124,58,237,0.25);
  border-radius: var(--radius-lg);
  overflow: hidden;
  min-height: 280px;
  position: relative;
}
.mockup__bar {
  height: 32px;
  background: rgba(255,255,255,0.04);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  display: flex; align-items: center;
  gap: 0.4rem; padding: 0 1rem;
  flex-shrink: 0;
}
.dot { width: 10px; height: 10px; border-radius: 50%; }
.dot--red    { background: #ff5f57; }
.dot--yellow { background: #ffbd2e; }
.dot--green  { background: #28ca41; }

.mockup__body {
  display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  gap: 0.8rem; padding: 3rem 2rem;
  min-height: 248px;
}
.mockup__emoji { font-size: 3.5rem; }
.mockup__name  { font-size: 1rem; font-weight: 700; color: rgba(255,255,255,0.7); text-align: center; }

/* ── Carousel ── */
.carousel {
  position: relative;
  width: 100%;
  overflow: hidden;
}
.carousel__track {
  display: flex;
  width: 100%;
}
.carousel__img {
  width: 100%;
  flex-shrink: 0;
  object-fit: cover;
  object-position: top;
  max-height: 320px;
  cursor: zoom-in;
  display: none;
  transition: transform 0.3s ease;
}
.carousel__img--active { display: block; }
.carousel__img:hover   { transform: scale(1.01); }

/* Nav buttons */
.carousel__btn {
  position: absolute; top: 50%; transform: translateY(-50%);
  background: rgba(13,11,30,0.75);
  border: 1px solid rgba(124,58,237,0.4);
  color: #fff; font-size: 1.5rem;
  width: 36px; height: 36px;
  border-radius: 50%;
  cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  z-index: 10;
  transition: background var(--transition-fast), border-color var(--transition-fast);
}
.carousel__btn:hover { background: var(--color-purple); border-color: var(--color-purple); }
.carousel__btn--prev { left: 8px; }
.carousel__btn--next { right: 8px; }

/* Dots */
.carousel__dots {
  position: absolute; bottom: 8px; left: 50%; transform: translateX(-50%);
  display: flex; gap: 6px;
}
.carousel__dot {
  width: 7px; height: 7px; border-radius: 50%;
  background: rgba(255,255,255,0.25);
  cursor: pointer;
  transition: background var(--transition-fast), transform var(--transition-fast);
}
.carousel__dot--active {
  background: var(--color-purple-light);
  transform: scale(1.3);
}

/* ── Lightbox ── */
.lightbox {
  position: fixed; inset: 0; z-index: 9999;
  background: rgba(0,0,0,0.92);
  backdrop-filter: blur(6px);
  display: flex; align-items: center; justify-content: center;
  padding: 2rem;
  cursor: zoom-out;
}
.lightbox__close {
  position: absolute; top: 1.5rem; right: 1.5rem;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
  color: #fff; font-size: 1.2rem;
  width: 40px; height: 40px; border-radius: 50%;
  cursor: pointer; display: flex;
  align-items: center; justify-content: center;
  transition: background var(--transition-fast);
}
.lightbox__close:hover { background: var(--color-purple); }
.lightbox__img {
  max-width: 90vw; max-height: 88vh;
  object-fit: contain; border-radius: var(--radius-lg);
  box-shadow: 0 40px 100px rgba(0,0,0,0.8);
  cursor: default;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .project__inner,
  .project__inner--reverse { grid-template-columns: 1fr; }
  .project__inner--reverse .mockup { order: unset; }
}
</style>