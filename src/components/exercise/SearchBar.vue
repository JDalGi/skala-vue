<script setup>
import { Search } from '@element-plus/icons-vue'

defineEmits(['update-query'])

defineProps({
  currentQuery: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="search-inner">
    <h3>도시 검색</h3>
    <el-input
      :model-value="currentQuery"
      placeholder="검색할 도시 이름 입력"
      clearable
      :prefix-icon="Search"
      @input="(val) => $emit('update-query', val)"
    />
    <p>
      검색 중인 도시: <strong>{{ currentQuery }}</strong>
    </p>
  </div>
</template>

<style scoped>
.search-inner h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 12px 0;
}

.search-inner p {
  margin-top: 8px;
  font-size: 14px;
  color: #2c3e50;
}
</style>
