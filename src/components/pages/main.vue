<script lang="ts">
let animateHomeOnNextVisit = false;
</script>

<script setup lang="ts">
import { onBeforeRouteLeave } from "vue-router";
import { useMainStore } from "../../stores/mainStore";

const mainStore = useMainStore();
const description: string = mainStore.createDescription();
const animateOnReturn = animateHomeOnNextVisit;
animateHomeOnNextVisit = false;

onBeforeRouteLeave((to) => {
  animateHomeOnNextVisit =
    to.name === "services" ||
    to.name === "projects" ||
    to.name === "not-found";
});
</script>

<template>
  <section class="relative flex min-h-screen items-center py-16 sm:py-24 lg:py-0">
    <div class="absolute inset-3 z-0 sm:inset-5">
      <img
        class="h-full w-full rounded-4xl object-cover"
        src="/imgs/patterns/pattern6.png"
        alt="Wallpaper"
      />
    </div>
    <div
      class="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center justify-center gap-8 px-4 py-8 sm:gap-10 sm:px-8 sm:py-12 lg:flex-row lg:gap-25 lg:px-15 lg:py-8"
    >
      <div class="flex w-full flex-col gap-8 sm:gap-14 lg:flex-1/2 lg:gap-20">
        <div>
          <h1
            class="cursor-pointer text-4xl font-bold font-[Mogra] drop-shadow-xl/40 drop-shadow-cyan-500/50 transition-all duration-300 hover:scale-105 sm:text-6xl md:text-7xl lg:text-8xl"
            :class="{ 'fade-in': animateOnReturn }"
            :style="animateOnReturn ? { animationDelay: '100ms' } : undefined"
          >
            PORTFOLIO
          </h1>
        </div>
        <div
          :class="{ 'fade-in': animateOnReturn }"
          :style="animateOnReturn ? { animationDelay: '280ms' } : undefined"
        >
          <div>
            <h1
              class="text-xl font-bold drop-shadow-xl/20 drop-shadow-cyan-500/30 sm:text-3xl lg:text-4xl"
            >
              hello, i'm {{ mainStore.myInfo.firstName }}
              {{ mainStore.myInfo.lastName }}
            </h1>
            <p class="mt-4 text-sm sm:mt-8 sm:text-lg lg:mt-10 lg:text-xl">
              {{ description }}
            </p>
            <p class="my-2 break-all text-xs sm:my-4 sm:text-base lg:text-lg">Email : {{ mainStore.myInfo.email }}</p>
            <p class="my-2 text-xs sm:my-4 sm:text-base lg:text-lg">
              Phone : {{ mainStore.myInfo.phoneNumber }}
            </p>
          </div>
          <div
            class="social-links mt-5 flex flex-row items-center justify-start gap-3 sm:mt-8 sm:gap-8 lg:mt-10 lg:gap-10"
          >
            <div
              class="social-link inline-block bg-white rounded-full p-1 cursor-pointer drop-shadow-lg drop-shadow-cyan-500/50 hover:bg-white/30 hover:drop-shadow-xl hover:drop-shadow-cyan-500/100 hover:scale-110 transition-all duration-300"
              v-for="(social, index) in mainStore.myInfo.socialMediaAccounts"
              :key="social.accountType"
              :class="{ 'fade-in': animateOnReturn }"
              :style="
                animateOnReturn
                  ? { animationDelay: `${550 + index * 120}ms` }
                  : undefined
              "
            >
              <a :href="social.url" target="_blank" rel="noopener noreferrer">
                <img
                  class="h-7 w-7 sm:h-10 sm:w-10"
                  :src="social.icon"
                  :alt="social.accountType"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="relative flex w-full justify-center lg:flex-1/3">
        <img
          class="w-full max-w-[240px] cursor-pointer rounded-none object-cover drop-shadow-xl/30 drop-shadow-cyan-500/30 transition-all duration-300 hover:scale-101 sm:max-w-[360px] lg:max-w-none"
          :class="{ 'fade-in': animateOnReturn }"
          :style="animateOnReturn ? { animationDelay: '400ms' } : undefined"
          src="/imgs/profileImg.png"
          alt="Profile Image"
        />
        <div
          class="bg-cyan-500/30 absolute top-0 left-full m-[-10px] hidden h-5 w-5 animate-ping rounded-full sm:block"
        ></div>
        <div
          class="bg-cyan-500/50 absolute top-0 left-full m-[-6px] hidden h-3 w-3 rounded-full sm:block"
        ></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-in {
  animation: fade-in 650ms ease-out both;
}

@keyframes fade-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.social-links .social-link:nth-child(3) {
  background-color: white;
  padding: 0;
  border-radius: 6px;
  padding: 5px;
}
.social-links .social-link:nth-child(3):hover {
  background-color: rgba(255, 255, 255, 0.3);
}

@media (prefers-reduced-motion: reduce) {
  .fade-in {
    animation: none;
  }
}
</style>
