<script setup lang="ts">
  import { ref } from 'vue';
  import type { service } from '@/assets/types/interfaces';
  import { useServicesStore } from '@/stores/servicesStore.ts';
  import { useBinaryRain } from '@/composables/useBinaryRain';
  import ServiceCard from '@/components/cards/ServiceCard.vue';
  import SkillCard from '@/components/cards/SkillCard.vue';

  const bgDiv = ref<HTMLElement | null>(null);
  const servicesStore = useServicesStore();
  const services: Array<service> = servicesStore.services;
  const fullSkills = servicesStore.skills;
  const skillIcons = servicesStore.skills.map((skill) => skill.icon);
  useBinaryRain(bgDiv, {
    color: '#fff',
    bgColor: '0, 0, 0',
    fontSize: 18,
    speedMs: 35,
    density: 0.4,
    svgIcons: skillIcons,
    svgChance: 0.06,
    svgSize: 22,
  });
  const colors = [
    'rgba(0, 255, 255, 0.25)',
    'rgba(255, 0, 255, 0.25)',
    'rgba(255, 255, 0, 0.25)',
    'rgba(255, 0, 0, 0.25)',
  ] as const;
</script>

<template>
  <section
    class="relative flex min-h-screen items-start justify-center bg-gradient-to-t from-mist-800 to-neutral-900 text-white">
    <div class="absolute inset-5 z-0">
      <div ref="bgDiv" class="h-full w-full rounded-4xl"></div>
    </div>
    <div
      class="services relative z-10 mx-auto w-full max-w-[1200px] px-4 pb-10 pt-20 sm:px-8 sm:pb-16 sm:pt-28 lg:px-10 lg:py-20 lg:pt-32">
      <h1
        class="fade-in mb-5 inline-block cursor-pointer text-xl font-bold drop-shadow-md drop-shadow-cyan-500 transition-all duration-300 hover:animate-pulse hover:drop-shadow-cyan-700 sm:mb-8 sm:text-3xl lg:mb-10"
        style="animation-delay: 100ms">
        My Services
      </h1>
      <div
        class="service-cards grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-10">
        <ServiceCard
          v-if="services[0]"
          :service-name="services[0].serviceName"
          :icon="services[0].icon"
          :description="services[0].description"
          :is-available="services[0].isAvailable"
          :color="colors[0]"
          class="fade-in col-span-1 sm:col-span-2 lg:col-span-2" />
        <ServiceCard
          v-if="services[1]"
          :service-name="services[1].serviceName"
          :icon="services[1].icon"
          :description="services[1].description"
          :is-available="services[1].isAvailable"
          :color="colors[1]"
          class="fade-in col-span-1" />
        <ServiceCard
          v-if="services[2]"
          :service-name="services[2].serviceName"
          :icon="services[2].icon"
          :description="services[2].description"
          :is-available="services[2].isAvailable"
          :color="colors[2]"
          class="fade-in col-span-1" />

        <ServiceCard
          v-if="services[3]"
          :service-name="services[3].serviceName"
          :icon="services[3].icon"
          :description="services[3].description"
          :is-available="services[3].isAvailable"
          :color="colors[3]"
          class="fade-in col-span-1 sm:col-span-2 lg:col-span-2" />
      </div>
      <div class="mt-10 sm:mt-16 lg:mt-20">
        <h2
          class="fade-in mb-5 inline-block cursor-pointer text-xl font-bold drop-shadow-md drop-shadow-cyan-500 transition-all duration-300 hover:animate-pulse hover:drop-shadow-cyan-700 sm:mb-8 sm:text-3xl lg:mb-10"
          style="animation-delay: 700ms">
          Skills
        </h2>
        <div
          class="fade-in edge-blur hide-scrollbar my-4 mx-auto flex w-full touch-pan-x overflow-x-auto py-2 sm:w-[90%]"
          style="animation-delay: 850ms">
          <div
            class="group flex flex-row items-center justify-center gap-3 pr-1 sm:gap-4">
            <SkillCard
              v-for="skill in fullSkills"
              :key="skill.skillName"
              :skill-name="skill.skillName"
              :icon="skill.icon"
              class="w-36 sm:w-50 lg:w-62"
              style="flex: 0 0 auto" />
          </div>
          <div
            class="group flex flex-row items-center justify-center gap-3 sm:gap-4">
            <SkillCard
              v-for="skill in fullSkills"
              :key="skill.skillName"
              :skill-name="skill.skillName"
              :icon="skill.icon"
              class="w-36 sm:w-50 lg:w-62"
              style="flex: 0 0 auto" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
  .fade-in {
    animation: fade-in 700ms ease-out both;
  }

  .service-cards > :nth-child(1) {
    animation-delay: 200ms;
  }

  .service-cards > :nth-child(2) {
    animation-delay: 350ms;
  }

  .service-cards > :nth-child(3) {
    animation-delay: 500ms;
  }

  .service-cards > :nth-child(4) {
    animation-delay: 650ms;
  }

  @keyframes fade-in {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .hide-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }

  .hide-scrollbar::-webkit-scrollbar {
    display: none;
  }

  .edge-blur {
    position: relative;
  }

  .edge-blur::before,
  .edge-blur::after {
    content: '';
    position: absolute;
    inset-block: 0;
    z-index: 1;
    width: 4.5rem;
    pointer-events: none;
    backdrop-filter: blur(6px);
  }

  .edge-blur::before {
    left: 0;
    mask-image: linear-gradient(to right, black, transparent);
  }

  .edge-blur::after {
    right: 0;
    mask-image: linear-gradient(to left, black, transparent);
  }

  .group {
    animation: spin 15s linear infinite;
  }

  @keyframes spin {
    from {
      translate: 0;
    }
    to {
      translate: -100%;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .fade-in {
      animation: none;
    }
  }
</style>
