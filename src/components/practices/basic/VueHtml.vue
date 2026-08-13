<script setup>
const rawHtmlData =
  '이 글자는 <span style="color: red; font-weight: bold;">빨간색 굵은 글자</span>이다.'
const rawListData = '<ul><li>사과</li><li>바나나</li></ul> 처럼 태그 구조도 그대로 렌더링됩니다.'
</script>

<template>
  <div class="practice-section">
    <h2>v-html 디렉티브 학습</h2>
    <div class="html-compare">
      <div class="html-panel">
        <h3>일반 보간법 {{}} 사용 결과:</h3>
        <p class="output-box output-plain">{{ rawHtmlData }}</p>
      </div>
      <div class="html-panel">
        <h3>v-html 디렉티브 사용 결과:</h3>
        <p class="output-box output-rendered" v-html="rawHtmlData"></p>
      </div>
    </div>
    <h3>v-html로 태그 구조(리스트)까지 렌더링되는 예</h3>
    <div class="output-box output-rendered" v-html="rawListData"></div>
  </div>
</template>

<style scoped>
.html-compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}
.output-box {
  padding: 10px 12px;
  border-radius: 8px;
  min-height: 40px;
}
.output-plain {
  background: #f8f9fa;
  border: 1px dashed #ced4da;
  color: #868e96;
  font-family: 'Courier New', monospace;
  font-size: 13px;
  word-break: break-all;
}
.output-rendered {
  background: #fff5f5;
  border: 1px solid #ffb3b3;
}
@media (max-width: 560px) {
  .html-compare {
    grid-template-columns: 1fr;
  }
}
</style>
