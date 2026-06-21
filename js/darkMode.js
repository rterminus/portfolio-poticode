const theme_toggle = document.getElementById('theme-toggle');

theme_toggle.addEventListener('click', () => {
  document.documentElement.classList.toggle('dark');
});
