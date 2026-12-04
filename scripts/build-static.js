const fs = require('node:fs/promises');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const templates = path.join(root, 'portfolio-app', 'src', 'main', 'resources', 'templates');
const output = path.join(root, 'dist');

const projects = {
  'pizza-website': {
    key: 'pizza-website',
    title: 'Pizza Website',
    tools: 'React, JavaScript, CSS',
    badge: 'REACT & CSS',
    summaryParagraphs: [
      "Pizza Website is a React website for Andy's Pizza Co. that presents a menu of pizzas with ingredients, prices, and availability. Visitors can search the menu, filter favourites, and use the order action when the restaurant is open."
    ],
    processSteps: [
      'Menu Data: Defined pizza names, ingredients, prices, photos, and sold-out status in a reusable data array.',
      'Search and Favourites: Added live filtering by pizza name or ingredients, plus a toggle to show favourite dishes.',
      'Restaurant Status: Used opening hours to display the order action when open and a closed message otherwise.'
    ],
    references: [
      'Source Implementation: React components for the menu, pizza items, header, and order section',
      'Core Technologies: React, JavaScript, and CSS'
    ],
    githubUrl: null
  },
  'blue-archive': {
    key: 'blue-archive',
    title: 'Blue Archive Roster App',
    tools: 'React Native, Expo, JavaScript (BA.js)',
    badge: 'REACT NATIVE & EXPO',
    summaryParagraphs: [
      "Blue Archive Roster App (BA.js) is a cross-platform mobile directory built with React Native and Expo that organizes 40 playable students across 10 distinct academies (Abydos, Millennium, Gehenna, Trinity, Hyakkiyako, Shanhaijing, Red Winter, Valkyrie, SRT, and Arius).",
      "The interface replaces plain text headers with the official Blue Archive emblem, includes an interactive Add Student action trigger, and groups character cards under custom color-coded academy banners for effortless scanning."
    ],
    processSteps: [
      "Structured Data Modeling: Created a modular datasource array in BA.js mapping each academy's title, theme bgColor, and student objects with remote portrait URIs.",
      "SectionList & Touch Feedback: Implemented React Native's SectionList paired with renderSectionHeader and TouchableOpacity rows.",
      'Responsive Card Layout: Styled row containers with flexbox alignment and resizeMode=\'contain\' portraits alongside the branded header logo.'
    ],
    references: [
      'Source Implementation: BA.js — React Native / Expo SectionList Roster Component',
      'Core Libraries: react-native, expo-status-bar, @expo/vector-icons'
    ],
    githubUrl: 'https://github.com/B4shee/L10_C346.git'
  },
  'pokemon-card': {
    key: 'pokemon-card',
    title: 'Pokemon Card App',
    tools: 'React Native, Expo, JavaScript',
    badge: 'REACT NATIVE & EXPO',
    summaryParagraphs: [
      'Pokemon Card App is a React Native Expo application that presents Pokemon in grouped sections by type.',
      'The app uses color-coded Dark and Psychic headers, displays remote Pokemon card artwork, and provides touch feedback through alerts.'
    ],
    processSteps: [
      'Sectioned Data: Organized Pokemon into Dark and Psychic groups with category colors and icons.',
      'SectionList Rendering: Displays grouped Pokemon cards with artwork using React Native components.',
      'Touch Interaction: Selecting a Pokemon or pressing the add button displays an alert.'
    ],
    references: [
      'Source Implementation: Pokemon.js — React Native / Expo Pokemon Card Component',
      'Core Libraries: react-native and @expo/vector-icons'
    ],
    githubUrl: null
  }
};

function unwrapTemplate(content) {
  return content
    .replace(/^\s*<!doctype html>\s*/i, '')
    .replace(/<html\b[^>]*>/i, '')
    .replace(/<\/html>/i, '')
    .replace(/<body\b[^>]*>/i, '')
    .replace(/<\/body>/i, '')
    .replace(/\s+th:fragment="[^"]*"/g, '')
    .trim();
}

async function loadFragment(relativePath) {
  const content = await fs.readFile(path.join(templates, relativePath), 'utf8');
  return unwrapTemplate(content);
}

async function build() {
  let html = await fs.readFile(path.join(templates, 'index.html'), 'utf8');
  const fragments = [
    ['<div th:replace="~{fragments/header :: header}"></div>', 'fragments/header.html'],
    ['<div th:replace="~{views/home :: homeView}"></div>', 'views/home.html'],
    ['<div th:replace="~{views/ux-category :: uxCategoryView}"></div>', 'views/ux-category.html'],
    ['<div th:replace="~{views/web-dev-category :: webDevCategoryView}"></div>', 'views/web-dev-category.html'],
    ['<div th:replace="~{views/mobile-category :: mobileCategoryView}"></div>', 'views/mobile-category.html'],
    ['<div th:replace="~{views/project-detail :: projectDetailView}"></div>', 'views/project-detail.html'],
    ['<div th:replace="~{views/certificate :: certificateView}"></div>', 'views/certificate.html'],
    ['<div th:replace="~{views/contact :: contactView}"></div>', 'views/contact.html'],
    ['<div th:replace="~{fragments/footer :: footer}"></div>', 'fragments/footer.html'],
    ['<div th:replace="~{fragments/source-modal :: sourceModal}"></div>', 'fragments/source-modal.html']
  ];

  for (const [marker, relativePath] of fragments) {
    if (!html.includes(marker)) {
      throw new Error(`Missing template include: ${marker}`);
    }
    html = html.replace(marker, await loadFragment(relativePath));
  }

  html = html.replace(/<script th:inline="javascript">[\s\S]*?<\/script>/, `<script>window.PORTFOLIO_PROJECTS = ${JSON.stringify(projects)};</script>`);
  html = html.replace('<script th:src="@{/js/portfolio.js}"></script>', '<script src="/js/portfolio.js"></script>');
  const springContactForm = '<form id="contact-form" onsubmit="handleContactSubmit(event)" class="mt-6 space-y-5">';
  const netlifyContactForm = '<form id="contact-form" name="contact" method="POST" action="/success.html" data-netlify="true" netlify-honeypot="bot-field" class="mt-6 space-y-5"><input type="hidden" name="form-name" value="contact"><p class="hidden"><label>Don\'t fill this out if you\'re human: <input name="bot-field"></label></p>';
  if (!html.includes(springContactForm)) {
    throw new Error('Could not find the Spring contact form to convert for Netlify.');
  }
  html = html.replace(springContactForm, netlifyContactForm);
  html = html.replace(/\s+xmlns:th="[^"]*"/g, '');

  if (/\s+th:[\w-]+=/i.test(html)) {
    throw new Error('Unprocessed Thymeleaf attributes remain in the static page.');
  }

  await fs.rm(output, { recursive: true, force: true });
  await fs.mkdir(path.join(output, 'js'), { recursive: true });
  await fs.cp(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true });
  await fs.copyFile(
    path.join(root, 'portfolio-app', 'src', 'main', 'resources', 'static', 'js', 'portfolio.js'),
    path.join(output, 'js', 'portfolio.js')
  );
  await fs.copyFile(path.join(root, 'netlify', 'success.html'), path.join(output, 'success.html'));
  await fs.writeFile(path.join(output, 'index.html'), html);
  console.log('Built static site in dist/.');
}

build().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
