'use strict';

const categories = {
  all: '전체', slapstick: '추격·슬랩스틱', graphic: '그래픽·액션',
  sitcom: '일상·코미디', adventure: '모험·서정'
};
const grid = document.querySelector('#cards');
const statusMessage = document.querySelector('#status');
const search = document.querySelector('#search');
const filters = document.querySelector('#filters');
const dialog = document.querySelector('#copy-dialog');
const cards = [];
let category = 'all';
let active = null;
let animationFrame = null;
const copyTimers = new WeakMap();
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function button(className, label) {
  const node = element('button', className, label);
  node.type = 'button';
  return node;
}

async function copyText(text, trigger) {
  try {
    await navigator.clipboard.writeText(text);
    trigger.dataset.label ??= trigger.textContent;
    trigger.textContent = '복사했어요';
    clearTimeout(copyTimers.get(trigger));
    copyTimers.set(trigger, setTimeout(() => { trigger.textContent = trigger.dataset.label; }, 1800));
    document.querySelector('#notice').textContent = '클립보드에 복사했습니다.';
  } catch {
    const field = dialog.querySelector('textarea');
    field.value = text;
    dialog.showModal();
    field.focus();
    field.select();
  }
}

function stop() {
  cancelAnimationFrame(animationFrame);
  animationFrame = null;
  if (!active) return;
  active.play.textContent = '미리보기';
  active.play.setAttribute('aria-pressed', 'false');
  active = null;
}

function paint(card) {
  try {
    window.CartoonScenes.draw(card.ctx, card.style.id, card.time, card.canvas.width, card.canvas.height);
    return true;
  } catch {
    card.play.disabled = true;
    card.error.hidden = false;
    card.canvas.hidden = true;
    return false;
  }
}

function playPreview(card) {
  const same = active === card;
  stop();
  if (same) return;
  active = card;
  card.play.textContent = '일시정지';
  card.play.setAttribute('aria-pressed', 'true');
  const start = performance.now();
  const offset = card.time;
  function tick(now) {
    if (active !== card) return;
    const elapsed = (now - start) / 1000;
    card.time = (offset + elapsed) % 6;
    if (!paint(card) || (reducedMotion.matches && elapsed >= 6)) { stop(); return; }
    animationFrame = requestAnimationFrame(tick);
  }
  animationFrame = requestAnimationFrame(tick);
}

const observer = new IntersectionObserver(entries => {
  if (active && entries.some(entry => entry.target === active.canvas && !entry.isIntersecting)) stop();
});
document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });

function createCard(style) {
  const node = element('article', 'card');
  node.dataset.style = style.id;
  const art = element('div', 'art');
  const canvas = element('canvas');
  canvas.width = 480;
  canvas.height = 640;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', style.name + ' 움직임 샘플. ' + style.motion);
  const error = element('p', '', '이 스타일의 미리보기를 불러올 수 없습니다.');
  error.hidden = true;
  art.append(canvas, error);
  const legend = element('div', 'legend');
  legend.append(element('span', '', '참고 · ' + style.inspiration));
  const palette = element('span', 'swatches');
  palette.setAttribute('role', 'img');
  const colors = style.palette.slice(0, 3);
  palette.setAttribute('aria-label', '대표색 ' + colors.join(', '));
  for (const color of colors) {
    const swatch = element('i');
    if (/^#[0-9a-f]{6}$/i.test(color)) swatch.style.backgroundColor = color;
    palette.append(swatch);
  }
  legend.append(palette);
  const actions = element('div', 'actions');
  const play = button('play', '미리보기');
  play.setAttribute('aria-pressed', 'false');
  const copy = button('copy', '프롬프트 복사');
  copy.addEventListener('click', () => copyText(style.prompt, copy));
  actions.append(play, copy);
  const guide = new URL(style.guide, location.href);
  if (guide.protocol === 'https:' || guide.origin === location.origin) {
    const link = element('a', 'guide', '제작 가이드 ↗');
    link.href = guide.href;
    actions.append(link);
  }
  const heading = element('h3', '', style.name);
  heading.id = 'style-' + style.id;
  if (style.python_sample) {
    const python = element('a', 'guide', 'Python 영상 ↗');
    python.href = './docs/python/' + style.id + '.mp4';
    actions.append(python);
  }
  node.setAttribute('aria-labelledby', heading.id);
  node.append(art, legend, heading, element('p', 'summary', style.summary), actions);
  const card = {node, style, canvas, ctx: canvas.getContext('2d'), time: 2.25, play, error};
  cards.push(card);
  grid.append(node);
  paint(card);
  observer.observe(canvas);
  play.addEventListener('click', () => playPreview(card));
}

function filterCards() {
  const term = search.value.toLocaleLowerCase().trim();
  let visible = 0;
  for (const card of cards) {
    const s = card.style;
    const found = (category === 'all' || s.category === category) &&
      [s.name, s.inspiration, s.id].some(value => value.toLocaleLowerCase().includes(term));
    card.node.hidden = !found;
    if (found) visible++;
    else if (active === card) stop();
  }
  document.querySelector('#count').textContent = String(visible);
  statusMessage.hidden = visible > 0;
  if (!visible) statusMessage.textContent = '조건에 맞는 스타일이 없습니다. 검색어나 분류를 바꿔 보세요.';
}

async function start() {
  try {
    const response = await fetch('./styles/catalog.json');
    if (!response.ok) throw Error();
    const catalog = await response.json();
    if (!Array.isArray(catalog.styles) || !catalog.styles.length) throw Error();
    for (const style of catalog.styles) createCard(style);
    for (const [key, label] of Object.entries(categories)) {
      const tab = button('', label);
      tab.dataset.category = key;
      tab.setAttribute('aria-pressed', String(key === category));
      tab.addEventListener('click', () => {
        category = key;
        for (const other of filters.children) other.setAttribute('aria-pressed', String(other === tab));
        filterCards();
      });
      filters.append(tab);
    }
    search.addEventListener('input', filterCards);
    filterCards();
  } catch {
    grid.replaceChildren();
    statusMessage.hidden = false;
    statusMessage.textContent = '스타일 목록을 불러올 수 없습니다. 페이지를 새로 고쳐 주세요.';
  }
}

const copyInstall = document.querySelector('#copy-install');
copyInstall.addEventListener('click', () => copyText(document.querySelector('#install-command').textContent, copyInstall));
start();
