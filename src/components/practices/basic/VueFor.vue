<script setup>
import { ref } from 'vue'

const fruits = ref(['사과', '바나나', '딸기'])
const user = ref({
  name: '홍길동',
  age: 25,
  role: '개발자',
})
const items = ref([
  { id: 'prod_101', name: '아이폰' },
  { id: 'prod_102', name: '갤럭시' },
])
</script>

<template>
  <div class="practice-section">
    <h2>v-for 디렉티브 학습</h2>
    <h3>1) 배열 렌더링</h3>
    <ul class="fruit-list">
      <li class="fruit-chip" v-for="(fruit, index) in fruits" :key="index">
        {{ index + 1 }}번 과일: {{ fruit }}
      </li>
    </ul>
    <h3>2) 객체 렌더링</h3>
    <ul class="kv-list">
      <li class="kv-row" v-for="(value, key, index) in user" :key="key">
        <span class="kv-index">{{ index }}</span> {{ key }} : {{ value }}
      </li>
    </ul>
    <h3>3) 배열 내 객체 렌더링</h3>
    <ul class="product-list">
      <li class="product-card" v-for="(item, index) in items" :key="item.id">
        [{{ index }}] {{ item.name }}
      </li>
    </ul>
    <h3>4) 정수 범위 렌더링 (v-for="n in N")</h3>
    <ul class="range-list">
      <li class="range-dot" v-for="n in 5" :key="n">{{ n }}</li>
    </ul>
  </div>
</template>

<style scoped>
.fruit-list {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.fruit-chip {
  padding: 6px 12px;
  background: #eafbf3;
  border: 1px solid #42b883;
  border-radius: 999px;
  font-size: 13px;
  color: #2c8a5f;
}
.kv-list {
  list-style: none;
  padding: 0;
  border: 1px solid #e9ecef;
  border-radius: 8px;
  overflow: hidden;
}
.kv-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  border-bottom: 1px solid #f1f3f5;
}
.kv-row:last-child {
  border-bottom: none;
}
.kv-row:nth-child(odd) {
  background: #f8f9fa;
}
.kv-index {
  font-size: 11px;
  font-weight: 700;
  color: #fff;
  background: #35495e;
  border-radius: 4px;
  padding: 1px 6px;
}
.product-list {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 10px;
}
.product-card {
  padding: 10px 16px;
  border-radius: 8px;
  background: #ffffff;
  border: 1px solid #e9ecef;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}
.range-list {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 6px;
}
.range-dot {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #35495e;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
