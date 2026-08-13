<script setup>
import { ref } from 'vue'

// 1. 객체 바인딩용 변수
const textColor = ref('purple')
const boxWidth = ref(150) // 숫자만 제어
// 2. 배열 바인딩용 스타일 객체 무더기
const baseBoxStyle = ref({
  backgroundColor: '#42b883',
  height: '100px',
  transition: 'all 0.3s ease', // 부드러운 애니메이션 효과
})
// 3. 값에 따라 계산되는 스타일(조건부 색상)용 변수
const temperature = ref(18)
</script>

<template>
  <div class="practice-section">
    <h2>v-bind 디렉티브 고급 (스타일 바인딩)</h2>
    <div class="style-block">
      <h3>1) 인라인 스타일 변수 조작 (객체 형식)</h3>
      <p class="toggle-text" :style="{ color: textColor, fontWeight: 'bold' }">
        이 글자의 색상은 실시간으로 바뀝니다.
      </p>
      <button @click="textColor = textColor === 'purple' ? 'blue' : 'purple'">
        글자 색상 토글
      </button>
    </div>

    <div class="style-block">
      <h3>2) 다중 스타일 객체 조립 (배열 형식)</h3>
      <label>박스 가로 크기(px): </label>
      <input type="number" v-model="boxWidth" step="50" />
      <div class="grow-box" :style="[baseBoxStyle, { width: boxWidth + 'px' }]">
        <p style="color: white; padding: 10px; text-align: center">
          가로 크기: {{ boxWidth }}px 박스
        </p>
      </div>
    </div>

    <div class="style-block">
      <h3>3) 값 기반으로 계산되는 스타일 (온도에 따라 색상 변화)</h3>
      <label>온도(℃): </label>
      <input type="number" v-model="temperature" step="1" />
      <p
        class="temp-line"
        :style="{ color: temperature >= 28 ? '#e03131' : temperature <= 5 ? '#1971c2' : '#2c8a5f' }"
      >
        현재 온도: {{ temperature }}℃
      </p>
    </div>
  </div>
</template>

<style scoped>
.style-block {
  margin-bottom: 10px;
}
.toggle-text {
  transition: color 0.25s ease;
}
.grow-box {
  margin-top: 8px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(66, 184, 131, 0.25);
  transition: width 0.3s ease;
}
.temp-line {
  font-weight: 700;
  transition: color 0.25s ease;
}
</style>
