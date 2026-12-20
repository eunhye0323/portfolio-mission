# Eunhye Choi — 반응형 포트폴리오 (순수 HTML / CSS / JavaScript)

> 미션: **나를 소개하는 웹페이지 처음부터 만들기** (AI/SW 기초 · 웹 기초와 프론트엔드)
> 외부 라이브러리 없이 순수 HTML/CSS/JS로 만든 반응형 포트폴리오입니다.
> GitHub API로 저장소 목록을 불러오고, **"사용자 이벤트 → 상태 변경 → 화면 업데이트"** 흐름이 드러나도록 구현했습니다.

| 항목 | 내용 |
| --- | --- |
| 배포 URL | **https://eunhye0323.github.io/portfolio-mission/** (GitHub Pages, `main` 브랜치 루트) |
| 저장소 | https://github.com/eunhye0323/portfolio-mission |
| 사용 기술 | HTML5 (시맨틱 마크업), CSS3 (CSS 변수, Flexbox, Grid, 미디어쿼리, transition), JavaScript ES6+ (DOM API, fetch, async/await, Intersection Observer, localStorage) |
| 외부 리소스 | Google Fonts (Noto Sans KR, JetBrains Mono)만 사용 — 허용 범위 |
| 사용하지 않은 것 | React / Vue / jQuery / Bootstrap / Tailwind 등 모든 라이브러리·프레임워크, 빌드 도구 |
| 개발 환경 | VS Code + Live Server (`.vscode/` 에 권장 확장·포트 설정 포함), 최신 Chrome |

---

## 1. 스크린샷

### 데스크톱 (1440px) — 라이트 / 다크

| 라이트 모드 | 다크 모드 |
| --- | --- |
| ![데스크톱 라이트 모드 전체 화면](docs/screenshots/desktop-light.jpg) | ![데스크톱 다크 모드 전체 화면](docs/screenshots/desktop-dark.jpg) |

### 모바일 (390px) / 태블릿 (820px)

| 모바일 Hero | 햄버거 메뉴 열림 | 모바일 다크 모드 | 태블릿 전체 |
| --- | --- | --- | --- |
| ![모바일 첫 화면](docs/screenshots/mobile-hero.jpg) | ![모바일 햄버거 메뉴를 연 화면](docs/screenshots/mobile-menu.jpg) | ![모바일 다크 모드](docs/screenshots/mobile-dark.jpg) | ![태블릿 전체 화면](docs/screenshots/tablet-light.jpg) |

모바일 전체 페이지: [docs/screenshots/mobile-light.jpg](docs/screenshots/mobile-light.jpg)

### Projects 섹션 상태별 UI

| 로딩 | 에러 (+ 재시도) |
| --- | --- |
| ![로딩 상태: 스피너와 '프로젝트를 불러오는 중...'](docs/screenshots/state-loading.jpg) | ![에러 상태: '프로젝트를 불러올 수 없습니다' + 다시 시도 버튼](docs/screenshots/state-error.jpg) |
| **빈 데이터** | **레이트 리밋(403)** |
| ![빈 상태: '표시할 프로젝트가 없습니다'](docs/screenshots/state-empty.jpg) | ![403 레이트 리밋 시 에러 상태와 재시도 가능 시각](docs/screenshots/state-ratelimit.jpg) |

### 폼 유효성 검사

![이메일 형식 오류와 메시지 길이 오류가 입력칸 아래에 표시된 Contact 폼](docs/screenshots/form-errors.jpg)

> 상태별 UI는 레이트 리밋 걱정 없이 URL 파라미터로 직접 확인할 수 있습니다:
> `?demo=loading` · `?demo=error` · `?demo=empty` (예: `https://eunhye0323.github.io/portfolio-mission/?demo=error`)

---

## 2. 폴더 구조

