<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

// 날씨와 무관한 외부 API 연동 예시 — dummyjson.com의 랜덤 명언 API
const quote = ref('')
const author = ref('')
const isLoading = ref(false)

const fetchRandomQuote = async () => {
  isLoading.value = true
  try {
    const response = await axios.get('https://dummyjson.com/quotes/random')
    quote.value = response.data.quote
    author.value = response.data.author
  } catch (error) {
    console.error('명언 API 연동 실패:', error)
    quote.value = '명언을 불러오지 못했습니다.'
    author.value = ''
  } finally {
    isLoading.value = false
  }
}

onMounted(fetchRandomQuote)
</script>

<template>
  <div class="quote-box">
    <el-skeleton v-if="isLoading" :rows="2" animated />
    <blockquote v-else class="quote-text">
      “{{ quote }}”
      <footer v-if="author" class="quote-author">— {{ author }}</footer>
    </blockquote>
    <el-button type="primary" plain :loading="isLoading" @click="fetchRandomQuote">
      다른 명언 보기
    </el-button>
  </div>
</template>

<style scoped>
.quote-box {
  text-align: center;
}
.quote-text {
  margin: 0 0 10px;
  padding: 0;
  font-style: italic;
  color: #2c3e50;
  line-height: 1.6;
}
.quote-author {
  margin-top: 6px;
  font-size: 13px;
  color: #7f8c8d;
  font-style: normal;
}
</style>
