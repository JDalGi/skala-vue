<script setup>
import { ref } from 'vue'

const name = ref('홍길동')
const age = ref(20)
</script>

<template>
  <div class="practice-section">
    <h2>v-memo 디렉티브 학습</h2>
    <div class="memo-box" v-memo="[name]">
      <p class="memo-title">📦 v-memo 적용 영역 (기준: name)</p>
      <p>이름: {{ name }}</p>
      <p>나이: {{ age }} (name이 바뀌어야 얘도 갱신됨)</p>
    </div>
    <div class="memo-box memo-box-age" v-memo="[age]">
      <p class="memo-title">📦 v-memo 적용 영역 (기준: age)</p>
      <p>이름: {{ name }} (age가 바뀌어야 얘도 갱신됨)</p>
      <p>나이: {{ age }}</p>
    </div>
    <button @click="name = '이순신'">1. 이름 변경 (이순신)</button> &nbsp;
    <button @click="age++">2. 나이 한 살 추가 (age++)</button>
  </div>
</template>

<style scoped>
.memo-box {
  padding: 20px;
  margin-bottom: 10px;
  border: 1px solid #42b883;
  border-radius: 10px;
  background: linear-gradient(160deg, #eafbf3 0%, #ffffff 60%);
}
.memo-title {
  font-weight: 700;
  color: #2c8a5f;
}
.memo-box-age {
  border-color: #748ffc;
  background: linear-gradient(160deg, #edf2ff 0%, #ffffff 60%);
}
.memo-box-age .memo-title {
  color: #3b5bdb;
}
</style>
