<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <section
    class="flex min-h-screen w-full items-center justify-center bg-[#111] px-6 text-[#f5f5f5]"
  >
    <main class="w-full max-w-[600px] text-center">
      <p class="m-0 text-[70px] font-medium leading-none text-[#a3a3a3]">
        404
      </p>
      <h1
        class="mt-2 text-[28px] font-semibold leading-[1.35] tracking-[-0.02em]"
      >
        This page was not found
      </h1>
      <p
        class="mx-auto mt-2 max-w-[500px] text-[15px] leading-[1.55] text-[#777]"
      >
        The page you're looking for doesn't exist or has moved. Let's get you
        back to exploring the portfolio.
      </p>
      <div class="mt-[22px] flex justify-center gap-[14px]">
        <RouterLink
          to="/projects"
          class="inline-flex items-center justify-center rounded-[4px] bg-[#f2f2f2] px-[17px] py-[10px] text-sm font-medium leading-[1.3] !text-black no-underline transition-colors duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          View projects
        </RouterLink>
        <RouterLink
          to="/"
          class="inline-flex items-center justify-center rounded-[4px] bg-[#262626] px-[17px] py-[10px] text-sm font-medium leading-[1.3] text-[#eee] no-underline transition-colors duration-150 hover:bg-[#363636] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Back home
        </RouterLink>
      </div>
    </main>
  </section>
</template>
