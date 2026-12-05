<script setup lang="ts">
defineProps<{
  skillName: string;
  icon: string;
}>();
</script>

<template>
  <div
    class="min-w-[120px] flex flex-col items-center gap-2 p-4 rounded-4xl backdrop-opacity-10 hover:drop-shadow-lg hover:drop-shadow-cyan-500/50 hover:scale-105 transition-transform duration-300"
  >
    <img :src="icon" :alt="skillName" class="w-16 h-16" />
    <p class="text-center font-bold whitespace-nowrap">{{ skillName }}</p>
  </div>
</template>

<style scoped></style>
