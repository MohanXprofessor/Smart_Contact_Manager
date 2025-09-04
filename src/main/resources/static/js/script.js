const themeToggleBtn = document.getElementById('theme-toggle');
const darkIcon = document.getElementById('theme-toggle-dark-icon');
const lightIcon = document.getElementById('theme-toggle-light-icon');

// Set initial icon based on theme
if (
  localStorage.getItem('color-theme') === 'dark' ||
  (!('color-theme' in localStorage) &&
    window.matchMedia('(prefers-color-scheme: dark)').matches)
) {
  document.documentElement.classList.add('dark');
  darkIcon.classList.remove('hidden');
} else {
  document.documentElement.classList.remove('dark');
  lightIcon.classList.remove('hidden');
}

themeToggleBtn.addEventListener('click', function () {
  // Toggle icons
  darkIcon.classList.toggle('hidden');
  lightIcon.classList.toggle('hidden');

  // Toggle theme
  if (document.documentElement.classList.contains('dark')) {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('color-theme', 'light');
  } else {
    document.documentElement.classList.add('dark');
    localStorage.setItem('color-theme', 'dark');
  }
});
