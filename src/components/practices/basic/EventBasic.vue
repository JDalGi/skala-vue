<script setup>
import { ref } from 'vue'
const count = ref(0)

// 메서드 핸들러 함수 정의
const showAlert = () => {
  alert('함수가 성공적으로 호출되었습니다!')
}

// 인라인 다중 statement 실습용 변수
const logCount = ref(0)
</script>

<template>
  <div class="practice-section">
    <h2>v-on 이벤트 핸들링 기초</h2>
    <div class="event-block">
      <h3>1) 인라인 연산 처리</h3>
      <p class="count-badge">
        현재 카운트: <strong>{{ count }}</strong>
      </p>
      <button @click="count++">1씩 증가</button>
    </div>
    <div class="event-block">
      <h3>2) 스크립트 함수 호출</h3>
      <button @click="showAlert">알림창 띄우기</button>
    </div>
    <div class="event-block">
      <h3>3) 인라인 다중 statement 처리 (세미콜론으로 연결)</h3>
      <p class="count-badge">
        로그 카운트: <strong>{{ logCount }}</strong>
      </p>
      <button
        @click="
          logCount++;
          console.log('현재 카운트:', logCount)
        "
      >
        증가 + 콘솔 로그
      </button>
    </div>
  </div>
</template>

<style scoped>
.event-block {
  margin-bottom: 10px;
}
.count-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: #eafbf3;
  border: 1px solid #42b883;
  color: #2c8a5f;
}
</style>
