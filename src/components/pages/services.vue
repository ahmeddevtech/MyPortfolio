<script setup lang="ts">
import { ref } from "vue";
import type { service } from "@/assets/types/interfaces";
import { useServicesStore } from "@/stores/servicesStore.ts";
import { useBinaryRain } from "@/composables/useBinaryRain";
import ServiceCard from "@/components/cards/ServiceCard.vue";
import SkillCard from "@/components/cards/SkillCard.vue";

const bgDiv = ref<HTMLElement | null>(null);
const servicesStore = useServicesStore();
const services: Array<service> = servicesStore.services;
const fullSkills = servicesStore.skills;
const skillIcons = servicesStore.skills.map((skill) => skill.icon);
useBinaryRain(bgDiv, {
  color: "#fff",
  bgColor: "0, 0, 0",
  fontSize: 18,
  speedMs: 35,
  density: 0.4,
  svgIcons: skillIcons,
  svgChance: 0.06,
  svgSize: 22,
});
const colors = [
  "rgba(0, 255, 255, 0.25)",
  "rgba(255, 0, 255, 0.25)",
  "rgba(255, 255, 0, 0.25)",
  "rgba(255, 0, 0, 0.25)",
] as const;
</script>

<template>
  <section
    class="bg-gradient-to-t from-mist-800 to-neutral-900 text-white min-h-screen relative flex justify-center items-center"
  >
    <div class="absolute inset-5 z-0">
      <div ref="bgDiv" class="w-full h-full rounded-4xl"></div>
    </div>
    <div
      class="services relative w-full max-w-[1200px] mx-auto z-10 p-10 py-20 pt-32"
    >
      <h1
        class="fade-in text-3xl font-bold mb-10 drop-shadow-md drop-shadow-cyan-500 inline-block hover:drop-shadow-cyan-700 hover:animate-pulse transition-all duration-300 cursor-pointer"
        style="animation-delay: 100ms"
      >
        My Services
      </h1>
      <div class="service-cards max-w-7xl min-h-180 grid grid-cols-3 gap-10">
        <ServiceCard
          v-if="services[0]"
          :serviceName="services[0].serviceName"
          :icon="services[0].icon"
          :description="services[0].description"
          :isAvailable="services[0].isAvailable"
          :color="colors[0]"
          class="fade-in col-span-2"
        />
        <ServiceCard
          v-if="services[1]"
          :serviceName="services[1].serviceName"
          :icon="services[1].icon"
          :description="services[1].description"
          :isAvailable="services[1].isAvailable"
          :color="colors[1]"
          class="fade-in col-span-1"
        />
        <ServiceCard
          v-if="services[2]"
          :serviceName="services[2].serviceName"
          :icon="services[2].icon"
          :description="services[2].description"
          :isAvailable="services[2].isAvailable"
          :color="colors[2]"
          class="fade-in col-span-1"
        />

        <ServiceCard
          v-if="services[3]"
          :serviceName="services[3].serviceName"
          :icon="services[3].icon"
          :description="services[3].description"
          :isAvailable="services[3].isAvailable"
          :color="colors[3]"
          class="fade-in col-span-2"
        />
      </div>
      <div class="mt-20">
        <h2
          class="fade-in text-3xl font-bold mb-10 drop-shadow-md drop-shadow-cyan-500 inline-block hover:drop-shadow-cyan-700 hover:animate-pulse transition-all duration-300 cursor-pointer"
          style="animation-delay: 700ms"
        >
          Skills
        </h2>
        <div
          class="fade-in my-4 mx-auto w-[90%] flex overflow-x-auto py-2 hide-scrollbar edge-blur"
          style="animation-delay: 850ms"
        >
          <div
            class="flex flex-row justify-center items-center gap-4 pr-1 group"
          >
            <SkillCard
              v-for="skill in fullSkills"
              :key="skill.skillName"
              :skillName="skill.skillName"
              :icon="skill.icon"
              class="w-62"
              style="flex: 0 0 auto"
            />
          </div>
          <div class="flex flex-row justify-center items-center gap-4 group">
            <SkillCard
              v-for="skill in fullSkills"
              :key="skill.skillName"
              :skillName="skill.skillName"
              :icon="skill.icon"
              class="w-62"
              style="flex: 0 0 auto"
            />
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
  content: "";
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
