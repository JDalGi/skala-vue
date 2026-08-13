<script setup>
import { ref } from 'vue'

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
</script>

<template>
  <div class="dashboard-wrapper">
    <!-- 도시 이름 검색 영역 -->
    <section class="search-box">
      <h3>도시 검색</h3>
      <!-- input type="text" v-model="searchQuery" placeholder="검색할 도시 이름 입력" / -->
      <!--
        v-model 대신 :value + @input으로 직접 양방향 바인딩을 구현.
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
      <!--
        v-for로 weatherList를 순회하며 카드 반복 렌더링.
        :key는 배열 항목의 고유 id(item.id)를 바인딩해 Vue가 각 카드를 정확히 추적하도록 함.
      -->
      <div
        v-for="item in weatherList"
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
    </section>

    <!-- 카드 클릭 시 선택된 도시 안내 문구가 표시되는 상태바 -->
    <div class="status-bar">
      {{ selectedCityInfo }}
    </div>

    <!-- v-once: 최초 렌더링 시점 데이터 개수로 고정, 이후 갱신 안 됨 -->
    <p class="footnote" v-once>※ 초기 등록된 도시 수: {{ weatherList.length }}개</p>
  </div>
</template>
