<script setup>
import { ref } from 'vue'

const message = ref('안녕하세요!')
</script>

<template>
  <div class="practice-section">
    <h2>v-pre 디렉티브 학습</h2>
    <p class="pre-line pre-parsed">일반 출력: {{ message }}</p>
    <p class="pre-line pre-raw" v-pre>v-pre 출력: {{ message }}</p>

    <div class="pre-block" v-pre>
      <h3>{{ message }}</h3>
      <p v-if="message">이 블록의 v-if, {{ message }} 모두 그대로 텍스트로 출력됩니다.</p>
    </div>
  </div>
</template>

<style scoped>
.pre-line {
  padding: 6px 12px;
  border-radius: 6px;
  margin-bottom: 4px;
}
.pre-parsed {
  background: #eafbf3;
  color: #2c8a5f;
}
.pre-raw {
  font-family: 'Courier New', monospace;
  background: #212529;
  color: #f8f9fa;
}
.pre-block {
  margin-top: 10px;
  padding: 10px 14px;
  border: 1px dashed #ced4da;
  border-radius: 8px;
  font-family: 'Courier New', monospace;
  color: #495057;
}
</style>
