<script setup>
defineProps({
  sortKey: {
    type: String,
    default: 'name',
  },
})

defineEmits(['update-sort-key'])
</script>

<template>
  <div class="sort-box">
    정렬 기준:
    <el-radio-group
      :model-value="sortKey"
      size="small"
      @update:model-value="(val) => $emit('update-sort-key', val)"
    >
      <el-radio-button value="name">이름순</el-radio-button>
      <el-radio-button value="temp">기온순</el-radio-button>
    </el-radio-group>
  </div>
</template>

<style scoped>
.sort-box {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 13px;
  color: #6c757d;
}
</style>
