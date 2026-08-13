<script setup>
import { ref } from 'vue'

const inputValue = ref('')
const message = ref('')

function showMessage() {
  message.value = inputValue.value
}
</script>

<template>
  <div class="practice-section xss-danger">
    <h2>⚠️ v-html XSS 학습</h2>
    <div class="xss-controls">
      <input v-model="inputValue" placeholder="내용을 입력하세요" />
      <button @click="showMessage">확인</button>
    </div>
    <p class="xss-warning-label">아래는 v-html로 그대로 렌더링된 위험 구역입니다:</p>
    <div class="xss-output" v-html="message"></div>
    <p class="xss-safe-label">✅ 같은 값을 {{}} 보간법으로 출력하면 안전합니다:</p>
    <div class="xss-output xss-safe">{{ message }}</div>
  </div>
</template>

<style scoped>
.xss-danger {
  border: 1px solid #ffa8a8;
  background: repeating-linear-gradient(135deg, #fff5f5, #fff5f5 10px, #fff0f0 10px, #fff0f0 20px);
}
.xss-controls {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}
.xss-warning-label {
  font-size: 12px;
  font-weight: 700;
  color: #e03131;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.xss-output {
  padding: 12px;
  border: 2px dashed #ff8787;
  border-radius: 8px;
  background: #ffffff;
  min-height: 30px;
}
.xss-safe-label {
  margin-top: 10px;
  font-size: 12px;
  font-weight: 700;
  color: #2c8a5f;
}
.xss-output.xss-safe {
  border-style: solid;
  border-color: #69db7c;
  background: #ebfbee;
  color: #2b8a3e;
  word-break: break-all;
}
</style>
