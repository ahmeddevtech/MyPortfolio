<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <section class="not-found-page">
    <main class="not-found-content">
      <p class="error-code">404</p>
      <h1 class="error-title">This page was not found</h1>
      <p class="error-description">
        The page you're looking for doesn't exist or has moved. Let's get you
        back to exploring the portfolio.
      </p>
      <div class="not-found-actions">
        <RouterLink
          to="/projects"
          class="action-link primary-action"
        >
          View projects
        </RouterLink>
        <RouterLink
          to="/"
          class="action-link secondary-action"
        >
          Back home
        </RouterLink>
      </div>
    </main>
  </section>
</template>

<style scoped>
.not-found-page {
  display: flex;
  min-height: 100vh;
  width: 100%;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background-color: #111;
  color: #f5f5f5;
}

.not-found-content {
  width: 100%;
  max-width: 600px;
  text-align: center;
}

.error-code {
  margin: 0;
  color: #a3a3a3;
  font-size: 70px;
  font-weight: 500;
  line-height: 1;
}

.error-title {
  margin: 8px 0 0;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.35;
}

.error-description {
  max-width: 500px;
  margin: 8px auto 0;
  color: #777;
  font-size: 15px;
  line-height: 1.55;
}

.not-found-actions {
  display: flex;
  justify-content: center;
  gap: 14px;
  margin-top: 22px;
}

.action-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 17px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
  text-decoration: none;
  transition:
    background-color 150ms ease,
    color 150ms ease;
}

.primary-action {
  background-color: #f2f2f2;
  color: #171717;
}

.primary-action:hover {
  background-color: #fff;
}

.secondary-action {
  background-color: #262626;
  color: #eee;
}

.secondary-action:hover {
  background-color: #363636;
}

.action-link:focus-visible {
  outline: 2px solid #fff;
  outline-offset: 2px;
}
</style>