```
portfolio-mission/
├── index.html            # 메인 페이지 (시맨틱 마크업)
├── css/
│   └── style.css         # 외부 스타일시트 (CSS 변수, 다크 테마, 반응형)
├── js/                   # 모두 <script defer> 로 연결, 작성 순서대로 실행
│   ├── state.js          # createState(): 이벤트 → setState → render 공통 헬퍼, escapeHTML
│   ├── theme.js          # 다크 모드 + localStorage + 시스템 테마 감지
│   ├── nav.js            # 햄버거 메뉴, 부드러운 스크롤, 헤더 배경/스크롤 탑 버튼, 현재 섹션 표시
│   ├── reveal.js         # Intersection Observer 스크롤 애니메이션
│   ├── typing.js         # Hero 타이핑 효과 (보너스)
│   ├── projects.js       # GitHub API 연동, 로딩/성공/에러/빈 상태, 언어 필터 (보너스)
│   └── form.js           # Contact 폼 유효성 검사
├── images/               # 프로필 사진, 로고/파비콘
├── docs/screenshots/     # README용 스크린샷
├── .vscode/              # Live Server 권장 확장 및 설정
└── .nojekyll             # GitHub Pages에서 Jekyll 처리 비활성화
```

### 실행 방법

1. VS Code에서 폴더를 열고 권장 확장 **Live Server**를 설치합니다.
2. `index.html`에서 우클릭 → **Open with Live Server** (기본 `http://127.0.0.1:5500`).
3. 또는 터미널에서 `python3 -m http.server 5500` 후 브라우저로 접속합니다.

---

## 3. 진행 과정 (원본 저장소 복사 → 단계별 구현)

기존 개인 사이트 저장소 `eunhye0323.github.io`(Jekyll *Mediumish* 테마 + Astro/Tailwind 설정 + jQuery)를 새 폴더로 복사한 뒤,
미션 제약(외부 라이브러리 금지)에 맞지 않는 것은 모두 걷어내고 처음부터 다시 구현했습니다.

* **가져온 것**: 프로필 사진(6.5MB → 720px, 64KB로 리사이즈), 로고(파비콘 64px / 180px), 이력서(`_pages/resume.md`)의 소개·학력·경력·기술 스택 내용
* **제거한 것**: Jekyll 설정/레이아웃/포스트, Gemfile, Astro·Tailwind 설정, `package.json`, `jquery.min.js`·`mediumish.js`·`lunr.js` 등 외부 스크립트, 사용하지 않는 이미지(약 107MB)
* 원본 저장소(라이브 사이트)와 섞이지 않도록 Git 이력은 새로 시작했습니다.

| 단계 | 커밋 | 내용 |
| --- | --- | --- |
| 1 | `43be670` | 원본 복사본 정리, `index.html` / `css/` / `js/` / `images/` 구조, Live Server 설정 |
| 2 | `6673b92` | 시맨틱 마크업: Hero / About / Skills / Projects / Contact / Footer |
| 3 | `e907388` | CSS 변수(`:root`), 다크 테마 변수(`[data-theme="dark"]`), Flexbox 내비, Grid 카드, 모바일 퍼스트 반응형 |
| 4 | `0f5274a` | 상태 헬퍼, 다크 모드(localStorage), 햄버거 메뉴, 부드러운 스크롤, 스크롤 탑·헤더 변경, 스크롤 애니메이션 |
| 5 | `0c99d84` | Contact 폼 유효성 검사 (필수값, 이메일 형식, 필드별 에러, 성공 메시지) |
| 6 | `55f3633` | GitHub API 연동 (fetch + async/await), 로딩/성공/에러/빈 상태, 언어별 필터 |
| 7 | `bd22f09` | (보너스) Hero 타이핑 효과 |
| 8 | `6a6d87f` | 검증 중 발견한 시각적 문제 수정 (모노 폰트 한글 폴백, 포크 아이콘, 중복 설명 숨김) |
| 9 | — | README 보고서 및 스크린샷 |

---

## 4. 기능 요구 사항 충족 내역

### 4-1. 프로젝트 기본 구성
| 요구 사항 | 구현 |
| --- | --- |
| `index.html` / `css/` / `js/` / `images/` 분리 | 위 폴더 구조 참고 |
| 외부 스타일시트·JS 연결 | `<link rel="stylesheet" href="css/style.css">`, `<script src="js/*.js" defer>` |
| VS Code + Live Server | `.vscode/extensions.json`(Live Server 권장), `.vscode/settings.json`(포트 5500) |

