# skala-vue — Vue 3 학습 & 종합실습

`src/components/practices/`(개념 학습)와 `src/components/exercise/`(과제 구현) 두 축으로 구성된 프로젝트입니다.

- `MODE = 'practice'` → `PracticeApp.vue` — 강의 중 익힌 Vue 개념을 주제별로 훑는 학습 실습
- `MODE = 'exercise'` → `ExerciseApp.vue` — 4일간 이어서 만든 날씨 대시보드 과제 (제출용, **기본값**)

---

## 1. Practice — 개념 학습 (`components/practices/`)

`PracticeApp.vue`가 아래 내용들을 순서대로 이어 붙여 렌더링합니다. 날씨 앱이라는 하나의
소재를 계속 재사용하면서, 다루는 개념만 점점 넓어지는 흐름입니다.

### 1단계 — Vue 기초 문법 (`basic/`, 섹션 1~5)

템플릿 문법과 디렉티브를 하나씩 실습합니다.

| 섹션 | 주제               | 다루는 내용                                                                                                                                            |
| ---- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1    | 학습환경 구성      | `SampleOne`/`SampleTwo` — 프로젝트 셋업 확인, 문자열 보간                                                                                              |
| 2    | Vue Directive      | `v-html`(과 XSS 위험성), `v-text`, `v-bind`(및 축약형 `:`), `:class`/`:style` 바인딩, `v-if`/`v-show`, `v-for`, `v-pre`, `v-cloak`, `v-once`, `v-memo` |
| 3    | Vue Event Handling | `v-on`(`@`) 인라인/메서드 핸들러, 이벤트 객체 접근, 이벤트 수식어(`.stop`, `.prevent`, `.once` 등)                                                     |
| 4    | Vue Form Handling  | `v-model` 기본 바인딩, 폼 전체 양방향 바인딩, 수식어(`.lazy`, `.number`, `.trim`)                                                                      |
| 5    | Vue Style Handling | `<style scoped>`로 컴포넌트 단위 스타일 격리                                                                                                           |

### 2단계 — Composition API (`composition/`, 섹션 6~7)

반응형 시스템의 동작 원리를 다양한 각도로 확인합니다.

| 섹션 | 주제                | 다루는 내용                                                                                                                                   |
| ---- | ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 6    | Reactive State      | `ref`(원시값)와 `reactive`(객체)의 차이                                                                                                       |
| 7    | Computed & Watchers | `computed`(캐싱된 파생 값), `watch`(단일/복수 소스, `deep` 옵션, `reactive` 객체·배열 감시, `ref` 배열 감시), `watchEffect`(의존성 자동 추적) |

### 3단계 — 컴포넌트 아키텍처 (`component/`, 섹션 8~10)

컴포넌트를 쪼개고 다시 조합하는 방법을 다룹니다.

| 섹션 | 주제                | 다루는 내용                                                                             |
| ---- | ------------------- | --------------------------------------------------------------------------------------- |
| 8    | Component Lifecycle | 부모가 `v-if`로 자식을 붙였다 뗐다 하며 마운트/언마운트 훅 시점 관찰                    |
| 9    | Props & Emits       | 부모→자식 단방향 데이터 전달(`props`)과 자식→부모 이벤트 통신(`defineEmits`)            |
| 10   | Component Slot      | 기본 슬롯, 이름 있는 슬롯(`v-slot:name`), 스코프 슬롯(자식 데이터를 부모 템플릿에 노출) |

### 4단계 — 라이브러리 & 실무 도구 (`library/`, 섹션 11~14)

Vue 생태계의 실무 라이브러리와 최신 JS 문법을 연결합니다.

