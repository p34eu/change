export function loadLocal(key, fallback = null) {
  const raw = localStorage.getItem(key);
  return raw !== null ? JSON.parse(raw) : fallback;
}

export function saveLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function clearLocal(keys) {
  keys.forEach(k => localStorage.removeItem(k));
}
