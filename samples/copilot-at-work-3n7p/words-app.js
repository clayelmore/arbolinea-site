// Your words: the DOM renderer. Content comes from window.WORDS (words-data.js),
// every rule from words-logic.js. Storage is this browser only.
import * as L from './words-logic.js';
import { formatDay } from './friday-logic.js';

const W = window.WORDS;
const T = W.text;
const KEY = 'your-words-v1';
const BACKUP_KEY = 'your-words-backup';
const GROUP = Object.fromEntries(W.groups.map((g) => [g.id, g]));
const SRC = Object.fromEntries(W.sources.map((s, i) => [s.id, { ...s, n: i + 1 }]));
const LAST = W.words.length - 1;
const $ = (id) => document.getElementById(id);
const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k]);

// ----- Small DOM helper: h('p', { class: 'x' }, 'text', child) -----
function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === false || v === null || v === undefined) continue;
    if (k === 'class') el.className = v;
    else if (k === 'value') el.value = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat(Infinity)) if (kid !== null && kid !== undefined && kid !== false) el.append(kid);
  return el;
}

// ----- Storage -----
function read(key) { try { return localStorage.getItem(key); } catch { return null; } }
function write(key, value) { try { localStorage.setItem(key, value); return true; } catch { return false; } }
function remove(key) { try { localStorage.removeItem(key); } catch { /* storage blocked: nothing to remove */ } }

let state;
{
  const { state: parsed, backup } = L.parseState(read(KEY), W.words);
  state = parsed;
  if (backup !== null) {
    write(BACKUP_KEY, backup);
    write(KEY, JSON.stringify(state));
    $('backup-note').textContent = T.backupNote;
    $('backup-note').hidden = false;
  }
}
function persist() { write(KEY, JSON.stringify(state)); }

// A newer announcement replaces one still waiting, so only the last is spoken.
let announceTimer = 0;
function announce(text) {
  const el = $('announce');
  el.textContent = '';
  clearTimeout(announceTimer);
  announceTimer = setTimeout(() => { el.textContent = text; }, 60);
}

// ----- View state (not stored): a word index, 'sound', or 'result'. -----
const view = { step: state.reviews.length ? 'result' : 0, tool: 0, confirming: false };

// One superscript per sentence, numbers split by commas so "1, 2" never reads as "12"
// (the same as the Format Chooser).
function refs(ids) {
  return h('sup', { class: 'ref' }, ids.map((id, i) => [i ? ', ' : null,
    h('a', { href: `#src-${SRC[id].n}`, 'aria-label': `Source ${SRC[id].n}: ${SRC[id].label}` }, String(SRC[id].n))]));
}

function go(step) {
  view.step = step;
  view.confirming = false;
  render();
  const title = $('stage-title');
  if (title) { title.focus({ preventScroll: true }); title.scrollIntoView({ block: 'nearest' }); }
  if (typeof step === 'number') announce(title.textContent);
}

// ----- One word card -----
function sentence(w) {
  const i = w.sentence.indexOf(w.phrase);
  return h('blockquote', { class: 'sentence' }, w.sentence.slice(0, i), h('strong', {}, w.phrase), w.sentence.slice(i + w.phrase.length));
}

