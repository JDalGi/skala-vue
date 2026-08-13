<script setup>
import { computed } from 'vue'
import { useConfigStore } from '../../stores/configStore'

const props = defineProps({
  cityItem: { type: Object, required: true },
})

const emit = defineEmits(['select-card', 'click-detail'])

const configStore = useConfigStore()

// [핵심 미션] 스토어의 상태값이 'fahrenheit'일 때만 화씨 공식 적용 연산
const displayTemp = computed(() => {
  const rawTemp = props.cityItem.temp // 기본 원본 데이터는 섭씨 숫자
  if (configStore.unit === 'fahrenheit') {
    return Math.round((rawTemp * 9) / 5 + 32) // 화씨 변환 연산
  }
  return rawTemp // 'celsius'일 때는 원본 그대로 반환
})
</script>

<template>
  <el-card
    class="weather-card"
    :class="{ 'is-hot': cityItem.temp >= 30 }"
    shadow="hover"
    @click="emit('select-card', `${cityItem.name}이 선택되었습니다.`)"
  >
    <h4>{{ cityItem.name }} ({{ cityItem.status }})</h4>
    <p>현재 기온: {{ displayTemp }}{{ configStore.unitSymbol }}</p>
    <!-- 기온 30도를 기준으로 조건부 렌더링(v-if/v-else)되는 뱃지 — 판정 기준은 원본 섭씨 값 -->
    <el-tag v-if="cityItem.temp >= 30" type="danger" effect="dark" round>🔥 더움</el-tag>
    <el-tag v-else type="primary" effect="dark" round>❄️ 선선함</el-tag>
    <!--
      상세보기 버튼.
      @click.stop으로 이벤트 버블링을 막아, 버튼 클릭이 상위 카드의 @click(상태바 갱신)까지
      전파되지 않도록 하고 click-detail emit만 실행되게 함.
    -->
    <el-button
      class="btn-detail"
      size="small"
      type="primary"
      plain
      @click.stop="emit('click-detail', cityItem.name, cityItem.status)"
    >
      상세보기
    </el-button>
  </el-card>
</template>

<style scoped>
.weather-card {
  margin-bottom: 10px;
  cursor: pointer;
  position: relative;
}

/* 기온 30도 이상인 카드의 강조 테두리 — el-card 자체 테두리 색만 바꿔 겹치지 않게 */
.weather-card.is-hot {
  border-color: #ff7675;
}

.btn-detail {
  position: absolute;
  right: 12px;
  top: 15px;
}
</style>