### 4-2. HTML 구조 (시맨틱 마크업)
| 요구 사항 | 구현 |
| --- | --- |
| 시맨틱 태그 | `<header>` › `<nav>` / `<main>` › `<section>` ×5 / `<article>` (경력 항목, 스킬 카드, 프로젝트 카드) / `<footer>` 외에 `<figure>`, `<dl>`, `<ol>`, `<time>` 사용 |
| 6개 섹션 | `#hero`(인사말 + CTA 2개), `#about`(소개 + 프로필 이미지 + 경력), `#skills`, `#projects`(API 카드), `#contact`(폼), `footer`(저작권 + GitHub/LinkedIn) |
| 앵커 내비게이션 | `<a href="#about">` … `<a href="#contact">` |
| 의미 있는 `alt` | 프로필: "정장 차림으로 정면을 바라보며 미소 짓는 최은혜의 프로필 사진". 로고 옆에 이름 텍스트가 이미 있으므로 로고 이미지는 장식용 `alt=""` 처리 |
| `<label for>` ↔ `id` | `name` / `email` / `message` 3쌍 모두 일치, 에러 문구는 `aria-describedby`로 연결 |

**구조 설계 기준**: 화면의 "영역"이 아니라 **내용의 의미**로 태그를 골랐습니다. 사이트 전체에 반복되는 머리말은 `header`, 페이지 이동 링크 묶음은 `nav`, 페이지의 고유한 본문은 `main` 하나, 제목을 가진 주제 단위는 `section`(각각 `aria-labelledby`로 제목과 연결), 그 자체로 떼어 내도 의미가 통하는 독립 콘텐츠(프로젝트 카드, 경력 한 건, 스킬 묶음)는 `article`로 감쌌습니다. 제목 계층은 `h1`(이름) → `h2`(섹션) → `h3`/`h4` 순서를 지켰습니다. 이렇게 하면 스크린리더가 랜드마크로 이동할 수 있고, 검색엔진과 다른 개발자도 구조를 바로 읽을 수 있습니다.

### 4-3. CSS 스타일링
| 요구 사항 | 구현 (`css/style.css`) |
| --- | --- |
| 외부 스타일시트 | `css/style.css` 하나 |
| `:root` 변수 | 색상(`--color-*`), 폰트(`--font-*`, `--fs-*`), 간격(`--space-1`~`--space-8`), 반경·헤더 높이 |
| 다크 모드 변수 | `[data-theme="dark"] { --color-bg: … }` 로 같은 변수 이름을 덮어씀 → 컴포넌트 CSS는 수정 없음 |
| 내비게이션 Flexbox | `.nav { display:flex; justify-content:space-between }` — 로고 왼쪽, 메뉴·버튼 오른쪽 |
| Projects Grid | `.projects-grid { grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)) }` |
| 모바일 퍼스트 | 기본 스타일이 모바일, `@media (min-width: 768px)` 태블릿, `@media (min-width: 1024px)` 데스크톱 |
| 모바일 햄버거 | 768px 미만: `.nav__menu` 숨김(드롭다운) + 햄버거 버튼 표시 / 768px 이상: 메뉴 가로 배치, 햄버거 `display:none` |
| hover + transition | `.btn`, `.icon-btn`, `.skill-card`, `.project-card`, `.filter-btn`, 링크 |
| box-shadow | `--shadow-card` / `--shadow-card-hover` 를 카드·폼·버튼에 적용 |

**Flexbox vs Grid 선택 기준**
* **Flexbox (1차원)**: 한 줄에 요소를 늘어놓고 남는 공간을 나누는 데 씁니다. 내비게이션(로고 ↔ 메뉴), 버튼 묶음, 칩 목록, 카드 메타 정보, 푸터처럼 **콘텐츠 크기에 맞춰 흐르는 배치**에 사용했습니다.
* **Grid (2차원)**: 행과 열을 동시에 맞춰야 할 때 씁니다. 프로젝트 카드(`auto-fit + minmax`로 화면 폭에 따라 1→2→3열 자동), 스킬 카드(1→2→4열), About(사진 | 본문), Contact(소개 | 폼)처럼 **틀(레이아웃)을 먼저 정하고 내용을 채우는 배치**에 사용했습니다.

