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
    class="w-full rounded-4xl overflow-hidden bg-gray-800 text-white flex flex-col justify-start gap-2 transition-transform duration-300 hover:scale-102">
    <div class="h-40 w-full overflow-hidden rounded-4xl sm:h-56 lg:h-64">
      <img
        :src="image"
        alt="project image"
        class="w-full h-full object-cover transition-transform duration-300 hover:scale-105" />
    </div>
    <div class="flex flex-col justify-start gap-2 p-4">
      <h2 class="text-base font-bold text-white sm:text-lg">
        {{ projectName }}
      </h2>
      <p class="text-xs text-gray-300 sm:text-sm">{{ description }}</p>
      <div class="flex flex-wrap gap-2 mt-2">
        <span
          v-for="tech in technologies"
          :key="tech"
          class="bg-gray-700 text-white text-xs px-2 py-1 rounded-md">
          {{ tech }}
        </span>
      </div>
      <a
        :href="url"
        target="_blank"
        rel="noopener noreferrer"
        class="mt-3 inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-600 px-3 py-1.5 text-white transition-colors duration-300 hover:bg-blue-700 sm:mt-4 sm:px-4 sm:py-2">
        View Project ->
      </a>
    </div>
  </div>
</template>

<style scoped></style>
