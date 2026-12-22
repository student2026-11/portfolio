# 반응형 포트폴리오 웹사이트

외부 라이브러리 없이 HTML, CSS, JavaScript만으로 만든 반응형 포트폴리오 웹사이트입니다.
GitHub API로 저장소 목록을 불러와 프로젝트 섹션에 카드 형태로 표시합니다.

## 배포 URL

- 사이트: https://student2026-11.github.io/portfolio/
- 저장소: https://github.com/student2026-11/portfolio

## 사용 기술

| 구분 | 내용 |
|---|---|
| HTML5 | 시맨틱 태그 (`header`, `nav`, `main`, `section`, `article`, `footer`) |
| CSS3 | CSS 변수, Flexbox, Grid, 미디어 쿼리, transition |
| JavaScript (ES6+) | DOM 조작, 이벤트 처리, 화살표 함수, 구조분해 할당, `map`/`filter`, `fetch`/`async-await` |
| 외부 API | GitHub REST API (`/users/{아이디}/repos`) |
| 배포 | GitHub Pages |

## 주요 기능

- 모바일 / 태블릿(768px) / 데스크톱(1024px) 반응형 레이아웃
- 햄버거 메뉴, 부드러운 스크롤, 맨 위로 이동 버튼
- 스크롤 시 네비게이션 배경 변경
- 다크 모드 (`localStorage`에 저장되어 새로고침 후에도 유지)
- 스크롤 애니메이션 (Intersection Observer)
- Contact 폼 유효성 검사 (필수값, 이메일 형식, 입력창 근처 에러 메시지)
- GitHub 저장소 카드 (로딩 / 성공 / 에러 / 빈 상태 처리, 특정 저장소 제외)

## 기준값

| 기능 | 기준값 |
|---|---|
| 네비게이션 배경 변경 | 스크롤 60px 이상(HEADER_SCROLL_Y) |
| 맨 위로 버튼 표시 | 스크롤 300px 이상(SCROLL_TOP_SHOW_Y) |
| 스크롤 애니메이션 threshold | 0.2 |

## 스크린샷

### 데스크탑
![데스크톱 화면](images/image-2.png)

### 모바일
![모바일 화면](images/image-3.png)

### 다크 모드
![다크 모드 화면](images/image-4.png)


## 폴더 구조

```
portfolio/
├── index.html      메인 페이지
├── css/
│   └── styles.css   스타일
├── js/
│   └── app.js     동작(JavaScript)
├── images/          이미지 파일
└── README.md
```

## 학습 내용 정리

### 1. 시맨틱 태그를 왜 사용했고, 구조를 어떤 기준으로 설계했나

`div`로만 만들어도 화면은 같게 보이지만, 시맨틱 태그를 쓰면 **태그 이름만으로 그 영역의 역할**을 알 수 있습니다. 검색엔진과 화면 읽기 프로그램이 구조를 이해하기 쉽고, 코드를 읽는 사람도 편합니다.
구조는 "**페이지에서 역할이 다른 덩어리**"를 기준으로 나눴습니다.
section은 주제별 구역(About, Skills), article은 독립된 한 덩어리(카드 하나)입니다.

```html
<!-- div만 사용 -->
<div class="top"> ... </div>

<!-- 시맨틱 태그 -->
<header> ... </header>

```

- `header` + `nav`: 로고, 메뉴, 다크 모드 버튼 (페이지 맨 위)
- `main` 안의 `section` 5개: Hero, About, Skills, Projects, Contact (주제별 구역)
- `article`: 프로젝트 카드 하나 (혼자 떼어 놓아도 의미가 있는 덩어리)
- `footer`: 저작권, 소셜 링크

메뉴의 `<a href="#about">`은 `<section id="about">`과 연결되고, 폼의 `<label for="name">`은 `<input id="name">`과 연결됩니다. 모든 이미지에는 `alt`를 넣었습니다.

### 2. Flexbox와 Grid의 차이, 언제 무엇을 선택하나

- **Flexbox**는 **한 줄 방향**(가로 또는 세로)으로 나열할 때 씁니다. 아이템의 크기와 내용에 따라 공간이 정해집니다.
- **Grid**는 **행과 열 2차원**으로 배치할 때 씁니다. 칸(트랙)을 먼저 정하고 그 안에 아이템을 넣습니다.

