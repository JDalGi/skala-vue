<script setup>
import { ref } from 'vue'
const comment = ref('')
const isAgreed = ref(false) // 단일 체크박스는 Boolean
const favoriteFruits = ref([]) // 다중 체크박스는 반드시 배열([])로 시작!
const gender = ref('')
const selectedCar = ref('')
const selectedSkills = ref([]) // multiple select는 배열로 저장
</script>

<template>
  <div class="practice-section">
    <h2>모든 HTML Form 요소와 v-model 매핑</h2>
    <div class="form-field">
      <h3>1) Textarea (장문 텍스트)</h3>
      <textarea v-model="comment" placeholder="의견을 남겨주세요"></textarea>
      <p class="state-line">
        데이터 상태: <span class="state-value">{{ comment }}</span>
      </p>
    </div>
    <div class="form-field">
      <h3>2) 단일 Checkbox (동의 여부)</h3>
      <label> <input type="checkbox" v-model="isAgreed" /> 약관에 동의합니다. </label>
      <p class="state-line">
        데이터 상태: <span class="state-value">{{ isAgreed }}</span>
      </p>
    </div>
    <div class="form-field">
      <h3>3) 다중 Checkbox (복수 선택 -> 배열에 저장)</h3>
      <label><input type="checkbox" value="사과" v-model="favoriteFruits" /> 사과</label> &nbsp;
      <label><input type="checkbox" value="바나나" v-model="favoriteFruits" /> 바나나</label> &nbsp;
      <label><input type="checkbox" value="딸기" v-model="favoriteFruits" /> 딸기</label>
      <p class="state-line">
        데이터 상태 (배열): <span class="state-value">{{ favoriteFruits }}</span>
      </p>
    </div>
    <div class="form-field">
      <h3>4) Radio (단일 선택)</h3>
      <label><input type="radio" value="남성" v-model="gender" /> 남성</label> &nbsp;
      <label><input type="radio" value="여성" v-model="gender" /> 여성</label>
      <p class="state-line">
        데이터 상태: <span class="state-value">{{ gender }}</span>
      </p>
    </div>
    <div class="form-field">
      <h3>5) Select (드롭다운 선택)</h3>
      <select v-model="selectedCar">
        <option value="">-- 선택하세요 --</option>
        <option value="tesla">테슬라</option>
        <option value="hyundai">현대자동차</option>
        <option value="bmw">BMW</option>
      </select>
      <p class="state-line">
        데이터 상태: <span class="state-value">{{ selectedCar }}</span>
      </p>
    </div>
    <div class="form-field">
      <h3>6) Select Multiple (복수 선택 드롭다운)</h3>
      <select v-model="selectedSkills" multiple>
        <option value="vue">Vue</option>
        <option value="react">React</option>
        <option value="angular">Angular</option>
      </select>
      <p class="state-line">
        데이터 상태 (배열): <span class="state-value">{{ selectedSkills }}</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.form-field {
  padding: 12px 0;
  border-bottom: 1px dashed #e9ecef;
}
.form-field:last-child {
  border-bottom: none;
}
.form-field textarea {
  width: 100%;
  min-height: 60px;
  padding: 8px 10px;
  border: 1px solid #ced4da;
  border-radius: 4px;
  font-family: inherit;
  resize: vertical;
}
.state-line {
  margin-top: 6px;
}
.state-value {
  display: inline-block;
  padding: 2px 10px;
  border-radius: 999px;
  background: #eafbf3;
  border: 1px solid #42b883;
  color: #2c8a5f;
  font-weight: 600;
  font-size: 13px;
}
</style>
