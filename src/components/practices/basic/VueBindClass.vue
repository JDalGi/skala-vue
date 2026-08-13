<script setup>
import { ref } from 'vue'

const isWarning = ref(false) // 객체 바인딩용 스위치
const themeClass = ref('bg-dark') // 배열 바인딩용 고정 클래스
const isRounded = ref(true) // 배열+객체 혼합 바인딩용 스위치
</script>

<template>
  <div class="practice-section">
    <h2>v-bind 디렉티브 고급 (클래스 바인딩)</h2>
    <div class="class-block">
      <h3>클래스 바인딩 (객체 형식)</h3>
      <p :class="{ 'text-danger': isWarning }">현재 경고 상태: {{ isWarning }}</p>
      <button @click="isWarning = !isWarning">경고 상태 토글</button>
    </div>
    <div class="class-block">
      <h3>클래스 바인딩 (배열 형식)</h3>
      <div class="theme-box" :class="[themeClass, isWarning ? 'border-red' : 'border-gray']">
        다중 클래스가 조립된 박스 구역입니다.
      </div>
    </div>
    <div class="class-block">
      <h3>클래스 바인딩 (배열 + 객체 혼합 형식)</h3>
      <div class="theme-box" :class="[themeClass, { rounded: isRounded }]">
        배열 안에 객체를 함께 넣어 조립한 박스입니다.
      </div>
      <button @click="isRounded = !isRounded">모서리 둥글기 토글</button>
    </div>
  </div>
</template>

<style scoped>
.class-block {
  margin-bottom: 8px;
}
.text-danger {
  color: red;
  font-weight: bold;
  transition: color 0.2s ease;
}
.theme-box {
  border-radius: 8px;
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}
.bg-dark {
  background-color: #333;
  color: white;
  padding: 15px;
}
.border-red {
  border: 3px solid red;
  box-shadow: 0 0 0 4px rgba(255, 0, 0, 0.12);
}
.border-gray {
  border: 3px solid #ccc;
}
.rounded {
  border-radius: 999px;
}
</style>
