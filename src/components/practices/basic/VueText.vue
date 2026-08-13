<script setup>
const content = '안녕하세요! <strong>Skala-Vue</strong> 강의입니다.'
const contentLength = content.length
</script>

<template>
  <div class="practice-section">
    <h2>v-text 디렉티브 학습</h2>
    <div class="text-steps">
      <div class="text-step">
        <span class="step-index">1</span>
        <h3>일반 보간법 {{}} 결과:</h3>
        <p class="step-output">출력: {{ content }}</p>
      </div>
      <div class="text-step">
        <span class="step-index">2</span>
        <h3>v-text 디렉티브 결과:</h3>
        <p class="step-output" v-text="'출력: ' + content"></p>
      </div>
      <div class="text-step step-highlight">
        <span class="step-index">3</span>
        <h3>v-html 결과 비교:</h3>
        <p class="step-output" v-html="content"></p>
      </div>
      <div class="text-step">
        <span class="step-index">4</span>
        <h3>v-text에 삼항 표현식 적용:</h3>
        <p
          class="step-output"
          v-text="contentLength > 10 ? '긴 문자열 (' + contentLength + '자)' : '짧은 문자열'"
        ></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.text-steps {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.text-step {
  position: relative;
  padding: 10px 12px 10px 40px;
  border-left: 3px solid #dee2e6;
  background: #f8f9fa;
  border-radius: 0 8px 8px 0;
}
.text-step h3 {
  margin-top: 0;
}
.text-step.step-highlight {
  border-left-color: #42b883;
  background: #eafbf3;
}
.step-index {
  position: absolute;
  left: 10px;
  top: 10px;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  background: #35495e;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}
.step-output {
  font-family: 'Courier New', monospace;
  font-size: 13px;
}
</style>
