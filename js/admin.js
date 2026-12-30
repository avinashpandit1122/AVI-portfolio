(function () {
  const PROJECTS_KEY = "avi_portfolio_custom_projects";
  const BLOGS_KEY = "avi_portfolio_custom_blogs";

  const DATA = window.PORTFOLIO_DATA || { projects: [], blogs: [] };

  const tabBtns = document.querySelectorAll("[data-admin-tab]");
  const panelProjects = document.getElementById("panel-projects");
  const panelBlogs = document.getElementById("panel-blogs");
  const countsBadge = document.getElementById("admin-counts-badge");
  const exportBtn = document.getElementById("admin-export-btn");
  const resetBtn = document.getElementById("admin-reset-btn");

  const toastEl = document.getElementById("admin-toast");
  const toastText = document.getElementById("admin-toast-text");
  const toastLink = document.getElementById("admin-toast-link");

  /* Project Form Elements */
  const projectForm = document.getElementById("admin-project-form");
  const projFormHeading = document.getElementById("proj-form-heading");
  const projSubmitBtn = document.getElementById("proj-submit-btn");
  const projCancelEditBtn = document.getElementById("proj-cancel-edit");
  const projPhotoInput = document.getElementById("proj-photo");
  const projPhotoPreviewWrap = document.getElementById("proj-photo-preview-wrap");
  const projPhotoPreview = document.getElementById("proj-photo-preview");
  const projPhotoRemoveBtn = document.getElementById("proj-photo-remove");
  const projectsListEl = document.getElementById("admin-projects-list");

  /* Blog Form Elements */
  const blogForm = document.getElementById("admin-blog-form");
  const blogFormHeading = document.getElementById("blog-form-heading");
  const blogSubmitBtn = document.getElementById("blog-submit-btn");
  const blogCancelEditBtn = document.getElementById("blog-cancel-edit");
  const blogPhotoInput = document.getElementById("blog-photo");
  const blogPhotoPreviewWrap = document.getElementById("blog-photo-preview-wrap");
  const blogPhotoPreview = document.getElementById("blog-photo-preview");
  const blogPhotoRemoveBtn = document.getElementById("blog-photo-remove");
  const blogsListEl = document.getElementById("admin-blogs-list");
  const blogDateInput = document.getElementById("blog-date");

  let editingProjectId = null;
  let projCoverDataUrl = "";
  let editingBlogId = null;
  let blogCoverDataUrl = "";

  if (blogDateInput && !blogDateInput.value) {
    blogDateInput.value = new Date().toISOString().slice(0, 10);
  }

  const escapeHtml = (str) =>
    String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const slugify = (text) =>
    String(text || "")
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `item-${Date.now()}`;

  const readStorage = (key) => {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const writeStorage = (key, arr) => {
    localStorage.setItem(key, JSON.stringify(arr));
  };

  const upsertStorageItem = (key, item) => {
    const list = readStorage(key);
    const idx = list.findIndex((x) => x && x.id === item.id);
    if (idx !== -1) {
      list[idx] = item;
    } else {
      list.push(item);
    }
    writeStorage(key, list);
  };

  const compressImageFile = (file, maxWidth = 960, quality = 0.82) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(1, maxWidth / (img.width || maxWidth));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(String(reader.result || ""));
            return;
          }
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = String(reader.result || "");
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });

  const setProjectPhotoPreview = (dataUrl) => {
    projCoverDataUrl = dataUrl || "";
    if (projCoverDataUrl && projPhotoPreview && projPhotoPreviewWrap) {
      projPhotoPreview.src = projCoverDataUrl;
      projPhotoPreviewWrap.classList.remove("hidden");
      projPhotoRemoveBtn?.classList.remove("hidden");
    } else {
      if (projPhotoPreview) projPhotoPreview.src = "";
      projPhotoPreviewWrap?.classList.add("hidden");
      projPhotoRemoveBtn?.classList.add("hidden");
      if (projPhotoInput) projPhotoInput.value = "";
    }
  };

  const setBlogPhotoPreview = (dataUrl) => {
    blogCoverDataUrl = dataUrl || "";
    if (blogCoverDataUrl && blogPhotoPreview && blogPhotoPreviewWrap) {
      blogPhotoPreview.src = blogCoverDataUrl;
      blogPhotoPreviewWrap.classList.remove("hidden");
      blogPhotoRemoveBtn?.classList.remove("hidden");
    } else {
      if (blogPhotoPreview) blogPhotoPreview.src = "";
      blogPhotoPreviewWrap?.classList.add("hidden");
      blogPhotoRemoveBtn?.classList.add("hidden");
      if (blogPhotoInput) blogPhotoInput.value = "";
    }
  };

  projPhotoInput?.addEventListener("change", async () => {
    const file = projPhotoInput.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setProjectPhotoPreview(dataUrl);
    } catch {
      showToast("Could not process image file.", "../#projects", "View Projects ↗");
    }
  });

  projPhotoRemoveBtn?.addEventListener("click", () => setProjectPhotoPreview(""));

  blogPhotoInput?.addEventListener("change", async () => {
    const file = blogPhotoInput.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setBlogPhotoPreview(dataUrl);
    } catch {
      showToast("Could not process image file.", "../#blogs", "View Blogs ↗");
    }
  });

  blogPhotoRemoveBtn?.addEventListener("click", () => setBlogPhotoPreview(""));

  const showToast = (message, href, linkLabel) => {
    if (!toastEl || !toastText || !toastLink) return;
    toastText.textContent = message;
    toastLink.href = href;
    toastLink.textContent = linkLabel;
    toastEl.classList.remove("hidden");
    toastEl.classList.add("flex");
  };

  const switchTab = (tabName) => {
    const isBlogs = tabName === "blogs";
    panelProjects?.classList.toggle("hidden", isBlogs);
    panelProjects?.classList.toggle("grid", !isBlogs);
    panelBlogs?.classList.toggle("hidden", !isBlogs);
    panelBlogs?.classList.toggle("grid", isBlogs);

    tabBtns.forEach((btn) => {
      const active = btn.getAttribute("data-admin-tab") === tabName;
      btn.setAttribute("aria-selected", String(active));
      btn.classList.toggle("bg-[#15803D]", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("text-[#475569]", !active);
    });
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchTab(btn.getAttribute("data-admin-tab") || "projects");
    });
  });

  const urlTab = new URLSearchParams(window.location.search).get("tab");
  if (urlTab === "blogs") {
    switchTab("blogs");
  } else {
    switchTab("projects");
  }

  const updateCounts = () => {
    if (!countsBadge) return;
    countsBadge.textContent = `${DATA.projects.length} Projects · ${DATA.blogs.length} Blogs`;
  };

  const resetProjectEditState = () => {
    editingProjectId = null;
    projectForm?.reset();
    setProjectPhotoPreview("");
    if (projFormHeading) projFormHeading.textContent = "New Project Details";
    if (projSubmitBtn) projSubmitBtn.textContent = "Publish Project →";
    projCancelEditBtn?.classList.add("hidden");
  };

  const resetBlogEditState = () => {
    editingBlogId = null;
    blogForm?.reset();
    if (blogDateInput) blogDateInput.value = new Date().toISOString().slice(0, 10);
    setBlogPhotoPreview("");
    if (blogFormHeading) blogFormHeading.textContent = "Write New Blog Post";
    if (blogSubmitBtn) blogSubmitBtn.textContent = "Publish Blog →";
    blogCancelEditBtn?.classList.add("hidden");
  };

  projCancelEditBtn?.addEventListener("click", resetProjectEditState);
  blogCancelEditBtn?.addEventListener("click", resetBlogEditState);

  const startEditProject = (id) => {
    const p = DATA.projects.find((item) => item.id === id);
    if (!p) return;
    editingProjectId = p.id;
    document.getElementById("proj-name").value = p.name || "";
    document.getElementById("proj-category").value = p.category || "";
    document.getElementById("proj-filter").value = p.filterGroup || "healthcare-ai";
    document.getElementById("proj-status").value = p.status || "Concept";
    document.getElementById("proj-short").value = p.shortDescription || "";
    document.getElementById("proj-problem").value = p.problem || "";
    document.getElementById("proj-solution").value = p.solution || "";
    document.getElementById("proj-tech").value = Array.isArray(p.techStack) ? p.techStack.join(", ") : "";
    document.getElementById("proj-motif").value = p.artworkType || "hospease";
    document.getElementById("proj-url").value = p.pageUrl || "";
    setProjectPhotoPreview(p.coverImage || "");

    if (projFormHeading) projFormHeading.textContent = `Edit Project: ${p.name}`;
    if (projSubmitBtn) projSubmitBtn.textContent = "Save Changes →";
    projCancelEditBtn?.classList.remove("hidden");
    projectForm?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const startEditBlog = (id) => {
    const b = DATA.blogs.find((item) => item.id === id);
    if (!b) return;
    editingBlogId = b.id;
    document.getElementById("blog-title").value = b.title || "";
    document.getElementById("blog-category").value = b.category || "Healthcare";
    if (blogDateInput) blogDateInput.value = b.date || new Date().toISOString().slice(0, 10);
    document.getElementById("blog-tags").value = Array.isArray(b.tags) ? b.tags.join(", ") : "";
    document.getElementById("blog-readtime").value = b.readTime || "";
    document.getElementById("blog-excerpt").value = b.excerpt || "";
    document.getElementById("blog-content").value = b.content || "";
    setBlogPhotoPreview(b.coverImage || "");

    if (blogFormHeading) blogFormHeading.textContent = `Edit Blog: ${b.title}`;
    if (blogSubmitBtn) blogSubmitBtn.textContent = "Save Changes →";
    blogCancelEditBtn?.classList.remove("hidden");
    blogForm?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const renderProjectsList = () => {
    if (!projectsListEl) return;
    const savedIds = new Set(readStorage(PROJECTS_KEY).map((p) => p.id));

    projectsListEl.innerHTML = DATA.projects
      .map((p) => {
        const isSaved = savedIds.has(p.id);
        return `
          <div class="flex items-start justify-between gap-3 rounded-2xl border border-[#0F172A]/[0.08] bg-white p-3.5">
            <div class="flex min-w-0 items-start gap-2.5">
              ${
                p.coverImage
                  ? `<img src="${escapeHtml(p.coverImage)}" alt="" class="h-10 w-10 shrink-0 rounded-xl border border-[#0F172A]/10 object-cover" />`
                  : ""
              }
              <div class="min-w-0">
                <div class="mb-1 flex flex-wrap items-center gap-1.5">
                  <span class="font-mono-tech text-[10px] font-semibold text-[#64748B]">${escapeHtml(p.index || "")}</span>
                  <span class="rounded-full bg-[#ECFCCB] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#3F6212]">
                    ${escapeHtml(p.status || "Concept")}
                  </span>
                  ${
                    isSaved
                      ? `<span class="rounded-full bg-[#E0F2FE] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#0369A1]">Saved</span>`
                      : ""
                  }
                </div>
                <p class="font-display truncate text-sm font-bold text-[#0F172A]">${escapeHtml(p.name)}</p>
                <p class="truncate font-mono-tech text-[10px] text-[#475569]">${escapeHtml(p.category)}</p>
              </div>
            </div>
            <div class="flex shrink-0 items-center gap-1.5">
              <button type="button" data-edit-project="${escapeHtml(p.id)}" class="rounded-full border border-[#0F172A]/12 bg-[#F4FAF0] px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#15803D] hover:bg-[#ECFCCB]">Edit</button>
              ${
                isSaved
                  ? `<button type="button" data-delete-project="${escapeHtml(p.id)}" class="rounded-full border border-red-200 bg-red-50 px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-red-600 hover:bg-red-100">Delete</button>`
                  : ""
              }
            </div>
          </div>
        `;
      })
      .join("");

    projectsListEl.querySelectorAll("[data-edit-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-edit-project");
        if (id) startEditProject(id);
      });
    });

    projectsListEl.querySelectorAll("[data-delete-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-delete-project");
        const nextCustom = readStorage(PROJECTS_KEY).filter((p) => p.id !== id);
        writeStorage(PROJECTS_KEY, nextCustom);
        if (editingProjectId === id) resetProjectEditState();
        const idx = DATA.projects.findIndex((p) => p.id === id);
        if (idx !== -1) DATA.projects.splice(idx, 1);
        renderProjectsList();
        updateCounts();
      });
    });
  };

  const renderBlogsList = () => {
    if (!blogsListEl) return;
    const savedIds = new Set(readStorage(BLOGS_KEY).map((b) => b.id));

    blogsListEl.innerHTML = DATA.blogs
      .map((b) => {
        const isSaved = savedIds.has(b.id);
        return `
          <div class="flex items-start justify-between gap-3 rounded-2xl border border-[#0F172A]/[0.08] bg-white p-3.5">
            <div class="flex min-w-0 items-start gap-2.5">
              ${
                b.coverImage
                  ? `<img src="${escapeHtml(b.coverImage)}" alt="" class="h-10 w-10 shrink-0 rounded-xl border border-[#0F172A]/10 object-cover" />`
                  : ""
              }
              <div class="min-w-0">
                <div class="mb-1 flex flex-wrap items-center gap-1.5">
                  <span class="rounded-full bg-[#ECFCCB] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#3F6212]">
                    ${escapeHtml(b.category)}
                  </span>
                  <span class="font-mono-tech text-[10px] text-[#64748B]">${escapeHtml(b.date || "")}</span>
                  ${
                    isSaved
                      ? `<span class="rounded-full bg-[#E0F2FE] px-2 py-0.5 font-mono-tech text-[10px] font-semibold text-[#0369A1]">Saved</span>`
                      : ""
                  }
                </div>
                <p class="font-display truncate text-sm font-bold text-[#0F172A]">${escapeHtml(b.title)}</p>
                <p class="truncate font-mono-tech text-[10px] text-[#475569]">${escapeHtml(b.readTime || "3 min read")}</p>
              </div>
            </div>
            <div class="flex shrink-0 items-center gap-1.5">
              <button type="button" data-edit-blog="${escapeHtml(b.id)}" class="rounded-full border border-[#0F172A]/12 bg-[#F4FAF0] px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#15803D] hover:bg-[#ECFCCB]">Edit</button>
              ${
                isSaved
                  ? `<button type="button" data-delete-blog="${escapeHtml(b.id)}" class="rounded-full border border-red-200 bg-red-50 px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-red-600 hover:bg-red-100">Delete</button>`
                  : ""
              }
            </div>
          </div>
        `;
      })
      .join("");

    blogsListEl.querySelectorAll("[data-edit-blog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-edit-blog");
        if (id) startEditBlog(id);
      });
    });

    blogsListEl.querySelectorAll("[data-delete-blog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-delete-blog");
        const nextCustom = readStorage(BLOGS_KEY).filter((b) => b.id !== id);
        writeStorage(BLOGS_KEY, nextCustom);
        if (editingBlogId === id) resetBlogEditState();
        const idx = DATA.blogs.findIndex((b) => b.id === id);
        if (idx !== -1) DATA.blogs.splice(idx, 1);
        renderBlogsList();
        updateCounts();
      });
    });
  };

  projectForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("proj-name")?.value.trim() || "";
    const category = document.getElementById("proj-category")?.value.trim() || "";
    const filterGroup = document.getElementById("proj-filter")?.value || "healthcare-ai";
    const status = document.getElementById("proj-status")?.value || "Concept";
    const shortDescription = document.getElementById("proj-short")?.value.trim() || "";
    const problem =
      document.getElementById("proj-problem")?.value.trim() ||
      "Exploring real-world friction and human-centered workflow gaps.";
    const solution =
      document.getElementById("proj-solution")?.value.trim() ||
      shortDescription;
    const techRaw = document.getElementById("proj-tech")?.value || "";
    const artworkType = document.getElementById("proj-motif")?.value || "hospease";
    const pageUrl = document.getElementById("proj-url")?.value.trim() || "";

    if (!name || !category || !shortDescription) return;

    const existing = editingProjectId ? DATA.projects.find((p) => p.id === editingProjectId) : null;
    const baseId = slugify(name);
    const id = existing
      ? existing.id
      : DATA.projects.some((p) => p.id === baseId)
        ? `${baseId}-${Date.now().toString().slice(-4)}`
        : baseId;
    const index = existing ? existing.index : String(DATA.projects.length + 1).padStart(2, "0");

    const techStack = techRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const updatedProject = {
      ...(existing || {}),
      id,
      index,
      name,
      category,
      filterGroup,
      status,
      shortDescription,
      problem,
      solution,
      techStack: techStack.length > 0 ? techStack : [category],
      accentFrom: existing?.accentFrom || "#16A34A",
      accentTo: existing?.accentTo || "#84CC16",
      artworkType,
      ...(pageUrl ? { pageUrl } : {}),
    };

    if (projCoverDataUrl) {
      updatedProject.coverImage = projCoverDataUrl;
    } else {
      delete updatedProject.coverImage;
    }

    upsertStorageItem(PROJECTS_KEY, updatedProject);

    if (existing) {
      const idx = DATA.projects.findIndex((p) => p.id === existing.id);
      if (idx !== -1) DATA.projects[idx] = updatedProject;
    } else {
      DATA.projects.push(updatedProject);
    }

    const wasEdit = Boolean(existing);
    resetProjectEditState();
    renderProjectsList();
    updateCounts();
    showToast(
      wasEdit ? `Project "${name}" updated!` : `Project "${name}" published!`,
      "../#projects",
      "View Projects ↗"
    );
  });

  blogForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("blog-title")?.value.trim() || "";
    const category = document.getElementById("blog-category")?.value || "Healthcare";
    const date = blogDateInput?.value || new Date().toISOString().slice(0, 10);
    const tagsRaw = document.getElementById("blog-tags")?.value || "";
    const readTimeInput = document.getElementById("blog-readtime")?.value.trim() || "";
    const excerpt = document.getElementById("blog-excerpt")?.value.trim() || "";
    const content = document.getElementById("blog-content")?.value.trim() || "";

    if (!title || !excerpt || !content) return;

    const words = content.split(/\s+/).filter(Boolean).length;
    const estMinutes = Math.max(1, Math.round(words / 180));
    const readTime = readTimeInput || `${estMinutes} min read`;

    const existing = editingBlogId ? DATA.blogs.find((b) => b.id === editingBlogId) : null;
    const baseId = slugify(title);
    const id = existing
      ? existing.id
      : DATA.blogs.some((b) => b.id === baseId)
        ? `${baseId}-${Date.now().toString().slice(-4)}`
        : baseId;
    const tags = tagsRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const updatedBlog = {
      ...(existing || {}),
      id,
      title,
      category,
      date,
      readTime,
      tags: tags.length > 0 ? tags : [category],
      excerpt,
      content,
    };

    if (blogCoverDataUrl) {
      updatedBlog.coverImage = blogCoverDataUrl;
    } else {
      delete updatedBlog.coverImage;
    }

    upsertStorageItem(BLOGS_KEY, updatedBlog);

    if (existing) {
      const idx = DATA.blogs.findIndex((b) => b.id === existing.id);
      if (idx !== -1) DATA.blogs[idx] = updatedBlog;
    } else {
      DATA.blogs.unshift(updatedBlog);
    }

    const wasEdit = Boolean(existing);
    resetBlogEditState();
    renderBlogsList();
    updateCounts();
    showToast(
      wasEdit ? `Blog "${title}" updated!` : `Blog "${title}" published!`,
      "../#blogs",
      "View Blogs ↗"
    );
  });

  exportBtn?.addEventListener("click", async () => {
    const payload = {
      projects: readStorage(PROJECTS_KEY),
      blogs: readStorage(BLOGS_KEY),
    };
    const json = JSON.stringify(payload, null, 2);
    try {
      await navigator.clipboard.writeText(json);
      showToast("Custom Projects & Blogs JSON copied to clipboard!", "../#blogs", "Back to Portfolio ↗");
    } catch {
      showToast("Export ready in console (clipboard unavailable).", "../#blogs", "Back to Portfolio ↗");
      console.log(json);
    }
  });

  resetBtn?.addEventListener("click", () => {
    if (!window.confirm("Remove all custom/edited projects and blogs saved in this browser?")) return;
    localStorage.removeItem(PROJECTS_KEY);
    localStorage.removeItem(BLOGS_KEY);
    window.location.reload();
  });

  renderProjectsList();
  renderBlogsList();
  updateCounts();
})();
