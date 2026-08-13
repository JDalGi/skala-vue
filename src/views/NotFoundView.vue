<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const goHome = () => {
  router.push({ name: 'WeatherHome' })
}
</script>
<template>
  <div class="not-found-container">
    <el-result icon="warning" title="페이지를 찾을 수 없습니다.">
      <template #sub-title>
        <p>
          요청하신 주소가 존재하지 않거나,<br />
          아직 개발되지 않았습니다.
        </p>
      </template>
      <template #extra>
        <el-button type="primary" @click="goHome">날씨 메인으로 이동</el-button>
      </template>
    </el-result>
  </div>
</template>

<style scoped>
.not-found-container {
  display: flex;
  justify-content: center;
  padding: 20px 0;
}
</style>
