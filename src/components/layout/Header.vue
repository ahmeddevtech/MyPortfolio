<script setup lang="ts">
import { ref } from "vue";
import { RouterLink } from "vue-router";
import { useBlurShiftter } from "../../composables/useBlurShiftter.ts";
import { useTrackRoute } from "../../composables/useTrackRoute.ts";
const currentRoute = useTrackRoute();
const nav = ref<HTMLElement | null>(null);
const blur = ref<HTMLElement | null>(null);
useBlurShiftter(currentRoute, nav, blur);
</script>

<template>
  <section class="flex items-center">
    <nav ref="nav" class="">
      <ul
        class="min-w-[300px] flex justify-between border-1 py-4 px-2 pr-1 rounded-full bg-white/2 drop-shadow-lg drop-shadow-cyan-500/20 z-20"
      >
        <li>
          <RouterLink
            class="p-6 hover:font-bold hover:drop-shadow-xl hover:drop-shadow-cyan-500/50"
            to="/"
            >Home</RouterLink
          >
        </li>
        <li>
          <RouterLink
            class="p-6 pr-4 hover:font-bold hover:drop-shadow-xl hover:drop-shadow-cyan-500/50"
            to="/services"
            >Services</RouterLink
          >
        </li>
        <li>
          <RouterLink
            class="p-6 hover:font-bold hover:drop-shadow-xl hover:drop-shadow-cyan-500/50"
            to="/projects"
            >Projects</RouterLink
          >
        </li>
      </ul>
    </nav>
    <div
      class="absolute top-0 -z-10 border-2 w-29 h-14.5 backdrop-blur-md rounded-full bg-white/10 transition-all duration-35"
      ref="blur"
    ></div>
  </section>
</template>

<style scoped></style>
