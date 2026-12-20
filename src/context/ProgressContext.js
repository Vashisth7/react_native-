import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { TOPICS } from '../data/topics';
import { PROBLEMS } from '../data/problems';
import { FOUNDATION_TOPICS, LANGS, TOTAL_LESSONS } from '../data/languages';

const KEY = 'dsa_progress_v3';
const WEEK_GOAL = 5; // lessons / problems per week
const TOTAL_ITEMS = PROBLEMS.length + TOTAL_LESSONS;

const initial = () => ({
  name: 'Learner', lang: 'cpp',
  solved: {}, lessons: {}, bookmarks: {},
  xp: 0, streak: 0, lastDay: null, last: null, history: [0, 0],
});

const normalizeState = (value) => {
  const base = initial();
  const next = value && typeof value === 'object' ? value : {};
  return {
    ...base,
    ...next,
    solved: next.solved && typeof next.solved === 'object' ? next.solved : {},
    lessons: next.lessons && typeof next.lessons === 'object' ? next.lessons : {},
    bookmarks: next.bookmarks && typeof next.bookmarks === 'object' ? next.bookmarks : {},
    history: Array.isArray(next.history) ? next.history : base.history,
    last: next.last && typeof next.last === 'object' ? next.last : null,
  };
};

const day = (offset = 0) => new Date(Date.now() - offset * 864e5).toISOString().slice(0, 10);
const pct = (solved = {}, lessons = {}) => {
  const total = TOTAL_ITEMS || 1;
  return Math.round(((Object.keys(solved).length + Object.keys(lessons).length) / total) * 100);
};

// add XP and update the daily streak
const bump = (st, xp) => {
  const t = day();
  const safeState = normalizeState(st);
  let streak = safeState.streak;
  if (safeState.lastDay !== t) streak = safeState.lastDay === day(1) ? safeState.streak + 1 : 1;
  return { ...safeState, xp: safeState.xp + xp, streak, lastDay: t };
};

const Ctx = createContext(null);
export const useProgress = () => useContext(Ctx);

export function ProgressProvider({ children }) {
  const [st, setSt] = useState(initial());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((v) => {
        if (!v) return;
        try {
          setSt(normalizeState(JSON.parse(v)));
        } catch {
          // ignore malformed saved progress state
        }
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);
  useEffect(() => {
    if (ready) AsyncStorage.setItem(KEY, JSON.stringify(st)).catch(() => {});
  }, [st, ready]);

  const toggleSolved = (id) => setSt((p) => {
    const safeState = normalizeState(p);
    const solved = { ...safeState.solved };
    const adding = !solved[id];
    if (adding) solved[id] = true; else delete solved[id];
    const base = adding ? bump(safeState, 20) : safeState;
    return { ...base, solved, history: [...(safeState.history || []), pct(solved, safeState.lessons)].slice(-12) };
  });

  const toggleLesson = (lang, topic) => setSt((p) => {
    const safeState = normalizeState(p);
    const k = `${lang}:${topic}`;
    const lessons = { ...safeState.lessons };
    const adding = !lessons[k];
    if (adding) lessons[k] = true; else delete lessons[k];
    const base = adding ? bump(safeState, 10) : safeState;
    return { ...base, lessons, history: [...(safeState.history || []), pct(safeState.solved, lessons)].slice(-12) };
  });

  const toggleBookmark = (id) => setSt((p) => {
    const safeState = normalizeState(p);
    const bookmarks = { ...safeState.bookmarks };
    if (bookmarks[id]) delete bookmarks[id]; else bookmarks[id] = true;
    return { ...safeState, bookmarks };
  });

  const setLast = (lang, topic) => setSt((p) => {
    const safeState = normalizeState(p);
    return safeState.last && safeState.last.lang === lang && safeState.last.topic === topic
      ? safeState
      : { ...safeState, last: { lang, topic } };
  });
  const setLang = (lang) => setSt((p) => ({ ...normalizeState(p), lang }));
  const setName = (name) => setSt((p) => ({ ...normalizeState(p), name }));
  const reset = () => setSt(initial());

  const mastery = Object.fromEntries(TOPICS.map((t) => {
    const list = PROBLEMS.filter((p) => p.topic === t.id);
    const done = list.filter((p) => (st.solved || {})[p.id]).length;
    return [t.id, list.length ? Math.round((done / list.length) * 100) : 0];
  }));
  const langProgress = (key) =>
    Math.round((FOUNDATION_TOPICS.filter((t) => (st.lessons || {})[`${key}:${t.id}`]).length / FOUNDATION_TOPICS.length) * 100);

  const solvedCount = Object.keys(st.solved || {}).length;
  const lessonsDone = Object.keys(st.lessons || {}).length;
  const value = {
    ...normalizeState(st), WEEK_GOAL, mastery, solvedCount, lessonsDone, langProgress,
    activity: solvedCount + lessonsDone,
    overall: pct(st.solved || {}, st.lessons || {}),
    level: Math.floor((st.xp || 0) / 100) + 1,
    levelPct: (st.xp || 0) % 100,
    weakest: [...TOPICS].sort((a, b) => mastery[a.id] - mastery[b.id]),
    isSolved: (id) => !!(st.solved || {})[id],
    isLessonDone: (l, t) => !!(st.lessons || {})[`${l}:${t}`],
    isBookmarked: (id) => !!(st.bookmarks || {})[id],
    toggleSolved, toggleLesson, toggleBookmark, setLast, setLang, setName, reset,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