- 네비게이션 → **Flexbox**: 로고는 왼쪽, 메뉴와 버튼은 오른쪽으로 한 줄에 나열
- 프로젝트 카드 → **Grid**: `repeat(auto-fit, minmax(260px, 1fr))`로 화면 너비에 따라 한 줄에 들어가는 카드 수가 자동으로 바뀜
  
Flexbox: 한 방향(가로 또는 세로)으로 나열할 때 사용하고 내용의 크기에 따라 공간이 정해집니다.
Grid: 행과 열의 2차원 칸을 먼저 만들고 그 안에 넣을 때 사용합니다. 칸(레이아웃)이 먼저 정해집니다.


미션에서의 선택 이유


```css
.header { display: flex; align-items: center; }   /* 한 줄: 로고, 버튼 나열 */

.projects-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}
```

헤더는 한 줄에 요소를 나열하는 거라서 Flexbox를, 카드는 화면 너비에 따라 열 수가 자동으로 바뀌는 격자라서 Grid를 썼습니다。 auto-fit과 minmax는 "카드 최소 260px, 남는 공간은 똑같이 나눠라"라는 뜻입니다。


### 3. `querySelector`로 선택하고 `addEventListener`로 연결하는 흐름

선택 → 이벤트 연결 → 변경, 이 3단계


```js
const hamburger = document.querySelector('#hamburger');   // 1. 요소 선택
hamburger.addEventListener('click', () => {               // 2. 이벤트 연결
  navMenu.classList.toggle('active');                     // 3. DOM(클래스) 변경
});
```

1. `querySelector`로 CSS 선택자(`#id`, `.class`)를 이용해 요소를 찾습니다.

DOM 트리에서 CSS 선택자로 요소를 찾습니다. #hamburger는 id가 hamburger인 요소, .nav-menu는 class가 nav-menu인 첫 번째 요소입니다. 조건에 맞는 요소가 여러 개면 querySelectorAll을 쓰고, 이건 목록으로 돌아와서 forEach로 하나씩 처리 합니다.

2. `addEventListener`로 "클릭되면 이 함수를 실행해 줘"라고 등록합니다. HTML에 `onclick`은 쓰지 않았습니다.

addEventListener('click', 함수)는 "이 요소가 클릭되면 이 함수를 실행해 줘"라는 예약 입니다。 코드가 읽히는 순간에는 함수가 실행되지 않고, 사용자가 실제로 클릭했을 때 실행됩니다. HTML에 onclick="..."을 직접 쓰지 않고 JavaScript에서 연결하면 HTML과 동작 코드가 분리돼서 관리하기 쉽습니다.

3. 함수 안에서 `classList`로 클래스를 붙이거나 떼면, CSS가 화면을 바꿉니다.

함수 안에서 요소를 바꿉니다. toggle('active')는 클래스가 없으면 붙이고 있으면 떼요. CSS에 .nav-menu.active { display: flex; }가 미리 써 있어서, 클래스가 붙는 순간 메뉴가 나타납니다.


### 4. 화살표 함수, 구조분해 할당, `map`/`filter`를 왜, 어떻게 썼나

- **구조분해 할당**: 객체에서 필요한 값만 꺼내 변수로 만듭니다. 값을 쓸 때마다 `repo.`를 붙이지 않아도 됩니다.

사용하지 않았다면: `repo.`를 계속 반복해야 합니다.

```js
const createCard = (repo) => {
  return `
    <article class="card">
      <h3>${escapeHtml(repo.name)}</h3>
      <p>${escapeHtml(repo.description ?? '설명이 없습니다.')}</p>
      <p class="card-meta">
        <span>${escapeHtml(repo.language ?? '언어 정보 없음')}</span>
        <span>⭐ ${repo.stargazers_count}</span>
      </p>
      <a href="${repo.html_url}" target="_blank" rel="noopener">GitHub에서 보기</a>
    </article>
  `;
};
```

실제 코드: 필요한 값을 한 번만 꺼내고 이름으로 바로 씁니다.

