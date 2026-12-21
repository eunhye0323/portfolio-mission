# 최은혜 | AI R&D 전략·정부과제 기획

의료 AI 연구에서 출발해 기술 수요를 조사하고, 합성데이터 평가 방안을 제안하고, 여러 기관의 연구성과를 공개한 과정을 소개합니다. **AI/SW 기초 미션 ‘나를 소개하는 웹페이지 처음부터 만들기’**의 구현 과정과 검증 방법을 함께 기록했습니다.

![AI R&D 전략·정부과제 기획 포트폴리오 첫 화면](docs/screenshots/desktop-hero.jpg)

| IITP 합성데이터 과제 | 진행한 일 | 관련 자료 |
| --- | --- | --- |
| 수요 조사 60명 | 두 차례의 설문 응답을 분석하고 품질·활용성 평가 기준을 제안했습니다. | [의료 영상 합성데이터 수요 조사 보고서](https://eunhye0323.github.io/pdf/의료%20영상%20분야%20합성%20데이터%20기술%20인식%20및%20활용%20수요%20조사%20보고서.pdf) |
| 연구성과 23건 | 공개 소프트웨어 14건, 데이터셋 7건, 실증 사례 2건을 공통 형식으로 정리했습니다. | [SSTDV 플랫폼](https://sstdv-project.github.io/en/) |
| 선행특허 조사 5개 권역 | 한국·일본·중국·미국·유럽에서 세 가지 기술 아이디어와 관련된 특허를 조사했습니다. | [연구 이력서](https://eunhye0323.github.io/) |

| 항목 | 내용 |
| --- | --- |
| 배포 URL | **https://eunhye0323.github.io/portfolio-mission/** (GitHub Pages, `main` 브랜치 루트) |
| 저장소 | https://github.com/eunhye0323/portfolio-mission |
| 사용 기술 | HTML5 (시맨틱 마크업), CSS3 (CSS 변수, Flexbox, Grid, 미디어쿼리, transition), JavaScript ES6+ (DOM API, fetch, async/await, Intersection Observer, localStorage) |
| 외부 리소스 | Google Fonts(Manrope, Noto Sans KR), GitHub REST API, Formspree |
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

[모바일 전체 페이지 보기](docs/screenshots/mobile-light.jpg)

### Projects 섹션 상태별 UI

| 로딩 | 에러 (+ 재시도) |
| --- | --- |
| ![로딩 상태: 스피너와 '프로젝트를 불러오는 중...'](docs/screenshots/state-loading.jpg) | ![에러 상태: '프로젝트를 불러올 수 없습니다' + 다시 시도 버튼](docs/screenshots/state-error.jpg) |
| **빈 데이터** | **레이트 리밋(403)** |
| ![빈 상태: '표시할 프로젝트가 없습니다'](docs/screenshots/state-empty.jpg) | ![403 레이트 리밋 시 에러 상태와 재시도 가능 시각](docs/screenshots/state-ratelimit.jpg) |

### 폼 유효성 검사

![이메일 형식 오류와 메시지 길이 오류가 입력칸 아래에 표시된 Contact 폼](docs/screenshots/form-errors.jpg)

주소 끝에 `?demo=loading#projects`, `?demo=error#projects` 또는 `?demo=empty#projects`를 붙이면 최초 API 호출 없이 해당 화면을 확인할 수 있습니다.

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
│   ├── landscape.js      # 화면 크기와 테마에 맞춰 캔버스에 3D 표면의 단면 곡선 표시
│   ├── typing.js         # Hero 타이핑 효과 (보너스)
│   ├── projects.js       # GitHub API 연동, 로딩/성공/에러/빈 상태, 언어 필터와 더 보기
│   └── form.js           # Contact 폼 유효성 검사와 Formspree 전송
├── images/               # 프로필 사진, 로고/파비콘, cases/ 프로젝트 자료
├── docs/screenshots/     # README용 스크린샷
├── .vscode/              # Live Server 권장 확장 및 설정
└── .nojekyll             # GitHub Pages에서 Jekyll 처리 비활성화
```

### 실행 방법

1. VS Code에서 폴더를 열고 권장 확장 **Live Server**를 설치합니다.
2. `index.html`에서 우클릭 → **Open with Live Server** (기본 `http://127.0.0.1:5500`).
3. 또는 터미널에서 `python3 -m http.server 5500` 후 브라우저로 접속합니다.

**로컬에서도 문의를 제출하면 실제로 전송됩니다.** 전송 없이 확인하려면 브라우저 테스트에서 Formspree 요청을 가로채 모의 응답을 사용합니다.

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
| 10 | — | 모바일 퍼스트 설계 근거 정리, 작은 화면과 카드 효과 개선, Social 연결, 이메일 검증 보완 |
| 11 | — | AI R&D 기획 중심으로 정부과제·프로젝트·실적 재구성, 저장소 더 보기와 Formspree 연결 |

---

## 4. 기능 요구 사항 충족 내역

### 4-1. 프로젝트 기본 구성
| 요구 사항 | 구현 |
| --- | --- |
| [index.html](index.html) | 콘텐츠의 읽기 순서와 의미를 정하고, 프로젝트 목록과 오류 문구가 들어갈 자리를 마련합니다. |
| [css/style.css](css/style.css) | 레이아웃, 테마, 화면 너비와 상태에 따른 표시 방식을 정의합니다. |
| [js/](js/) | 사용자 입력과 API 응답을 받아 상태를 바꾸고 DOM을 갱신합니다. 파일별 역할은 2절에 정리했습니다. |
| [images/](images/) | 프로필 사진과 로고, 직접 참여한 프로젝트의 화면과 발표 자료를 보관합니다. |
| 외부 스타일시트·JS 연결 | `<link rel="stylesheet" href="css/style.css">`, `<script src="js/*.js" defer>` |
| VS Code + Live Server | `.vscode/extensions.json`(Live Server 권장), `.vscode/settings.json`(포트 5500) |

### 4-2. HTML 구조 (시맨틱 마크업)
| 요구 사항 | 구현 |
| --- | --- |
| 시맨틱 태그 | `<header>` › `<nav>` / `<main>` › `<section>` ×8 / `<article>` (경력 항목, 스킬 카드, 프로젝트 카드) / `<footer>` 외에 `<figure>`, `<dl>`, `<ol>`, `<time>` 사용 |
| 본문 8개 섹션 | `#hero` 소개와 성과, `#about` 학력·경력, `#skills` 핵심 역량, `#experience` 정부과제, `#cases` 주요 프로젝트, `#achievements` 논문·수상·장학·교육, `#projects` GitHub 저장소, `#contact` 문의 폼 |
| 앵커 내비게이션 | 로고는 첫 화면으로, 메뉴는 각 본문 섹션과 `#footer`로 이동합니다. |
| 의미 있는 `alt` | 프로필과 사례 이미지는 내용을 설명하고, 이름이 함께 보이는 로고는 `alt=""`로 처리합니다. 장식용 캔버스는 `aria-hidden="true"`로 지정했습니다. |
| `<label for>` ↔ `id` | `name` / `email` / `message` 3쌍 모두 일치, 에러 문구는 `aria-describedby`로 연결 |

**시맨틱 태그를 선택한 이유**

스크린 리더로 주요 영역을 바로 찾을 수 있도록 콘텐츠의 역할에 따라 태그를 골랐습니다.

* `header`에 사이트 이름과 공통 조작 버튼을 모으고, `nav`에 페이지 안에서 이동할 링크를 묶었습니다.
* `main`에는 이 페이지의 고유한 본문을 한 번만 담았습니다. 주제가 바뀌는 곳마다 `section`을 나누고 `aria-labelledby`로 제목을 연결했습니다.
* `article`은 프로젝트 한 건, 경력 한 건, 스킬 묶음처럼 따로 읽어도 의미가 통하는 내용에 사용했습니다.
* `footer`에는 페이지 전체에 적용되는 저작권과 외부 프로필 링크를 모았습니다. 소셜 메뉴를 누르면 이 영역으로 이동합니다.

제목은 지원 분야(`h1`), 섹션과 주요 성과(`h2`), 개별 프로젝트와 역량(`h3`) 순으로 구성했습니다. 연구 실적은 `details`와 `summary`로 펼쳐 볼 수 있습니다.

### 4-3. CSS 스타일링
| 요구 사항 | 구현 (`css/style.css`) |
| --- | --- |
| 외부 스타일시트 | `css/style.css` 하나 |
| `:root` 변수 | 색상(`--color-*`), 폰트(`--font-*`, `--fs-*`), 간격(`--space-1`~`--space-8`), 반경·헤더 높이 |
| 다크 모드 변수 | `[data-theme="dark"] { --color-bg: … }` 로 같은 변수 이름을 덮어씀 → 컴포넌트 CSS는 수정 없음 |
| 내비게이션 Flexbox | `.nav { display:flex; justify-content:space-between }` — 로고 왼쪽, 메뉴·버튼 오른쪽 |
| Projects Grid | `.projects-grid { grid-template-columns: repeat(auto-fit, minmax(min(100%, 285px), 1fr)) }` |
| 모바일 퍼스트 | 기본 스타일이 모바일, `@media (min-width: 768px)` 태블릿, `@media (min-width: 1024px)` 데스크톱 |
| 모바일 햄버거 | 768px 미만: `.nav__menu` 숨김(드롭다운) + 햄버거 버튼 표시 / 768px 이상: 메뉴 가로 배치, 햄버거 `display:none` |
| hover + transition | `.btn`, `.icon-btn`, `.project-card`, `.filter-btn`, 링크 |
| box-shadow | `--shadow-card` / `--shadow-card-hover` 를 카드·폼·버튼에 적용 |

#### 모바일 퍼스트를 선택한 이유와 초기 렌더링 성능

**모바일에서는 첫 화면에 필요한 CSS 규칙을 단순하게 유지해 초기 CSS 적용과 레이아웃 계산 부담을 줄이고자 했습니다.** 예를 들어 Skills는 기본 한 열로 표시합니다. 좁은 화면에서는 데스크톱용 3열을 지정했다가 다시 1열로 덮어쓸 필요가 없습니다. 넓은 화면에 필요한 규칙만 `min-width` 미디어 쿼리로 단계적으로 추가합니다.

모든 화면에서 같은 `style.css`를 다운로드하고 파싱합니다. 미디어 쿼리는 현재 화면에 **적용되는 규칙**을 결정합니다. 실제 전송량이나 렌더링 시간을 측정해 개선 폭을 산출하지는 않았습니다.

| 화면 너비 | 배치와 기준 |
| --- | --- |
| 768px 미만 | 본문 폭과 터치 공간을 확보하기 위해 메뉴를 햄버거로 접고 About·Skills·Contact를 한 열로 쌓습니다. |
| 768~1023px | 가로 메뉴와 사진 옆 소개문을 놓을 폭이 확보됩니다. Skills를 두 열로 나눕니다. |
| 1024px 이상 | Skills를 세 열로 펼치고 Contact의 안내와 폼을 나란히 배치합니다. |

화면이 좁아지면 해당 `min-width` 조건이 해제되어 기본 배치로 돌아갑니다. 긴 학과명과 공백 없는 저장소 설명은 `body`에 `overflow-wrap: anywhere`를 적용해 카드 안에서 줄바꿈합니다.

#### Flexbox와 Grid 선택 기준

| 배치 방식 | 적용 위치와 선택 이유 |
| --- | --- |
| Flexbox (1차원) | Header의 로고·메뉴·버튼은 한 줄에서 남은 공간을 나눕니다. Hero 버튼, Skills 기술 태그, Projects 필터와 카드 메타 정보는 내용 길이에 맞춰 옆으로 배치하고 필요할 때 줄을 바꿉니다. |
| Grid (2차원) | About의 사진·본문, Skills의 카드, Contact의 안내·폼은 열 기준을 맞춥니다. Projects는 `repeat(auto-fit, minmax(min(100%, 285px), 1fr))`로 가용 폭에 맞춰 행과 열을 만듭니다. |

**CSS 변수 재사용 예시**

* `.btn--primary`와 `.filter-btn.active`는 배경에 `var(--color-primary)`를 사용합니다. 다크 테마에서 이 변수만 바꾸면 두 버튼의 강조색이 함께 바뀝니다.
* `.form`과 `.project-card`는 안쪽 여백에 `var(--space-5)`, 기본 그림자에 `var(--shadow-card)`를 사용합니다. 두 카드의 간격과 깊이를 한곳에서 조정할 수 있습니다.

### 4-4. JavaScript 기초
| 요구 사항 | 구현 |
| --- | --- |
| `defer` | 8개 스크립트 모두 `<script … defer>` (파싱을 막지 않고, 작성 순서대로 실행 → `state.js`의 헬퍼를 다른 파일이 사용) |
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
* 화면 중앙에 걸친 섹션의 메뉴를 강조합니다. 소셜 링크로 문서 끝에 도착하면 푸터가 화면 중앙에 닿지 않아도 소셜 메뉴를 강조합니다.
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
| 제출 | `event.preventDefault()`로 새로고침을 막고 전체를 검사합니다. 실패하면 첫 오류 칸으로 이동하고, 성공하면 결과를 표시하고 폼을 초기화합니다. |

검사를 통과하면 `FormData`를 폼의 `action` 주소로 POST합니다. 요청 중에는 입력과 중복 제출을 막습니다. Formspree가 HTTP 성공과 `ok: true`를 함께 반환할 때만 접수를 알리고 폼을 비웁니다. 429 응답, 기타 오류, 15초 시간 초과 등으로 접수를 확인하지 못한 경우에는 입력을 유지합니다. 중복 접수를 피하기 위해 자동 재전송은 하지 않습니다.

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
3. **화면 표시** — `filterProjects`로 선택한 언어만 남깁니다. 기본 6건 또는 펼친 전체 목록에 대해 `cards.map(cardTemplate).join('')`으로 HTML을 만들고 그리드를 갱신합니다. 필터를 바꿀 때는 저장해 둔 목록을 사용하므로 API를 다시 호출하지 않습니다.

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
| `projects.js` | 언어 필터 선택, 더 보기·접기 클릭 | `filter`, `expanded` | 선택 버튼과 카드 목록 갱신, 필터 변경 시 다시 6건까지 표시 |
| `form.js` | 입력, 포커스 이동, 제출 | `values`, `errors`, `touched`, `status` | 필드별 오류·버튼·결과 메시지 갱신 |
| `nav.js` | 메뉴 클릭, 스크롤, 섹션 진입 | `menuOpen`, `scrolled`, `showTop`, `currentId`, `atFooter` | 메뉴, 헤더 배경, 상단 이동 버튼, 현재 링크 갱신 |

---

## 5. 보너스 과제

| 보너스 | 상태 | 구현 |
| --- | --- | --- |
| 1. 프로젝트 언어별 필터 | ✅ | 응답 데이터에서 언어 목록과 개수를 계산해 버튼 생성, `array.filter()`로 목록 갱신 |
| 2. 타이핑 효과 | ✅ | Hero에서 "정부과제 기획 → 기술 수요 조사 → 연구성과 관리"를 한 글자씩 쓰고 지움 (`setTimeout` 루프). 스크린리더에는 전체 문구를 숨김 텍스트로 제공 |
| 3. 폼 실제 전송 | ✅ | `index.html`의 `form.action`에 공개 Formspree 주소를 설정하고 `js/form.js`에서 전송과 응답을 처리합니다. |
| 4. 시스템 다크 모드 감지 | ✅ | 저장된 설정이 없으면 `matchMedia('(prefers-color-scheme: dark)')`를 따르고, OS 설정이 바뀌면 실시간 반영. 사용자가 직접 고르면 그 선택이 우선 |

---

## 6. 과제 목표 정리 — fetch/async/await와 상태 UI

`loadProjects()`는 ① 먼저 `setState({ status: 'loading' })`로 스피너를 그리고 → ② `await fetch(…)`로 응답을 기다리는 동안에도 페이지의 다른 기능(스크롤, 테마 등)은 계속 동작하며 → ③ 성공하면 `await response.json()` → `filter` → `map`으로 가공해 `success`(0개면 `empty`), ④ 네트워크 오류나 `!response.ok`로 던진 에러는 `catch`에서 `error` 상태로 바꿉니다. "다시 시도" 버튼은 같은 `loadProjects()`를 다시 호출하므로 로딩 → 결과 흐름이 그대로 반복됩니다. 즉 **비동기 작업의 진행 단계를 하나의 `status` 값으로 표현하고, 화면은 그 값만 보고 그린다**는 것이 핵심입니다.

---

## 7. 검증 결과

2026년 12월 21일 Chromium 161과 Playwright로 로컬 페이지를 확인했습니다. 저장소 목록은 이전에 받은 GitHub 공개 API 응답을 재사용했습니다. 오류와 폼 제출은 모의 응답으로 확인했고, 검증 과정에서 실제 메일을 보내지 않았습니다.

| 확인 항목 | 결과 |
| --- | --- |
| 반응형 | 320, 360, 375, 390, 430, 767, 768, 820, 1023, 1024, 1280, 1440px에서 가로 넘침이 없었습니다. 768px부터 가로 메뉴가 나타났습니다. |
| 이동과 실적 | 모바일 메뉴 8개가 해당 영역으로 이동한 뒤 닫혔습니다. 수상 목록도 펼쳐 확인했습니다. |
| 스크롤 | 60px에서 헤더 배경이 바뀌고 300px에서 상단 이동 버튼이 나타났습니다. 클릭 후 스크롤 위치가 0이 됐습니다. |
| 테마 | 시스템 설정을 따라가고 직접 선택한 테마는 새로고침 후에도 유지됐습니다. |
| 저장소 | 6개에서 전체 20개로 펼치고 다시 접었습니다. Python 선택 시 2개로 좁혀지고 더 보기 버튼이 사라졌습니다. 실제 개수는 응답에 따라 달라집니다. |
| 상태 UI | 로딩·빈 목록·네트워크 오류·HTTP 500·403 한도 초과를 구분하고 재시도로 목록을 복구했습니다. |
| 문의 폼 | 빈 제출과 잘못된 이메일·짧은 메시지는 전송하지 않았습니다. 429·500에서 입력을 보존하고 접수 성공 시 초기화했습니다. |
| 외부 자료 | 연구 이력서, 프로젝트 3개, SSTDV 및 PDF 2개의 공개 주소에서 HTTP 200 응답을 확인했습니다. |

## 8. 운영 시 참고 사항

* 저장된 테마를 `defer` 스크립트로 적용하므로 느린 환경에서는 첫 화면에 기본 테마가 잠시 보일 수 있습니다.
* GitHub API는 페이지를 열 때마다 한 번 호출합니다. 요청 한도를 초과해도 주요 프로젝트와 연구과제는 HTML에서 계속 볼 수 있습니다.
* Formspree의 접수 응답과 실제 수신함 도착은 별도입니다. 수신 여부는 연결된 메일함에서 확인할 수 있습니다.

---

© 2026 Eunhye Choi
