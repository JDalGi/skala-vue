<script setup>
import { watchEffect } from 'vue'
import { ref, computed, watch, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import axios from 'axios'

import BaseDashboardCard from '../components/exercise/BaseDashboardCard.vue'
import SearchBar from '../components/exercise/SearchBar.vue'
import WeatherCard from '../components/exercise/WeatherCard.vue'
import SortToggle from '../components/exercise/SortToggle.vue'
import StatusBar from '../components/exercise/StatusBar.vue'
import RandomQuote from '../components/exercise/RandomQuote.vue'
import { Loading } from '@element-plus/icons-vue'
import { ElMessageBox } from 'element-plus'

const router = useRouter()
const route = useRoute()

// v-for로 반복 출력할 날씨 데이터 배열. 실제 API 데이터를 받아와 채워질 빈 배열로 시작한다.
const weatherList = ref([])

// 통신 중임을 표시하는 로딩 상태
const isLoading = ref(false)

// OpenWeatherMap 필수 연동 규격 정의
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather'

// 4개 도시의 실제 실시간 데이터를 병렬로 긁어오는 비동기 파이프라인 함수
const fetchRealTimeWeather = async () => {
  isLoading.value = true
  try {
    const [seoulRes, suwonRes, busanRes, ulsanRes] = await Promise.all([
      axios.get(`${BASE_URL}?q=Seoul&appid=${API_KEY}&units=metric&lang=kr`),
      axios.get(`${BASE_URL}?q=Suwon&appid=${API_KEY}&units=metric&lang=kr`),
      axios.get(`${BASE_URL}?q=Busan&appid=${API_KEY}&units=metric&lang=kr`),
      axios.get(`${BASE_URL}?q=Ulsan&appid=${API_KEY}&units=metric&lang=kr`),
    ])

    // 기존 자식 컴포넌트(WeatherCard)가 요구하는 프로퍼티 규격에 맞춰 JSON 알맹이 맵핑
    weatherList.value = [
      {
        id: 'city_01',
        name: '서울',
        temp: seoulRes.data.main.temp,
        status: seoulRes.data.weather[0].description,
      },
      {
        id: 'city_02',
        name: '수원',
        temp: suwonRes.data.main.temp,
        status: suwonRes.data.weather[0].description,
      },
      {
        id: 'city_03',
        name: '부산',
        temp: busanRes.data.main.temp,
        status: busanRes.data.weather[0].description,
      },
      {
        id: 'city_04',
        name: '울산',
        temp: ulsanRes.data.main.temp,
        status: ulsanRes.data.weather[0].description,
      },
    ]
    console.log('[API 통신 완료] 실시간 기상 장부 동기화:', weatherList.value)
  } catch (error) {
    console.error('날씨 API 연동 실패:', error)
  } finally {
    isLoading.value = false
  }
}

// 검색 input에 :value/@input으로 양방향 바인딩할 검색어 상태
const searchQuery = ref('')

// 카드를 클릭했을 때 상태바에 표시할 텍스트 (초기 안내 문구)
const selectedCityInfo = ref('카드를 클릭하거나 검색해 보세요.')

// .once: 도움말은 최초 1회만 안내
const showHelp = () => {
  ElMessageBox.alert(
    '카드를 클릭하면 상태바가 갱신되고, [상세보기]는 개별 알림을 띄웁니다.',
    '도움말',
    {
      confirmButtonText: '확인',
    },
  )
}

// 초기 마운트 시 주소창의 쿼리(?search=) 스트링 읽어서 상태 복원
onMounted(() => {
  if (route.query.search) {
    searchQuery.value = route.query.search
  }
  fetchRealTimeWeather()
})
// 타이핑될 때마다 주소창의 쿼리 스트링 값을 실시간 푸시 개편
watch(searchQuery, (newQuery) => {
  router.push({
    path: route.path,
    query: { search: newQuery || undefined },
  })
})

const filteredWeatherList = computed(() => {
  const query = searchQuery.value.trim() // 사용자가 입력한 검색어의 앞 뒤 공백 제거

  if (!query) {
    return weatherList.value
  } // 검색어가 비어있을 경우 weatherList 값들을 보여준다

  return weatherList.value.filter((item) => item.name.includes(query)) // 검색어가 포함된 도시들을 필터링하여 실시간으로 뱉어냄
})

// 정렬 기준 ('name' | 'temp')
const sortKey = ref('name')

// 검색 필터링된 리스트를 정렬 기준에 따라 재정렬
const sortedWeatherList = computed(() => {
  const list = [...filteredWeatherList.value]

  if (sortKey.value === 'temp') {
    return list.sort((a, b) => b.temp - a.temp) // 기온 높은 순
  }

  return list.sort((a, b) => a.name.localeCompare(b.name)) // 이름 가나다순
})

watch(selectedCityInfo, (newInfo) => {
  console.log(`[watch 감지] 상태 바 문구가 업데이트 됨 -> "${newInfo}"`)
})

// 정렬 기준이 바뀔 때마다 콘솔로그 작성
watch(sortKey, (newKey) => {
  console.log(`[watch 감지] 정렬 기준 변경됨 -> "${newKey}"`)
})

watchEffect(() => {
  console.log(
    `[watchEffect 자동 호출] 현재 검색어 '${searchQuery.value}'에 매칭되는 API 데이터 필터링함.`,
  )
})

// 자식 카드 컴포넌트의 상세보기 신호를 받으면 해당 ID 주소로 라우터 점프 실행
const handleDetailJump = (id) => {
  router.push(`/weather/${id}`)
}
</script>

<template>
  <div class="dashboard-wrapper">
    <!-- 도시 이름 검색 영역 -->
    <!--
      Slot으로 전달되는 SearchBar는 시각적으로 BaseDashboardCard 내부에 위치하지만,
      스크립트적으로는 WeatherParent의 스코프에서 평가되므로 직접 바인딩/통신이 가능하다.
    -->
    <BaseDashboardCard>
      <!--
        SearchBar에 :current-query로 searchQuery를 내려주고,
        @update-query emit을 받아 searchQuery를 갱신한다.
      -->
      <SearchBar :current-query="searchQuery" @update-query="(val) => (searchQuery = val)" />
    </BaseDashboardCard>

    <!-- 지역별 날씨 카드 목록 -->
    <BaseDashboardCard>
      <h3>
        지역별 날씨 현황
        <!-- once: 도움말 alert는 최초 클릭 시 한 번만 뜸 -->
        <el-button class="help-btn" size="small" text @click.once="showHelp">도움말</el-button>
      </h3>

      <!--
        정렬 기준 토글 버튼.
        SortToggle 컴포넌트로 분리하여 props/emits 패턴 적용.
      -->
      <SortToggle :sort-key="sortKey" @update-sort-key="(key) => (sortKey = key)" />

      <!-- 통신 중에는 안내 문구만, 완료되면 카드 목록으로 교체 -->
      <div v-if="isLoading" style="text-align: center; padding: 20px 0; color: #3498db">
        <el-icon class="is-loading" :size="20"><Loading /></el-icon>
        <p style="margin: 8px 0 0; font-weight: bold">
          🛰️ 글로벌 기상 위성으로부터 실시간 기상 데이터를 수신 중입니다...
        </p>
      </div>
      <template v-else>
        <!--
          WeatherCard에 :city-item으로 각 항목을 내려주고,
          @select-card emit → selectedCityInfo 갱신,
          @click-detail emit 대신 item.id를 직접 넘겨 라우터로 상세 화면 이동.
          WeatherCard는 slot을 통해 BaseDashboardCard 안에 시각적으로 배치되지만,
          바인딩은 WeatherHomeView 스코프에서 이루어진다.
        -->
        <WeatherCard
          v-for="item in sortedWeatherList"
          :key="item.id"
          :city-item="item"
          @select-card="(msg) => (selectedCityInfo = msg)"
          @click-detail="handleDetailJump(item.id)"
        />

        <el-empty
          v-if="sortedWeatherList.length === 0"
          description="검색 결과와 일치하는 도시가 없습니다..ㅠ"
          :image-size="80"
        />
      </template>
    </BaseDashboardCard>

    <!-- 날씨와 무관한 외부 API(dummyjson 랜덤 명언) 연동 예시 -->
    <BaseDashboardCard>
      <h3>💬 오늘의 한마디</h3>
      <RandomQuote />
    </BaseDashboardCard>

    <StatusBar :message="selectedCityInfo" />

    <!-- API 응답으로 채워지는 배열이라 v-once로 고정하면 항상 0개로 보인다. 실시간 갱신으로 변경 -->
    <p class="footnote">※ 현재 등록된 도시 수: {{ weatherList.length }}개</p>
  </div>
</template>
