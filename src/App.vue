<script setup lang="ts">
import Header from "./components/layout/Header.vue";
import { RouterView } from "vue-router";
</script>

<template>
  <Header
    class="absolute top-10 left-[50%] transform -translate-x-1/2 flex z-20"
  ></Header>
  <router-view></router-view>
</template>

<style scoped></style>
