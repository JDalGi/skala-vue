<script setup>
import { ref } from 'vue'

const message = ref('느린 네트워크에서도 출력되는 메시지')
const nestedMessage = ref('중첩된 영역도 각자 독립적으로 가려집니다')
</script>

<template>
  <div v-cloak class="practice-section cloak-box">
    <h2>v-cloak 디렉티브 학습</h2>
    <p class="cloak-message">{{ message }}</p>
    <div v-cloak class="cloak-nested">
      <h3>중첩 영역에도 v-cloak 적용</h3>
      <p class="cloak-message">{{ nestedMessage }}</p>
    </div>
  </div>
</template>

<style scoped>
[v-cloak] {
  display: none !important;
}
.cloak-box {
  border-left: 4px solid #35495e;
}
.cloak-message {
  font-family: 'Courier New', monospace;
  background: #f8f9fa;
  padding: 8px 12px;
  border-radius: 6px;
}
.cloak-nested {
  margin-top: 10px;
  padding: 10px;
  border: 1px dashed #adb5bd;
  border-radius: 6px;
}
</style>
