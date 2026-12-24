(function () {
  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const root = document.getElementById("project-page-root");
  const projectId =
    document.body.getAttribute("data-project-id") ||
    new URLSearchParams(window.location.search).get("id") ||
    DATA.projects[0].id;

  const currentIndex = DATA.projects.findIndex((p) => p.id === projectId);
  const project = DATA.projects[currentIndex >= 0 ? currentIndex : 0];
  const prevProject = currentIndex > 0 ? DATA.projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < DATA.projects.length - 1
      ? DATA.projects[currentIndex + 1]
      : null;

  document.title = `${project.name} — Avinash Pandit`;

  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  if (!root) return;

  root.innerHTML = `
    <div class="mx-auto max-w-4xl px-4 pt-24 pb-16 sm:px-8 sm:pt-28 sm:pb-24">
      <!-- Breadcrumb -->
      <nav aria-label="Breadcrumb" class="mb-6 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono-tech text-xs text-[#475569] sm:mb-8">
        <a href="../#home" class="inline-flex min-h-[36px] items-center hover:text-[#15803D] sm:min-h-0">Home</a>
        <span aria-hidden="true">/</span>
        <a href="../#projects" class="inline-flex min-h-[36px] items-center hover:text-[#15803D] sm:min-h-0">Projects</a>
        <span aria-hidden="true">/</span>
        <span class="font-semibold text-[#15803D]">${project.name}</span>
      </nav>

      <!-- Hero Banner -->
      <div class="glass-panel mb-8 overflow-hidden rounded-2xl bg-white sm:mb-10 sm:rounded-3xl">
        <div class="relative h-48 w-full border-b border-[#0F172A]/[0.08] sm:h-72">
          ${window.createProjectArtwork(project)}
          <div class="absolute top-3.5 right-3.5 left-3.5 flex flex-wrap gap-1.5 sm:top-5 sm:right-5 sm:left-5 sm:gap-2">
            <span class="max-w-full rounded-full border border-[#0F172A]/10 bg-white/90 px-2.5 py-0.5 font-mono-tech text-[11px] font-medium text-[#334155] backdrop-blur-md sm:px-3.5 sm:py-1 sm:text-xs">
              ${project.category}
            </span>
            <span class="max-w-full rounded-full border border-[#65A30D]/40 bg-[#ECFCCB]/95 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[#3F6212] backdrop-blur-md sm:px-3.5 sm:py-1 sm:text-xs">
              ${project.status}
            </span>
          </div>
          <div class="absolute bottom-3.5 left-3.5 rounded-full border border-[#0F172A]/10 bg-white/85 px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[#15803D] backdrop-blur-md sm:bottom-5 sm:left-5 sm:px-3 sm:py-1 sm:text-xs">
            PROJECT ${project.index} / 0${DATA.projects.length}
          </div>
        </div>

        <div class="p-5 sm:p-10">
          <h1 class="font-display mb-3 break-words text-[clamp(1.75rem,6.5vw,3.5rem)] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#0F172A] sm:mb-4">
            ${project.name}
          </h1>
          <p class="text-base leading-relaxed text-[#334155] sm:text-xl">
            ${project.shortDescription}
          </p>
        </div>
      </div>

      <!-- Case Study Details -->
      <div class="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2">
        <article class="glass-panel min-w-0 rounded-2xl bg-white p-5 sm:rounded-3xl sm:p-8">
          <p class="font-mono-tech mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#15803D] sm:text-xs">
            01 · Problem Being Addressed
          </p>
          <p class="text-[15px] leading-relaxed text-[#334155] sm:text-base">
            ${project.problem}
          </p>
        </article>

        <article class="glass-panel min-w-0 rounded-2xl bg-[#F4FAF0]/85 p-5 sm:rounded-3xl sm:p-8">
          <p class="font-mono-tech mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#4D7C0F] sm:text-xs">
            02 · Concept &amp; Solution
          </p>
          <p class="text-[15px] leading-relaxed text-[#334155] sm:text-base">
            ${project.solution}
          </p>
        </article>
      </div>

      <!-- Technology & Focus -->
      <div class="glass-panel mt-4 rounded-2xl bg-white p-5 sm:mt-6 sm:rounded-3xl sm:p-8">
        <p class="font-mono-tech mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#475569] sm:text-xs">
          03 · Technology &amp; Focus
        </p>
        <div class="flex flex-wrap gap-2">
          ${project.techStack
            .map(
              (tech) =>
                `<span class="max-w-full break-words rounded-full border border-[#65A30D]/35 bg-[#ECFCCB] px-3 py-1.5 font-mono-tech text-[11px] font-medium text-[#3F6212] sm:px-4 sm:text-xs">${tech}</span>`
            )
            .join("")}
        </div>
      </div>

      <!-- Prev / Next Project Navigation -->
      <div class="mt-8 flex flex-col items-stretch gap-3 border-t border-[#0F172A]/[0.08] pt-6 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:pt-8">
        ${
          prevProject
            ? `<a href="../${prevProject.id}/" class="glass-panel inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#65A30D]/50 hover:bg-[#F4FAF0] sm:w-auto">← ${prevProject.name}</a>`
            : `<span class="hidden sm:block" aria-hidden="true"></span>`
        }
        <a href="../#projects" class="order-last inline-flex min-h-[44px] items-center justify-center font-mono-tech text-xs font-semibold text-[#15803D] hover:underline sm:order-none sm:min-h-0">
          All Projects
        </a>
        ${
          nextProject
            ? `<a href="../${nextProject.id}/" class="gradient-btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white sm:w-auto">${nextProject.name} →</a>`
            : `<span class="hidden sm:block" aria-hidden="true"></span>`
        }
      </div>
    </div>
  `;
})();
