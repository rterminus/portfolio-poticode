const menu_btn = document.getElementById('menu-btn');
const close_btn = document.getElementById('close-btn');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const sidebar_anchors = document.querySelectorAll('#sidebar a');

menu_btn.addEventListener('click', () => {
  sidebar.classList.toggle('-translate-x-full');
  overlay.classList.toggle('opacity-0');
  overlay.classList.toggle('opacity-100');
  overlay.classList.toggle('pointer-events-none');
});

close_btn.addEventListener('click', () => {
  sidebar.classList.toggle('-translate-x-full');
  overlay.classList.toggle('opacity-0');
  overlay.classList.toggle('opacity-100');
  overlay.classList.toggle('pointer-events-none');
});

overlay.addEventListener('click', () => {
  sidebar.classList.toggle('-translate-x-full');
  overlay.classList.toggle('opacity-0');
  overlay.classList.toggle('opacity-100');
  overlay.classList.toggle('pointer-events-none');
});

sidebar_anchors.forEach((anchor) =>
  anchor.addEventListener('click', () => {
    sidebar.classList.toggle('-translate-x-full');
    overlay.classList.toggle('opacity-0');
    overlay.classList.toggle('opacity-100');
    overlay.classList.toggle('pointer-events-none');
  }),
);
