<script setup>
import { ref } from 'vue'

const position = ref('')
const tagName = ref('')
const getOnlyEvent = (e) => {
  position.value = `좌표: X=${e.clientX}, Y=${e.clientY}`
}
const getWithParam = (name, e) => {
  tagName.value = `대상: ${name} / 클릭된 태그: ${e.target.tagName}`
}

// $event를 키보드 이벤트에서 활용하는 예제
const lastKey = ref('')
const getKeyInfo = (e) => {
  lastKey.value = `입력한 키: ${e.key} (keyCode: ${e.keyCode})`
}
</script>

<template>
  <div class="practice-section">
    <h2>v-on 이벤트 객체($event) 활용</h2>
    <div class="event-readout">
      <p class="readout-line">
        좌표: <span class="mono-value">{{ position }}</span>
      </p>
      <p class="readout-line">
        태그: <span class="mono-value">{{ tagName }}</span>
      </p>
    </div>
    <button @click="getOnlyEvent">클릭 좌표 알아내기</button>
    <button @click="getWithParam('회원A', $event)">회원 정보와 태그 확인</button>

    <h3>$event를 키보드 이벤트에서 활용</h3>
    <input type="text" @keyup="getKeyInfo" placeholder="아무 키나 입력해 보세요" />
    <p class="readout-line-outer">{{ lastKey }}</p>
  </div>
</template>

<style scoped>
.event-readout {
  padding: 10px 14px;
  border-radius: 8px;
  background: #212529;
  color: #f8f9fa;
  margin-bottom: 10px;
}
.readout-line {
  margin: 2px 0;
}
.mono-value {
  font-family: 'Courier New', monospace;
  color: #69db7c;
}
.readout-line-outer {
  margin-top: 6px;
  font-family: 'Courier New', monospace;
  color: #495057;
  font-size: 13px;
}
</style>
