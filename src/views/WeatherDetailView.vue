<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useConfigStore } from '@/stores/configStore'
import axios from 'axios'

const route = useRoute()
const router = useRouter()
const configStore = useConfigStore()

const cityData = ref(null)
const forecastList = ref([])
const isLoading = ref(false)

// 라우터 ID 파라미터를 실제 OpenWeatherMap 쿼리용 영문/한글 명칭과 매핑하는 사전 장부
const cityMapping = {
  city_01: { english: 'Seoul', korean: '대한민국 서울특별시' },
  city_02: { english: 'Suwon', korean: '경기도 수원시 영통구' },
  city_03: { english: 'Busan', korean: '부산광역시 해운대구' },
  city_04: { english: 'Ulsan', korean: '울산광역시 동구' },
}

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY

onMounted(async () => {
  const id = route.params.cityId // 주소에서 city_?? 을 꺼낸다
  const targetCity = cityMapping[id]

  if (targetCity) {
    isLoading.value = true
    try {
      // 현재 날씨와 3시간 단위 예보를 동시에 요청 (Promise.all 병렬 처리)
      const [currentRes, forecastRes] = await Promise.all([
        axios.get(
          `https://api.openweathermap.org/data/2.5/weather` +
            `?q=${targetCity.english}&appid=${API_KEY}&units=metric&lang=kr`,
        ),
        axios.get(
          `https://api.openweathermap.org/data/2.5/forecast` +
            `?q=${targetCity.english}&appid=${API_KEY}&units=metric&lang=kr&cnt=5`,
        ),
      ])

      const raw = currentRes.data
      // 화면 템플릿 구조가 깨지지 않도록 JSON 알맹이를 정확히 역매핑
      cityData.value = {
        name: targetCity.korean,
        temp: raw.main.temp, // 섭씨 온도 원본 기록
        status: raw.weather[0].description,
        humidity: `${raw.main.humidity}%`,
        wind: raw.wind.speed,
      }

      // 3시간 간격 예보 5건을 카드 규격에 맞춰 정리
      forecastList.value = forecastRes.data.list.map((item) => ({
        time: item.dt_txt.slice(11, 16), // "2026-08-13 09:00:00" → "09:00"
        temp: item.main.temp, // 섭씨 온도 원본 기록
        status: item.weather[0].description,
      }))
    } catch (error) {
      console.error('상세 정보 로딩 중 네트워크 에러 발생:', error)
    } finally {
      isLoading.value = false
    }
  }
})

// 상세 정보창에서도 화씨 상태일 때 기온을 자동 변환
const displayTemp = computed(() => {
  if (!cityData.value) return 0 // 아직 못 불러왔을 때 대비
  const rawTemp = cityData.value.temp // 원본 섭씨 온도
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32) // 화씨 공식 적용
  }
  return rawTemp // celsius 상태일 땐 원본 반환
})

// 3시간 단위 예보 목록에도 동일한 섭씨/화씨 변환 로직 적용
const displayForecastList = computed(() => {
  return forecastList.value.map((item) => ({
    ...item,
    displayTemp:
      configStore.unit === 'fahrenheit' ? Math.round((item.temp * 9) / 5 + 32) : item.temp,
  }))
})

// 풍속 단위 변환 (m/s → km/h: ×3.6)
const displayWind = computed(() => {
  if (!cityData.value) return 0
  const rawWind = cityData.value.wind // 원본 m/s 풍속
  if (configStore.windUnit === 'kmh') {
    return (rawWind * 3.6).toFixed(1) // km/h 변환
  }
  return rawWind.toFixed(1) // m/s 그대로
})
</script>

<template>
  <el-card class="detail-container" shadow="never">
    <template #header>
      <h3 style="margin: 0">지역별 상세 기상 관측 정보</h3>
    </template>

    <el-skeleton v-if="isLoading" :rows="4" animated />
    <template v-else>
      <div v-if="cityData">
        <el-descriptions :title="`📍 지정 지역: ${cityData.name}`" :column="1" border>
          <el-descriptions-item label="실시간 기온">
            <strong>{{ displayTemp }}{{ configStore.unitSymbol }}</strong>
          </el-descriptions-item>
          <el-descriptions-item label="기상 현황">{{ cityData.status }}</el-descriptions-item>
          <el-descriptions-item label="대기 습도">{{ cityData.humidity }}</el-descriptions-item>
          <el-descriptions-item label="현재 풍속">
            <strong>{{ displayWind }}{{ configStore.windUnitSymbol }}</strong>
          </el-descriptions-item>
        </el-descriptions>

        <!-- OpenWeatherMap /forecast 추가 연동: 3시간 간격 예보 -->
        <div v-if="displayForecastList.length > 0" class="forecast-section">
          <h4>🕒 3시간 단위 예보</h4>
          <div class="forecast-list">
            <el-card
              v-for="item in displayForecastList"
              :key="item.time"
              class="forecast-item"
              shadow="never"
            >
              <div class="forecast-time">{{ item.time }}</div>
              <div class="forecast-temp">{{ item.displayTemp }}{{ configStore.unitSymbol }}</div>
              <div class="forecast-status">{{ item.status }}</div>
            </el-card>
          </div>
        </div>
      </div>
      <el-empty
        v-else
        description="해당 지역의 상세 데이터 장부가 존재하지 않거나 에러가 발생했습니다."
      />
    </template>

    <el-button class="back-btn" type="primary" @click="router.push('/')">
      ← 메인 대시보드로 돌아가기
    </el-button>
  </el-card>
</template>

<style scoped>
.detail-container {
  margin: 0 auto;
}
.back-btn {
  margin-top: 16px;
}
.forecast-section {
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px dashed #dfe4ea;
}
.forecast-section h4 {
  margin: 0 0 10px;
  font-size: 14px;
  color: #2c3e50;
}
.forecast-list {
  display: flex;
  gap: 8px;
  overflow-x: auto;
}
.forecast-item {
  flex: 0 0 auto;
  min-width: 72px;
  text-align: center;
  font-size: 12px;
  white-space: nowrap;
}
.forecast-item :deep(.el-card__body) {
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.forecast-time {
  color: #7f8c8d;
  font-weight: bold;
}
.forecast-temp {
  color: #e74c3c;
  font-weight: bold;
}
.forecast-status {
  color: #636e72;
}
</style>
