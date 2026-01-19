export function loadDarkMode() {
  const darkModeValue = localStorage.getItem('darkMode');
  // Default to dark mode (true) if not set
  const isDark = darkModeValue === null ? true : darkModeValue === 'true';
  if (isDark) {
    document.body.classList.add('dark');
  } else {
    document.body.classList.remove('dark');
  }
  return isDark;
}

export function toggleDarkMode() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  localStorage.setItem('darkMode', isDark);
  return isDark;
}
