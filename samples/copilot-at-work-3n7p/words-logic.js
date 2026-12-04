// Your words: pure functions. No DOM, no clock: callers pass `now`.
// State shape (version 1):
//   { version: 1,
//     picks: { [wordId]: { choice: <one of the word's choices> | "keep" | "own", own: "", day: "YYYY-MM-DD" } },
//     sound: { often: "", signoff: "", never: "" },
//     reviews: ["YYYY-MM-DD"],
//     lastReview: { day: "YYYY-MM-DD", picks: { ...same shape as picks } } | null }
import { dayKey } from './friday-logic.js';

export const VERSION = 1;
export const SOUND_FIELDS = ['often', 'signoff', 'never'];
const SOUND_LINES = { often: 'Phrases I use a lot', signoff: 'I sign off with', never: 'Never use' };
const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const isStr = (v) => typeof v === 'string';
const isObj = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const isDay = (v) => isStr(v) && DAY_RE.test(v);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function emptyState() {
  return { version: VERSION, picks: {}, sound: { often: '', signoff: '', never: '' }, reviews: [], lastReview: null };
}

function validPick(word, p) {
  if (!word || !isObj(p) || !isDay(p.day) || !isStr(p.own)) return false;
  if (p.choice === 'keep') return true;
  if (p.choice === 'own') return p.own.trim() !== '';
  return word.choices.includes(p.choice);
}

function cleanPicks(raw, byId) {
  const out = {};
  if (!isObj(raw)) return out;
  for (const [id, p] of Object.entries(raw)) {
    if (validPick(byId.get(id), p)) out[id] = { choice: p.choice, own: p.choice === 'own' ? p.own.trim() : '', day: p.day };
  }
  return out;
}

export function parseState(raw, words) {
  if (raw === null || raw === undefined || raw === '') return { state: emptyState(), backup: null };
  let v;
  try { v = JSON.parse(raw); } catch { return { state: emptyState(), backup: raw }; }
  if (!isObj(v) || v.version !== VERSION || !isObj(v.picks)) return { state: emptyState(), backup: raw };
  const byId = new Map(words.map((w) => [w.id, w])); // a Map, so ids like "constructor" or "__proto__" never match
  const sound = {};
  for (const f of SOUND_FIELDS) sound[f] = isObj(v.sound) && isStr(v.sound[f]) ? v.sound[f] : '';
  const reviews = Array.isArray(v.reviews) ? v.reviews.filter(isDay) : [];
  const lr = v.lastReview;
  const lastReview = isObj(lr) && isDay(lr.day) ? { day: lr.day, picks: cleanPicks(lr.picks, byId) } : null;
  return { state: { version: VERSION, picks: cleanPicks(v.picks, byId), sound, reviews, lastReview }, backup: null };
}

// Any choice that is not listed, "keep", or "own" with text clears the pick (that is how Skip and Clear work).
export function setPick(state, word, choice, own, now) {
  const picks = { ...state.picks };
  delete picks[word.id];
  const text = isStr(own) ? own.trim() : '';
  if (choice === 'keep' || word.choices.includes(choice)) picks[word.id] = { choice, own: '', day: dayKey(now) };
  else if (choice === 'own' && text) picks[word.id] = { choice, own: text, day: dayKey(now) };
  return { ...state, picks };
}

export function setSound(state, field, text) {
  if (!SOUND_FIELDS.includes(field)) return state;
  return { ...state, sound: { ...state.sound, [field]: String(text) } };
}

export function finishReview(state, now) {
  const day = dayKey(now);
  return { ...state, reviews: [...state.reviews, day], lastReview: { day, picks: JSON.parse(JSON.stringify(state.picks)) } };
}

const samePick = (a, b) => (!a && !b) || Boolean(a && b && a.choice === b.choice && a.own === b.own);

export function changedSince(state) {
  const out = new Set();
  if (!state.lastReview) return out;
  const before = state.lastReview.picks;
  for (const id of new Set([...Object.keys(before), ...Object.keys(state.picks)])) {
    if (!samePick(before[id], state.picks[id])) out.add(id);
  }
  return out;
}

export function myWordsText(state, words) {
  const rules = [];
  for (const w of words) {
    const p = state.picks[w.id];
    if (!p) continue;
    if (p.choice === 'keep') rules.push(`- "${cap(w.word)}" is my word. Keep it.`);
    else rules.push(`- Say "${p.choice === 'own' ? p.own : p.choice}," not "${w.phrase}."`);
  }
  const sound = SOUND_FIELDS.filter((f) => state.sound[f].trim()).map((f) => `- ${SOUND_LINES[f]}: ${state.sound[f].trim()}`);
  if (!rules.length && !sound.length) return '';
  const out = [];
  if (rules.length) out.push('My words', ...rules);
  if (sound.length) out.push('My sound', ...sound);
  out.push('When you write for me, follow these. Before you finish, check the draft against them.');
  return out.join('\n') + '\n';
}

// The same block as a Claude skill file (SKILL.md): a name and description header, then the words.
export function skillText(state, words, skill) {
  const body = myWordsText(state, words);
  if (!body) return '';
  return `---\nname: ${skill.name}\ndescription: ${skill.description}\n---\n\n` + body;
}
