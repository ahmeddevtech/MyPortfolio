<script setup lang="ts">
import Header from "../layout/Header.vue";
import { useMainStore } from "../../stores/mainStore";

const mainStore = useMainStore();
</script>

<template>
  <section
    class="relative w-full h-screen bg-zinc-300 flex items-center justify-center"
  >
    <div class="absolute inset-10 z-0">
      <img
        class="w-full h-full object-cover rounded-4xl"
        src="/imgs/patterns/pattern5.png"
        alt="Wallpaper"
      />
    </div>
    <div
      class="container relative z-10 flex flex-col items-center justify-center gap-4"
    >
      <Header />
      <div class="flex items-center justify-center gap-4">
        <div>
          <h1>
            hello, i'm {{ mainStore.myInfo.firstName }}
            {{ mainStore.myInfo.lastName }}
          </h1>
          <p>{{ mainStore.createDescription() }}</p>
          <div class="flex items-center justify-start gap-4">
            <div
              class="inline-block"
              v-for="social in mainStore.myInfo.socialMediaAccounts"
              :key="social.accountType"
            >
              <a :href="social.url" target="_blank" rel="noopener noreferrer">
                <img
                  class="w-10 h-10"
                  :src="social.icon"
                  :alt="social.accountType"
                />
              </a>
            </div>
          </div>
        </div>
        <div>
          <img
            class="w-100 h-100 rounded-4xl object-cover"
            src="/imgs/profileImg.jpg"
            alt="Profile Image"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped></style>
