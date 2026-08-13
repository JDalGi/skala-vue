<script setup>
import { ref } from 'vue'

const count = ref(1)
</script>

<template>
  <div class="practice-section">
    <h2>v-once 디렉티브 학습</h2>
    <p class="value-line value-live">일반 변수 (실시간): {{ count }}</p>
    <p class="value-line value-frozen" v-once>v-once 변수 (최초 고정): {{ count }}</p>
    <button @click="count++">숫자 증가 버튼</button>

    <div class="frozen-block" v-once>
      <h3>v-once를 블록 전체에 적용</h3>
      <p>최초 렌더링 시점 값: {{ count }}</p>
      <p>이 블록 안의 모든 내용은 이후 절대 갱신되지 않습니다.</p>
    </div>
  </div>
</template>

<style scoped>
.value-line {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 6px;
  margin-right: 8px;
}
.value-live {
  background: #eafbf3;
  color: #2c8a5f;
}
.value-frozen {
  background: #f1f3f5;
  color: #868e96;
  text-decoration: line-through;
  text-decoration-color: #ced4da;
}
.frozen-block {
  margin-top: 10px;
  padding: 10px 14px;
  border: 1px dashed #adb5bd;
  border-radius: 8px;
  background: #f8f9fa;
  color: #868e96;
}
</style>