```js
const createCard = (repo) => {
  const { name, description, stargazers_count, language, html_url, topics = [] } = repo;

  return `
    <article class="card">
      <h3>${escapeHtml(name)}</h3>
      <p>${escapeHtml(description ?? '설명이 없습니다.')}</p>
      <p>${topics.map((topic) => `#${escapeHtml(topic)}`).join(' ')}</p>
      <p class="card-meta">
        <span>${escapeHtml(language ?? '언어 정보 없음')}</span>
        <span>⭐ ${stargazers_count}</span>
      </p>
      <a href="${html_url}" target="_blank" rel="noopener">GitHub에서 보기</a>
    </article>
  `;
};
```

`repo`는 `repos.map(createCard)`가 실행될 때 배열에서 하나씩 전달되는 저장소 객체입니다.


- **화살표 함수**`() => {}`: 이벤트 핸들러처럼 짧은 함수를 간결하게 쓰기 위해 사용했습니다.

사용하지 않았다면: `function` 키워드를 써야 합니다.

```js
scrollTopBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
```

실제 코드: `function` 대신 `=>`로 짧게 씁니다.

```js
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
```

- **`map`**: 배열의 각 항목을 다른 모양으로 바꿔 새 배열을 만듭니다. GitHub 저장소 데이터를 HTML 카드 문자열로 바꾸는 데 사용했습니다.
  ```js
  projectsList.innerHTML = repos.map(createCard).join('');
  ```
- **`filter`**: 조건에 맞는 항목만 남깁니다. 보여 주고 싶지 않은 저장소를 제외하는 데 사용했습니다.
  ```js
  state.repos = allRepos.filter((repo) => !EXCLUDED_REPOS.includes(repo.name));
  ```

- **템플릿 리터럴**: 백틱 안에서 `${}`로 값을 끼워 넣어 HTML을 동적으로 만들었습니다. 저장소마다 이름과 별 개수가 다르게 들어간 카드가 만들어집니다.

```js
// createCard 함수의 일부
`
  <h3>${escapeHtml(name)}</h3>
  <span>⭐ ${stargazers_count}</span>
`
```

예를 들어 `name`이 `my-project`, `stargazers_count`가 `3`이면 다음 HTML이 됩니다.

```html
<h3>my-project</h3>
<span>⭐ 3</span>
```

HTML뿐 아니라 API 주소를 만들 때도 사용했습니다.

