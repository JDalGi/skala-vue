<script setup>
import { ref } from 'vue'
const isVisible = ref(true)
const isPanelOpen = ref(false)
</script>

<template>
  <div class="practice-section">
    <h2>v-show 디렉티브 학습</h2>
    <button @click="isVisible = !isVisible">화면 토글하기</button>
    <br />
    <div v-show="isVisible" class="box">
      <p>v-show 상자</p>
      <p>조건이 false가 되면 CSS display: none이 붙습니다.</p>
    </div>

    <h3>여러 요소를 각각 독립적으로 v-show 제어</h3>
    <button @click="isPanelOpen = !isPanelOpen">
      보조 패널 {{ isPanelOpen ? '닫기' : '열기' }}
    </button>
    <div v-show="isPanelOpen" class="panel">
      <p>이 패널은 isVisible과 별개로 동작합니다.</p>
    </div>
  </div>
</template>

<style scoped>
.box {
  padding: 10px;
  margin-top: 5px;
  color: white;
  border-radius: 5px;
  background: linear-gradient(135deg, #3498db, #2c3e93);
  box-shadow: 0 4px 12px rgba(52, 152, 219, 0.35);
  transition: opacity 0.2s ease;
}
.panel {
  margin-top: 8px;
  padding: 10px;
  border: 1px dashed #748ffc;
  border-radius: 6px;
  background: #edf2ff;
  color: #3b5bdb;
}
</style>
