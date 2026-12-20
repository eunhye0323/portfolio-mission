# Eunhye Choi — 반응형 포트폴리오 (순수 HTML / CSS / JavaScript)

> 미션: **나를 소개하는 웹페이지 처음부터 만들기** (AI/SW 기초 · 웹 기초와 프론트엔드)
> 외부 라이브러리 없이 순수 HTML/CSS/JS로 만든 반응형 포트폴리오입니다.
> GitHub API로 저장소 목록을 불러오고, **"사용자 이벤트 → 상태 변경 → 화면 업데이트"** 흐름이 드러나도록 구현했습니다.

| 항목 | 내용 |
| --- | --- |
| 배포 URL | **https://eunhye0323.github.io/portfolio-mission/** (GitHub Pages, `main` 브랜치 루트) |
| 저장소 | https://github.com/eunhye0323/portfolio-mission |
| 사용 기술 | HTML5 (시맨틱 마크업), CSS3 (CSS 변수, Flexbox, Grid, 미디어쿼리, transition), JavaScript ES6+ (DOM API, fetch, async/await, Intersection Observer, localStorage) |
| 외부 서비스 | Google Fonts (Noto Sans KR, JetBrains Mono), GitHub API (공개 저장소), Formspree (문의 메일) |
| 사용하지 않은 것 | React / Vue / jQuery / Bootstrap / Tailwind 등 모든 라이브러리·프레임워크, 빌드 도구 |
| 개발 환경 | VS Code + Live Server (`.vscode/` 에 권장 확장·포트 설정 포함), 최신 Chrome |

---

## 1. 스크린샷

