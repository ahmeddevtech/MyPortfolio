<script setup lang="ts">
import { useMainStore } from "@/stores/mainStore";
const mainStore = useMainStore();
</script>

<template>
  <footer class="bg-gray-800 text-white py-6">
    <div class="container mx-auto px-4">
      <p>
        &copy; {{ new Date().getFullYear() }} {{ mainStore.myInfo.firstName }}
        {{ mainStore.myInfo.lastName }}. All rights reserved.
      </p>
    </div>
  </footer>
</template>

<style scoped></style>
