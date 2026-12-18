<script setup lang="ts">
defineProps<{
  projectName: string;
  image: string;
  description: string;
  technologies: string[];
  url: string;
}>();
</script>

<template>
  <div
    class="w-full rounded-4xl overflow-hidden bg-gray-800 text-white flex flex-col justify-start gap-2 transition-transform duration-300 hover:scale-102"
  >
    <div class="w-full h-64 rounded-4xl overflow-hidden">
      <img
        :src="image"
        alt="project image"
        class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
      />
    </div>
    <div class="flex flex-col justify-start gap-2 p-4">
      <h2 class="text-lg font-bold text-white">{{ projectName }}</h2>
      <p class="text-sm text-gray-300">{{ description }}</p>
      <div class="flex flex-wrap gap-2 mt-2">
        <span
          v-for="tech in technologies"
          :key="tech"
          class="bg-gray-700 text-white text-xs px-2 py-1 rounded-md"
        >
          {{ tech }}
        </span>
      </div>
      <a
        :href="url"
        target="_blank"
        rel="noopener noreferrer"
        class="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition-colors duration-300"
      >
        View Project ->
      </a>
    </div>
  </div>
</template>

<style scoped></style>
