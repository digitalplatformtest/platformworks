// Дополнительные редакторы стенда. Стили наследуем от существующей ссылки
// PFD; наблюдение сохраняет пункт при переключениях страниц React-приложения.
function addSvgEditorLink() {
  const pfd = document.querySelector('a[href="pid-editor/"]');
  if (!pfd || pfd.parentElement.querySelector('[data-svg-editor-link]')) return;
  const svg = pfd.cloneNode(true);
  svg.href = 'pid-editor/?editor=svg';
  svg.dataset.svgEditorLink = 'true';
  svg.querySelector('span').textContent = 'SVG-редактор';
  svg.setAttribute('aria-label', 'Открыть SVG-редактор в новой вкладке');
  pfd.after(svg);
}

function addAdminDemoLinks() {
  const modelProperties = document.querySelector('a[href="metamodel-properties-mockup.html"]');
  if (!modelProperties) return;

  const existingLinks = modelProperties.parentElement;
  const existingHeading = existingLinks.previousElementSibling;
  if (existingLinks.parentElement.querySelector('[data-admin-demo-links]')) return;

  const heading = existingHeading.cloneNode(false);
  heading.textContent = 'Демонстрации';

  const links = existingLinks.cloneNode(false);
  links.dataset.adminDemoLinks = 'true';
  for (const [file, label] of [
    ['attribute-card.html', 'Карточка атрибута'],
    ['technology-class.html', 'Технологический класс'],
  ]) {
    const link = modelProperties.cloneNode(true);
    link.href = `admin-demos/${file}`;
    link.querySelector('span').textContent = label;
    links.append(link);
  }

  existingLinks.after(heading, links);
}

function addAdminLinks() {
  addSvgEditorLink();
  addAdminDemoLinks();
}

new MutationObserver(addAdminLinks).observe(document.getElementById('root'), {
  childList: true,
  subtree: true,
});
addAdminLinks();
