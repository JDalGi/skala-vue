<script setup>
import { computed, ref, watchEffect, watch } from 'vue'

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
    <section class="search-box">
      <h3>도시 검색</h3>
      <!-- input type="text" v-model="searchQuery" placeholder="검색할 도시 이름 입력" / -->
      <!--
        v-model 대신 :value + @input으로 양방향 바인딩 구현.
        e.target.value에는 한글 조합 중 입력값도 그대로 반영되어 한글 검색이 정상 동작한다.
      -->
      <input
        type="text"
        :value="searchQuery"
        @input="(e) => (searchQuery = e.target.value)"
        placeholder="검색할 도시 이름 입력"
      />
      <!-- 입력한 검색어를 그대로 화면에 출력 -->
      <p>
        검색 중인 도시: <strong>{{ searchQuery }}</strong>
      </p>
    </section>

    <!-- 지역별 날씨 카드 목록 -->
    <section class="list-box">
      <h3>
        지역별 날씨 현황
        <!-- once: 도움말 alert는 최초 클릭 시 한 번만 뜸 -->
        <button class="help-btn" @click.once="showHelp">도움말</button>
      </h3>

      <!-- 정렬 기준 토글 버튼 -->
      <div class="sort-box">
        정렬 기준:
        <button :class="{ active: sortKey === 'name' }" @click="sortKey = 'name'">이름순</button>
        <button :class="{ active: sortKey === 'temp' }" @click="sortKey = 'temp'">기온순</button>
      </div>

      <!--
        v-for로 sortedWeatherList(검색 필터링 + 정렬 완료된 배열)를 순회하며 카드 반복 렌더링.
        :key는 배열 항목의 고유 id(item.id)를 바인딩해 Vue가 각 카드를 정확히 추적하도록 함.
      -->
      <div
        v-for="item in sortedWeatherList"
        :key="item.id"
        class="weather-card"
        :class="{ 'is-hot': item.temp >= 25 }"
        @click="selectedCityInfo = `${item.name}이 선택되었습니다.`"
      >
        <h4>{{ item.name }} ({{ item.status }})</h4>
        <p>현재 기온: {{ item.temp }}°C</p>
        <!-- v-if/else: 기온 25도를 기준으로 조건부 렌더링 -->
        <span v-if="item.temp >= 25" class="badge hot">🔥 더움 (25도 이상)</span>
        <span v-else class="badge cool">❄️ 선선함 (25도 미만)</span>
        <!--
          @click.stop으로 이벤트 버블링을 막아, 버튼 클릭이 상위 카드의 상태바 갱신까지
          전파되지 않도록 하고 showDetail만 실행되게 함.
        -->
        <button class="btn-detail" @click.stop="showDetail(item.name, item.status)">
          상세보기
        </button>
      </div>

      <p
        v-if="sortedWeatherList.length === 0"
        style="text-align: center; color: #e74c3c; padding: 10px 0"
      >
        검색 결과와 일치하는 도시가 없습니다..ㅠ
      </p>
    </section>

    <!-- 카드 클릭 시 선택된 도시 안내 문구가 표시되는 상태바 -->
    <div class="status-bar">
      {{ selectedCityInfo }}
    </div>

    <!-- v-once: 최초 렌더링 시점 데이터 개수로 고정, 이후 갱신 안 됨 -->
    <p class="footnote" v-once>※ 초기 등록된 도시 수: {{ weatherList.length }}개</p>
  </div>
</template>
