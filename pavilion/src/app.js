/* 파빌리온 발상 사례집: 고르기, 사례 창, 내 글 저장 */
(() => {
'use strict';

const DATA = JSON.parse(document.getElementById('data').textContent);
const CASES = DATA.cases, TAGS = DATA.tags;
const byId = new Map(CASES.map(c => [c.id, c]));
const $ = selector => document.querySelector(selector);
const NOTES_KEY = 'yhla-pavilion-notes-v1', THEME_KEY = 'yhla-ui-theme', LANG_KEY = 'yhla-ui-language', MODE_KEY = 'yhla-pavilion-mode';
let lang = document.documentElement.lang === 'en' ? 'en' : 'ko';

const TEXT = {
  ko: {
    title: '파빌리온 발상 사례집', filter: '고르기', search: '찾기', view: '보기', mine: '내 것', kind: '공모의 종류',
    group: '지역', rank: '등수', desc: '설명', descYes: '설명 있는 것', descNo: '이름과 그림만', tags: '원리의 갈래', series: '공모 시리즈', sort: '순서', reset: '고른 것 모두 풀기',
    notes: '내가 쓴 글', copy: '글로 복사', export: '파일로 내보내기', import: '가져오기',
    hint: '내가 쓴 글과 별표는 이 기기의 이 브라우저에만 남습니다. 다른 기기로 옮기려면 파일로 내보냅니다.',
    empty: '맞는 사례가 없습니다. 고른 것을 풀어 보십시오.',
    all: '전체', cards: '카드', moves: '원리만', star: '별표', starred: '별표한 것', written: '내 글 있는 것',
    built: '지은 공모', idea: '아이디어 공모', winner: '1등·당선', runner: '2·3등', mention: '가작·특별상', finalist: '결선', noIdea: '출처에 설명이 없어 이름과 등수만 담았습니다. 그림은 출처에서 보십시오.', newest: '최신순', bySeries: '시리즈별', shuffle: '섞기',
    count: (n, total) => `${n} / ${total}건`, searchHint: '작품, 설계자, 장소, 낱말',
    close: '닫기', prev: '앞', next: '다음', hasNote: '내 글 있음',
    lTheme: '그해 과제', lProblem: '답한 질문', lIdea: '발상', lMove: '옮겨 쓸 원리', lMaterial: '재료와 구조',
    lSize: '크기와 예산', lJury: '심사평(원문)', lTags: '갈래', lCheck: '확인하지 못한 것', lSource: '출처',
    source1: '출처 열기', source2: '둘째 출처', lMine: '내 말로 다시 쓰기', lUse: '쓸 곳',
    minePlace: '이 원리를 내 문장으로 씁니다. 다른 장소, 다른 질문에 맞춰서.', usePlace: '공모 이름, 장소, 답할 질문',
    saved: '저장했습니다.', saveFail: '저장하지 못했습니다. 브라우저의 저장 공간을 확인하십시오.',
    copied: n => `${n}건을 글로 복사했습니다.`, copyFail: '복사하지 못했습니다.', nothing: '아직 쓴 글이나 별표가 없습니다.',
    exported: n => `${n}건을 파일로 내보냈습니다.`, imported: n => `${n}건을 가져왔습니다.`, importFail: '이 앱에서 내보낸 파일이 아닙니다.',
    dark: '어둡게 보기', light: '밝게 보기', photo: '사진', unverifiedMark: '확인 덜 됨',
  },
  en: {
    title: 'Pavilion Idea Archive', filter: 'Filter', search: 'Search', view: 'View', mine: 'Mine', kind: 'Competition type',
    group: 'Region', rank: 'Award', desc: 'Description', descYes: 'Described', descNo: 'Name and image only', tags: 'Principle', series: 'Competition series', sort: 'Order', reset: 'Clear all filters',
    notes: 'My notes', copy: 'Copy as text', export: 'Export file', import: 'Import',
    hint: 'Notes and stars stay in this browser on this device only. Export a file to move them.',
    empty: 'No case matches. Clear some filters.',
    all: 'All', cards: 'Cards', moves: 'Principles', star: 'Star', starred: 'Starred', written: 'With my note',
    built: 'Built', idea: 'Ideas only', winner: 'Winner', runner: '2nd–3rd', mention: 'Mention', finalist: 'Finalist', noIdea: 'The source gives no description; only the name and award are recorded. See the source for images.', newest: 'Newest', bySeries: 'By series', shuffle: 'Shuffle',
    count: (n, total) => `${n} / ${total}`, searchHint: 'Work, team, place, word',
    close: 'Close', prev: 'Previous', next: 'Next', hasNote: 'Has my note',
    lTheme: 'Brief that year', lProblem: 'Question answered', lIdea: 'Idea', lMove: 'Transferable principle', lMaterial: 'Material and structure',
    lSize: 'Size and budget', lJury: 'Jury comment (original)', lTags: 'Tags', lCheck: 'Not verified', lSource: 'Source',
    source1: 'Open source', source2: 'Second source', lMine: 'Rewrite in my own words', lUse: 'Where to use it',
    minePlace: 'Write the principle in your own sentence, for another place and another question.', usePlace: 'Competition, site, question',
    saved: 'Saved.', saveFail: 'Could not save. Check browser storage.',
    copied: n => `Copied ${n} as text.`, copyFail: 'Could not copy.', nothing: 'No notes or stars yet.',
    exported: n => `Exported ${n}.`, imported: n => `Imported ${n}.`, importFail: 'This file was not exported from this app.',
    dark: 'Switch to dark mode', light: 'Switch to light mode', photo: 'photo', unverifiedMark: 'Partly unverified',
  },
};
const TAG_EN = {'재료': 'Material', '구조': 'Structure', '재사용': 'Reuse', '기후': 'Climate', '빛': 'Light', '소리': 'Sound', '물': 'Water', '바람': 'Wind', '참여': 'Participation', '놀이': 'Play', '쉼': 'Rest', '모임': 'Gathering', '음식': 'Food', '기억': 'Memory', '풍경': 'Landscape', '식물': 'Plants', '동물': 'Animals', '움직임': 'Movement', '조립': 'Assembly', '값싼': 'Low cost', '도시': 'City', '의식': 'Ritual'};
const GROUP_EN = {'북미': 'North America', '유럽': 'Europe', '아시아와 그 밖': 'Asia and beyond', '온라인 공모': 'Online'};
const t = key => TEXT[lang][key];
const tagName = tag => lang === 'en' ? (TAG_EN[tag] || tag) : tag;
const groupName = group => lang === 'en' ? (GROUP_EN[group] || group) : group;
const esc = value => String(value).replace(/[&<>"']/g, ch => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[ch]));

const state = {q: '', mode: 'cards', own: 'all', kind: 'all', group: 'all', rank: 'all', desc: 'all', tags: new Set(), series: '', sort: 'year', sel: ''};
try { if (localStorage.getItem(MODE_KEY) === 'moves') state.mode = 'moves'; } catch (_) {}
let notes = {};
try { const saved = JSON.parse(localStorage.getItem(NOTES_KEY) || '{}'); if (saved && typeof saved === 'object' && !Array.isArray(saved)) notes = saved; } catch (_) {}
let shuffled = null, visible = [], noticeTimer = 0, saveTimer = 0;
const brokenImages = new Set();
const THUMBS = DATA.thumbs || null;
const thumbOf = c => THUMBS ? (THUMBS[c.id] ? 'data:image/webp;base64,' + THUMBS[c.id] : '') : (c.th ? 'thumbs/' + c.id + '.webp' : '');

const el = {
  cards: $('#cards'), moves: $('#moves'), empty: $('#empty'), stage: $('#stage'), detail: $('#detail'), work: document.querySelector('.work'),
  count: $('#count'), q: $('#q'), series: $('#series'), filters: $('#filters'), toggle: $('#toggleFilter'), notice: $('#notice'), clock: $('#clock'),
};

/* ---------- 내 글 ---------- */
const noteOf = id => notes[id] || {};
const hasText = id => Boolean((noteOf(id).mine || '').trim() || (noteOf(id).use || '').trim());
const isKept = id => Boolean(noteOf(id).star) || hasText(id);
function saveNotes(quiet) {
  for (const id of Object.keys(notes)) if (!isKept(id)) delete notes[id];
  try { localStorage.setItem(NOTES_KEY, JSON.stringify(notes)); if (!quiet) notify(t('saved')); return true; }
  catch (_) { notify(t('saveFail')); return false; }
}
function patchNote(id, patch) { notes[id] = {...noteOf(id), ...patch, at: new Date().toISOString()}; }

function notify(text) {
  clearTimeout(noticeTimer);
  el.notice.textContent = text || '';
  if (text) noticeTimer = setTimeout(() => { el.notice.textContent = ''; }, 6000);
}

/* ---------- 고르기 ---------- */
const haystack = new Map(CASES.map(c => [c.id, [c.title, c.team, c.series, c.organizer, c.place, c.theme, c.idea, c.problem, c.move, c.material, c.award, c.tags.join(' ')].join(' ').toLowerCase()]));
function matches(c, ignoreTags) {
  if (state.kind !== 'all' && c.kind !== state.kind) return false;
  if (state.group !== 'all' && c.group !== state.group) return false;
  if (state.rank !== 'all' && c.rank !== state.rank) return false;
  if (state.desc === 'yes' && !c.idea) return false;
  if (state.desc === 'no' && c.idea) return false;
  if (state.series && c.base !== state.series) return false;
  if (state.own === 'star' && !noteOf(c.id).star) return false;
  if (state.own === 'mine' && !hasText(c.id)) return false;
  if (!ignoreTags && state.tags.size && !c.tags.some(tag => state.tags.has(tag))) return false;
  if (state.q) {
    const text = haystack.get(c.id) + ' ' + (noteOf(c.id).mine || '').toLowerCase() + ' ' + (noteOf(c.id).use || '').toLowerCase();
    for (const term of state.q.toLowerCase().split(/\s+/).filter(Boolean)) if (!text.includes(term)) return false;
  }
  return true;
}
function ordered(list) {
  if (state.sort === 'series') return [...list].sort((a, b) => a.base.localeCompare(b.base) || b.year - a.year || a.title.localeCompare(b.title));
  if (state.sort === 'shuffle') {
    if (!shuffled) {
      const ids = CASES.map(c => c.id);
      for (let i = ids.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; }
      shuffled = new Map(ids.map((id, index) => [id, index]));
    }
    return [...list].sort((a, b) => shuffled.get(a.id) - shuffled.get(b.id));
  }
  return list;
}

function pill(text, pressed) {
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'pill'; button.setAttribute('data-optical-label', '');
  if (pressed !== undefined) button.setAttribute('aria-pressed', String(pressed));
  const ink = document.createElement('span'); ink.className = 'optical-label__ink'; ink.textContent = text;
  button.append(ink);
  return button;
}
const setPill = (button, text, pressed) => {
  const ink = button.querySelector('.optical-label__ink');
  if (ink.textContent !== text) ink.textContent = text;
  if (pressed !== undefined && button.getAttribute('aria-pressed') !== String(pressed)) button.setAttribute('aria-pressed', String(pressed));
};
/* 알약 글자 맞춤: 글자 상자가 아니라 실제 잉크의 질량중심을 알약 가운데에 둔다.
   공통 OpticalLabels 모듈은 화면 전체에 캔버스를 덮고 스크롤마다 다시 그려, 카드를 계속 굴리는 이 화면에서는 무거웠다.
   여기서는 같은 원리(알파 가중 질량중심)로 글꼴·문자열마다 한 번만 재고, 원문 글자를 그대로 둔 채 옮긴다. */
const inkCache = new Map(), fontCache = new Map();
const fontOf = style => style.font || `${style.fontStyle} ${style.fontWeight} ${style.fontSize}/${style.lineHeight} ${style.fontFamily}`;
function fontBox(font) {
  if (fontCache.has(font)) return fontCache.get(font);
  const box = document.createElement('span'), mark = document.createElement('i');
  box.style.cssText = 'position:absolute;left:-999px;top:0;visibility:hidden;white-space:pre;display:inline-block;padding:0;margin:0;border:0';
  box.style.font = font; box.textContent = 'Hg';
  mark.style.cssText = 'display:inline-block;width:0;height:0;padding:0;margin:0;border:0';
  box.append(mark); document.body.append(box);
  const outer = box.getBoundingClientRect(), base = mark.getBoundingClientRect();
  const result = {baseline: base.bottom - outer.top, height: outer.height};
  box.remove(); fontCache.set(font, result); return result;
}
function inkCenter(font, text) {
  const scale = Math.max(1, window.devicePixelRatio || 1), key = scale + '\n' + font + '\n' + text;
  if (inkCache.has(key)) return inkCache.get(key);
  const canvas = document.createElement('canvas'), context = canvas.getContext('2d', {willReadFrequently: true});
  context.font = font;
  const advance = context.measureText(text).width, size = parseFloat(font.match(/([\d.]+)px/)?.[1] || '11'), pad = Math.ceil(size);
  canvas.width = Math.ceil((advance + pad * 2) * scale); canvas.height = Math.ceil(size * 3 * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0); context.font = font; context.textBaseline = 'alphabetic'; context.fillStyle = '#000';
  context.fillText(text, pad, size * 2);
  const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
  let mass = 0, sumX = 0, sumY = 0;
  for (let y = 0, i = 3; y < canvas.height; y++) for (let x = 0; x < canvas.width; x++, i += 4) { const a = pixels[i]; if (a) { mass += a; sumX += a * (x + .5); sumY += a * (y + .5); } }
  const result = mass ? {advance, x: sumX / mass / scale - pad, y: sumY / mass / scale - size * 2} : null;
  inkCache.set(key, result); return result;
}
function optical(root) {
  const scope = root || document, labels = [...(scope.matches && scope.matches('[data-optical-label]') ? [scope] : []), ...scope.querySelectorAll('[data-optical-label]')];
  for (const label of labels) {
    const ink = label.querySelector('.optical-label__ink'); if (!ink) continue;
    label.classList.add('optical-label');
    const text = ink.textContent, font = fontOf(getComputedStyle(ink)), key = font + '\n' + text;
    if (label.dataset.opticalKey === key) continue;
    const center = text.trim() ? inkCenter(font, text) : null;
    if (!center) { ink.style.removeProperty('--optical-shift-x'); ink.style.removeProperty('--optical-shift-y'); label.dataset.opticalReady = 'false'; delete label.dataset.opticalKey; continue; }
    const box = fontBox(font);
    ink.style.setProperty('--optical-shift-x', (center.advance / 2 - center.x).toFixed(3) + 'px');
    ink.style.setProperty('--optical-shift-y', (box.height / 2 - box.baseline - center.y).toFixed(3) + 'px');
    label.dataset.opticalKey = key; label.dataset.opticalReady = 'true';
  }
}
const opticalReset = () => { inkCache.clear(); fontCache.clear(); for (const label of document.querySelectorAll('[data-optical-key]')) delete label.dataset.opticalKey; optical(document); };

const groups = [...new Set(CASES.map(c => c.group))];
const CHOICES = {
  mode: () => [['cards', t('cards')], ['moves', t('moves')]],
  own: () => [['all', t('all')], ['star', t('starred')], ['mine', t('written')]],
  kind: () => [['all', t('all')], ['built', t('built')], ['idea', t('idea')]],
  group: () => [['all', t('all')], ...groups.map(group => [group, groupName(group)])],
  rank: () => [['all', t('all')], ...['winner', 'runner', 'mention', 'finalist'].filter(rank => CASES.some(c => c.rank === rank)).map(rank => [rank, t(rank)])],
  desc: () => [['all', t('all')], ['yes', t('descYes')], ['no', t('descNo')]],
  sort: () => [['year', t('newest')], ['series', t('bySeries')], ['shuffle', t('shuffle')]],
};
function drawChoices() {
  for (const [name, options] of Object.entries(CHOICES)) {
    const box = $('#' + name), list = options();
    if (box.children.length !== list.length) {
      box.replaceChildren(...list.map(([value]) => { const button = pill('', false); button.dataset.value = value; return button; }));
    }
    list.forEach(([value, label], index) => setPill(box.children[index], label, state[name] === value));
  }
  const tagBox = $('#tags'), pool = CASES.filter(c => matches(c, true));
  if (!tagBox.children.length) tagBox.replaceChildren(...TAGS.map(tag => { const button = pill('', false); button.dataset.tag = tag; return button; }));
  for (const button of tagBox.children) {
    const tag = button.dataset.tag, n = pool.filter(c => c.tags.includes(tag)).length, on = state.tags.has(tag);
    setPill(button, `${tagName(tag)} ${n}`, on);
    button.disabled = !n && !on;
  }
  const bases = [...new Set(CASES.map(c => c.base))].sort((a, b) => a.localeCompare(b));
  el.series.replaceChildren(new Option(t('all'), ''), ...bases.map(base => new Option(`${base} (${CASES.filter(c => c.base === base).length})`, base)));
  el.series.value = state.series;
}

/* ---------- 목록 ---------- */
const metaLine = c => [c.series, c.year, c.place].filter(Boolean).map(esc).join(' · ');
const cardMeta = c => `${esc(c.base)} · ${c.year} · ${esc(t(c.rank))}`;
function marks(c) {
  const parts = [`<span>${c.tags.map(tag => esc(tagName(tag))).join(' · ')}</span>`];
  if (noteOf(c.id).star) parts.push(`<span class="on">${esc(t('star'))}</span>`);
  if (hasText(c.id)) parts.push(`<span class="on">${esc(t('hasNote'))}</span>`);
  return parts.join('');
}
/* 카드는 굴리는 만큼만 그린다 */
const CHUNK = 60; let shown = 0;
function cardHTML(c) {
  const thumb = thumbOf(c), image = thumb && !brokenImages.has(thumb) ? `<figure><img src="${esc(thumb)}" alt="" loading="lazy" decoding="async"></figure>` : '';
  return `<a class="card" href="#${esc(c.id)}" data-id="${esc(c.id)}"${c.id === state.sel ? ' aria-current="true"' : ''}>${image}<div class="card-body"><p class="meta">${cardMeta(c)}</p><h2>${esc(c.title)}</h2>${c.idea ? `<p class="idea">${esc(c.idea)}</p>` : `<p class="meta">${esc(c.team)}</p>`}<p class="meta marks">${marks(c)}</p></div></a>`;
}
function showMore(upTo) {
  if (state.mode !== 'cards' || shown >= visible.length) return;
  const next = Math.min(visible.length, Math.max(shown + CHUNK, upTo || 0));
  el.cards.insertAdjacentHTML('beforeend', visible.slice(shown, next).map(cardHTML).join(''));
  shown = next;
}
function fillMore() {
  let guard = 0;
  while (state.mode === 'cards' && shown < visible.length && el.stage.scrollHeight - el.stage.scrollTop - el.stage.clientHeight < 1600 && guard++ < 20) showMore();
}
function drawList() {
  visible = ordered(CASES.filter(c => matches(c)));
  const cards = state.mode === 'cards';
  el.cards.hidden = !cards || !visible.length;
  el.moves.hidden = cards || !visible.length;
  el.empty.hidden = Boolean(visible.length);
  el.count.textContent = t('count')(visible.length, CASES.length);
  if (cards) {
    shown = Math.min(visible.length, Math.max(CHUNK, visible.findIndex(c => c.id === state.sel) + 1));
    el.cards.innerHTML = visible.slice(0, shown).map(cardHTML).join('');
    el.moves.innerHTML = '';
  } else {
    el.moves.innerHTML = visible.filter(c => c.move).map(c => `<li><a href="#${esc(c.id)}" data-id="${esc(c.id)}"${c.id === state.sel ? ' aria-current="true"' : ''}><span>${esc(c.move)}</span><span class="meta">${esc(c.title)} · ${esc(c.base)} ${c.year}</span></a></li>`).join('');
    el.cards.innerHTML = '';
  }
}
function markCurrent() {
  for (const link of el.stage.querySelectorAll('[data-id]')) {
    if (link.dataset.id === state.sel) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
  }
}
function refreshMarks(id) {
  const card = el.cards.querySelector(`[data-id="${CSS.escape(id)}"] .marks`);
  if (card) card.innerHTML = marks(byId.get(id));
}

/* ---------- 사례 창 ---------- */
function section(label, body, extra) {
  return body ? `<section${extra || ''}><span class="label">${esc(label)}</span>${body}</section>` : '';
}
function drawDetail() {
  const c = byId.get(state.sel);
  el.work.classList.toggle('has-detail', Boolean(c));
  if (!c) { el.detail.hidden = true; el.detail.innerHTML = ''; return; }
  const note = noteOf(c.id), index = visible.findIndex(item => item.id === c.id);
  const thumb = thumbOf(c), first = thumb && !brokenImages.has(thumb) ? thumb : (c.image && !brokenImages.has(c.image) ? c.image : '');
  const image = first ? `<figure><img src="${esc(first)}" alt="${esc(c.title)} ${esc(t('photo'))}" decoding="async" referrerpolicy="no-referrer"></figure>` : '';
  const kind = c.kind === 'built' ? t('built') : t('idea');
  const link = (href, label) => href ? `<a class="pill" data-optical-label href="${esc(href)}" target="_blank" rel="noopener noreferrer"><span class="optical-label__ink">${esc(label)}</span></a>` : '';
  el.detail.innerHTML = `
<div class="detail-bar">
  <p class="meta">${index >= 0 ? `${index + 1} / ${visible.length}` : ''}</p>
  <button type="button" class="pill" data-optical-label data-act="prev"${index > 0 ? '' : ' disabled'}><span class="optical-label__ink">${esc(t('prev'))}</span></button>
  <button type="button" class="pill" data-optical-label data-act="next"${index >= 0 && index < visible.length - 1 ? '' : ' disabled'}><span class="optical-label__ink">${esc(t('next'))}</span></button>
  <button type="button" class="pill" data-optical-label data-act="star" aria-pressed="${Boolean(note.star)}"><span class="optical-label__ink">${esc(t('star'))}</span></button>
  <button type="button" class="pill" data-optical-label data-act="close"><span class="optical-label__ink">${esc(t('close'))}</span></button>
</div>
${image}
<div class="detail-body">
  <p class="meta">${metaLine(c)}</p>
  <h2>${esc(c.title)}</h2>
  <p class="meta">${[c.team, c.award, kind, c.organizer].filter(Boolean).map(esc).join(' · ')}</p>
  ${section(t('lTheme'), c.theme && `<p>${esc(c.theme)}</p>`)}
  ${section(t('lProblem'), c.problem && `<p>${esc(c.problem)}</p>`)}
  ${c.idea ? section(t('lIdea'), `<p>${esc(c.idea)}</p>`) : `<p class="warn">${esc(t('noIdea'))}</p>`}
  ${section(t('lMove'), c.move && `<p class="move">${esc(c.move)}</p>`)}
  ${section(t('lJury'), c.jury && `<blockquote lang="und">${esc(c.jury)}</blockquote>`)}
  <div class="own">
    <label class="field"><span class="label">${esc(t('lMine'))}</span><textarea id="mine" placeholder="${esc(t('minePlace'))}">${esc(note.mine || '')}</textarea></label>
    <label class="field"><span class="label">${esc(t('lUse'))}</span><input type="text" id="use" autocomplete="off" placeholder="${esc(t('usePlace'))}" value="${esc(note.use || '')}"></label>
  </div>
  ${section(t('lMaterial'), c.material && `<p>${esc(c.material)}</p>`)}
  ${section(t('lSize'), c.size && `<p>${esc(c.size)}</p>`)}
  ${section(t('lTags'), c.tags.length && `<div class="pills">${c.tags.map(tag => `<button type="button" class="pill" data-optical-label data-tag="${esc(tag)}" aria-pressed="${state.tags.has(tag)}"><span class="optical-label__ink">${esc(tagName(tag))}</span></button>`).join('')}</div>`)}
  ${section(t('lCheck'), (c.unverified || !c.verified) && `<p class="warn">${esc(c.unverified || t('unverifiedMark'))}</p>`)}
  ${section(t('lSource'), `<div class="links">${link(c.source, t('source1'))}${link(c.source2, t('source2'))}</div>`)}
</div>`;
  el.detail.hidden = false;
  el.detail.scrollTop = 0;
  if (first && first === thumb && c.image && !brokenImages.has(c.image)) {
    const full = new Image(), id = c.id; full.referrerPolicy = 'no-referrer';
    full.onload = () => { const shown = el.detail.querySelector('figure img'); if (shown && state.sel === id && full.naturalWidth > shown.naturalWidth) shown.src = full.src; };
    full.onerror = () => brokenImages.add(c.image);
    full.src = c.image;
  }
  optical(el.detail);
}
function select(id, viaHash) {
  flushNote();
  const wasOpen = Boolean(state.sel);
  state.sel = byId.has(id) ? id : '';
  if (!viaHash) {
    const url = state.sel ? '#' + state.sel : location.pathname + location.search;
    history.replaceState(null, '', url);
  }
  const at = visible.findIndex(item => item.id === state.sel);
  if (at >= shown) showMore(at + 1);
  drawDetail(); markCurrent();
  if (state.sel) {
    const link = el.stage.querySelector('[aria-current="true"]');
    if (link) link.scrollIntoView({block: 'nearest'});
    if (!wasOpen) el.detail.focus({preventScroll: true});
  }
}
function step(delta) {
  const index = visible.findIndex(item => item.id === state.sel), next = visible[index + delta];
  if (index >= 0 && next) select(next.id);
}
function flushNote() {
  if (!saveTimer) return;
  clearTimeout(saveTimer); saveTimer = 0; saveNotes();
}

/* ---------- 다시 그리기 ---------- */
function redraw(keepScroll) {
  drawChoices(); drawList(); drawDetail(); optical(document);
  if (!keepScroll) el.stage.scrollTop = 0;
  fillMore();
}
function applyLanguage() {
  document.documentElement.lang = lang;
  for (const node of document.querySelectorAll('[data-i18n]')) node.textContent = t(node.dataset.i18n);
  document.title = 'YHLA / ' + t('title');
  el.q.placeholder = t('searchHint');
  el.filters.setAttribute('aria-label', t('filter'));
  for (const button of document.querySelectorAll('.lang-button')) button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  drawTheme();
}
function drawTheme() {
  const dark = document.documentElement.dataset.theme === 'dark', label = dark ? t('light') : t('dark'), button = $('#theme');
  button.setAttribute('aria-pressed', String(dark)); button.setAttribute('aria-label', label); button.title = label;
}

/* ---------- 조작 ---------- */
for (const name of Object.keys(CHOICES)) {
  $('#' + name).addEventListener('click', event => {
    const button = event.target.closest('[data-value]'); if (!button) return;
    const value = button.dataset.value;
    if (name === 'sort' && value === 'shuffle') shuffled = null;
    state[name] = value;
    if (name === 'mode') { try { localStorage.setItem(MODE_KEY, value); } catch (_) {} }
    redraw();
  });
}
function toggleTag(tag) { if (state.tags.has(tag)) state.tags.delete(tag); else state.tags.add(tag); redraw(); }
$('#tags').addEventListener('click', event => { const button = event.target.closest('[data-tag]'); if (button && !button.disabled) toggleTag(button.dataset.tag); });
let searchTimer = 0;
el.q.addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => { state.q = el.q.value.trim(); redraw(); }, 120); });
el.series.addEventListener('change', () => { state.series = el.series.value; redraw(); });
$('#reset').addEventListener('click', () => {
  Object.assign(state, {q: '', own: 'all', kind: 'all', group: 'all', rank: 'all', desc: 'all', series: '', sort: 'year'}); state.tags.clear(); el.q.value = ''; redraw();
});
el.toggle.addEventListener('click', () => {
  const open = el.filters.classList.toggle('open'); el.toggle.setAttribute('aria-expanded', String(open)); optical(el.filters);
});

el.stage.addEventListener('click', event => {
  const link = event.target.closest('[data-id]'); if (!link) return;
  event.preventDefault();
  select(link.dataset.id === state.sel ? '' : link.dataset.id);
});
document.addEventListener('error', event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement)) return;
  brokenImages.add(image.getAttribute('src'));
  const figure = image.closest('figure'); if (figure) figure.remove();
}, true);