기존 [포트폴리오](https://eunhye0323.github.io/)의 이력서 목차를 따라 **학력 → 연구 경력 → 논문 → 수상 → 교육 이수 → 장학 → 프로젝트** 순서로 정리했습니다. 상단 About에서 이력서 목차를 볼 수 있습니다. 학력은 학교와 학위 과정, 연구 경력은 연구실과 연구 주제별로 구분했습니다.

Projects에는 기존 포트폴리오의 대표작 4개와 GitHub API에서 불러오는 공개 저장소를 나누어 표시합니다. 대표작은 각 상세 페이지로 연결되며 GitHub 요청이 실패해도 열람할 수 있습니다.

| 이력서 목차와 학력 | 대표 프로젝트와 공개 저장소 |
| --- | --- |
| ![이력서 목차와 학력, 연구 경력](docs/screenshots/resume-preview.jpg) | ![대표 프로젝트 4개와 GitHub 언어 필터](docs/screenshots/projects-preview.jpg) |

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
│   └── form.js           # Contact 폼 검증과 Formspree 전송, 응답 처리
├── images/               # 프로필 사진, 로고/파비콘, projects/ 대표 프로젝트 이미지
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
| 9 | `59850b3` | README 보고서 및 스크린샷 |
| 10 | `a31fc28` | 모바일 퍼스트 설계 근거 정리, 작은 화면과 카드 효과 개선, Social 연결, 이메일 검증 보완 |

---

## 4. 기능 요구 사항 충족 내역

### 4-1. 프로젝트 기본 구성
| 요구 사항 | 구현 |
| --- | --- |
| [index.html](index.html) | 콘텐츠의 읽기 순서와 의미를 정하고, 프로젝트 목록과 오류 문구가 들어갈 자리를 마련합니다. |
| [css/style.css](css/style.css) | 레이아웃, 테마, 화면 너비와 상태에 따른 표시 방식을 정의합니다. |
| [js/](js/) | 사용자 입력과 API 응답을 받아 상태를 바꾸고 DOM을 갱신합니다. 파일별 역할은 2절에 정리했습니다. |
| [images/](images/) | 프로필 사진, 로고와 대표 프로젝트 썸네일을 보관합니다. |
| 외부 스타일시트·JS 연결 | `<link rel="stylesheet" href="css/style.css">`, `<script src="js/*.js" defer>` |
| VS Code + Live Server | `.vscode/extensions.json`(Live Server 권장), `.vscode/settings.json`(포트 5500) |

### 4-2. HTML 구조 (시맨틱 마크업)
| 요구 사항 | 구현 |
| --- | --- |
| 시맨틱 태그 | `<header>` › `<nav>` / `<main>` › 상위 `<section>` 5개와 About 안의 이력서 섹션 6개 / `<article>` (경력 항목, 스킬 카드, 프로젝트 카드) / `<footer>` 외에 `<figure>`, `<ol>`, `<time>` 사용 |
| 6개 섹션 | `#hero`(인사말 + CTA 2개), `#about`(소개 + 프로필 이미지 + 이력서), `#skills`, `#projects`(대표 프로젝트 + GitHub API 카드), `#contact`(폼), `#footer`(저작권 + GitHub/LinkedIn) |
| 앵커 내비게이션 | 로고 → `#hero`, About · Skills · Projects · Contact → 각 본문 섹션, Social → `#footer` |
| 의미 있는 `alt` | 프로필: "최은혜 프로필 사진". 대표 프로젝트의 이미지에는 연구 결과나 화면 구성을 설명했습니다. 로고 옆에 이름 텍스트가 이미 있으므로 로고 이미지는 장식용 `alt=""` 처리 |
| `<label for>` ↔ `id` | `name` / `email` / `message` 3쌍 모두 일치, 에러 문구는 `aria-describedby`로 연결 |

**시맨틱 태그를 선택한 이유**

스크린 리더로 주요 영역을 바로 찾을 수 있도록 콘텐츠의 역할에 따라 태그를 골랐습니다.

* `header`에 사이트 이름과 공통 조작 버튼을 모으고, `nav`에 페이지 안에서 이동할 링크를 묶었습니다.
* `main`에는 이 페이지의 고유한 본문을 한 번만 담았습니다. 주제가 바뀌는 곳마다 `section`을 나누고 `aria-labelledby`로 제목을 연결했습니다.
* `article`은 프로젝트 한 건, 경력 한 건, 스킬 묶음처럼 따로 읽어도 의미가 통하는 내용에 사용했습니다.
* `footer`에는 페이지 전체에 적용되는 저작권과 외부 프로필 링크를 모았습니다. Social을 누르면 이 영역으로 이동합니다.

제목은 이름(`h1`), 섹션(`h2`), 세부 주제와 항목(`h3`·`h4`) 순으로 구성했습니다.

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

#### 모바일 퍼스트를 선택한 이유와 초기 렌더링 성능

**모바일에서는 첫 화면에 필요한 CSS 규칙을 단순하게 유지해 초기 CSS 적용과 레이아웃 계산 부담을 줄이고자 했습니다.** 예를 들어 Skills는 기본 한 열로 표시합니다. 좁은 화면에서는 데스크톱용 4열을 지정했다가 다시 1열로 덮어쓸 필요가 없습니다. 넓은 화면에 필요한 규칙만 `min-width` 미디어 쿼리로 단계적으로 추가합니다.

모든 화면에서 같은 `style.css`를 다운로드하고 파싱합니다. 미디어 쿼리는 현재 화면에 **적용되는 규칙**을 결정합니다. 실제 전송량이나 렌더링 시간을 측정해 개선 폭을 산출하지는 않았습니다.

| 화면 너비 | 배치와 기준 |
| --- | --- |
| 768px 미만 | 본문 폭과 터치 공간을 확보하기 위해 메뉴를 햄버거로 접고 About·Skills·Contact를 한 열로 쌓습니다. |
| 768~1023px | 가로 메뉴와 사진 옆 소개문을 놓을 폭이 확보됩니다. Skills를 두 열로 나눕니다. |
| 1024px 이상 | 이력서 목차는 본문 왼쪽에 고정하고 Skills와 대표 프로젝트를 네 열로 펼칩니다. Contact의 안내와 폼을 나란히 배치합니다. |

화면이 좁아지면 해당 `min-width` 조건이 해제되어 기본 배치로 돌아갑니다. 긴 논문 제목과 공백 없는 저장소 설명은 `.resume`와 `.project-card__desc`에 `overflow-wrap: anywhere`를 적용해 카드 안에서 줄바꿈합니다.

#### Flexbox와 Grid 선택 기준

| 배치 방식 | 적용 위치와 선택 이유 |
| --- | --- |
| Flexbox (1차원) | Header의 로고·메뉴·버튼은 한 줄에서 남은 공간을 나눕니다. Hero 버튼, Skills 기술 태그, Projects 필터와 카드 메타 정보는 내용 길이에 맞춰 옆으로 배치하고 필요할 때 줄을 바꿉니다. |
| Grid (2차원) | About의 사진·본문, Skills의 카드, Contact의 안내·폼은 열 기준을 맞춥니다. Projects는 `repeat(auto-fit, minmax(260px, 1fr))`로 가용 폭에 맞춰 행과 열을 만듭니다. |

**CSS 변수 재사용 예시**

* `.btn--primary`와 `.filter-btn.active`는 배경에 `var(--color-primary)`를 사용합니다. 다크 테마에서 이 변수만 바꾸면 두 버튼의 강조색이 함께 바뀝니다.
* `.skill-card`와 `.project-card`는 안쪽 여백에 `var(--space-5)`, 기본 그림자에 `var(--shadow-card)`를 사용합니다. 두 카드의 간격과 깊이를 한곳에서 조정할 수 있습니다.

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

**DOM 선택과 이벤트 위임**

`querySelector`로 요소를 찾고 `addEventListener`로 핸들러를 등록합니다. 예를 들어 Projects에서 언어 버튼을 누르면 `event.target.closest('[data-filter]')`로 누른 버튼을 찾고, `filter`를 변경하면 `render`가 목록을 갱신합니다.

필터와 재시도 버튼은 `innerHTML`을 갱신할 때마다 새로 만들어집니다. 계속 남아 있는 부모 `#project-filters`와 `#projects-status`에 클릭 리스너를 한 번씩 등록하면 새 버튼도 바로 동작합니다. 이렇게 이벤트를 위임하면 렌더링할 때마다 리스너를 다시 붙일 필요가 없고, 버튼 안의 개수 표시를 눌러도 같은 핸들러가 처리합니다.

### 4-5. 인터랙션
| 기능 | 동작 조건 | 화면 변화 |
| --- | --- | --- |
| 햄버거 메뉴 | **768px 미만**에서 버튼 클릭 | `menuOpen`을 반전하고 `classList.toggle('active', menuOpen)`과 `aria-expanded`를 함께 갱신합니다. 다시 누르거나 링크·바깥 클릭, Esc, 768px 이상 전환 시 닫힙니다. |
| 부드러운 스크롤 | 내부 앵커 클릭 | `preventDefault()` 후 `scrollIntoView`로 이동하고 `history.pushState`로 해시를 기록합니다. `scroll-padding-top`으로 고정 헤더 높이를 확보합니다. |
| 스크롤 탑 버튼 | **300px 이상** 스크롤 | `.visible`을 적용해 버튼을 표시하고 누르면 맨 위로 이동합니다. |
| 헤더 배경 | **60px 이상** 스크롤하거나 모바일 메뉴를 열었을 때 | `.site-header.scrolled`로 반투명 배경, 그림자와 흐림 효과를 적용합니다. |
| 다크 모드 | 테마 버튼 클릭 | `localStorage`에 선택을 저장하고 `data-theme`을 바꿉니다. 새로고침해도 유지합니다. |
| 스크롤 애니메이션 | Intersection Observer의 **threshold 0.2** | 요소가 화면에 들어오면 `.is-visible`을 추가하고 `unobserve`로 관찰을 종료합니다. |

* scroll 이벤트는 `requestAnimationFrame`으로 프레임당 1번만 계산하고, 값이 실제로 바뀔 때만 `setState`해 불필요한 렌더링을 막았습니다.
* **테마 적용 순서**는 저장한 선택을 우선하고, 저장값이 없으면 운영체제 설정을 따르는 방식입니다. 직접 토글하기 전에는 `prefers-color-scheme`의 변경도 실시간으로 반영합니다.
* 화면 중앙에 걸친 상위 섹션의 메뉴를 강조합니다. 이력서 목차는 고정 헤더 아래에 보이는 항목을 별도로 강조합니다. Social 링크로 문서 끝에 도착하면 푸터가 화면 중앙에 닿지 않아도 Social을 강조합니다.
* 등장 애니메이션은 `translate`로, 카드 hover는 `transform`으로 분리해 등장 후에도 카드 이동과 그림자 전환을 유지합니다.
* 접근성: `prefers-reduced-motion` 사용자는 부드러운 스크롤·fade·타이핑 애니메이션을 끕니다. JS가 꺼져 있으면 `.reveal` 요소가 숨겨지지 않도록 `html.js-reveal` 클래스가 있을 때만 숨김 스타일을 적용합니다.

### 4-6. 폼 UX ([js/form.js](js/form.js))

세 항목 모두 필수이며 앞뒤 공백을 제외하고 검사합니다.

| 필드 | 통과 조건 | 오류 예시 |
| --- | --- | --- |
| 이름 | 2자 이상 | 공백만 입력하거나 한 글자 입력 |
| 이메일 | 브라우저의 `type="email"` 형식 검사와 추가 정규식을 모두 통과. 아이디에 빈 구간이 없고 마지막 도메인은 영문 2자 이상 | `abc`, `a@b..com`, `a..b@example.com` |
| 메시지 | 10자 이상 | 9자 입력 시 현재 글자 수와 최소 길이 표시 |

| 시점 | 화면 동작 |
| --- | --- |
| 처음 입력 | 입력란에서 처음 포커스가 벗어나기 전까지 오류를 숨깁니다. |
| 필드를 벗어난 뒤 | `focusout`에서 `touched`를 표시하고 이후 `input`마다 재검사합니다. 각 칸 아래의 오류 안내와 `aria-invalid`가 함께 바뀝니다. |
| 제출 | `event.preventDefault()`로 새로고침을 막고 전체를 검사합니다. 실패하면 첫 오류 칸으로 이동하고, 통과하면 Formspree에 전송합니다. |
| 응답 대기 | 제출 버튼을 비활성화하고 입력란을 읽기 전용으로 전환해 중복 제출과 전송 중 수정을 막습니다. |
| 접수 성공 | HTTP 성공 응답과 JSON의 `ok: true`를 확인하면 성공 문구를 표시하고 폼을 초기화합니다. |
| 실패 또는 확인 불가 | 입력값을 유지하고 다시 편집할 수 있게 합니다. 요청 제한(429)은 별도로 안내합니다. 연결 오류나 15초 시간 초과 시 중복 접수를 피하기 위해 자동으로 재전송하지 않습니다. |

**문의 이메일 전송**

[index.html](index.html)의 `#contact-form`에 [Formspree 폼 주소](https://formspree.io/html/)를 `action`으로 지정했습니다. [js/form.js](js/form.js)는 `FormData`로 이름, 회신 이메일, 메시지와 고정 제목을 묶어 `fetch`로 POST합니다. 수신자는 Formspree에서 관리하며, [알림 메일의 회신 주소](https://help.formspree.io/articles/building-your-form/special-fields)는 방문자가 입력한 `email`입니다.

유효한 문의를 제출하면 실제로 Formspree에 전달됩니다. Projects의 `?demo=` 옵션은 문의 폼에 영향을 주지 않습니다.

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
* GitHub에서 최근 업데이트 순으로 최대 100개를 받아 아래 순서로 처리합니다.

1. **대상 선정** — `repos.filter(({ fork }) => !fork)`로 포크를 제외합니다.
2. **데이터 가공** — `.map(toProject)`로 이름, 언어, 날짜 등 카드에 필요한 값을 정리합니다. 언어가 없으면 기타로 분류합니다.
3. **화면 표시** — `filterProjects`로 선택한 언어만 남긴 뒤 `visible.map(cardTemplate).join('')`으로 HTML을 만들고 그리드를 갱신합니다. 필터를 바꿀 때는 저장해 둔 목록을 사용하므로 API를 다시 호출하지 않습니다.

* 카드: 저장소 이름(링크), 설명, 언어(색상 점), ★ 스타, 포크 수, 최근 업데이트 날짜, homepage가 있으면 Demo 링크.
* 저장소 이름과 설명은 `escapeHTML()`로 특수문자를 변환해 HTML 태그로 해석되지 않도록 합니다.

| 상태 | UI |
| --- | --- |
| loading | 스피너 + "프로젝트를 불러오는 중...", 그리드 `aria-busy="true"` |
| success | 언어 필터 버튼 + 카드 그리드 (카드도 스크롤 애니메이션) |
| error | "프로젝트를 불러올 수 없습니다." + 원인 설명 + **다시 시도** 버튼 |
| empty | "표시할 프로젝트가 없습니다." (데이터 0개, 또는 필터 결과 0개) |

빈 상태는 요청이 성공했지만 표시할 항목이 없는 경우입니다. 오류가 발생했을 때만 **다시 시도** 버튼을 표시합니다.

* **네트워크 오류**가 발생하면 연결 상태를 확인하도록 안내합니다.
* **HTTP 오류**는 응답 코드(예를 들어 500)를 표시합니다. 403 또는 429이고 `x-ratelimit-remaining: 0`이면 요청 한도 초과를 알리고, `x-ratelimit-reset` 값이 있으면 재시도 가능 시각도 보여 줍니다.

### 4-9. 상태 관리 패턴 — "이벤트 → 상태 → 렌더링"

테마, 내비게이션, 프로젝트, 폼은 [js/state.js](js/state.js)의 `createState`로 모듈별 상태를 관리합니다.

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

**`setState`를 호출할 때마다 변경분을 합친 뒤 반드시 `render(state)`를 실행합니다.** 초기화할 때도 한 번 그립니다. 버튼 클릭과 API 응답처럼 서로 다른 경로에서 상태가 바뀌어도 같은 렌더링 규칙을 거치므로 현재 상태로 화면을 예측할 수 있습니다. 예를 들어 첫 요청과 재시도 모두 `status`가 `loading`이면 같은 스피너를 표시합니다.

| 모듈 | 이벤트 | 상태 키 | 화면 변화 |
| --- | --- | --- | --- |
| `theme.js` | 토글 클릭, 시스템 설정 변경 | `theme`, `userChosen` | 테마 색상과 버튼 아이콘·접근성 이름 갱신 |
| `projects.js` | 첫 요청, 재시도, 응답 수신 | `status`, `projects`, `error` | 로딩·목록·빈 상태·오류 안내 전환 |
| `projects.js` | 언어 버튼 클릭 | `filter` | 선택 버튼과 카드 목록 갱신 |
| `form.js` | 입력, 포커스 이동, 제출 | `values`, `errors`, `touched`, `status` | 필드별 오류·버튼·결과 메시지 갱신 |
| `nav.js` | 메뉴 클릭, 스크롤, 섹션 진입 | `menuOpen`, `scrolled`, `showTop`, `currentId`, `resumeId`, `atFooter` | 메뉴, 헤더 배경, 상단 이동 버튼, 현재 링크 갱신 |

---

## 5. 보너스 과제

| 보너스 | 상태 | 구현 |
| --- | --- | --- |
| 1. 프로젝트 언어별 필터 | ✅ | 응답 데이터에서 언어 목록과 개수를 계산해 버튼 생성, `array.filter()`로 목록 갱신 |
| 2. 타이핑 효과 | ✅ | Hero에서 "3D Gaussian Splatting → Diffusion Models → …"를 한 글자씩 쓰고 지움 (`setTimeout` 루프). 스크린리더에는 전체 문구를 숨김 텍스트로 제공 |
| 3. 폼 실제 전송 | Formspree 연동 | 별도 라이브러리 없이 브라우저에서 문의를 POST하고 접수 결과에 따라 성공·오류 안내를 표시합니다. |
| 4. 시스템 다크 모드 감지 | ✅ | 저장된 설정이 없으면 `matchMedia('(prefers-color-scheme: dark)')`를 따르고, OS 설정이 바뀌면 실시간 반영. 사용자가 직접 고르면 그 선택이 우선 |

---

## 6. 과제 목표 정리 — fetch/async/await와 상태 UI

`loadProjects()`는 ① 먼저 `setState({ status: 'loading' })`로 스피너를 그리고 → ② `await fetch(…)`로 응답을 기다리는 동안에도 페이지의 다른 기능(스크롤, 테마 등)은 계속 동작하며 → ③ 성공하면 `await response.json()` → `filter` → `map`으로 가공해 `success`(0개면 `empty`), ④ 네트워크 오류나 `!response.ok`로 던진 에러는 `catch`에서 `error` 상태로 바꿉니다. "다시 시도" 버튼은 같은 `loadProjects()`를 다시 호출하므로 로딩 → 결과 흐름이 그대로 반복됩니다. 즉 **비동기 작업의 진행 단계를 하나의 `status` 값으로 표현하고, 화면은 그 값만 보고 그린다**는 것이 핵심입니다.

---

## 7. 검증 결과

2026년 12월 21일에 Playwright와 Chromium 161로 로컬 수정본을 검증했습니다. 공개 GitHub API에서 받은 응답을 재사용하고 실패·지연·빈 목록은 모의 응답으로 확인했습니다.

| 확인 항목 | 검증 결과 |
| --- | --- |
| 반응형 | 320, 360, 375, 390, 430, 767, 768, 820, 1023, 1024, 1280, 1440px에서 문서 너비와 화면 너비가 일치했습니다. 767px까지 햄버거가 보이고 768px부터 가로 메뉴로 바뀌었습니다. |
| 메뉴와 이동 | 햄버거를 누르면 메뉴가 열리고 다시 누르거나 링크를 선택하면 닫혔습니다. 로고와 메뉴로 6개 영역에 도착했고 667×320px 가로 화면에서도 Social로 이동했습니다. |
| 이력서 | 데스크톱, 태블릿, 모바일에서 목차 7개가 해당 제목으로 이동했고, 대표 프로젝트 4개 이미지가 모두 로드됐습니다. |
| 스크롤 | 59→60px에서 헤더 배경이 바뀌고 299→300px에서 상단 이동 버튼이 나타났습니다. 버튼을 누르면 0px로 돌아갔습니다. |
| 카드 효과 | 등장 후 마우스를 올리면 스킬 카드는 4px, 프로젝트 카드는 6px 올라가고 그림자가 바뀌었습니다. 동작 줄이기 설정에서는 등장 애니메이션이 꺼졌습니다. |
| 테마 | 저장값이 없을 때 시스템 변경을 반영하고, 직접 다크 모드를 선택하면 새로고침 후에도 선택이 유지됐습니다. |
| 프로젝트 | 검증에 사용한 응답에서 포크를 제외한 카드 20개가 나타났고 Python 선택 시 2개, 전체 선택 시 20개로 돌아왔습니다. 실제 개수는 저장소에 따라 달라집니다. |
| 상태 UI | 로딩·빈 목록·네트워크 실패·HTTP 500·403 한도 초과를 구분했습니다. 403에서 재시도 가능 시각이 표시됐고 다시 시도하면 목록이 복구됐습니다. |
| 폼 검증 | 빈 제출, 잘못된 이메일(`a@b..com`), 10자 미만 메시지에 필드별 오류가 표시됐습니다. |
| 모의 전송 | 브라우저에서 요청을 가로채 한글 본문과 회신 주소, 중복 제출 방지, 422·429·500 오류와 연결 실패·시간 초과 시 입력값 보존을 확인했습니다. |
| 실제 전송 | 2026년 12월 21일 01:15 KST에 로컬 Contact 폼에서 테스트 문의 1건을 보냈습니다. Formspree가 HTTP 200과 `ok: true`를 반환했고, 화면에 접수 안내가 표시되고 폼이 초기화됐습니다. 수신함 도착 여부는 확인하지 않았습니다. |

**직접 확인하는 방법** — 프로젝트 루트에서 Live Server를 실행한 뒤 개발자 도구로 화면 너비를 바꿔 봅니다. 콘솔에서 `document.documentElement.scrollWidth === window.innerWidth`가 참인지 확인합니다. 주소 뒤에 `?demo=loading`, `?demo=empty`, `?demo=error`를 각각 붙이면 요청 없이 세 상태를 재현할 수 있습니다. 오류 화면에서 다시 시도를 누르면 실제 API를 호출합니다.

---

## 8. 알려진 한계 / 개선 아이디어

* 테마 스크립트도 `defer`로 연결했기 때문에, 저장된 테마가 다크인 경우 아주 느린 환경에서는 첫 페인트 순간 라이트 화면이 잠깐 보일 수 있습니다. (`<head>`의 동기 스크립트로 해결 가능하지만 "defer 연결" 요구를 우선했습니다.)
* GitHub API 응답을 캐싱하지 않으므로 짧은 시간에 60번 넘게 새로고침하면 레이트 리밋 에러 화면이 나옵니다. `sessionStorage` 캐시를 두면 줄일 수 있습니다.
* 문의 접수 성공은 Formspree가 요청을 수락했다는 의미입니다. 알림 이메일의 최종 수신 여부는 수신함에서 확인할 수 있습니다.

---

© 2026 Eunhye Choi