function wordCard(i) {
  const w = W.words[i];
  const pick = state.picks[w.id];
  const group = GROUP[w.group];
  const name = `pick-${w.id}`;
  // The keep note sits in a live region that is always on the card, and the note is added to it
  // when Keep is picked, so screen readers announce it when it appears.
  const showKeep = (p) => Boolean(p && p.choice === 'keep' && w.group === 'ai');
  const keepNote = h('div', { 'aria-live': 'polite' }, showKeep(pick) ? h('p', { class: 'keep-note' }, T.keepNote) : null);
  const nextBtn = h('button', { type: 'button', class: 'btn', onclick: () => go(i === LAST ? 'sound' : i + 1) }, pick ? T.next : T.skip);
  const clearBtn = h('button', { type: 'button', class: 'link-btn', hidden: !pick, onclick: () => {
    update(null);
    const radios = card.querySelectorAll(`input[name="${name}"]`);
    for (const r of radios) r.checked = false;
    ownInput.value = '';
    radios[0].focus(); // this button hides itself, so focus goes back to the choices
  } }, T.clear);
  // A click or tap on Something else moves into its box. Arrow keys do not, so a keyboard user
  // moving through the choices can still reach Keep (Tab from this choice also lands in the box).
  let pressedAt = 0;
  const ownRadio = h('input', { type: 'radio', name, value: 'own', id: `own-radio-${w.id}`, checked: pick && pick.choice === 'own',
    onchange: () => { if (Date.now() - pressedAt < 1000) ownInput.focus(); update('own', ownInput.value); } });
  const ownInput = h('input', { type: 'text', id: `own-${w.id}`, 'aria-label': T.ownLabel, autocomplete: 'off',
    value: pick && pick.choice === 'own' ? pick.own : '',
    oninput: (e) => { ownRadio.checked = true; update('own', e.target.value); } });

  function update(choice, own = '') {
    state = L.setPick(state, w, choice, own, new Date());
    persist();
    const now = state.picks[w.id];
    const shown = Boolean(keepNote.firstChild);
    if (showKeep(now) && !shown) keepNote.replaceChildren(h('p', { class: 'keep-note' }, T.keepNote));
    else if (!showKeep(now) && shown) keepNote.replaceChildren();
    nextBtn.textContent = now ? T.next : T.skip;
    clearBtn.hidden = !now;
  }

  const opt = (value, label) => h('label', { class: 'opt' },
    h('input', { type: 'radio', name, value, checked: Boolean(pick && pick.choice === value), onchange: () => update(value) }),
    h('span', {}, label));

  const changed = L.changedSince(state).has(w.id) && state.lastReview;
  const card = h('section', { class: 'card', 'aria-labelledby': 'stage-title' },
    h('p', { class: 'mono-label' }, group.name),
    h('h2', { id: 'stage-title', tabindex: '-1' }, fill(T.progress, { n: i + 1, total: W.words.length })),
    i === 0 || W.words[i - 1].group !== w.group ? h('p', { class: 'group-note' }, group.intro, refs(group.refs)) : null,
    changed ? h('p', { class: 'chips' }, h('span', { class: 'chip quiet' }, fill(T.changed, { day: formatDay(state.lastReview.day) }))) : null,
    sentence(w),
    h('fieldset', {},
      h('legend', {}, fill(T.legend, { phrase: w.phrase })),
      h('div', { class: 'opts' },
        w.choices.map((c) => opt(c, c)),
        h('label', { class: 'opt', onpointerdown: () => { pressedAt = Date.now(); } }, ownRadio, h('span', {}, T.somethingElse)),
        h('div', { class: 'own-row' }, ownInput),
        opt('keep', fill(T.keep, { phrase: w.phrase })))),
    keepNote,
    h('div', { class: 'actions' },
      i > 0 ? h('button', { type: 'button', class: 'btn ghost', onclick: () => go(i - 1) }, T.back) : null,
      nextBtn,
      clearBtn));
  return card;
}

// ----- Your sound -----
function soundCard() {
  return h('section', { class: 'card', 'aria-labelledby': 'stage-title' },
    h('h2', { id: 'stage-title', tabindex: '-1' }, T.soundHead),
    h('p', { class: 'hint' }, T.soundIntro),
    W.sound.map((f) => h('div', { class: 'field' },
      h('label', { for: `sound-${f.id}` }, f.label),
      h('input', { type: 'text', id: `sound-${f.id}`, 'aria-describedby': `sound-${f.id}-hint`, autocomplete: 'off', value: state.sound[f.id],
        oninput: (e) => { state = L.setSound(state, f.id, e.target.value); persist(); } }),
      h('p', { class: 'hint', id: `sound-${f.id}-hint` }, f.hint))),
    h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'btn ghost', onclick: () => go(LAST) }, T.back),
      h('button', { type: 'button', class: 'btn', onclick: () => { state = L.finishReview(state, new Date()); persist(); go('result'); } }, T.seeWords)));
}

// ----- Result: the block, the setup tabs, start over -----
function download(name, type, text) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = h('a', { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function resultCard() {
  const text = L.myWordsText(state, W.words);
  const card = h('section', { class: 'card', 'aria-labelledby': 'stage-title' },
    h('h2', { id: 'stage-title', tabindex: '-1' }, T.resultHead));
  if (!text) {
    card.append(h('p', { class: 'empty' }, T.nothingYet),
      h('div', { class: 'actions' }, h('button', { type: 'button', class: 'btn', onclick: () => go(0) }, T.startPicking)));
    return card;
  }
  const box = h('textarea', { id: 'words-out', readonly: true, 'aria-label': T.resultHead, rows: String(text.split('\n').length + 1) });
  box.value = text;
  const status = h('p', { class: 'status', 'aria-live': 'polite' });
  card.append(h('p', {}, T.resultIntro), h('div', { class: 'field' }, box),
    h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'btn', onclick: async () => {
        let ok = false;
        try { await navigator.clipboard.writeText(text); ok = true; } catch {
          box.focus(); box.select();
          try { ok = document.execCommand('copy'); } catch { ok = false; }
        }
        status.textContent = ok ? T.copied : T.copyFailed;
        status.classList.toggle('err', !ok);
      } }, T.copy),
      h('button', { type: 'button', class: 'btn ghost', onclick: () => download('my-words.txt', 'text/plain;charset=utf-8', text) }, T.download),
      h('button', { type: 'button', class: 'btn ghost', onclick: () => go(0) }, T.review)),
    status);
  return card;
}

