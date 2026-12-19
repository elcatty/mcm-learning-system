// 本地持久化：所有学习数据只保存在当前浏览器的 localStorage，不上传服务器。
import { PAGE_SECTIONS } from './data/checklist.js';
import { flattenPath, getPath } from './data/paths.js';

const KEY = 'mcm2027_state_v1';

const defaultBudget = () => Object.fromEntries(PAGE_SECTIONS.map((s) => [s.id, s.pages]));

const DEFAULT_STATE = {
  version: 1,
  profile: { name: '', track: '' },
  diagnostic: null,
  activePath: 'p14',
  completed: {},
  notes: [],
  bookmarks: [],
  aiLogs: [],
  paperCheck: {},
  planCheck: {},
  pageBudget: defaultBudget(),
  theme: 'light',
  palette: 'paper',
  activity: {},
  lastVisit: null,
  createdAt: null,
};

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULT_STATE, pageBudget: defaultBudget(), createdAt: new Date().toISOString() };
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
      pageBudget: { ...defaultBudget(), ...(parsed.pageBudget || {}) },
      completed: parsed.completed || {},
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      aiLogs: Array.isArray(parsed.aiLogs) ? parsed.aiLogs : [],
      paperCheck: parsed.paperCheck || {},
      planCheck: parsed.planCheck || {},
      activity: parsed.activity || {},
    };
  } catch (e) {
    return { ...DEFAULT_STATE, pageBudget: defaultBudget(), createdAt: new Date().toISOString() };
  }
}

function persist() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 存储不可用时仍允许本次会话使用 */ }
}

function emit() {
  persist();
  listeners.forEach((fn) => { try { fn(state); } catch (e) { /* noop */ } });
}

export function dateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function touch(n = 1) {
  const k = dateKey();
  state.activity[k] = (state.activity[k] || 0) + n;
  state.lastVisit = new Date().toISOString();
}

export const Store = {
  get() { return state; },
  subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  update(mutator, { silent = false } = {}) {
    mutator(state);
    if (silent) persist(); else emit();
    return state;
  },
  setProfile(patch) {
    state.profile = { ...state.profile, ...patch };
    emit();
  },
  setActivePath(id) {
    state.activePath = id;
    emit();
  },
  toggleCompleted(taskId) {
    if (state.completed[taskId]) delete state.completed[taskId];
    else { state.completed[taskId] = new Date().toISOString(); touch(2); }
    emit();
  },
  toggleBookmark(resourceId) {
    const i = state.bookmarks.indexOf(resourceId);
    if (i >= 0) state.bookmarks.splice(i, 1);
    else { state.bookmarks.push(resourceId); touch(1); }
    emit();
  },
  togglePaper(itemId) {
    if (state.paperCheck[itemId]) delete state.paperCheck[itemId];
    else { state.paperCheck[itemId] = true; touch(1); }
    emit();
  },
  togglePlan(taskKey) {
    if (state.planCheck[taskKey]) delete state.planCheck[taskKey];
    else { state.planCheck[taskKey] = true; touch(2); }
    emit();
  },
  saveDiagnostic(result) {
    state.diagnostic = { ...result, date: new Date().toISOString() };
    if (result && result.recommended) state.profile.track = result.recommended;
    touch(3);
    emit();
  },
  setTrack(track) {
    state.profile.track = track;
    touch(1);
    emit();
  },
  addNote({ title, body, tags = '' }) {
    const now = new Date().toISOString();
    const note = { id: 'n_' + Math.random().toString(36).slice(2, 9), title: title.trim() || '未命名笔记', body: body.trim(), tags: tags.trim(), createdAt: now, updatedAt: now };
    state.notes.unshift(note);
    touch(1);
    emit();
    return note;
  },
  updateNote(id, patch) {
    const n = state.notes.find((x) => x.id === id);
    if (n) { Object.assign(n, patch, { updatedAt: new Date().toISOString() }); emit(); }
  },
  deleteNote(id) {
    state.notes = state.notes.filter((x) => x.id !== id);
    emit();
  },
  addAiLog(entry) {
    const log = { id: 'ai_' + Math.random().toString(36).slice(2, 9), createdAt: new Date().toISOString(), ...entry };
    state.aiLogs.unshift(log);
    touch(2);
    emit();
    return log;
  },
  updateAiLog(id, patch) {
    const log = state.aiLogs.find((x) => x.id === id);
    if (log) { Object.assign(log, patch); emit(); }
  },
  deleteAiLog(id) {
    state.aiLogs = state.aiLogs.filter((x) => x.id !== id);
    emit();
  },
  setBudget(id, pages) {
    const n = Math.max(0, Math.min(25, Number(pages) || 0));
    state.pageBudget[id] = Math.round(n * 2) / 2;
    emit();
  },
  resetBudget() {
    state.pageBudget = defaultBudget();
    emit();
  },
  setTheme(theme) {
    state.theme = theme === 'dark' ? 'dark' : 'light';
    emit();
  },
  setPalette(palette) {
    state.palette = String(palette || 'paper');
    emit();
  },
  resetAll() {
    state = { ...DEFAULT_STATE, pageBudget: defaultBudget(), createdAt: new Date().toISOString(), theme: state.theme, palette: state.palette };
    emit();
  },
  exportJSON() {
    return JSON.stringify({ ...state, exportedAt: new Date().toISOString(), app: 'MCM 备赛工作台' }, null, 2);
  },
  importJSON(text) {
    const parsed = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object') throw new Error('文件内容不是有效的 JSON 对象');
    state = {
      ...DEFAULT_STATE,
      ...parsed,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) },
      pageBudget: { ...defaultBudget(), ...(parsed.pageBudget || {}) },
      completed: parsed.completed || {},
      notes: Array.isArray(parsed.notes) ? parsed.notes : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      aiLogs: Array.isArray(parsed.aiLogs) ? parsed.aiLogs : [],
      paperCheck: parsed.paperCheck || {},
      planCheck: parsed.planCheck || {},
      activity: parsed.activity || {},
    };
    emit();
  },
};

export function pathStats(pathId) {
  const path = getPath(pathId);
  const tasks = flattenPath(path);
  const done = tasks.filter((t) => state.completed[t.id]).length;
  return { total: tasks.length, done, pct: tasks.length ? Math.round((done / tasks.length) * 100) : 0, next: tasks.find((t) => !state.completed[t.id]) || null };
}

export function overallStats() {
  const completedCount = Object.keys(state.completed).length;
  const checklistDone = Object.keys(state.paperCheck).length;
  const planDone = Object.keys(state.planCheck).length;
  const diagDone = state.diagnostic ? 1 : 0;
  const notes = state.notes.length;
  const logs = state.aiLogs.length;
  const checks = [diagDone, notes > 0 ? 1 : 0, logs > 0 ? 1 : 0, checklistDone >= 5 ? 1 : 0, planDone >= 3 ? 1 : 0];
  const readiness = Math.round((checks.reduce((a, b) => a + b, 0) / checks.length) * 100);
  return { completedCount, checklistDone, planDone, diagDone, notes, logs, readiness };
}

export function streakDays() {
  let streak = 0;
  const d = new Date();
  // 如果今天还没学习，从昨天开始算连续天数
  if (!state.activity[dateKey(d)]) d.setDate(d.getDate() - 1);
  while (state.activity[dateKey(d)]) { streak += 1; d.setDate(d.getDate() - 1); }
  return streak;
}
