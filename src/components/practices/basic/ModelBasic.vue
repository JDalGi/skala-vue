<script setup>
import { ref } from 'vue'
const text1 = ref('') // v-model용 변수
const text2 = ref('') // 원리 이해용 변수
</script>

<template>
  <div class="practice-section">
    <h2>v-model 양방향 데이터 바인딩</h2>
    <div class="model-compare">
      <div class="model-card">
        <h3>1) v-model 축약 문법 (양방향)</h3>
        <input type="text" v-model="text1" placeholder="여기에 입력하세요" />
        <p>
          입력된 값: <strong>{{ text1 }}</strong>
        </p>
      </div>
      <div class="model-card model-card-manual">
        <h3>2) v-model의 내부 작동 원리 (단방향 + 이벤트)</h3>
        <input
          type="text"
          :value="text2"
          @input="(e) => (text2 = e.target.value)"
          placeholder="원리 파악용 입력창"
        />
        <p>
          입력된 값: <strong>{{ text2 }}</strong>
        </p>
      </div>
      <div class="model-card">
        <h3>3) 같은 변수를 두 입력창이 함께 공유</h3>
        <input type="text" v-model="text1" placeholder="위 1번과 같은 값을 공유" />
        <p>
          동기화된 값: <strong>{{ text1 }}</strong>
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.model-compare {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.model-card {
  padding: 14px;
  border-radius: 10px;
  background: #f8f9fa;
  border: 1px solid #e9ecef;
}
.model-card-manual {
  background: #f1f3ff;
  border: 1px dashed #748ffc;
}
.model-card h3 {
  margin-top: 0;
}
@media (max-width: 560px) {
  .model-compare {
    grid-template-columns: 1fr;
  }
}
</style>
