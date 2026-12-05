<script setup lang="ts">
import { ref } from "vue";
import type { service } from "../../assets/types/interfaces.ts";
import ServiceCard from "../cards/ServiceCard.vue";
import { useServicesStore } from "../../stores/servicesStore";
import { useBinaryRain } from "@/composables/useBinaryRain";

const bgDiv = ref<HTMLElement | null>(null);
const servicesStore = useServicesStore();
const services: Array<service> = servicesStore.services;
const skillIcons = servicesStore.skills.map((skill) => skill.icon);
useBinaryRain(bgDiv, {
  color: "#fff",
  bgColor: "0, 0, 0",
  fontSize: 18,
  speedMs: 40,
  density: 0.6,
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
        class="text-3xl font-bold mb-10 drop-shadow-md drop-shadow-cyan-500 inline-block hover:drop-shadow-cyan-700 hover:text-4xl transition-all duration-300"
      >
        My Services
      </h1>
      <div
        class="service-cards max-w-7xl min-h-180 grid grid-flow-col grid-rows-3 gap-10"
      >
        <ServiceCard
          v-if="services[0]"
          :serviceName="services[0].serviceName"
          :icon="services[0].icon"
          :description="services[0].description"
          :isAvailable="services[0].isAvailable"
          :color="colors[0]"
          class="row-span-2 col-span-1"
        />
        <ServiceCard
          v-if="services[1]"
          :serviceName="services[1].serviceName"
          :icon="services[1].icon"
          :description="services[1].description"
          :isAvailable="services[1].isAvailable"
          :color="colors[1]"
          class="col-span-2 row-span-1"
        />
        <ServiceCard
          v-if="services[2]"
          :serviceName="services[2].serviceName"
          :icon="services[2].icon"
          :description="services[2].description"
          :isAvailable="services[2].isAvailable"
          :color="colors[2]"
          class="col-span-2 row-span-1"
        />
        <button
          class="col-span-1 row-span-1 bg-transparent border-2 border-cyan-500 drop-shadow-lg drop-shadow-cyan-500 text-white font-bold py-2 px-4 rounded-lg"
        >
          Projects
        </button>
        <ServiceCard
          v-if="services[3]"
          :serviceName="services[3].serviceName"
          :icon="services[3].icon"
          :description="services[3].description"
          :isAvailable="services[3].isAvailable"
          :color="colors[3]"
          class="col-span-1 row-span-2"
        />
      </div>
    </div>
  </section>
</template>

<style scoped></style>
