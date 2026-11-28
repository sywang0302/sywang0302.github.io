// Send bookmarks from the old single-page layout to their new pages.
const sectionPages = new Map([
  ['#education', 'cv/index.html#education'],
  ['#research', 'research/index.html#research'],
  ['#publications', 'publications/index.html#publications'],
  ['#experience', 'cv/index.html#experience'],
  ['#awards', 'cv/index.html#awards'],
  ['#cv', 'cv/index.html#cv']
]);

function openMovedSection() {
  const page = sectionPages.get(window.location.hash);
  if (page) window.location.replace(new URL(page, window.location.href));
}

openMovedSection();
window.addEventListener('hashchange', openMovedSection);
