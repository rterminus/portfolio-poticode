import { projects } from './projectsData.js';

const project_grid = document.getElementById('project-grid');
projects.forEach(({ title, image, description, tags }) => {
  const tagsHTML = tags
    .map(
      (tag) =>
        `<li class="border-border rounded-sm border px-3 py-1 font-bold">${tag}</li>`,
    )
    .join('');

  const card = document.createElement('div');
  card.className =
    'bg-card border-border hover:border-accent flex w-full flex-col items-start gap-4 rounded-lg border transition-colors';
  card.innerHTML = `
    <img
  class="h-52 w-full rounded-tl-lg rounded-tr-lg object-cover"
  src="${image}"
    />
    <div class="flex flex-col gap-5 p-5 text-left">
    <h3 class="text-xl font-bold">${title}</h3>
    <p class="text-muted">${description}</p>
    <div class="">
    <ul class="flex flex-wrap gap-3 font-mono">
    ${tagsHTML}
    </ul>
    </div>
    </div>
    `;
  project_grid.appendChild(card);
});
