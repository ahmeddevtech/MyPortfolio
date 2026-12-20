<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <section
    class="flex min-h-screen w-full items-center justify-center bg-[#111] px-4 text-[#f5f5f5] sm:px-6"
  >
    <main class="w-full max-w-[600px] text-center">
      <p class="m-0 text-5xl font-medium leading-none text-[#a3a3a3] sm:text-[70px]">
        404
      </p>
      <h1
        class="mt-2 text-xl font-semibold leading-[1.35] tracking-[-0.02em] sm:text-[28px]"
      >
        This page was not found
      </h1>
      <p
        class="mx-auto mt-2 max-w-[500px] text-sm leading-[1.55] text-[#777] sm:text-[15px]"
      >
        The page you're looking for doesn't exist or has moved. Let's get you
        back to exploring the portfolio.
      </p>
      <div class="mt-5 flex flex-col items-center justify-center gap-3 sm:mt-[22px] sm:flex-row sm:gap-[14px]">
        <RouterLink
          to="/projects"
          class="inline-flex min-h-11 w-full max-w-xs items-center justify-center rounded-[4px] bg-[#f2f2f2] px-[17px] py-[10px] text-sm font-medium leading-[1.3] !text-black no-underline transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
        >
          View projects
        </RouterLink>
        <RouterLink
          to="/"
          class="inline-flex min-h-11 w-full max-w-xs items-center justify-center rounded-[4px] bg-[#262626] px-[17px] py-[10px] text-sm font-medium leading-[1.3] text-[#eee] no-underline transition-colors duration-150 hover:bg-[#363636] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
        >
          Back home
        </RouterLink>
      </div>
    </main>
  </section>
</template>
