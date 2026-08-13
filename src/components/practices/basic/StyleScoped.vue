<script setup>
import { ref } from 'vue'

// v-bind()로 스크립트 값을 scoped style에 그대로 흘려보낼 수 있음
const accentColor = ref('#4dabf7')
</script>

<template>
  <div class="practice-section">
    <h2>Scoped 스타일 및 외부 CSS 활용</h2>
    <p class="title">이 글자는 이 컴포넌트 내부에서만 빨간색이 됩니다.</p>
    <button class="btn-external">외부 CSS에서 불러온 버튼 스타일</button>
    <p class="accent-line">v-bind()로 연결된 색상 (scoped style + 스크립트 변수)</p>
    <button @click="accentColor = accentColor === '#4dabf7' ? '#f76707' : '#4dabf7'">
      accentColor 토글
    </button>
  </div>
</template>

<style scoped>
/* 내 방 전용 타이틀 디자인 */
.title {
  color: #ff7675;
  font-weight: bold;
  font-size: 18px;
}
/* v-bind()로 스크립트 변수를 scoped style에서 바로 참조 */
.accent-line {
  margin-top: 8px;
  font-weight: 600;
  color: v-bind(accentColor);
}
</style>
