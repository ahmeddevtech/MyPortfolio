<script setup lang="ts">
const props = defineProps<{
  serviceName: string;
  icon: string;
  description: string;
  isAvailable: boolean;
  color: string;
}>();
</script>

<template>
  <div
    class="w-full rounded-4xl p-6 bg-transparent text-white backdrop-blur-xs flex flex-col justify-start gap-4"
    :style="{
      boxShadow: `inset 0px -20px 40px ${props.color}`,
    }"
  >
    <div class="flex flex-col justify-center items-center gap-4">
      <img :src="props.icon" alt="logo" class="w-16 h-16" />
      <h2 class="text-xl font-bold">
        {{ props.serviceName }}
      </h2>
    </div>
    <p>{{ props.description }}</p>
    <div
      v-if="!props.isAvailable"
      class="w-30 h-10 bg-red-500 rounded-lg flex justify-center items-center"
    >
      <p class="text-white font-bold">Not Available</p>
    </div>
  </div>
</template>

<style scoped></style>
