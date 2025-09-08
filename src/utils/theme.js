export const getStoredTheme = () => {
  try {
    return localStorage.getItem('theme') || 'light';
  } catch {
    return 'light';
  }
};

export const applyTheme = (theme) => {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
};

export const toggleTheme = () => {
  const current = getStoredTheme();
  const next = current === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', next); } catch {}
  applyTheme(next);
  return next;
};

export const initTheme = () => {
  const stored = getStoredTheme();
  applyTheme(stored);
  return stored;
};