```js
const url = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`;
```
  

### 5. `fetch`와 `async/await`, 로딩/성공/실패 상태를 UI로 표현한 방법

서버 응답은 시간이 걸리므로 `async/await`로 "기다리는 동작"을 따로 처리했습니다.

```js
const loadRepos = async () => {
  state.status = 'loading';
  render();
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`요청 실패: ${response.status}`);
    state.repos = await response.json();
    state.status = 'success';
  } catch (error) {
    state.status = 'error';
  }
  render();
};
```

- `fetch`는 404, 403 같은 응답을 에러로 보지 않으므로 `response.ok`를 직접 확인해 `throw`로 `catch`에 보냈습니다. (GitHub 레이트 리밋 403도 에러 화면으로 표시됩니다.)
- `state.status`의 값(`loading`, `success`, `error`)에 따라 `render()`가 로딩 화면, 프로젝트 카드 목록, 에러 화면 중 알맞은 것을 보여 줍니다.


| 상태 | 화면 |
|---|---|
| 로딩 | 스피너 + "로딩 중..." |
| 성공 | 저장소 카드 목록 |
| 에러 | "프로젝트를 불러올 수 없습니다." + 다시 시도 |  
| 빈 상태 | "표시할 프로젝트가 없습니다." |

"다시 시도" 버튼은 에러가 났을 때 뒤늦게 만들어지는 요소라서, 처음부터 있는 부모 요소(`projects-list`)에 이벤트를 걸어 처리했습니다. (이벤트 위임)

#### 콘솔에서 직접 실험한 결과


`await` 없이 `fetch`만 실행하면 응답 대신 Promise가 돌아옵니다.
`await`을 붙이면 응답이 올 때까지 기다린 뒤 결과를 받습니다.
`await`으로 응답을 받아 `res.ok`를 확인하고, `data`에서 `map`과 `filter`로 필요한 값만 꺼냈습니다.
![콘솔에서 GitHub API를 시험한 화면](images/console-test.png)


| 코드 | 결과 | 의미 |
|---|---|---|
| `fetch(url)` | `Promise {<pending>}` | 아직 응답이 오지 않음 |
| `await fetch(url)` 후 `res.ok` | `true` | 응답을 기다려서 받음, 성공 |
| `await res.json()` 후 `data` | 저장소 5개 배열 | 응답 상자를 열어 데이터로 변환 |
| `data.map(...)` | 이름 5개 배열 | 저장소에서 이름만 꺼냄 |
| `data.filter(...).map(...)` | 이름 4개 배열 | `cody1102`를 제외하고 이름만 꺼냄 |

* 동기: 요소 선택, 다크 모드 적용, 폼 유효성 검사, 카드 만들기처럼 바로 끝나는 작업
* 비동기: `loadRepos()`에서 `fetch`와 `response.json()`으로 GitHub 데이터를 가져오는 작업

### 6. 이벤트 → 상태 변경 → DOM 업데이트의 연결

하나의 기능이 "**이벤트가 일어나고 → 상태가 바뀌고 → 화면이 갱신된다**"는 같은 흐름으로 움직입니다. 이 흐름은 React의 "상태 → 렌더링"과 같은 구조입니다.


### 주요 동작 흐름 

| 기능 | 이벤트 | 상태 변경 | DOM 업데이트 |
|---|---|---|---|
| 다크 모드 | 토글 버튼 `click` | `<html>`의 `data-theme` 속성과 `dark` 클래스 변경, `localStorage`에 저장 | CSS 변수가 바뀌어 전체 색상 변경 |
| GitHub 연동 | 페이지 로드 / 다시 시도 `click` | `state.status`가 loading → success/error | `render()`가 상태에 맞는 화면 출력 |
| 폼 검증 | `submit`, `input` | 각 칸의 유효성 결과 | 에러 문구 표시/숨김, 빨간 테두리 |
| 햄버거 메뉴 | 버튼 `click` | `active` 클래스 토글 | 메뉴 보이기/숨기기 |

화면을 바꾸는 코드를 한 곳(`render`, `applyTheme`, `showError`)에 모아 두면, 이벤트가 달라도 같은 함수를 다시 쓸 수 있어 코드가 단순해집니다.

### 7. `onclick` 대신 `addEventListener`를 선택한 이유

- **역할 분리**: HTML은 구조, JS는 동작만 담당해 관리하기 쉽습니다.
- **여러 핸들러 등록**: `onclick`은 나중에 넣은 함수가 앞의 함수를 덮어쓰지만, `addEventListener`는 한 요소에 여러 함수를 등록할 수 있습니다.
- **중복 등록 제어**: 같은 함수를 같은 조건으로 다시 등록하면 한 번만 등록되고, `removeEventListener`로 해제할 수 있습니다. 단, 화살표 함수를 그 자리에서 새로 만들면 매번 다른 함수로 취급됩니다. 그래서 이 프로젝트는 이벤트 등록을 `render()` 밖에 두어 페이지가 열릴 때 한 번만 실행되게 했습니다.
- **이벤트 위임**: "다시 시도" 버튼은 `render()`가 나중에 만드는 요소입니다. 항상 있는 부모 `projectsList`에 이벤트를 한 번만 등록해, 버튼이 새로 만들어져도 다시 등록할 필요가 없습니다.

```js
projectsList.addEventListener('click', (event) => {
  if (event.target.id === 'retry-btn') {
    loadRepos();
  }
});
```

### 8. `state` 객체를 따로 둔 이유

```js
const state = {
  status: 'loading', // 'loading' | 'success' | 'error'
  repos: [],
};
```

- **중앙 관리**: 프로젝트 섹션에 필요한 데이터를 한 곳에 모아, 현재 상태를 `state`만 보고 알 수 있습니다.
- **일관성**: `render()`는 항상 `state`만 보고 화면을 그립니다. `status`는 한 번에 한 값만 가지므로 로딩과 에러 화면이 동시에 나타나지 않습니다.
- **리렌더 제어**: 값을 바꿀 때마다 화면이 바뀌지 않고 `render()`를 호출할 때만 갱신됩니다. `repos`와 `status`를 모두 바꾼 뒤 한 번만 그립니다.

흐름: `loadRepos()` → `state` 변경 → `render()` → 화면 갱신

### 9. 모바일 퍼스트로 작성한 이유

기본 CSS를 모바일 기준으로 쓰고, `min-width` 미디어 쿼리로 넓은 화면의 스타일을 추가했습니다.

```css
.nav-menu { display: none; }        /* 기본: 모바일 */

