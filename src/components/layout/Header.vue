<script setup lang="ts">
  import { ref } from 'vue';
  import { RouterLink } from 'vue-router';
  import { useBlurShiftter } from '../../composables/useBlurShiftter.ts';
  import { useTrackRoute } from '../../composables/useTrackRoute.ts';
  const currentRoute = useTrackRoute();
  const nav = ref<HTMLElement | null>(null);
  const blur = ref<HTMLElement | null>(null);
  useBlurShiftter(currentRoute, nav, blur);
</script>

<template>
  <section class="relative flex w-full items-center">
    <nav ref="nav" class="w-full">
      <ul
        class="flex w-full justify-between rounded-full border-1 bg-white/2 px-2 py-1.5 drop-shadow-lg drop-shadow-cyan-500/20 z-20 sm:py-2">
        <li class="flex-1">
          <RouterLink
            class="flex items-center justify-center whitespace-nowrap px-2 py-3 text-xs hover:font-bold hover:drop-shadow-xl hover:drop-shadow-cyan-500/50 sm:px-4 sm:py-4 sm:text-sm"
            to="/"
            >Home</RouterLink
          >
        </li>
        <li class="flex-1">
          <RouterLink
            class="flex items-center justify-center whitespace-nowrap px-2 py-3 text-xs hover:font-bold hover:drop-shadow-xl hover:drop-shadow-cyan-500/50 sm:px-4 sm:py-4 sm:text-sm"
            to="/services"
            >Services</RouterLink
          >
        </li>
        <li class="flex-1">
          <RouterLink
            class="flex items-center justify-center whitespace-nowrap px-2 py-3 text-xs hover:font-bold hover:drop-shadow-xl hover:drop-shadow-cyan-500/50 sm:px-4 sm:py-4 sm:text-sm"
            to="/projects"
            >Projects</RouterLink
          >
        </li>
      </ul>
    </nav>
    <div
      ref="blur"
      class="absolute left-0 top-0 -z-10 h-12 w-22 rounded-full border-2 bg-white/10 backdrop-blur-md transition-[width] duration-200 ease-out sm:h-14.5 sm:w-29"></div>
  </section>
</template>

<style scoped></style>
