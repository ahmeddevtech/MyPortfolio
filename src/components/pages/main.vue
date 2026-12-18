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
  <section class="min-h-screen relative flex items-center">
    <div class="absolute inset-5 z-0">
      <img
        class="w-full h-full object-cover rounded-4xl"
        src="/imgs/patterns/pattern6.png"
        alt="Wallpaper"
      />
    </div>
    <div
      class="z-10 relative w-full max-w-[1200px] mx-auto px-15 py-8 flex flex-row justify-center items-center gap-25"
    >
      <div class="flex-1/2 flex flex-col gap-20">
        <div>
          <h1
            class="text-8xl font-bold font-[Mogra] drop-shadow-xl/40 drop-shadow-cyan-500/50 hover:scale-105 transition-all duration-300 cursor-pointer"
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
              class="text-4xl font-bold drop-shadow-xl/20 drop-shadow-cyan-500/30"
            >
              hello, i'm {{ mainStore.myInfo.firstName }}
              {{ mainStore.myInfo.lastName }}
            </h1>
            <p class="text-xl mt-10">
              {{ description }}
            </p>
            <p class="text-lg my-4">Email : {{ mainStore.myInfo.email }}</p>
            <p class="text-lg my-4">
              Phone : {{ mainStore.myInfo.phoneNumber }}
            </p>
          </div>
          <div
            class="social-links flex flex-row items-center justify-start gap-10 mt-10"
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
                  class="w-10 h-10"
                  :src="social.icon"
                  :alt="social.accountType"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div class="flex-1/3 relative">
        <img
          class="w-full min-w-85 rounded-none object-cover drop-shadow-xl/30 drop-shadow-cyan-500/30 transition-all duration-300 cursor-pointer hover:scale-101"
          :class="{ 'fade-in': animateOnReturn }"
          :style="animateOnReturn ? { animationDelay: '400ms' } : undefined"
          src="/imgs/profileImg.png"
          alt="Profile Image"
        />
        <div
          class="bg-cyan-500/30 absolute w-5 h-5 rounded-full top-0 left-full m-[-10px] animate-ping"
        ></div>
        <div
          class="bg-cyan-500/50 absolute w-3 h-3 rounded-full top-0 left-full m-[-6px]"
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