### 4-4. JavaScript 기초
| 요구 사항 | 구현 |
| --- | --- |
| `defer` | 7개 스크립트 모두 `<script … defer>` (파싱을 막지 않고, 작성 순서대로 실행 → `state.js`의 헬퍼를 다른 파일이 사용) |
| `const`/`let`만 사용 | `var` 0회 |
| `onclick` 금지 | HTML 속성 이벤트 0회, 모두 `addEventListener` |
| 인라인 스타일 금지 | `style="…"` 0회. 언어 색상 점도 `data-lang` 속성 + CSS 속성 선택자로 처리 |
| `querySelector(All)` | 모든 모듈에서 요소 선택 (`document.querySelectorAll('a[href^="#"]')` 등) |
| `textContent` / `innerHTML` | `textContent`: 테마 아이콘, 에러 메시지, 타이핑, 연도 / `innerHTML`: 프로젝트 카드·필터·상태 메시지 |
| `classList.add/remove/toggle` | `toggle('active', …)`(메뉴), `toggle('scrolled')`, `toggle('visible')`, `add('is-visible')`(reveal), `remove('is-invalid','is-valid')` → `add(…)`(폼) |
| `click` / `submit` / `scroll` / `input` | 각각 메뉴·테마·필터·재시도 / 폼 제출 / 헤더·스크롤 탑 / 폼 실시간 검증 (+ `focusout`, `keydown`, `change`) |
| `event.preventDefault()` | 내부 앵커 클릭(부드러운 스크롤), 폼 제출 |

**querySelector → addEventListener 흐름**: ① `querySelector`로 DOM 요소를 찾아 변수에 담고 → ② `addEventListener('click', handler)`로 "이 요소에서 이 이벤트가 일어나면 이 함수를 실행" 하도록 등록 → ③ 핸들러는 이벤트 객체(`event.target`, `event.preventDefault()` 등)를 받아 상태를 바꾸고 → ④ render가 DOM을 갱신합니다. 프로젝트 카드·필터 버튼처럼 **다시 그려지는 요소**는 버튼마다 리스너를 붙이지 않고 부모(`#project-filters`, `#projects-status`)에 하나만 붙여 `event.target.closest('[data-filter]')`로 판별하는 **이벤트 위임**을 사용했습니다.

### 4-5. 인터랙션
| 기능 | 구현 | 기준값 |
| --- | --- | --- |
| a. 햄버거 메뉴 | 버튼 click → `menuOpen` 반전 → `#nav-menu`, `.hamburger`에 `classList.toggle('active', menuOpen)`. 다시 누르면 닫힘. 메뉴 링크 클릭·바깥 클릭·Esc·화면 확대 시에도 닫힘. `aria-expanded` 동기화, 열리면 ☰ → ✕ | — |
| b. 부드러운 스크롤 | 모든 `a[href^="#"]` click → `preventDefault()` → `scrollIntoView({ behavior: 'smooth' })` + `history.pushState`로 주소 해시 유지. CSS `scroll-behavior: smooth` + `scroll-padding-top`으로 고정 헤더 가림 방지 | — |
| c. 스크롤 탑 버튼 | `scrollY ≥ 300` 이면 `.visible` → 클릭 시 `scrollTo({ top: 0, behavior: 'smooth' })` | **300px** |
| d. 내비 스타일 변경 | `scrollY ≥ 60` 이면 `.site-header.scrolled` → 투명 → 반투명 배경 + 그림자 + blur | **60px** |
| e. 다크 모드 | 토글 click → `data-theme` 변경 → `localStorage('theme')` 저장 → 새로고침 후 복원 | — |
| f. 스크롤 애니메이션 | `.reveal` 요소를 Intersection Observer로 관찰, 20% 보이면 `.is-visible` 추가 후 `unobserve` | **threshold 0.2** |

