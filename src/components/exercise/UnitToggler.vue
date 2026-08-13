<script setup>
import { useConfigStore } from '@/stores/configStore'
const configStore = useConfigStore()
</script>

<template>
  <div
    style="
      text-align: center;
      margin-left: auto;
      display: inline-flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      white-space: nowrap;
    "
  >
    <span
      >날씨단위:
      <el-tag size="small">{{
        configStore.unit === 'celsius' ? '섭씨(℃)' : '화씨(℉)'
      }}</el-tag></span
    >
    <el-button size="small" type="primary" @click="configStore.toggleUnit">단위변경</el-button>
    <span class="divider-dot">·</span>
    <span
      >풍속: <el-tag size="small" type="success">{{ configStore.windUnitSymbol }}</el-tag></span
    >
    <el-button size="small" type="success" @click="configStore.toggleWindUnit">풍속변경</el-button>
  </div>
</template>

<style scoped>
.divider-dot {
  color: #999;
  font-weight: bold;
}
</style>
