<script setup lang="ts">
import Header from "../layout/Header.vue";
import { useMainStore } from "../../stores/mainStore";

const mainStore = useMainStore();
const description: string = mainStore.createDescription();
</script>

<template>
  <section class="min-h-screen relative flex items-center">
    <div class="absolute inset-5 z-0">
      <img
        class="w-full h-full object-cover rounded-4xl"
        src="/imgs/patterns/pattern6.png"
        alt="Wallpaper"
      />
    </div>
    <Header class="relative z-10"></Header>

    <div
      class="z-10 relative w-full max-w-[1200px] mx-auto px-15 py-8 flex flex-row justify-center items-center gap-25"
    >
      <div class="flex-1/2 flex flex-col gap-50">
        <div>
          <h1 class="text-8xl font-bold">PORTFOLIO</h1>
        </div>
        <div>
          <div>
            <h1 class="text-4xl font-bold">
              hello, i'm {{ mainStore.myInfo.firstName }}
              {{ mainStore.myInfo.lastName }}
            </h1>
            <p class="text-lg mt-10">
              {{ description }}
            </p>
          </div>
          <div class="flex flex-row items-center justify-start gap-10 mt-10">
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
      </div>

      <div class="flex-1/2">
        <img
          class="w-full min-w-85 rounded-none object-cover"
          src="/imgs/profileImg.png"
          alt="Profile Image"
        />
      </div>
    </div>
  </section>
</template>

<style scoped></style>
