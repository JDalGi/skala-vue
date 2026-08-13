<script setup>
import { computed, ref, watchEffect, watch } from 'vue'

import BaseDashboardCard from './BaseDashboardCard.vue'
import SearchBar from './SearchBar.vue'
import WeatherCard from './WeatherCard.vue'
import SortToggle from './SortToggle.vue'
import StatusBar from './StatusBar.vue'

// v-for로 반복 출력할 날씨 데이터 배열 (id/name/temp/status 구조)
const weatherList = ref([
  { id: 'city_01', name: '서울', temp: 28, status: '맑음' },
  { id: 'city_02', name: '수원', temp: 24, status: '비' },
  { id: 'city_03', name: '부산', temp: 26, status: '구름' },
  { id: 'city_04', name: '울산', temp: 27, status: '구름' },
])

// 검색 input에 :value/@input으로 양방향 바인딩할 검색어 상태
const searchQuery = ref('')

// 카드를 클릭했을 때 상태바에 표시할 텍스트 (초기 안내 문구)
const selectedCityInfo = ref('카드를 클릭하거나 검색해 보세요.')

// [상세보기] 클릭 시 window.alert로 해당 도시의 날씨 상태를 띄우는 함수
const showDetail = (cityName, status) => {
  window.alert(`${cityName}의 현재 날씨는 [${status}] 상태입니다.`)
}

// .once: 도움말은 최초 1회만 안내
const showHelp = () => {
  window.alert('카드를 클릭하면 상태바가 갱신되고, [상세보기]는 개별 알림을 띄웁니다.')
}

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
        <button class="help-btn" @click.once="showHelp">도움말</button>
      </h3>

      <!--
        정렬 기준 토글 버튼.
        SortToggle 컴포넌트로 분리하여 props/emits 패턴 적용.
      -->
      <SortToggle :sort-key="sortKey" @update-sort-key="(key) => (sortKey = key)" />

      <!--
        WeatherCard에 :city-item으로 각 항목을 내려주고,
        @select-card emit → selectedCityInfo 갱신,
        @click-detail emit → showDetail(cityName, status) 실행.
        WeatherCard는 slot을 통해 BaseDashboardCard 안에 시각적으로 배치되지만,
        바인딩은 WeatherParent 스코프에서 이루어진다.
      -->
      <WeatherCard
        v-for="item in sortedWeatherList"
        :key="item.id"
        :city-item="item"
        @select-card="(msg) => (selectedCityInfo = msg)"
        @click-detail="showDetail"
      />

      <p
        v-if="sortedWeatherList.length === 0"
        style="text-align: center; color: #e74c3c; padding: 10px 0"
      >
        검색 결과와 일치하는 도시가 없습니다..ㅠ
      </p>
    </BaseDashboardCard>

    <!-- 카드 클릭 시 선택된 도시 안내 문구가 표시되는 상태바 (StatusBar 컴포넌트로 분리) -->
    <StatusBar :message="selectedCityInfo" />

    <!-- v-once: 최초 렌더링 시점 데이터 개수로 고정, 이후 갱신 안 됨 -->
    <p class="footnote" v-once>※ 초기 등록된 도시 수: {{ weatherList.length }}개</p>
  </div>
</template>

<style scoped>
/* dashboard 전체 레이아웃 */
.dashboard-wrapper {
  max-width: 600px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Pretendard', 'Noto Sans KR', sans-serif;
}

/* 지역별 날씨 현황 섹션 제목 */
.dashboard-wrapper h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 700;
  color: #2c3e50;
  margin: 0 0 12px 0;
}

/* 초기 등록 도시 수 고정 안내 */
.footnote {
  margin-top: 12px;
  font-size: 12px;
  color: #95a5a6;
  text-align: right;
}
</style>