* scroll 이벤트는 `requestAnimationFrame`으로 프레임당 1번만 계산하고, 값이 실제로 바뀔 때만 `setState`해 불필요한 렌더링을 막았습니다.
* 추가: 화면 중앙에 걸친 섹션에 맞춰 내비 링크를 강조(`.is-current`, `aria-current`).
* 접근성: `prefers-reduced-motion` 사용자는 부드러운 스크롤·fade·타이핑 애니메이션을 끕니다. JS가 꺼져 있으면 `.reveal` 요소가 숨겨지지 않도록 `html.js-reveal` 클래스가 있을 때만 숨김 스타일을 적용합니다.

### 4-6. 폼 UX (`js/form.js`)
| 요구 사항 | 구현 |
| --- | --- |
| 이름·이메일·메시지 폼 | `<form id="contact-form" novalidate>` (브라우저 기본 말풍선 대신 직접 만든 검증 UI 사용) |
| 필수값 검증 | 빈 값(공백만 입력 포함) 제출 불가. 이름 2자 이상, 메시지 10자 이상 |
| 이메일 형식 | `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` |
| 에러 위치 | 각 입력칸 바로 아래 `.form__error` (빨간 테두리 + 문구, 통과 시 초록 테두리), `aria-invalid` 동기화 |
| 제출 | `event.preventDefault()` → 실패 시 첫 오류 칸으로 포커스 이동 / 성공 시 "메시지가 전송되었습니다…" 표시 후 폼 초기화 |

UX 규칙: 아직 손대지 않은 칸은 에러를 숨기고(`touched`), 칸을 한 번 벗어나거나 제출을 시도한 뒤부터는 `input` 이벤트마다 즉시 다시 검사합니다.

### 4-7. ES6+ 문법 & 배열 메서드
| 문법 | 사용 위치 |
| --- | --- |
| 화살표 함수 | 모든 핸들러·헬퍼 (`const render = ({ theme }) => { … }`) |
| 템플릿 리터럴 | `cardTemplate`, `filterButtonTemplate`, `STATUS_TEMPLATES` (projects.js), 에러 문구 |
| 구조분해 할당 | GitHub 응답에서 `({ name, html_url: url, stargazers_count: stars, … })` / 이벤트에서 `({ target })`, `({ key })` / 배열 `const [firstInvalid] = …` / `.sort(([, a], [, b]) => b - a)` |
| `map` | GitHub 응답 → 카드 객체(`toProject`) → HTML 문자열(`cardTemplate`) |
| `filter` | 포크 저장소 제외(`!fork`), 언어별 필터, 오류 필드 찾기 |
| `forEach` | 내비 링크 강조, reveal 관찰, 언어별 개수 세기, 폼 필드 렌더링 |
| 기타 | 스프레드(`{ ...state, ...patch }`), 옵셔널 체이닝(`?.`), 널 병합(`??`), `Object.fromEntries/entries`, `some`, `includes` |

**왜 필요한가**: 화살표 함수는 짧은 콜백(`map`, 이벤트 핸들러)을 간결하게 만들고, 구조분해는 API 응답처럼 큰 객체에서 필요한 값만 이름을 붙여 꺼내게 해 줍니다. `map`/`filter`는 원본 배열을 바꾸지 않고 **새 배열을 반환**하므로 "데이터 → 화면" 변환을 단계별로(포크 제외 → 언어 필터 → HTML 변환) 안전하게 연결할 수 있습니다. 이는 React에서 `list.map(item => <Card …/>)`로 렌더링하는 방식과 같습니다.

### 4-8. 비동기 처리 & API 연동 (`js/projects.js`)
* 엔드포인트: `https://api.github.com/users/eunhye0323/repos?sort=updated&per_page=100`
* `async/await` + `try/catch`, `response.ok`가 아니면 상태 코드를 담은 Error를 던져 catch에서 처리합니다.
* 포크한 저장소는 제외하고 **직접 만든 저장소만** 최근 업데이트 순으로 카드 렌더링 (현재 19개).
* 카드: 저장소 이름(링크), 설명, 언어(색상 점), ★ 스타, 포크 수, 최근 업데이트 날짜, homepage가 있으면 Demo 링크.
* 외부 데이터는 `escapeHTML()`로 이스케이프한 뒤 `innerHTML`에 넣어 XSS를 막았습니다.

