const filters = document.querySelector('.filters');
const buttons = [...filters.querySelectorAll('button')];
const articles = [...document.querySelectorAll('[data-kind]')];

for (const button of buttons) {
  button.addEventListener('click', () => {
    const selected = button.dataset.filter;

    for (const option of buttons) {
      option.setAttribute('aria-pressed', String(option === button));
    }

    for (const article of articles) {
      article.hidden = selected !== 'all' && selected !== article.dataset.kind;
    }
  });
}

filters.hidden = false;

const navigation = [...document.querySelectorAll('nav a')];
function markCurrentSection() {
  const section = location.hash || '#home';

  for (const link of navigation) {
    const isCurrent = link.hash === section;
    link.classList.toggle('current', isCurrent);

    if (isCurrent) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

window.addEventListener('hashchange', markCurrentSection);
markCurrentSection();
