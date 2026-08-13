<script setup>
import { ref } from 'vue'

const onceClickCount = ref(0)
const handleOnce = () => {
  onceClickCount.value++
}

const handleLink = () => {
  alert('수식어 덕분에 네이버로 이동하지 않고 함수만 실행됩니다!')
}

const handleBox = () => {
  alert('부모 박스가 클릭되었습니다!')
}
// 💡 템플릿에서 호출할 함수 정의 (alert는 window.alert와 동일)
const handleChild1 = () => {
  alert('1번 자식 클릭!')
}

const handleChild2 = () => {
  alert('2번 자식(나만 켜짐) 클릭!')
}
</script>

<template>
  <div class="practice-section">
    <h2>이벤트 수식어(Modifiers) 학습</h2>
    <div class="modifier-block">
      <h3>1) .prevent (기본 동작 막기)</h3>
      <a class="prevent-link" href="https://www.naver.com" @click.prevent="handleLink"
        >네이버 링크</a
      >
    </div>

    <div class="modifier-block">
      <h3>2) .stop (이벤트 버블링 막기)</h3>
      <div class="bubble-zone" @click="handleBox">
        <p>부모 영역 (클릭 시 alert 발동)</p>
        <!-- window.alert 대신 함수 사용 -->
        <button @click="handleChild1">버블링 발생 버튼</button>
        <button class="stop-button" @click.stop="handleChild2">버블링 차단 버튼</button>
      </div>
    </div>

    <div class="modifier-block">
      <h3>3) .once (딱 한 번만 실행)</h3>
      <p class="count-badge">
        핸들러 실행 횟수: <strong>{{ onceClickCount }}</strong>
      </p>
      <button @click.once="handleOnce">한 번만 반응하는 버튼</button>
    </div>
  </div>
</template>

<style scoped>
.modifier-block {
  margin-bottom: 12px;
}
.prevent-link {
  color: #e8590c;
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px dashed #ffa94d;
}
.bubble-zone {
  padding: 20px;
  border-radius: 8px;
  background-color: #eee;
  border: 2px dashed #adb5bd;
}
.stop-button {
  border-color: #42b883 !important;
  color: #2c8a5f;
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
