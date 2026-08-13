<script setup>
defineProps({
  message: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <el-alert class="status-bar" :title="message" type="success" :closable="false" center show-icon />
</template>

<style scoped>
.status-bar {
  font-weight: bold;
}
</style>
