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
    class="flex w-full flex-col justify-start gap-2 rounded-4xl bg-transparent p-4 text-white backdrop-blur-xs sm:p-6"
    :style="{
      boxShadow: `inset 0px -20px 40px ${props.color}`,
    }">
    <div class="flex flex-col justify-center items-center gap-2 p">
      <img
        :src="props.icon"
        alt="logo"
        class="h-12 w-12 rounded-xl bg-white/8 p-2 sm:h-16 sm:w-16"
        :style="{
          boxShadow: `inset 0px -20px 10px ${props.color}`,
        }" />
      <h2 class="text-sm font-bold sm:text-base">
        {{ props.serviceName }}
      </h2>
    </div>
    <p class="text-xs text-gray-300 sm:text-sm">
      {{ props.description }}
    </p>
    <div
      v-if="!props.isAvailable"
      class="flex h-9 w-24 items-center justify-center rounded-lg bg-red-500 sm:h-10 sm:w-28">
      <p class="text-xs font-semibold text-white sm:text-sm">Not Available</p>
    </div>
  </div>
</template>

<style scoped></style>
