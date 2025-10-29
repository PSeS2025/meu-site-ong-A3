// storage.js - localStorage seguro com prefixo
const PREFIX = "ong_app_v1_";

export function save(key, value) {
  try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } 
  catch { console.warn(`Erro ao salvar "${key}"`); }
}

export function load(key, fallback = null) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch { return fallback; }
}

export function remove(key) {
  try { localStorage.removeItem(PREFIX + key); } 
  catch { console.warn(`Erro ao remover "${key}"`); }
}

export function keys() {
  try {
    return Object.keys(localStorage).filter(k => k.startsWith(PREFIX)).map(k => k.replace(PREFIX, ""));
  } catch { return []; }
}

export function clear() {
  try { keys().forEach(k => localStorage.removeItem(PREFIX + k)); } 
  catch { console.warn("Erro ao limpar dados"); }
}

export function isAvailable() {
  try { localStorage.setItem("__test__", "1"); localStorage.removeItem("__test__"); return true; } 
  catch { return false; }
}

