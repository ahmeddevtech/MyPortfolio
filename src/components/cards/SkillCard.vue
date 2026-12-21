<script setup lang="ts">
  defineProps<{
    skillName: string;
    icon: string;
  }>();
</script>

<template>
  <div
    class="min-w-[120px] flex flex-col items-center gap-2 rounded-4xl p-4 backdrop-opacity-10 transition-transform duration-300 hover:scale-105 hover:drop-shadow-lg hover:drop-shadow-cyan-500/50">
    <img :src="icon" :alt="skillName" class="h-14 w-14 sm:h-16 sm:w-16" />
    <p class="whitespace-nowrap text-center text-sm font-bold sm:text-base">
      {{ skillName }}
    </p>
  </div>
</template>

<style scoped></style>