el.detail.addEventListener('click', event => {
  const act = event.target.closest('[data-act]'), tag = event.target.closest('[data-tag]');
  if (tag) { toggleTag(tag.dataset.tag); return; }
  if (!act || act.disabled) return;
  if (act.dataset.act === 'close') { select(''); return; }
  if (act.dataset.act === 'prev') { step(-1); return; }
  if (act.dataset.act === 'next') { step(1); return; }
  if (act.dataset.act === 'star') {
    const id = state.sel, on = !noteOf(id).star;
    patchNote(id, {star: on}); saveNotes(true);
    act.setAttribute('aria-pressed', String(on)); optical(act);
    if (state.own === 'all') refreshMarks(id); else { drawChoices(); drawList(); markCurrent(); optical(document); }
  }
});
el.detail.addEventListener('input', event => {
  if (event.target.id !== 'mine' && event.target.id !== 'use') return;
  const id = state.sel;
  patchNote(id, {[event.target.id]: event.target.value});
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => { saveTimer = 0; saveNotes(); refreshMarks(id); }, 500);
});
window.addEventListener('pagehide', flushNote);
el.stage.addEventListener('scroll', fillMore, {passive: true});
window.addEventListener('resize', fillMore);
window.addEventListener('beforeprint', () => showMore(visible.length));
window.addEventListener('hashchange', () => select(decodeURIComponent(location.hash.slice(1)), true));
document.addEventListener('keydown', event => {
  const typing = event.target instanceof HTMLElement && event.target.matches('input,textarea,select');
  if (event.key === 'Escape') {
    if (typing) { event.target.blur(); return; }
    if (el.filters.classList.contains('open')) { el.toggle.click(); return; }
    if (state.sel) select('');
    return;
  }
  if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
  if (event.key === '/') { event.preventDefault(); if (!el.filters.classList.contains('open') && getComputedStyle(el.filters).display === 'none') el.toggle.click(); el.q.focus(); }
  else if (state.sel && event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
  else if (state.sel && event.key === 'ArrowRight') { event.preventDefault(); step(1); }
});

/* ---------- 내 글 내보내기 ---------- */
function keptRows() {
  return Object.keys(notes).filter(isKept).map(id => ({id, note: notes[id], c: byId.get(id)}))
    .sort((a, b) => String(b.note.at || '').localeCompare(String(a.note.at || '')));
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (_) {}
  const area = document.createElement('textarea'); area.value = text; area.style.position = 'fixed'; area.style.opacity = '0';
  document.body.append(area); area.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (_) {}
  area.remove(); return ok;
}
$('#copyNotes').addEventListener('click', async () => {
  flushNote();
  const rows = keptRows(); if (!rows.length) { notify(t('nothing')); return; }
  const text = rows.map(({id, note, c}) => {
    const lines = [`## ${c ? `${c.title} (${c.series} ${c.year})` : id}`];
    if (c) lines.push(`- 원리: ${c.move}`);
    if ((note.mine || '').trim()) lines.push(`- 내 말: ${note.mine.trim().replace(/\n+/g, ' ')}`);
    if ((note.use || '').trim()) lines.push(`- 쓸 곳: ${note.use.trim()}`);
    if (note.star) lines.push('- 별표');
    if (c) lines.push(`- 출처: ${c.source}`);
    return lines.join('\n');
  }).join('\n\n') + '\n';
  notify(await copyText(text) ? t('copied')(rows.length) : t('copyFail'));
});
$('#exportNotes').addEventListener('click', () => {
  flushNote();
  const rows = keptRows(); if (!rows.length) { notify(t('nothing')); return; }
  const out = {app: 'yhla-pavilion', version: 1, exported: new Date().toISOString(), notes: {}};
  for (const {id, note, c} of rows) out.notes[id] = {...note, title: c ? c.title : '', series: c ? c.series : '', year: c ? c.year : '', move: c ? c.move : '', source: c ? c.source : ''};
  const url = URL.createObjectURL(new Blob([JSON.stringify(out, null, 1)], {type: 'application/json'}));
  const link = document.createElement('a'); link.href = url; link.download = `pavilion-notes-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 2000);
  notify(t('exported')(rows.length));
});
$('#importNotes').addEventListener('click', () => $('#importFile').click());
$('#importFile').addEventListener('change', async event => {
  const file = event.target.files[0]; event.target.value = ''; if (!file) return;
  try {
    const incoming = JSON.parse(await file.text());
    if (!incoming || incoming.app !== 'yhla-pavilion' || typeof incoming.notes !== 'object' || !incoming.notes) throw new Error('shape');
    let n = 0;
    for (const [id, raw] of Object.entries(incoming.notes)) {
      if (!raw || typeof raw !== 'object') continue;
      const note = {star: Boolean(raw.star), mine: String(raw.mine || ''), use: String(raw.use || ''), at: String(raw.at || '')};
      if (!notes[id] || String(notes[id].at || '') < note.at) { notes[id] = note; n++; }
    }
    saveNotes(true); redraw(true); notify(t('imported')(n));
  } catch (_) { notify(t('importFail')); }
});

/* ---------- 하단 ---------- */
$('#theme').addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
  drawTheme(); optical(document);
});
for (const button of document.querySelectorAll('.lang-button')) {
  button.addEventListener('click', () => {
    lang = button.dataset.lang === 'en' ? 'en' : 'ko';
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    applyLanguage(); redraw(true);
    window.dispatchEvent(new CustomEvent('yhla-language-change', {detail: {language: lang}}));
  });
}
const clockFormat = new Intl.DateTimeFormat('en-GB', {year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'});
function tick() {
  const now = new Date(), p = {};
  for (const part of clockFormat.formatToParts(now)) p[part.type] = part.value;
  el.clock.textContent = (lang === 'en' ? `${p.day}.${p.month}.${p.year}` : `${p.year}.${p.month}.${p.day}`) + ` ${p.hour}:${p.minute}:${p.second}`;
  el.clock.dateTime = now.toISOString();
}

applyLanguage();
drawChoices(); drawList();
select(decodeURIComponent(location.hash.slice(1)), true);
fillMore();
optical(document);
tick(); setInterval(tick, 1000);
if (document.fonts) { document.fonts.ready.then(opticalReset); document.fonts.addEventListener('loadingdone', opticalReset); }
(function watchScale() { matchMedia(`(resolution: ${window.devicePixelRatio || 1}dppx)`).addEventListener('change', () => { opticalReset(); watchScale(); }, {once: true}); })();
})();
