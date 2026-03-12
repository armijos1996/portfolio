<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { profile } from '@/data/portfolio.js'

const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 20
}

onMounted(() => window.addEventListener('scroll', onScroll))
onUnmounted(() => window.removeEventListener('scroll', onScroll))

const navLinks = [
  { label: 'Home',       href: '#hero'       },
  { label: 'About',      href: '#experience' },
  { label: 'Tech',       href: '#techstack'  },
  { label: 'Proyectos',  href: '#projects'   },
  { label: 'Reseñas',    href: '#reviews'    },
  { label: 'Contacto',   href: '#contact'    },
]
</script>

<template>
  <header class="navbar" :class="{ 'navbar--scrolled': scrolled }">
    <div class="navbar__inner">
      <a href="#hero" class="navbar__logo">{{ profile.firstName }}</a>

      <nav aria-label="Navegación principal">
        <ul class="navbar__links">
          <li v-for="link in navLinks" :key="link.href">
            <a :href="link.href" class="navbar__link">{{ link.label }}</a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 999;
  padding: 1.2rem 5vw;
  transition: background var(--transition-base), border-color var(--transition-base);
  border-bottom: 1px solid transparent;
}
.navbar--scrolled {
  background: rgba(13, 11, 30, 0.9);
  backdrop-filter: blur(14px);
  border-bottom-color: rgba(255, 255, 255, 0.05);
}
.navbar__inner {
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.navbar__logo {
  font-family: var(--font-script);
  font-size: 1.9rem;
  color: var(--color-text);
  line-height: 1;
}
.navbar__links {
  display: flex;
  gap: 2rem;
}
.navbar__link {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text-muted);
  transition: color var(--transition-fast);
}
.navbar__link:hover { color: var(--color-text); }

@media (max-width: 640px) {
  .navbar__links { display: none; }
}
</style>
