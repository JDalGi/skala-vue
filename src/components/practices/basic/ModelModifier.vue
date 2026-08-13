<script setup>
import { ref } from 'vue'

// v-model Modifiers 실습용 reactive 변수 선언
const lazyText = ref('')
const age = ref('')
const userEmail = ref('')
const price = ref('')
const nickname = ref('')
</script>

<template>
  <div class="practice-section">
    <h2>v-model 수식어 (Modifiers) 활용</h2>
    <!-- 1) .lazy 수식어 실습 -->
    <section class="modifier-section mod-lazy">
      <span class="mod-badge">.lazy</span>
      <h3>1) .lazy 수식어 (change 이벤트 시점 반영)</h3>
      <input type="text" v-model.lazy="lazyText" placeholder="입력 후 Enter 또는 외부 클릭" />
      <p>
        실시간이 아닌 확정된 값: <strong>{{ lazyText }}</strong>
      </p>
    </section>

    <!-- 2) .number 수식어 실습 -->
    <section class="modifier-section mod-number">
      <span class="mod-badge">.number</span>
      <h3>2) .number 수식어 (Number 타입 자동 형변환)</h3>
      <input type="text" v-model.number="age" placeholder="나이를 입력하세요" />
      <p>
        입력된 값: <strong>{{ age }}</strong>
      </p>
      <p>
        데이터 타입: <strong>{{ typeof age }}</strong>
      </p>
    </section>

    <!-- 3) .trim 수식어 실습 -->
    <section class="modifier-section mod-trim">
      <span class="mod-badge">.trim</span>
      <h3>3) .trim 수식어 (양끝 공백 자동 제거)</h3>
      <input type="text" v-model.trim="userEmail" placeholder="앞뒤 공백을 포함해 입력해 보세요" />
      <p>
        공백 제거된 값: <strong>"{{ userEmail }}"</strong>
      </p>
      <p>
        문자열 길이: <strong>{{ userEmail.length }}</strong>
      </p>
    </section>

    <!-- 4) 수식어 체이닝 (Chaining) 실습 -->
    <section class="modifier-section mod-chain">
      <span class="mod-badge">.trim.number</span>
      <h3>4) Chaining (수식어 체이닝: .trim.number)</h3>
      <input
        type="text"
        v-model.trim.number="price"
        placeholder="공백과 숫자를 섞어 입력해 보세요"
      />
      <p>
        처리된 값: <strong>"{{ price }}"</strong>
      </p>
      <p>
        데이터 타입: <strong>{{ typeof price }}</strong>
      </p>
    </section>

    <!-- 5) 다른 조합의 수식어 체이닝 (.lazy.trim) -->
    <section class="modifier-section mod-lazytrim">
      <span class="mod-badge">.lazy.trim</span>
      <h3>5) Chaining (수식어 체이닝: .lazy.trim)</h3>
      <input
        type="text"
        v-model.lazy.trim="nickname"
        placeholder="공백 포함 닉네임 입력 후 Enter 또는 외부 클릭"
      />
      <p>
        확정 + 공백 제거된 값: <strong>"{{ nickname }}"</strong>
      </p>
    </section>
  </div>
</template>

<style scoped>
.modifier-section {
  position: relative;
  margin-bottom: 16px;
  padding: 12px 14px 14px;
  border-radius: 8px;
  background: #f8f9fa;
  border-left: 4px solid #adb5bd;
}
.modifier-section h3 {
  margin-top: 4px;
}
.mod-badge {
  position: absolute;
  top: 10px;
  right: 12px;
  font-family: 'Courier New', monospace;
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
  background: #35495e;
  padding: 2px 8px;
  border-radius: 4px;
}
.mod-lazy {
  border-left-color: #748ffc;
}
.mod-number {
  border-left-color: #ffa94d;
}
.mod-trim {
  border-left-color: #63e6be;
}
.mod-chain {
  border-left-color: #42b883;
  background: #eafbf3;
}
.mod-lazytrim {
  border-left-color: #e599f7;
  background: #f8f0fc;
}
</style>