| 섹션 | 주제              | 다루는 내용                                                                         |
| ---- | ----------------- | ----------------------------------------------------------------------------------- |
| 11   | Store             | Pinia(`useCounterStore`)로 컴포넌트 밖 전역 상태 다루기                             |
| 12   | Axios             | `axios.get`으로 실제 날씨 API 호출(`AxiosWeather`), REST API CRUD 실습(`AxiosJson`) |
| 13   | Element Plus      | 외부 UI 라이브러리 컴포넌트(`el-*`) 사용법                                          |
| 14   | Modern JavaScript | ES6+ 문법(구조분해, 스프레드/불변성, `async/await` 체이닝)을 활용한 미니 과제 3종   |

> 과제3의 컴포넌트 분리는 8~10번, 과제5의 Pinia는 11번, 과제6의 Axios는 12번에서 익힌 개념을 Exercise에 적용하였습니다.

### 베이스 템플릿 대비 커스터마이징

기본 템플릿([bottletiger/skala-vue](https://github.com/bottletiger/skala-vue/tree/main/src/components/practices))과
diff한 결과, `basic/` 아래 거의 모든 예제에서 **① 원본 예제 케이스에 최소 1개 이상의 추가 케이스를 덧붙이고,
② 순수 인라인 스타일 대신 클래스 기반 카드/배지 UI를 입히는** 두 가지 패턴이 반복적으로 적용되어 있었습니다.
`composition/`·`component/`는 대부분 Prettier 포맷팅(줄바꿈) 차이뿐이라 별도 표기하지 않았습니다.

| 섹션 | 파일                   | 원본 대비 추가한 것                                                                                                                    |
| ---- | ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | `SampleOne.vue`        | 객체(`visitor`)의 프로퍼티 변경도 반응형으로 감지되는 케이스 추가                                                                      |
| 2    | `VueHtml.vue`          | 태그 구조(`<ul><li>`)가 통째로 렌더링되는 `v-html` 리스트 케이스 추가                                                                  |
| 2    | `VueHtmlXss.vue`       | 위험 구역임을 시각적으로 강조하는 경고 라벨/스타일 추가                                                                                |
| 2    | `VueText.vue`          | `content.length`(파생값) 표시 추가                                                                                                     |
| 2    | `VueBind.vue`          | 여러 속성을 객체로 묶어 한 번에 바인딩하는 `v-bind="linkAttrs"` 케이스 추가                                                            |
| 2    | `VueBindClass.vue`     | `isRounded` 토글로 배열+객체 혼합 클래스 바인딩 케이스 추가                                                                            |
| 2    | `VueBindStyle.vue`     | `temperature` 값에 따라 색상이 계산되는 조건부 스타일 케이스 추가                                                                      |
| 2    | `VueBindShorthand.vue` | `:title` 축약 문법 케이스 추가                                                                                                         |
| 2    | `VueIf.vue`            | `<template v-if>`로 여러 요소를 묶어 조건부 렌더링하는 케이스 추가                                                                     |
| 2    | `VueShow.vue`          | 별도 상태(`isPanelOpen`)로 독립 동작하는 `v-show` 패널 추가                                                                            |
| 2    | `VueFor.vue`           | 리스트를 카드/칩 스타일로 렌더링                                                                                                       |
| 2    | `VuePre.vue`           | 블록 전체가 `v-pre`로 그대로 출력되는 케이스 추가                                                                                      |
| 2    | `VueCloak.vue`         | 중첩된 영역이 각자 독립적으로 가려지는 케이스 추가                                                                                     |
| 2    | `VueOnce.vue`          | 블록 전체에 `v-once`를 적용하는 케이스 추가                                                                                            |
| 2    | `VueMemo.vue`          | 서로 다른 기준(`name`/`age`)으로 캐싱되는 `v-memo` 비교 케이스 추가                                                                    |
| 3    | `EventBasic.vue`       | 인라인 다중 statement(`logCount++; console.log(...)`) 케이스 추가                                                                      |
| 3    | `EventObject.vue`      | 키보드 이벤트(`$event.key`, `keyCode`) 활용 케이스 추가                                                                                |
| 3    | `EventModifier.vue`    | `.once` 수식어로 최초 클릭만 반응하는 카운트 케이스 추가                                                                               |
| 4    | `ModelBasic.vue`       | 축약 문법 vs 내부 동작 원리를 나란히 비교하는 카드 레이아웃 추가                                                                       |
| 4    | `ModelForm.vue`        | 다중 선택(`selectedSkills` 배열)을 다루는 `<select multiple>` 케이스 추가                                                              |
| 4    | `ModelModifier.vue`    | `nickname` 필드 추가, 수식어별 배지(`.lazy`/`.number`/`.trim`) UI                                                                      |
| 5    | `StyleScoped.vue`      | `v-bind()`로 스크립트 값(`accentColor`)을 scoped style에 실시간으로 흘려보내는 케이스 추가                                             |
| 12   | `AxiosWeather.vue`     | API 키를 하드코딩(`'8964edc6...'`) 대신 `import.meta.env.VITE_WEATHER_API_KEY`로 교체, 위경도를 개인 위치 좌표로 변경                  |
| 14   | `EcmaScript.vue`       | `catch (error)`에서 비워두던 예외 처리를 `console.error(error)`로 실제 로깅 (ESLint `no-unused-vars` 해결, 위 Exercise 섹션과 동일 건) |

---

## 2. Exercise — 과제 구현 (`components/exercise/`, `views/`, `stores/`)

Vue 3 + Vite 기반 종합실습 과제. 정적 Mockup에서 시작해 Composition API, 컴포넌트 분리,
Vue Router, Pinia, Axios(외부 API 연동)까지 4일간 단계적으로 확장한 날씨 대시보드입니다.

- **배포 주소**: https://jdalgi.github.io/skala-vue/

### 과제별 적용 개념

#### 과제1 — Mockup (`components/exercise/WeatherMockup.vue`)

- `ref`로 정적 배열을 만들어 `v-for`로 카드 목록 렌더링
- `v-if`/`v-else`로 기온 25도 기준 배지 조건부 표시
- `v-once`(최초 렌더링 고정), `@click.once`(최초 1회만 안내) 등 디렉티브 실습

#### 과제2 — Composition API (`components/exercise/WeatherComposition.vue`)

- `ref`/`computed`/`watch`/`watchEffect`를 이용한 반응형 검색·정렬 로직
- 과제1의 정적 마크업을 Composition API 스타일로 재작성

#### 과제3 — Component 분리 (`components/exercise/WeatherParent.vue` + 자식 컴포넌트)

- `BaseDashboardCard`(슬롯), `SearchBar`, `SortToggle`, `WeatherCard`, `StatusBar`로 책임 분리
- `props`/`defineEmits`로 부모-자식 간 단방향 데이터 흐름 + 이벤트 통신 구현
- 이 단계에서 만든 `WeatherCard.vue`가 과제4~6까지 계속 재사용됨

#### 과제4 — Vue Router (`router/index.js`, `views/WeatherHomeView.vue` 등)

- `createRouter` + `createWebHistory`로 SPA 라우팅 구성
- 정적 import(첫 화면)와 동적 import `() => import(...)`(지연 로딩) 구분 적용
- 동적 세그먼트(`/weather/:cityId`)로 상세 페이지 구현, catch-all(`/:pathMatch(.*)*`)로 404 처리
- `useRouter`/`useRoute`로 이동(`router.push`)과 현재 주소 읽기(`route.params`, `route.query`) 구분
- `watch`로 검색어를 쿼리 스트링(`?search=`)에 실시간 반영, `onMounted`에서 복원
- `WeatherDetailView.vue`는 과제4 시점엔 요구사항대로 Mock Data를 활용했으나, 과제6에서 가이드 지시에 따라 실제 OpenWeatherMap API 호출로 교체됨 (정상적인 단계적 진화 — 아래 과제6 참고)

#### 과제5 — Pinia (`stores/configStore.js`, `components/exercise/UnitToggler.vue`)

- `defineStore`의 Setup Store 방식으로 전역 저장소 구성 (`state`=`ref`, `getters`=`computed`, `actions`=일반 함수)
- 부모-자식 관계가 아닌 컴포넌트들(`UnitToggler`, `WeatherCard`, `WeatherDetailView`)이 props/emits 없이 같은 값을 공유
- 섭씨/화씨 단위 변환을 여러 화면에서 일관되게 적용

#### 과제6 — Axios (`views/WeatherHomeView.vue`, `views/WeatherDetailView.vue`)

- `axios.get()`으로 OpenWeatherMap 실제 API 호출, 기존 mock 배열을 실시간 데이터로 교체
- `async/await` + `Promise.all`로 여러 도시를 동시에 병렬 요청 (순차 요청 대비 응답 속도 개선)
- `try/catch/finally`로 통신 실패 처리와 `isLoading` 상태 관리 (finally에서 로딩 상태 해제 보장)
- API 응답 구조(`response.data.main.temp`, `response.data.weather[0].description`)를 기존 카드 컴포넌트 규격에 맞게 매핑

#### 추가 확장 — 요구사항 ②③ (OpenWeatherMap API 추가 · 기타 외부 API)

- **OpenWeatherMap `/forecast`**: `WeatherDetailView.vue`에 3시간 단위 예보 5건 추가 (현재 날씨와 `Promise.all`로 동시 요청)
- **dummyjson.com 랜덤 명언 API**: `components/exercise/RandomQuote.vue` 신규 작성, 날씨와 무관한 외부 API 연동 사례로 대시보드에 카드 추가

#### UI 라이브러리 — Element Plus

- `package.json`에 있던 `element-plus`를 실제 대시보드에 적용
- `el-card`, `el-input`, `el-button`, `el-tag`, `el-radio-group`, `el-descriptions`, `el-progress`, `el-result`, `el-skeleton`, `el-empty`, `ElMessageBox` 등으로 기존 커스텀 마크업을 컴포넌트 기반으로 교체
- 단, 과제4 요구사항이 명시한 `RouterLink` 사용은 리터럴하게 유지 (내비게이션은 `el-menu` 대신 `<RouterLink>` + Element Plus 스타일 조합)

#### 빌드 & 배포

- **ESLint/Prettier**: `npm run lint`(oxlint → eslint), `npm run format`(prettier)으로 코드 품질 관리
- **환경 변수**: API 키를 `.env.local`(`VITE_WEATHER_API_KEY`)로 분리, `import.meta.env.VITE_WEATHER_API_KEY`로 코드에서 참조. `.gitignore`의 `*.local` 규칙으로 Git 업로드 방지
- **빌드**: `vite build` → `dist/`에 해시 붙은 정적 파일 생성, 라우터에서 동적 import한 화면은 별도 청크로 분리
- **배포**: `gh-pages` 패키지로 `dist/`를 GitHub Pages(`gh-pages` 브랜치)에 배포. `vite.config.js`의 `base: '/skala-vue/'`와 라우터의 `createWebHistory(import.meta.env.BASE_URL)`로 서브 경로 배포 대응

### 개인 Customization 내역

단원별로 직접 추가·변경한 것들입니다.

| 단원       | 커스터마이징                         | 내용                                                                                                                                                                                                                                                                                                                                                                                              |
| ---------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 과제1      | 4번째 도시(울산) 데이터 추가         | 요구사항 5("본인만의 데이터를 추가하고 이를 기초로 Mockup을 추가한다") 충족을 위해 `city_04`(울산, temp 27·구름)를 직접 추가. 요구사항 예시는 서울·수원·부산 3개(`city_01~03`)뿐. 이후 과제2~6의 목록·상세 화면까지 이 4개 도시 구성이 그대로 이어짐                                                                                                                                              |
| 과제1      | "도움말" 버튼(`@click.once`) 추가    | 요구사항에는 없는 기능. 카드 클릭/상세보기 조작법을 최초 클릭 시에만 안내하는 버튼을 자체적으로 추가 (`.once` 수식어 실습 겸용)                                                                                                                                                                                                                                                                   |
| 과제1      | `v-once` 도시 수 카운터 추가         | 요구사항에는 없는 기능. `footnote`에 "초기 등록된 도시 수"를 `v-once`로 고정 표시 (과제6에서 실시간 API 연동으로 바뀌며 이 고정 표시는 자연스럽게 제거됨)                                                                                                                                                                                                                                         |
| 과제2      | 정렬 기준(이름순/기온순) 토글 추가   | 요구사항 5("본인만의 반응형 상태 변수·computed·watcher를 추가한다") 충족을 위한 세트 구성 — 반응형 변수 `sortKey`(`ref`), computed `sortedWeatherList`(`filteredWeatherList`를 정렬), watcher `watch(sortKey, ...)`(정렬 기준 변경 시 콘솔 로그)를 새로 추가                                                                                                                                      |
| 과제3      | `SortToggle.vue` 컴포넌트 추가       | 요구사항 7("본인의 Mockup 부분에서 추가로 Component하거나 위의 Component를 더 분리하여 추가 Component를 만든다") 충족 — 과제2에서 추가한 정렬 기능을 별도 컴포넌트로 분리 (`props`/`emits`로 `sortKey` 상태를 부모와 동기화, 자체 `<style scoped>` 보유)                                                                                                                                          |
| 과제3      | `StatusBar.vue` 컴포넌트 추가        | 요구사항 7 충족 — 상태 안내 문구를 인라인 `<div>` 대신 별도 컴포넌트(`message` prop)로 분리                                                                                                                                                                                                                                                                                                       |
| 과제4      | `/compare`(기온 비교) View 신규 추가 | 요구사항 6("상기 정의된 view 이외에 본인의 추가 view를 작성하고 Routing 한다") 충족 — `WeatherCompareView.vue`를 새로 작성해 `/compare` 경로로 라우팅. 등록 도시를 기온 높은 순으로 정렬해 막대그래프로 비교 (`NotFoundView.vue`는 요구사항 1의 Catch-all Route 자체에 포함되는 필수 구현이라 "추가 view"로는 별도 표기하지 않음)                                                                 |
| 과제5      | 풍속 단위 변환 기능 추가             | 요구사항 4("본인만의 추가 Store를 작성하고 활용하기, configStore에서 state, getter, action을 추가한다") 충족 — 섭씨/화씨(`unit`) 외에 `windUnit`(state)·`windUnitSymbol`(getter)·`toggleWindUnit`(action)을 추가하고 `UnitToggler.vue`에 "풍속변경" 버튼 배치, `WeatherCard.vue`/`WeatherDetailView.vue` 양쪽에 적용                                                                              |
| 과제6      | OpenWeatherMap `/forecast` 추가 연동 | 요구사항 ②(OpenWeatherMap API 추가)에 대응 — 상세 페이지에 3시간 단위 예보 5건 표시                                                                                                                                                                                                                                                                                                               |
| 과제6      | dummyjson.com 랜덤 명언 API 연동     | 요구사항 ③(기타 외부 API 추가)에 대응 — 날씨와 무관한 외부 API를 붙여 `RandomQuote.vue` 신규 작성                                                                                                                                                                                                                                                                                                 |
| 과제6 이후 | Element Plus UI 라이브러리 전면 적용 | 요구사항("외부 UI Library를 선정하고 3일차 과제에 외부 UI Library를 자유롭게 적용해 본다") 충족 — `package.json`에 있었지만 미사용이던 `element-plus`를 선정, 대시보드 전체(카드/버튼/입력창/알림/설명 목록 등)에 실제 적용                                                                                                                                                                       |
| 과제6 이후 | "더움" 판정 기준 25도 → 30도 조정    | `WeatherCard.vue`의 배지 기준을 개인 취향에 맞게 상향 (과제1·2의 자체 로직은 원래 가이드 기준인 25도 유지)                                                                                                                                                                                                                                                                                        |
| 과제6 이후 | 스타일 디테일 다듬기                 | 요구사항("스타일을 다듬어 완성도를 높인다") 충족 — 날씨 카드 "더움" 강조 테두리가 이중으로 보이던 것을 `el-card` 테두리 색상 변경 방식으로 단순화, 내비게이션 바가 좁은 화면에서 글자 단위로 줄바꿈되던 것을 `flex-wrap`/`white-space: nowrap`으로 정리, `StatusBar`/도움말 버튼 색상이 컴포넌트마다 제각각이던 것을 전역 스타일로 통일, 404 페이지를 빈 레이아웃에서 `el-result` 컴포넌트로 교체 |

### 진행 중 발견 · 수정한 문제점

과제를 이어가는 과정에서 이전 단계 코드가 정리되지 않고 남아 있던 부분들을 여러 차례 발견해 수정했습니다.

| #   | 문제                                                                                             | 원인                                                                                                                                           | 조치                                                                   |
| --- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 1   | `WeatherHomeView.vue`의 카드 목록이 두 번 렌더링됨                                               | 과제4로 넘어가며 `window.alert` 기반 구버전 코드(`showDetail`)와 `router.push` 기반 신버전 코드가 함께 남음                                    | 구버전 블록·함수 삭제, `router.push` 방식으로 통일                     |
| 2   | `ExerciseApp.vue`에 `<RouterView>`가 두 번 존재                                                  | 과제4 블록과 과제5 블록을 모두 활성화한 채로 둠                                                                                                | 최신 단계 블록 하나만 남기고 이전 라우터 블록은 정리                   |
| 3   | `StatusBar.vue`(과제3)와 `WeatherHomeView.vue`(과제4~)의 상태바 색상이 다름                      | `StatusBar.vue`의 `scoped` 스타일이 `exercise.css`의 전역 스타일을 덮어씀                                                                      | 두 곳의 색상을 초록색으로 통일                                         |
| 4   | `WeatherParent.vue`(과제3)만 도움말 버튼 색이 다름                                               | 컴포넌트 자체 `scoped` 스타일이 전역 `.help-btn` 스타일을 덮어씀                                                                               | 로컬 오버라이드 제거, 전역 스타일 재사용                               |
| 5   | `WeatherHomeView.vue`에 `StatusBar` import는 있는데 미사용                                       | 컴포넌트 대신 `<div>`를 직접 써서 렌더링                                                                                                       | `<StatusBar :message="..." />`로 교체, 컴포넌트 재사용 원칙 회복       |
| 6   | `ExerciseApp.vue`의 내비게이션이 `RouterLink` 대신 `el-menu`로 교체됨                            | Element Plus 리디자인 중 통째로 교체                                                                                                           | 과제4 요구사항(“RouterLink 사용”) 준수를 위해 `<RouterLink>`로 되돌림  |
| 7   | `WeatherCompareView.vue`가 단위(섭씨/화씨) 변경에 반응하지 않음                                  | `useConfigStore` 연결 자체가 누락됨                                                                                                            | 스토어 연결 후 표시 온도에 변환 로직 적용                              |
| 8   | 날씨 카드의 “더움” 강조 테두리가 이중으로 보임                                                   | `el-card` 기본 테두리 + `el-card__body`에 넣은 inset box-shadow가 겹침                                                                         | `el-card` 자체 `border-color`만 바꾸는 방식으로 단순화                 |
| 9   | `ExerciseApp.vue`가 4개 블록이 아니라 1개만 렌더링                                               | 과제 진행 중 과제1~3 블록을 주석 처리한 채로 방치                                                                                              | 가이드 요구사항(“독립 블록 ①②③ + 진화하는 라우터 블록 = 4개”)대로 복원 |
| 10  | API 키가 소스 3곳(`WeatherHomeView.vue`, `WeatherDetailView.vue`, `AxiosWeather.vue`)에 하드코딩 | 실습 진행 중 그대로 방치                                                                                                                       | `.env.local` + `import.meta.env.VITE_WEATHER_API_KEY`로 전부 교체      |
| 11  | GitHub Pages 배포 후 `/`(메인) 외 화면이 전부 404                                                | `vite.config.js`에 `base`를 추가했지만 `router/index.js`는 여전히 `createWebHistory()`(base 없음)로 되어 있어 서브 경로와 라우터 매칭이 어긋남 | `createWebHistory(import.meta.env.BASE_URL)`로 수정                    |
| 12  | `PracticeApp.vue` 병합 후 화면 전체가 컴파일 에러로 안 뜸                                        | 기존 `EventBasic.vue`의 인라인 이벤트 핸들러(`@click="logCount++ console.log(...)"`)에 문 사이 구분자가 없어 템플릿 파싱 실패                  | 두 statement 사이에 세미콜론(`;`) 추가                                 |
| 13  | `EcmaScript.vue`의 `catch (error)` 블록에서 `no-unused-vars` 에러                                | 예외를 잡기만 하고 `error` 변수를 실제로 쓰지 않음                                                                                             | `console.error('동기화 실패:', error)`로 실제 사용                     |

### ESLint 정리 내역 (`npm run lint`)

최종 제출 전 `npm run lint`(oxlint → eslint) 실행 결과 발견된 에러들을 수정해 **에러 0건**을 만들었습니다.

- `src/components/practices/basic/SampleTwo.vue` — `no-unused-vars`: 쓰지 않는 `import { ref } from 'vue'` 제거
- `src/views/WeatherCompareView.vue` — `no-unused-vars`: 쓰지 않는 `computed` import 제거 (단위 변환을 computed 대신 일반 함수로 구현하면서 남은 잔재)
- `src/components/practices/library/EcmaScript.vue` — `no-unused-vars`: `catch (error)`에서 안 쓰던 `error`를 `console.error(error)`로 실제 사용

`npm run format`(Prettier)은 여러 파일의 들여쓰기·줄바꿈·따옴표를 자동 정렬했으며(내용 변경 없음), `oxlint`는 처음부터 경고·에러 0건이었습니다.

### 환경 변수

| 파일         | 용도                                          | Git 업로드                    |
| ------------ | --------------------------------------------- | ----------------------------- |
| `.env.local` | OpenWeatherMap API 키(`VITE_WEATHER_API_KEY`) | ❌ (`.gitignore`의 `*.local`) |

```
VITE_WEATHER_API_KEY=여기에_발급받은_32자리_키
```

### 최종 제출 체크리스트

| #   | 점검 항목                      | 확인 방법                                          | 상태                                     |
| --- | ------------------------------ | -------------------------------------------------- | ---------------------------------------- |
| 1   | `npm run lint` 에러 0건        | 터미널에서 실행. 경고는 허용, 에러는 0건           | ✅                                       |
| 2   | API 키가 소스에 없다           | `git grep` 또는 GitHub에서 소스 검색               | ✅                                       |
| 3   | `.env.local`이 커밋되지 않았다 | GitHub 파일 목록에 없어야 정상                     | ✅                                       |
| 4   | `node_modules`가 없다          | GitHub 파일 목록에 없어야 정상                     | ✅                                       |
| 5   | 저장소가 Public이다            | 이름 옆 Public 배지 · 시크릿 창 접속               | ✅                                       |
| 6   | `MODE`가 `exercise`다          | GitHub에서 `src/App.vue` 직접 확인                 | ✅                                       |
| 7   | 과제 ①~⑨ 파일이 모두 있다      | `components/exercise/` · `views/` · `stores/` 확인 | ✅                                       |
| 8   | 호스팅 주소가 열린다           | 시크릿 창에서 배포 주소 접속                       | ✅ (https://jdalgi.github.io/skala-vue/) |
| 9   | README 정리                    | 과제 내용과 배포 주소를 적어 둔다                  | ✅                                       |
