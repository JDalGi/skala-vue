<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const handleGoHome = () => {
  router.push('/')
}
</script>

<template>
  <el-card shadow="never">
    <template #header>
      <h3 style="margin: 0">ℹ️ 서비스 소개</h3>
    </template>
    <div class="description-box">
      <p>
        <strong>날씨 대시보드</strong>는 주요 도시의 실시간 기상 정보를 한눈에 확인할 수 있는
        서비스입니다.
      </p>
      <ul>
        <li>🌡️ 지역별 현재 기온 및 날씨 상태 조회</li>
        <li>🔍 도시 이름 검색을 통한 빠른 필터링</li>
        <li>📋 도시별 상세 기상 관측 정보 (습도, 풍속 등)</li>
        <li>📊 기온 및 이름 기준 정렬 기능</li>
      </ul>
      <p>본 서비스는 Vue.js 3 Composition API와 Vue Router를 활용하여 제작되었습니다.</p>
    </div>
    <el-button class="home-btn" type="primary" @click="handleGoHome"
      >대시보드 홈으로 이동</el-button
    >
  </el-card>
</template>

<style scoped>
.description-box {
  line-height: 1.8;
  color: #2c3e50;
}

.description-box ul {
  padding-left: 20px;
  margin: 10px 0;
}

.description-box li {
  margin-bottom: 6px;
}

.home-btn {
  margin-top: 12px;
}
</style>
