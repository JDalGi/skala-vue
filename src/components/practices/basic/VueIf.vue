<script setup>
import { ref } from 'vue'

// 1. 조건부 온/오프 스위치 변수
const isLogged = ref(false)

// 2. 다중 조건 분기용 숫자 변수
const score = ref(85)

// 3. template 태그 그룹 조건부 렌더링용 스위치
const showDetails = ref(false)
</script>

<template>
  <div class="practice-section">
    <h2>v-if, v-else-if, v-else 디렉티브 학습</h2>
    <div class="if-block">
      <h3>1) 기본 로그인 상태 스위치</h3>
      <p class="status-line status-ok" v-if="isLogged">환영합니다! 회원 전용 화면입니다.</p>
      <p class="status-line status-warn" v-else>로그인이 필요합니다. 먼저 로그인해 주세요.</p>
      <button @click="isLogged = !isLogged">
        {{ isLogged ? '로그아웃 하기' : '로그인 하기' }}
      </button>
    </div>

    <div class="if-block">
      <h3>2) 성적별 학점 등급 측정 (다중 조건문)</h3>
      <label>현재 점수 입력: </label>
      <input type="number" v-model="score" min="0" max="100" step="5" />
      <div class="grade-card grade-a" v-if="score >= 90">합격 등급: A 학점 (훌륭합니다!)</div>
      <div class="grade-card grade-b" v-else-if="score >= 80">합격 등급: B 학점 (양호합니다.)</div>
      <div class="grade-card grade-c" v-else-if="score >= 70">
        합격 등급: C 학점 (조금 더 분발하세요.)
      </div>
      <div class="grade-card grade-f" v-else>합격 등급: F 학점 (재시험 대상입니다.)</div>
    </div>

    <div class="if-block">
      <h3>3) &lt;template&gt; 태그로 여러 요소 그룹 조건부 렌더링</h3>
      <button @click="showDetails = !showDetails">
        상세 정보 {{ showDetails ? '숨기기' : '펼치기' }}
      </button>
      <template v-if="showDetails">
        <p class="detail-line">래퍼 없이 여러 줄이 한 번에 나타났다 사라집니다.</p>
        <p class="detail-line">
          v-if를 &lt;template&gt;에 붙이면 불필요한 DOM이 추가되지 않습니다.
        </p>
      </template>
    </div>
  </div>
</template>

<style scoped>
.if-block {
  margin-bottom: 12px;
}
.status-line {
  padding: 6px 12px;
  border-radius: 6px;
  display: inline-block;
}
.status-ok {
  background: #eafbf3;
  color: #2c8a5f;
}
.status-warn {
  background: #fff9db;
  color: #997404;
}
.grade-card {
  margin-top: 8px;
  padding: 10px 14px;
  border-radius: 8px;
  font-weight: bold;
}
.grade-a {
  background: #ebfbee;
  color: #2b8a3e;
  border: 1px solid #69db7c;
}
.grade-b {
  background: #e7f5ff;
  color: #1971c2;
  border: 1px solid #74c0fc;
  font-weight: normal;
}
.grade-c {
  background: #fff4e6;
  color: #e8590c;
  border: 1px solid #ffc078;
  font-weight: normal;
}
.grade-f {
  background: #fff5f5;
  color: #c92a2a;
  border: 1px solid #ff8787;
}
.detail-line {
  margin-top: 6px;
  padding: 6px 10px;
  background: #f8f9fa;
  border-radius: 6px;
  font-size: 14px;
}
</style>
