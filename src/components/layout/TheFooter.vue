<script setup>
import { profile } from '@/data/portfolio.js'
const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <p>© {{ year }} {{ profile.fullName }}. All rights reserved.</p>
  </footer>
</template>

<style scoped>
.footer {
  padding: 2rem 5vw;
  text-align: center;
  font-size: 0.85rem;
  color: var(--color-text-subtle);
  border-top: 1px solid rgba(255, 255, 255, 0.05);
}
</style>