| 상태 | UI |
| --- | --- |
| loading | 스피너 + "프로젝트를 불러오는 중...", 그리드 `aria-busy="true"` |
| success | 언어 필터 버튼 + 카드 그리드 (카드도 스크롤 애니메이션) |
| error | "프로젝트를 불러올 수 없습니다." + 원인 설명 + **다시 시도** 버튼 |
| empty | "표시할 프로젝트가 없습니다." (데이터 0개, 또는 필터 결과 0개) |

**레이트 리밋**: 인증 없는 요청은 시간당 60회입니다. 403/429 응답이면서 `x-ratelimit-remaining: 0`이면 "요청 한도를 초과했습니다. HH:MM 이후 다시 시도해 주세요."를 `x-ratelimit-reset` 시각과 함께 보여 줍니다. 그 밖의 403·5xx는 HTTP 코드, 네트워크 오류는 연결 확인 안내를 보여 줍니다.

### 4-9. 상태 관리 패턴 — "이벤트 → 상태 → 렌더링"

모든 기능은 `js/state.js`의 작은 헬퍼 하나로 같은 패턴을 따릅니다.

```js
const createState = (initialState, render) => {
  let state = { ...initialState };
  const getState = () => state;
  const setState = (patch) => {
    const next = typeof patch === 'function' ? patch(state) : patch;
    state = { ...state, ...next };
    render(state);           // 상태가 바뀌면 항상 다시 그린다
  };
  render(state);
  return { getState, setState };
};
```

이벤트 핸들러는 **DOM을 직접 건드리지 않고 `setState`만 호출**하고, DOM 변경은 각 모듈의 `render(state)` 한 곳에서만 일어납니다. React의 `useState` + 리렌더링을 손으로 구현한 셈입니다.

| # | 이벤트 | 상태 변경 | 렌더링 결과 |
| --- | --- | --- | --- |
| 1 | 테마 버튼 click (또는 OS 테마 변경) | `theme: 'light' ↔ 'dark'` | `<html data-theme>` 교체 → CSS 변수 전체 교체, 아이콘·`aria-label` 변경 |
| 2 | 페이지 로드 / 다시 시도 click | `status: loading → success \| empty \| error` | 스피너 / 카드 목록 / 빈 상태 / 에러+재시도 |
| 3 | 폼 input · focusout · submit | `values`, `errors`, `touched`, `status` | 필드별 에러 문구 표시/숨김, 테두리 색, 버튼 "보내는 중...", 결과 메시지 |
| 4 | 필터 버튼 click | `filter: 'All' \| 'Python' \| …` | `filter()`로 걸러진 카드 목록, 활성 버튼 |
| 5 | 햄버거 click / scroll | `menuOpen`, `scrolled`, `showTop`, `currentId` | 메뉴 열림, 헤더 배경, 스크롤 탑 버튼, 현재 메뉴 강조 |

---

## 5. 보너스 과제

| 보너스 | 상태 | 구현 |
| --- | --- | --- |
| 1. 프로젝트 언어별 필터 | ✅ | 응답 데이터에서 언어 목록과 개수를 계산해 버튼 생성(`전체 19`, `C# 7`, …), `array.filter()`로 목록 갱신 |
| 2. 타이핑 효과 | ✅ | Hero에서 "3D Gaussian Splatting → Diffusion Models → …"를 한 글자씩 쓰고 지움 (`setTimeout` 루프). 스크린리더에는 전체 문구를 숨김 텍스트로 제공 |
| 3. 폼 실제 전송 | ⚠️ 코드만 준비 | `js/form.js`의 `FORM_ENDPOINT`에 Formspree 주소를 넣으면 `fetch POST`로 실제 전송됩니다. 현재는 계정이 없어 비워 두었고, 비어 있으면 0.8초 뒤 성공으로 처리(시뮬레이션)합니다 |
| 4. 시스템 다크 모드 감지 | ✅ | 저장된 설정이 없으면 `matchMedia('(prefers-color-scheme: dark)')`를 따르고, OS 설정이 바뀌면 실시간 반영. 사용자가 직접 고르면 그 선택이 우선 |

