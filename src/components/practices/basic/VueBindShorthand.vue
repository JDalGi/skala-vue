<script setup>
const id = 'user-profile-card'
const src = 'https://vuejs.org/images/logo.png'
const title = '단축 문법으로 바인딩된 툴팁입니다'
</script>

<template>
  <div class="practice-section">
    <h2>v-bind 디렉티브 고급 (단축 문법)</h2>
    <div class="shorthand-card" :id>
      <img class="shorthand-logo" :src alt="Vue 로고" style="width: 50px" />
      <code class="shorthand-tag">:id / :src</code>
    </div>
    <p class="shorthand-hint" :title>마우스를 올려보세요 (:title 단축 문법 적용)</p>
  </div>
</template>

<style scoped>
.shorthand-card {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  border-radius: 10px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
}
.shorthand-logo {
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.15));
}
.shorthand-tag {
  font-size: 12px;
  color: #35495e;
  background: #eafbf3;
  border: 1px solid #42b883;
  padding: 2px 8px;
  border-radius: 6px;
}
.shorthand-hint {
  margin-top: 8px;
  display: inline-block;
  border-bottom: 1px dotted #868e96;
  cursor: help;
  font-size: 14px;
  color: #495057;
}
</style>
