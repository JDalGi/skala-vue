<script setup>
const welcomeMessage = 'Welcome to Skala-Vue'
</script>

<template>
  <div class="practice-section sample-two">
    <h2 class="gradient-title">{{ welcomeMessage }}</h2>
    <p class="uppercase-line">{{ welcomeMessage.toUpperCase() }}</p>
    <p class="random-badge">{{ 'Random number: ' + Math.ceil(Math.random() * 100) }}</p>
    <p class="ternary-line">
      {{ welcomeMessage.length > 15 ? '긴 메시지입니다 📏' : '짧은 메시지입니다' }}
    </p>
  </div>
</template>

<style scoped>
.gradient-title {
  background: linear-gradient(90deg, #42b883, #35495e);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  border-bottom: none;
}
.uppercase-line {
  letter-spacing: 0.12em;
  font-weight: 600;
  color: #35495e;
}
.random-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: #eafbf3;
  border: 1px solid #42b883;
  color: #2c8a5f;
  font-weight: 600;
  font-size: 13px;
}
.ternary-line {
  font-size: 13px;
  color: #868e96;
  font-style: italic;
}
</style>
