<script setup lang="ts">
import Header from "./components/layout/Header.vue";
import { RouterView, useRoute } from "vue-router";

const route = useRoute();
</script>

<template>
  <Header
    v-if="route.name !== 'not-found'"
    class="absolute top-10 left-[50%] transform -translate-x-1/2 flex z-20"
  ></Header>
  <RouterView />
</template>

<style scoped></style>
