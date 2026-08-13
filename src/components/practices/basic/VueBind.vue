<script setup>
import { ref } from 'vue'

const dynamicUrl = 'https://www.naver.com'
const logoImgSrc = 'https://vuejs.org/images/logo.png'
const isButtonDisabled = ref(true)

// 4. 여러 속성을 객체 하나로 묶어서 한 번에 바인딩
const linkAttrs = {
  href: 'https://vuejs.org',
  target: '_blank',
  title: 'Vue 공식 문서 새 탭으로 열기',
}
</script>

<template>
  <div class="practice-section">
    <h2>v-bind 디렉티브 기본 (축약형: 콜론)</h2>
    <div class="bind-block">
      <h3>1) 동적 링크 연결</h3>
      <a class="bind-link" :href="dynamicUrl">여기를 클릭하면 네이버로 이동합니다</a>
    </div>

    <div class="bind-block">
      <h3>2) 동적 이미지 연결</h3>
      <img class="bind-logo" :src="logoImgSrc" alt="Vue 로고" style="width: 100px" />
    </div>

    <div class="bind-block">
      <h3>3) 버튼 비활성화 제어</h3>
      <p>
        현재 버튼 사용 불가능 상태:
        <span class="state-pill" :class="isButtonDisabled ? 'is-locked' : 'is-unlocked'">{{
          isButtonDisabled
        }}</span>
      </p>
      <button :disabled="isButtonDisabled">동의해야 클릭할 수 있는 버튼</button>&nbsp;
      <button @click="isButtonDisabled = !isButtonDisabled">위 버튼 잠금 해제/토글하기</button>
    </div>

    <div class="bind-block">
      <h3>4) 객체로 여러 속성 한 번에 바인딩 (v-bind="객체")</h3>
      <a class="bind-link" v-bind="linkAttrs">Vue 공식 문서 (새 탭)</a>
    </div>
  </div>
</template>

<style scoped>
.bind-block {
  padding-bottom: 6px;
}
.bind-link {
  color: #2c8a5f;
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px dashed #42b883;
}
.bind-link:hover {
  color: #1f6b48;
}
.bind-logo {
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.15));
  transition: transform 0.2s ease;
}
.bind-logo:hover {
  transform: scale(1.08) rotate(-3deg);
}
.state-pill {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 999px;
  font-weight: 700;
  font-size: 13px;
}
.state-pill.is-locked {
  background: #fff0f0;
  color: #e03131;
  border: 1px solid #ffa8a8;
}
.state-pill.is-unlocked {
  background: #eafbf3;
  color: #2c8a5f;
  border: 1px solid #42b883;
}
</style>