@media (min-width: 768px) {
  .nav-menu { display: flex; }      /* 태블릿 이상 */
}
```

- **적응 우선**: 가장 좁은 화면에서 먼저 잘 보이게 만든 뒤, 화면이 넓어지면 배치를 확장합니다.
- **성능**: 모바일에서는 기본 스타일만 적용되어, 데스크톱용 스타일을 적용했다가 다시 덮어쓰는 규칙이 줄어듭니다.
- **진입점 단순화**: 시작점이 모바일 하나라서 768px, 1024px에서 달라지는 부분만 추가하면 됩니다.

`index.html`의 viewport 설정(`width=device-width`)이 있어야 휴대폰의 실제 너비를 기준으로 미디어 쿼리가 동작합니다.





## 실행 방법

1. 저장소를 내려받거나 클론합니다.
2. VS Code에서 폴더를 열고 **Live Server**로 `index.html`을 실행합니다.
3. `js/app.js`의 `GITHUB_USERNAME`을  GitHub 아이디로 바꾸면  저장소 목록이 표시됩니다.

## 참고 사항

- GitHub API는 인증 없이 호출하면 시간당 60회로 제한됩니다. 짧은 시간에 반복 새로고침하면 403이 발생해 에러 상태 UI가 표시됩니다.
- 최신 Chrome 브라우저 기준으로 동작을 확인했습니다.

## 배운 점: 브라우저 렌더링 과정

### DOM
HTML은 문자열이라서 "이 버튼의 부모가 누구인지" 찾거나 "이 글자만 바꾸는" 작업을 하기 어렵다.
그래서 브라우저는 HTML을 읽어 메모리 안에 객체들의 트리를 만드는데, 이것이 DOM이다.

### CSSOM
CSS는 실행되는 코드가 아니라 스타일 규칙이다.
브라우저는 CSS를 CSSOM이라는 별도의 구조로 만든 뒤, DOM의 각 요소에 어떤 규칙이 맞는지 계산한다.

### JavaScript
JS는 V8 같은 JS 엔진이 실행하며, DOM은 JS가 조작하는 대상이다.
이 프로젝트의 햄버거 메뉴가 그 예이다.

```js
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});
```

```css
/* 모바일 기준, 관련 속성만 표시 */
.nav-menu { display: none; }
.nav-menu.active { display: flex; }
```

1. 버튼을 누르면 JS가 DOM의 `.nav-menu` 요소에 `active` 클래스를 붙인다.
2. 브라우저가 이 요소에 맞는 CSS 규칙을 다시 계산해 `.nav-menu.active`를 적용한다.
3. `display`가 `none`에서 `flex`로 바뀌어 메뉴가 화면에 나타난다.
4. 다시 누르면 클래스가 제거되어 메뉴가 사라진다.

JS는 클래스만 바꾸고, 모양은 CSS가 담당한다. 원본 HTML 파일은 바뀌지 않는다.


### 전체 흐름

```
HTML → DOM ───┐
              ├→ 렌더 트리 → 레이아웃(위치·크기) → 페인트(그리기)
CSS  → CSSOM ─┘

JS → JS 엔진이 실행 → DOM/CSSOM 수정 → 필요한 부분을 다시 계산하고 그림
```

포트폴리오 페이지; DOM 트리
![포트폴리오 페이지 DOM 트리](images/image.png)

DOM 트리 위에서 JavaScript 작동 흐름
![DOM 트리 위에서 JavaScript 작동 흐름](images/image-1.png)







