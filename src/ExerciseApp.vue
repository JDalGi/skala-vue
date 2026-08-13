<script setup>
// import WeatherMockup from './components/exercise/WeatherMockup.vue'
// import WeatherComposition from './components/exercise/WeatherComposition.vue'
// import WeatherParent from './components/exercise/WeatherParent.vue'
import UnitToggler from './components/exercise/UnitToggler.vue'
</script>

<template>
  <!-- <div class="exercise-container">
    <h1>과제 1: 날씨 (Mockup)</h1>
    <WeatherMockup />
  </div>

  <div class="exercise-container">
    <h1>과제 2: 날씨 (Composition)</h1>
    <WeatherComposition />
  </div>

  <div class="exercise-container">
    <h1>과제 3: 날씨 (Component)</h1>
    <WeatherParent />
  </div> -->

  <div class="exercise-container">
    <h1>최종 과제</h1>
    <hr />
    <div class="dashboard-wrapper">
      <nav class="navigation-bar">
        <RouterLink to="/" class="nav-item">🌦️ 날씨 대시보드</RouterLink>
        <span class="divider">|</span>
        <RouterLink to="/compare" class="nav-item">📊 기온 비교</RouterLink>
        <span class="divider">|</span>
        <RouterLink to="/about" class="nav-item">ℹ️ 서비스 소개</RouterLink>
        <UnitToggler />
      </nav>
      <main>
        <RouterView />
      </main>
    </div>
  </div>
</template>

<style>
@import '@/assets/exercise.css';
</style>
