let currentView = 'home';

function navigateTo(viewName) {
  const views = {
    home: document.getElementById('view-home'),
    'ux-category': document.getElementById('view-ux-category'),
    'web-dev-category': document.getElementById('view-web-dev-category'),
    'mobile-category': document.getElementById('view-mobile-category'),
    'project-detail': document.getElementById('view-project-detail'),
    certificate: document.getElementById('view-certificate'),
    contact: document.getElementById('view-contact'),
  };

  Object.entries(views).forEach(([key, section]) => {
    if (!section) return;
    section.classList.toggle('active', key === viewName);
  });

  currentView = viewName;
  updateActiveNav(viewName === 'contact' ? 'contact' : viewName === 'certificate' ? 'certificate' : 'portfolio');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function navigateToCategory(categoryName) {
  if (categoryName === 'Web Application Development') {
    navigateTo('web-dev-category');
  } else if (categoryName === 'Mobile Application') {
    navigateTo('mobile-category');
  } else {
    navigateTo('ux-category');
  }
}

function navigateToAbout() {
  const scrollToAbout = () => {
    const aboutEl = document.getElementById('about-section');
    if (aboutEl) aboutEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    updateActiveNav('about');
  };

  if (currentView !== 'home') {
    navigateTo('home');
    setTimeout(scrollToAbout, 120);
  } else {
    scrollToAbout();
  }
}

function openProjectDetail(title, tools, projectKey = 'default') {
  const project = (window.PORTFOLIO_PROJECTS || {})[projectKey];
  document.getElementById('detail-project-title').textContent = project ? project.title : title;
  document.getElementById('detail-project-tools').textContent = `Tools: ${project ? project.tools : tools}`;
  document.getElementById('detail-hero-badge').textContent = project ? project.badge : 'PAPER PROTOTYPE';

  const heroImg = document.getElementById('detail-hero-img');
  const baHero = document.getElementById('detail-ba-logo-hero');
  const pokemonHero = document.getElementById('detail-pokemon-hero');
  const titleCard = document.getElementById('detail-title-card');
  const githubLink = document.getElementById('detail-github-link');
  const isPokemonProject = projectKey === 'pokemon-card';

  heroImg.classList.toggle('hidden', projectKey === 'blue-archive' || isPokemonProject);
  baHero.classList.toggle('hidden', projectKey !== 'blue-archive');
  pokemonHero.classList.toggle('hidden', !isPokemonProject);
  githubLink.classList.toggle('hidden', !(project && project.githubUrl));

  titleCard.classList.toggle('relative', !isPokemonProject);
  titleCard.classList.toggle('absolute', isPokemonProject);
  titleCard.classList.toggle('top-3', isPokemonProject);
  titleCard.classList.toggle('left-1/2', isPokemonProject);
  titleCard.classList.toggle('-translate-x-1/2', isPokemonProject);
  titleCard.classList.toggle('w-full', !isPokemonProject);
  titleCard.classList.toggle('w-fit', isPokemonProject);
  titleCard.classList.toggle('max-w-xl', !isPokemonProject);
  titleCard.classList.toggle('max-w-[calc(100%-2rem)]', isPokemonProject);
  titleCard.classList.toggle('px-6', !isPokemonProject);
  titleCard.classList.toggle('px-4', isPokemonProject);
  titleCard.classList.toggle('py-10', !isPokemonProject);
  titleCard.classList.toggle('py-2', isPokemonProject);
  titleCard.classList.toggle('sm:px-12', !isPokemonProject);
  titleCard.classList.toggle('sm:px-5', isPokemonProject);
  titleCard.classList.toggle('sm:py-12', !isPokemonProject);
  titleCard.classList.toggle('sm:py-2', isPokemonProject);

  const summaryEl = document.getElementById('detail-summary-content');
  const processEl = document.getElementById('detail-process-content');
  const refEl = document.getElementById('detail-reference-content');

  if (project) {
    summaryEl.innerHTML = project.summaryParagraphs
      .map(p => `<p class="text-sm sm:text-base text-gray-700 leading-relaxed mb-3">${p}</p>`)
      .join('');
    processEl.innerHTML = `<ul class="list-disc pl-5 space-y-2 text-sm sm:text-base text-gray-700 leading-relaxed">` +
      project.processSteps.map(s => `<li>${s}</li>`).join('') + `</ul>`;
    refEl.innerHTML = `<ul class="list-disc pl-5 space-y-1.5 text-sm text-gray-700">` +
      project.references.map(r => `<li>${r}</li>`).join('') + `</ul>`;
  } else {
    summaryEl.innerHTML = '<div class="wireframe-line"></div><div class="wireframe-line"></div>';
    processEl.innerHTML = '<div class="wireframe-line"></div><div class="wireframe-line"></div>';
    refEl.innerHTML = '<div class="wireframe-line"></div><div class="wireframe-line mb-0"></div>';
  }

  navigateTo('project-detail');
}

function updateActiveNav(activeKey) {
  ['nav-portfolio', 'nav-about', 'nav-contact', 'nav-certificate'].forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.classList.remove('text-[#00BFFF]', 'font-semibold');
    btn.classList.add('text-gray-800');
  });

  const activeMap = {
    contact: 'nav-contact',
    certificate: 'nav-certificate',
    about: 'nav-about',
    portfolio: 'nav-portfolio'
  };
  const activeBtn = document.getElementById(activeMap[activeKey]);
  if (activeBtn) {
    activeBtn.classList.remove('text-gray-800');
    activeBtn.classList.add('text-[#00BFFF]', 'font-semibold');
  }
}

async function handleContactSubmit(event) {
  event.preventDefault();
  const formData = new URLSearchParams(new FormData(event.target));
  const res = await fetch('/api/contact', { method: 'POST', body: formData });
  const data = await res.json();

  document.getElementById('contact-feedback-text').textContent = data.reply;
  document.getElementById('contact-feedback').classList.remove('hidden');
  event.target.reset();
}

function openSourceCodeModal() {
  document.getElementById('source-code-display').textContent = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
  document.getElementById('source-code-modal').classList.remove('hidden');
}

function closeSourceCodeModal() {
  document.getElementById('source-code-modal').classList.add('hidden');
}

function copySourceCode() {
  navigator.clipboard.writeText(document.getElementById('source-code-display').textContent);
  showToast('Source code copied to clipboard!');
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toast-notification');
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 2800);
}