function pickTool(i, focus) {
  view.tool = i;
  W.tools.forEach((t, j) => {
    const tab = $(`tab-${t.id}`);
    tab.setAttribute('aria-selected', String(j === i));
    tab.tabIndex = j === i ? 0 : -1;
    $(`panel-${t.id}`).hidden = j !== i;
  });
  if (focus) $(`tab-${W.tools[i].id}`).focus();
}

function tabKeys(e) {
  const n = W.tools.length;
  const to = { ArrowRight: (view.tool + 1) % n, ArrowLeft: (view.tool + n - 1) % n, Home: 0, End: n - 1 }[e.key];
  if (to === undefined) return;
  e.preventDefault();
  pickTool(to, true);
}

// A way marked download: "skill" gets a button after its steps (its steps say "below").
// With nothing picked yet, a short hint stands in its place, so "below" still points at something.
function skillButton(way) {
  if (way.download !== 'skill') return null;
  if (!L.myWordsText(state, W.words)) return h('p', { class: 'empty' }, T.nothingYet);
  return h('div', { class: 'actions' },
    h('button', { type: 'button', class: 'btn ghost',
      onclick: () => download('SKILL.md', 'text/markdown;charset=utf-8', L.skillText(state, W.words, W.skill)) }, T.downloadSkill));
}

function setupCard() {
  return h('section', { class: 'card', 'aria-labelledby': 'setup-h' },
    h('h2', { id: 'setup-h' }, T.setupHead),
    h('p', { class: 'hint' }, T.setupIntro),
    h('div', { class: 'tabs', role: 'tablist', 'aria-labelledby': 'setup-h' },
      W.tools.map((t, i) => h('button', { type: 'button', role: 'tab', id: `tab-${t.id}`, 'aria-controls': `panel-${t.id}`,
        'aria-selected': String(i === view.tool), tabindex: i === view.tool ? '0' : '-1', onclick: () => pickTool(i, false), onkeydown: tabKeys }, t.name))),
    W.tools.map((t, i) => h('div', { role: 'tabpanel', id: `panel-${t.id}`, 'aria-labelledby': `tab-${t.id}`, tabindex: '0', hidden: i !== view.tool },
      t.ways.map((way) => [
        h('h3', {}, way.title),
        way.note ? h('p', { class: 'hint' }, way.note) : null,
        h('ol', {}, way.steps.map((s) => h('li', {}, s.text, refs(s.refs)))),
        way.other ? h('p', {}, way.other.text, refs(way.other.refs)) : null, // for people whose screen differs
        skillButton(way)]))));
}

function startOverCard() {
  const card = h('section', { class: 'card', 'aria-label': T.startOver });
  if (!view.confirming) {
    card.append(h('button', { type: 'button', class: 'btn ghost', id: 'so-open', onclick: () => { view.confirming = true; render(); $('so-yes').focus(); } }, T.startOver));
    return card;
  }
  card.append(h('div', { class: 'confirm' },
    h('p', {}, T.startOverConfirm),
    h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'btn danger', id: 'so-yes', onclick: () => {
        state = L.emptyState();
        remove(KEY); // the backup key, if any, stays
        $('backup-note').hidden = true;
        headNote();
        go(0);
        announce(T.cleared); // replaces the progress announcement go(0) queued
      } }, T.startOverYes),
      h('button', { type: 'button', class: 'btn ghost', onclick: () => { view.confirming = false; render(); $('so-open').focus(); } }, T.cancel))));
  return card;
}

// ----- Page -----
function headNote() {
  const last = state.lastReview;
  $('last-review').textContent = last ? fill(T.lastReview, { day: formatDay(last.day) }) : '';
  $('last-review').hidden = !last;
}

function render() {
  const s = view.step;
  $('stage').replaceChildren(...(s === 'result' ? [resultCard(), setupCard(), startOverCard()] : s === 'sound' ? [soundCard()] : [wordCard(s)]));
  headNote();
}

// Each source: its title and link, then a second link when it has one (data.label names it).
function sourceItem(src, i) {
  const link = (url) => h('a', { href: url, target: '_blank', rel: 'noopener' }, url);
  return h('li', { id: `src-${i + 1}` }, `${src.title}. `, link(src.url),
    src.data ? [`. ${src.data.label}: `, link(src.data.url)] : null);
}

$('intro').textContent = T.intro;
$('privacy').textContent = T.privacy;
$('honesty').textContent = T.honesty;
$('sources').replaceChildren(
  h('h2', { id: 'sources-h' }, T.sourcesHead),
  h('p', { class: 'hint' }, T.checked),
  h('ol', {}, W.sources.map(sourceItem)));
render();
