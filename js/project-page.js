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
    <div class="mx-auto max-w-4xl px-5 pt-28 pb-24 sm:px-8">
      <!-- Breadcrumb -->
      <nav aria-label="Breadcrumb" class="mb-8 flex flex-wrap items-center gap-2 font-mono-tech text-xs text-[#475569]">
        <a href="../#home" class="hover:text-[#15803D]">Home</a>
        <span aria-hidden="true">/</span>
        <a href="../#projects" class="hover:text-[#15803D]">Projects</a>
        <span aria-hidden="true">/</span>
        <span class="font-semibold text-[#15803D]">${project.name}</span>
      </nav>

      <!-- Hero Banner -->
      <div class="glass-panel mb-10 overflow-hidden rounded-3xl bg-white">
        <div class="relative h-56 w-full border-b border-[#0F172A]/[0.08] sm:h-72">
          ${window.createProjectArtwork(project)}
          <div class="absolute top-5 left-5 flex flex-wrap gap-2">
            <span class="rounded-full border border-[#0F172A]/10 bg-white/90 px-3.5 py-1 font-mono-tech text-xs font-medium text-[#334155] backdrop-blur-md">
              ${project.category}
            </span>
            <span class="rounded-full border border-[#65A30D]/40 bg-[#ECFCCB]/95 px-3.5 py-1 font-mono-tech text-xs font-semibold text-[#3F6212] backdrop-blur-md">
              ${project.status}
            </span>
          </div>
          <div class="absolute bottom-5 left-5 rounded-full border border-[#0F172A]/10 bg-white/85 px-3 py-1 font-mono-tech text-xs font-semibold text-[#15803D] backdrop-blur-md">
            PROJECT ${project.index} / 0${DATA.projects.length}
          </div>
        </div>

        <div class="p-6 sm:p-10">
          <h1 class="font-display mb-4 text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#0F172A]">
            ${project.name}
          </h1>
          <p class="text-lg leading-relaxed text-[#334155] sm:text-xl">
            ${project.shortDescription}
          </p>
        </div>
      </div>

      <!-- Case Study Details -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2">
        <article class="glass-panel rounded-3xl bg-white p-6 sm:p-8">
          <p class="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-wider text-[#15803D]">
            01 · Problem Being Addressed
          </p>
          <p class="text-base leading-relaxed text-[#334155]">
            ${project.problem}
          </p>
        </article>

        <article class="glass-panel rounded-3xl bg-[#F4FAF0]/85 p-6 sm:p-8">
          <p class="font-mono-tech mb-2 text-xs font-semibold uppercase tracking-wider text-[#4D7C0F]">
            02 · Concept &amp; Solution
          </p>
          <p class="text-base leading-relaxed text-[#334155]">
            ${project.solution}
          </p>
        </article>
      </div>

      <!-- Technology & Focus -->
      <div class="glass-panel mt-6 rounded-3xl bg-white p-6 sm:p-8">
        <p class="font-mono-tech mb-3 text-xs font-semibold uppercase tracking-wider text-[#475569]">
          03 · Technology &amp; Focus
        </p>
        <div class="flex flex-wrap gap-2">
          ${project.techStack
            .map(
              (tech) =>
                `<span class="rounded-full border border-[#65A30D]/35 bg-[#ECFCCB] px-4 py-1.5 font-mono-tech text-xs font-medium text-[#3F6212]">${tech}</span>`
            )
            .join("")}
        </div>
      </div>

      <!-- Prev / Next Project Navigation -->
      <div class="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#0F172A]/[0.08] pt-8">
        ${
          prevProject
            ? `<a href="../${prevProject.id}/" class="glass-panel inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#65A30D]/50 hover:bg-[#F4FAF0]">← ${prevProject.name}</a>`
            : `<span></span>`
        }
        <a href="../#projects" class="font-mono-tech text-xs font-semibold text-[#15803D] hover:underline">
          All Projects
        </a>
        ${
          nextProject
            ? `<a href="../${nextProject.id}/" class="gradient-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white">${nextProject.name} →</a>`
            : `<span></span>`
        }
      </div>
    </div>
  `;
})();
