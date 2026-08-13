<script setup>
import { ref } from 'vue'

// 1. 일반 변수 (화면이 실시간으로 바뀌지 않음)
let normalCount = 0
// 2. 반응성 변수 (화면이 실시간으로 바뀜)
const vueCount = ref(0)
// 3. 반응성 변수는 객체의 프로퍼티 변경도 감지함
const visitor = ref({ visits: 0 })
</script>

<template>
  <div class="practice-section sample-one">
    <h2>Hello Skala-Vue</h2>
    <div class="compare-grid">
      <div class="compare-card is-dim">
        <span class="tag tag-dim">비반응형</span>
        <h3>일반 변수 클릭: {{ normalCount }}</h3>
        <button @click="normalCount++">일반 변수 증가</button>
      </div>
      <div class="compare-card is-live">
        <span class="tag tag-live">반응형</span>
        <h3>Vue 반응성 변수 클릭: {{ vueCount }}</h3>
        <button @click="vueCount++">Vue 변수 증가</button>
      </div>
      <div class="compare-card is-live">
        <span class="tag tag-live">반응형 (객체)</span>
        <h3>객체 프로퍼티 변경 감지: {{ visitor.visits }}</h3>
        <button @click="visitor.visits++">방문 횟수 증가</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.compare-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  margin-top: 8px;
}
.compare-card {
  position: relative;
  padding: 16px;
  border-radius: 10px;
  border: 1px dashed #ced4da;
  background: #f8f9fa;
}
.compare-card h3 {
  margin-top: 6px;
}
.compare-card.is-live {
  border: 1px solid #42b883;
  background: linear-gradient(160deg, #eafbf3 0%, #ffffff 100%);
}
.tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  letter-spacing: 0.02em;
}
.tag-dim {
  background: #e9ecef;
  color: #868e96;
}
.tag-live {
  background: #42b883;
  color: #fff;
}
@media (max-width: 560px) {
  .compare-grid {
    grid-template-columns: 1fr;
  }
}
</style>
