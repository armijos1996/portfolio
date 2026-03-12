<script setup>
import { useReveal } from '@/composables/useReveal.js'

import TheNavbar         from '@/components/layout/TheNavbar.vue'
import TheFooter         from '@/components/layout/TheFooter.vue'
import SectionDivider    from '@/components/ui/SectionDivider.vue'
import HeroSection       from '@/components/sections/HeroSection.vue'
import ExperienceSection from '@/components/sections/ExperienceSection.vue'
import TechStackSection  from '@/components/sections/TechStackSection.vue'
import ProjectsSection   from '@/components/sections/ProjectsSection.vue'
import ContactSection    from '@/components/sections/ContactSection.vue'
import ReviewsSection    from '@/components/sections/ReviewsSection.vue'

useReveal()
</script>

<template>
  <TheNavbar />

  <main>
    <HeroSection />
    <SectionDivider />
    <ExperienceSection />
    <SectionDivider />
    <TechStackSection />
    <SectionDivider />
    <ProjectsSection />
    <SectionDivider />
    <ReviewsSection />
    <ContactSection />
  </main>

  <TheFooter />
</template>