---

## 6. 과제 목표 정리 — fetch/async/await와 상태 UI

`loadProjects()`는 ① 먼저 `setState({ status: 'loading' })`로 스피너를 그리고 → ② `await fetch(…)`로 응답을 기다리는 동안에도 페이지의 다른 기능(스크롤, 테마 등)은 계속 동작하며 → ③ 성공하면 `await response.json()` → `filter` → `map`으로 가공해 `success`(0개면 `empty`), ④ 네트워크 오류나 `!response.ok`로 던진 에러는 `catch`에서 `error` 상태로 바꿉니다. "다시 시도" 버튼은 같은 `loadProjects()`를 다시 호출하므로 로딩 → 결과 흐름이 그대로 반복됩니다. 즉 **비동기 작업의 진행 단계를 하나의 `status` 값으로 표현하고, 화면은 그 값만 보고 그린다**는 것이 핵심입니다.

---

## 7. 검증 결과

Chromium(Playwright, 헤드리스)으로 실제 페이지를 띄워 자동 점검했고 **45개 항목 모두 통과**했습니다. (테스트 스크립트는 사이트에 포함하지 않았습니다.)

* **API**: 실제 GitHub API 응답으로 카드 19개 렌더링, 로딩 메시지 제거 확인
* **반응형**: 데스크톱(1440) 메뉴 표시·햄버거 숨김 / 태블릿(820) 메뉴 가로 배치 / 모바일(390) 햄버거 표시·메뉴 숨김, 모바일·태블릿 가로 스크롤 없음
* **햄버거**: 클릭 시 `.active` + `aria-expanded=true`, 다시 클릭 시 닫힘, 링크 클릭 시 닫히고 해당 섹션으로 이동
* **스크롤**: 100px에서 헤더 `.scrolled`·스크롤 탑 숨김, 400px에서 스크롤 탑 표시, 클릭 시 `scrollY = 0`, 내비 클릭 시 섹션 이동 + URL 해시 + 현재 메뉴 강조
* **다크 모드**: 토글 → `data-theme="dark"`, 배경색 변경, `localStorage` 저장, **새로고침 후 유지**, 저장값 없을 때 시스템 다크 감지
* **필터**: Python 필터 시 Python 카드만(2/2), 전체 복원
* **폼**: 빈 제출 시 에러 3개 + 첫 칸 포커스, 이메일 형식 오류, 메시지 길이 오류, 입력 시 에러 해제, 올바른 값 제출 시 성공 메시지 + 초기화
* **상태 UI**: `?demo=loading/empty/error` 각각 표시, 에러에서 "다시 시도" → 실제 데이터로 복구, **403 레이트 리밋 응답**(가짜 응답 주입) 시 에러 UI + 재시도 시각
* 정적 검사: `var`, `onclick`, `style="` 0건, `label for` ↔ `id` 3쌍 일치
* 콘솔 오류: 의도적으로 만든 에러 상태 테스트의 로그 외에는 없음

---

## 8. 알려진 한계 / 개선 아이디어

* 테마 스크립트도 `defer`로 연결했기 때문에, 저장된 테마가 다크인 경우 아주 느린 환경에서는 첫 페인트 순간 라이트 화면이 잠깐 보일 수 있습니다. (`<head>`의 동기 스크립트로 해결 가능하지만 "defer 연결" 요구를 우선했습니다.)
* GitHub API 응답을 캐싱하지 않으므로 짧은 시간에 60번 넘게 새로고침하면 레이트 리밋 에러 화면이 나옵니다. `sessionStorage` 캐시를 두면 줄일 수 있습니다.
* 폼 실제 전송(보너스 3)은 Formspree 엔드포인트를 넣어야 동작합니다.

---

© 2026 Eunhye Choi
