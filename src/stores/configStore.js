import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useConfigStore = defineStore('config', () => {
  // ── 기온 단위 ──
  // 1. state: 단위를 저장하는 변수 (초기값은 'celsius')
  // 값은 오직 'celsius' 또는 'fahrenheit' 두 가지만 가집니다.
  const unit = ref('celsius')

  // 2. getters: 현재 단위 상태에 맞춰 화면에 뿌릴 기호(℃ / ℉)를 실시간 리턴
  const unitSymbol = computed(() => {
    return unit.value === 'celsius' ? '℃' : '℉'
  })

  // 3. actions: 버튼 클릭 시 'celsius'와 'fahrenheit'를 토글(스위칭)하는 함수
  function toggleUnit() {
    unit.value = unit.value === 'celsius' ? 'fahrenheit' : 'celsius'
  }

  // ── 풍속 단위 (추가 구현) ──
  // 4. state: 풍속 단위를 저장하는 변수 (초기값은 'ms' → m/s)
  const windUnit = ref('ms')

  // 5. getters: 풍속 단위 기호를 실시간 리턴
  const windUnitSymbol = computed(() => {
    return windUnit.value === 'ms' ? 'm/s' : 'km/h'
  })

  // 6. actions: 풍속 단위를 토글하는 함수
  function toggleWindUnit() {
    windUnit.value = windUnit.value === 'ms' ? 'kmh' : 'ms'
  }

  return {
    unit,
    unitSymbol,
    toggleUnit,
    windUnit,
    windUnitSymbol,
    toggleWindUnit,
  }
})
