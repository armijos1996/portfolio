<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',   // 'primary' | 'outline'
    validator: (v) => ['primary', 'outline'].includes(v),
  },
  href: { type: String, default: null },
  tag:  { type: String, default: 'button' },
})
</script>

<template>
  <component
    :is="href ? 'a' : tag"
    :href="href"
    class="btn"
    :class="`btn--${variant}`"
  >
    <slot />
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.75rem 1.8rem;
  font-family: var(--font-base);
  font-size: 0.9rem;
  font-weight: 600;
  border-radius: var(--radius-sm);
  border: none;
  cursor: pointer;
  text-decoration: none;
  transition: background var(--transition-base), transform var(--transition-fast),
              border-color var(--transition-base);
}
.btn:hover { transform: translateY(-2px); }

/* Primary */
.btn--primary {
  background: var(--color-purple);
  color: #fff;
}
.btn--primary:hover { background: var(--color-purple-light); }

/* Outline */
.btn--outline {
  background: transparent;
  color: var(--color-text);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
.btn--outline:hover { border-color: var(--color-purple-light); }
</style>
