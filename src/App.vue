<script setup lang="ts">
  import Header from './components/layout/Header.vue';
  import { RouterView, useRoute } from 'vue-router';

  const route = useRoute();
</script>

<template>
  <div
    v-if="route.name !== 'not-found'"
    class="absolute left-1/2 top-4 z-20 w-[calc(100vw-2rem)] max-w-[22rem] -translate-x-1/2 sm:top-10 sm:w-[22rem]">
    <Header />
  </div>
  <RouterView />
</template>

<style scoped></style>
