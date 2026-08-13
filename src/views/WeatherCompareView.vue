<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'

const router = useRouter()
const configStore = useConfigStore()

const cities = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
  { id: 'city_04', name: '울산', temp: 27, status: '구름' },
])

// 기온 높은 순 정렬 (막대 길이는 항상 원본 섭씨 값 기준 — 단위가 바뀌어도 상대 비교가 흔들리지 않도록)
const rankedCities = ref([...cities.value].sort((a, b) => b.temp - a.temp))

// 단위 저장소 상태에 맞춰 화씨 표시값만 별도로 계산 (원본 섭씨 값은 그대로 둔다)
const displayTemp = (rawTemp) => {
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32)
  }
  return rawTemp
}

const goHome = () => {
  router.push('/')
}

const goDetail = (id) => {
  router.push(`/weather/${id}`)
}
</script>

<template>
  <el-card class="compare-container" shadow="never">
    <template #header>
      <h3 style="margin: 0">📊 도시별 기온 비교</h3>
    </template>
    <p class="compare-desc">등록된 도시들의 기온을 높은 순서대로 비교합니다.</p>

    <div class="compare-list">
      <div v-for="(city, index) in rankedCities" :key="city.id" class="compare-item">
        <span class="rank">{{ index + 1 }}위</span>
        <span class="city-name">{{ city.name }}</span>
        <el-progress
          class="temp-bar-wrapper"
          :percentage="Math.round((city.temp / 40) * 100)"
          :show-text="false"
          :stroke-width="14"
          color="#e74c3c"
        />
        <span class="temp-value">{{ displayTemp(city.temp) }}{{ configStore.unitSymbol }}</span>
        <el-tag size="small" type="info">{{ city.status }}</el-tag>
        <el-button size="small" type="primary" plain @click="goDetail(city.id)">
          상세보기
        </el-button>
      </div>
    </div>

    <el-button class="home-btn" type="primary" @click="goHome">
      ← 메인 대시보드로 돌아가기
    </el-button>
  </el-card>
</template>

<style scoped>
.compare-desc {
  color: #555;
  margin-bottom: 16px;
  font-size: 14px;
}

.compare-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.compare-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  background: #f8f9fa;
  border-radius: 8px;
  font-size: 14px;
}

.rank {
  font-weight: 700;
  color: #e67e22;
  min-width: 32px;
}

.city-name {
  font-weight: 600;
  min-width: 40px;
  color: #2c3e50;
}

.temp-bar-wrapper {
  flex: 1;
}

.temp-value {
  font-weight: 700;
  color: #e74c3c;
  min-width: 45px;
  text-align: right;
}

.home-btn {
  margin-top: 16px;
}
</style>
