<script setup lang="ts">
  import ProjectCard from '@/components/cards/ProjectCard.vue';
  import { useProjectStore } from '@/stores/projectsStore.ts';
  import Footer from '@/components/layout/Footer.vue';
  const projectStore = useProjectStore();
  let projects = projectStore.projects;
  const stars = Array.from({ length: 100 }, (_, id) => ({
    id,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1,
    opacity: Math.random() * 0.5 + 0.3,
  }));
</script>

<template>
  <section
    class="relative isolate flex min-h-screen w-full flex-col items-center bg-gradient-to-br from-gray-950 via-slate-950 to-blue-950">
    <div
      aria-hidden="true"
      class="fade-in absolute inset-0 z-0 pointer-events-none"
      style="animation-delay: 150ms">
      <span
        v-for="star in stars"
        :key="star.id"
        class="absolute rounded-full bg-white"
        :style="{
          left: star.left,
          top: star.top,
          width: `${star.size}px`,
          height: `${star.size}px`,
          opacity: star.opacity,
        }"></span>
    </div>
    <div
      class="fade-in relative z-10 mx-auto mt-20 grid w-full max-w-[1200px] grid-cols-1 gap-4 px-4 pb-8 sm:mt-28 sm:grid-cols-2 sm:gap-8 sm:px-8 lg:gap-10 lg:px-10"
      style="animation-delay: 100ms">
      <ProjectCard
        v-for="(project, index) in projects"
        :key="project.projectName"
        :project-name="project.projectName"
        :image="project.img"
        :description="project.description"
        :technologies="project.usedLanguages"
        :url="project.projectURL"
        class="fade-in"
        :style="{ animationDelay: `${250 + index * 150}ms` }"></ProjectCard>
    </div>
    <footer
      class="fade-in relative z-50 mt-auto w-full"
      style="animation-delay: 600ms">
      <Footer />
    </footer>
  </section>
</template>

<style scoped>
  .fade-in {
    animation: fade-in 700ms ease-out both;
  }

  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .fade-in {
      animation: none;
    }
  }
</style>
