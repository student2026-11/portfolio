// ========== 요소 선택 ==========
const header = document.querySelector('.header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');
const scrollTopBtn = document.querySelector('#scroll-top');

// ========== 기준값 (README에도 적을 것!) ==========
const HEADER_SCROLL_Y = 60;     // 이 값 이상 스크롤하면 헤더 배경 변경
const SCROLL_TOP_SHOW_Y = 300;  // 이 값 이상 스크롤하면 맨 위로 버튼 표시

// ========== 1. 햄버거 메뉴 ==========
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// 메뉴 링크를 누르면 메뉴를 닫기
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// ========== 2, 3. 스크롤 이벤트 ==========
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY; // 지금까지 스크롤한 거리(px)

  // 헤더 배경 변경
  if (scrollY >= HEADER_SCROLL_Y) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  // 맨 위로 버튼 표시
  if (scrollY >= SCROLL_TOP_SHOW_Y) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

// ========== 맨 위로 버튼 클릭 ==========
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== 4. 다크 모드 ==========
const themeToggle = document.querySelector('#theme-toggle');
const root = document.documentElement; // <html> 요소

// 테마를 화면에 적용하는 함수
const applyTheme = (theme) => {
  root.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
};

// 페이지가 열릴 때: 저장된 테마가 있으면 사용, 없으면 light
const savedTheme = localStorage.getItem('theme') || 'light';
applyTheme(savedTheme);

// 버튼을 누를 때: 테마를 바꾸고 저장
themeToggle.addEventListener('click', () => {
  const currentTheme = root.getAttribute('data-theme');
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

  applyTheme(nextTheme);
  localStorage.setItem('theme', nextTheme);
});

// ========== 5. 스크롤 애니메이션 ==========
const FADE_THRESHOLD = 0.2; // 요소가 20% 보이면 나타남 (README에도 적을 것!)

const sections = document.querySelectorAll('section');

// 처음에는 모든 섹션을 숨김 상태로 만들기
sections.forEach((section) => {
  section.classList.add('fade-in');
});

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target); // 한 번 나타난 뒤에는 감시 종료
    }
  });
}, { threshold: FADE_THRESHOLD });

sections.forEach((section) => {
  observer.observe(section);
});

// ========== 6. 폼 유효성 검사 ==========
const form = document.querySelector('#contact-form');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');
const formSuccess = document.querySelector('#form-success');

const fields = [nameInput, emailInput, messageInput];
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 입력칸 하나를 검사해서 에러 문구를 돌려주는 함수 (문제 없으면 빈 문자열)
const validateField = (field) => {
  const { id, value } = field;
  const text = value.trim();

  if (text === '') {
    return '필수 입력 항목입니다.';
  }
  if (id === 'email' && !EMAIL_REGEX.test(text)) {
    return '올바른 이메일 형식이 아닙니다.';
  }
  return '';
};

// 에러 문구를 화면에 표시하거나 숨기는 함수
const showError = (field, message) => {
  const errorEl = document.querySelector(`#${field.id}-error`);
  errorEl.textContent = message;
  field.classList.toggle('invalid', message !== '');
};

// 제출할 때: 전체 검사
form.addEventListener('submit', (event) => {
  event.preventDefault(); // 새로고침 방지
  formSuccess.textContent = '';

  let isValid = true;

  fields.forEach((field) => {
    const message = validateField(field);
    showError(field, message);
    if (message !== '') {
      isValid = false;
    }
  });

  if (isValid) {
    formSuccess.textContent = '문의가 성공적으로 접수되었습니다!';
    form.reset(); // 입력칸 비우기
  }
});

// 입력할 때: 이미 에러가 표시된 칸만 실시간으로 다시 검사
fields.forEach((field) => {
  field.addEventListener('input', () => {
    if (field.classList.contains('invalid')) {
      showError(field, validateField(field));
    }
  });
});

// ========== 7. GitHub API 연동 ==========
const GITHUB_USERNAME = 'student2026-11';
const EXCLUDED_REPOS = ['cody1102']; // 카드에서 뺄 저장소 이름
const projectsList = document.querySelector('#projects-list');

// 상태: 화면에 무엇을 보여 줄지 결정하는 데이터
const state = {
  status: 'loading', // 'loading' | 'success' | 'error'
  repos: [],
};

// 저장소 설명에 들어 있는 특수문자가 HTML로 해석되지 않도록 바꿔 주는 함수
const escapeHtml = (text) => {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
};

// 저장소 하나 → 카드 HTML 문자열
const createCard = (repo) => {
  const { name, description, stargazers_count, language, html_url } = repo;

  return `
    <article class="card">
      <h3>${escapeHtml(name)}</h3>
      <p>${escapeHtml(description ?? '설명이 없습니다.')}</p>
      <p class="card-meta">
        <span>${escapeHtml(language ?? '언어 정보 없음')}</span>
        <span>⭐ ${stargazers_count}</span>
      </p>
      <a href="${html_url}" target="_blank" rel="noopener">GitHub에서 보기</a>
    </article>
  `;
};

// 상태를 보고 화면을 그리는 함수
const render = () => {
  const { status, repos } = state;

  if (status === 'loading') {
    projectsList.innerHTML = `
      <div class="status-box">
        <div class="spinner"></div>
        <p>로딩 중...</p>
      </div>`;
    return;
  }

  if (status === 'error') {
    projectsList.innerHTML = `
      <div class="status-box">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button id="retry-btn" class="btn">다시 시도</button>
      </div>`;
    return;
  }

  if (repos.length === 0) {
    projectsList.innerHTML = `
      <div class="status-box">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>`;
    return;
  }

  projectsList.innerHTML = repos.map(createCard).join('');
};

// 데이터를 가져오는 함수
const loadRepos = async () => {
  state.status = 'loading';
  render();

  try {
    const url = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`;
    const response = await fetch(url);

    // 404(없는 아이디), 403(요청 횟수 초과) 등은 fetch가 에러로 보지 않으므로 직접 확인
    if (!response.ok) {
      throw new Error(`요청 실패: ${response.status}`);
    }

    const allRepos = await response.json();
    state.repos = allRepos.filter((repo) => !EXCLUDED_REPOS.includes(repo.name));
    
    state.status = 'success';
  } catch (error) {
    console.error(error);
    state.repos = [];
    state.status = 'error';
  }

  render();
};

// "다시 시도" 버튼은 나중에 만들어지는 요소라서, 부모에 이벤트를 걸어 둠
projectsList.addEventListener('click', (event) => {
  if (event.target.id === 'retry-btn') {
    loadRepos();
  }
});

// 페이지가 열리면 바로 불러오기
loadRepos();
