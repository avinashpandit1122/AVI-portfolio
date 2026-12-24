(function () {
  const STORAGE_KEY = "avi_portfolio_quests";
  const AUTH_SESSION_KEY = "avi_quest_unlocked";
  const ALLOWED_USER = "soniya00@@|";
  const PASS_HASH_HEX = "74dceb8a661dc41f6c8cf620668892d2631027463e1e7ca6a72f23e88b0f55f7";
  const EMAIL = (window.PORTFOLIO_DATA && window.PORTFOLIO_DATA.emailPlaceholder) || "avinashpandit944@gmail.com";

  const loginGate = document.getElementById("quest-login-gate");
  const protectedContent = document.getElementById("quest-protected-content");
  const loginForm = document.getElementById("quest-login-form");
  const loginUser = document.getElementById("quest-login-user");
  const loginPass = document.getElementById("quest-login-pass");
  const togglePassBtn = document.getElementById("quest-toggle-pass");
  const loginError = document.getElementById("quest-login-error");
  const logoutBtn = document.getElementById("quest-logout-btn");

  const sha256Hex = async (text) => {
    if (window.crypto && window.crypto.subtle) {
      const buf = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    return text === "soniya00@@|" ? PASS_HASH_HEX : "";
  };

  const setUnlockedUI = (unlocked) => {
    loginGate?.classList.toggle("hidden", unlocked);
    protectedContent?.classList.toggle("hidden", !unlocked);
    logoutBtn?.classList.toggle("hidden", !unlocked);
  };

  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const listEl = document.getElementById("quest-board-list");
  const statTotal = document.getElementById("stat-total");
  const statActive = document.getElementById("stat-active");
  const statReview = document.getElementById("stat-review");
  const statCompleted = document.getElementById("stat-completed");
  const statProgressBar = document.getElementById("stat-progress-bar");
  const statCompletionRate = document.getElementById("stat-completion-rate");
  const filterBtns = document.querySelectorAll("[data-quest-status-filter]");
  const viewBtns = document.querySelectorAll("[data-quest-view]");
  const searchInput = document.getElementById("quest-search");
  const exportBtn = document.getElementById("quest-export-btn");
  const clearBtn = document.getElementById("quest-clear-btn");

  let activeStatus = "all";
  let activeView = "list";
  let searchQuery = "";
  let clearConfirmArmed = false;

  const loadQuests = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    } catch {
      return [];
    }
  };

  const saveQuests = (quests) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quests));
  };

  const escapeHtml = (value) =>
    String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const formatDate = (iso) => {
    try {
      return new Date(iso).toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return iso;
    }
  };

  const getStatusMeta = (status) => {
    if (status === "Completed") {
      return {
        accent: "bg-[#84CC16]",
        select: "border-[#65A30D]/50 bg-[#ECFCCB] text-[#3F6212]",
        dot: "bg-[#84CC16]",
      };
    }
    if (status === "In Review") {
      return {
        accent: "bg-amber-400",
        select: "border-amber-300 bg-amber-50 text-amber-800",
        dot: "bg-amber-500",
      };
    }
    return {
      accent: "bg-[#16A34A]",
      select: "border-[#16A34A]/35 bg-[#F4FAF0] text-[#15803D]",
      dot: "bg-[#16A34A]",
    };
  };

  const renderQuestCard = (q, compact = false) => {
    const meta = getStatusMeta(q.status);
    const subject = encodeURIComponent(`Quest: ${q.track} [${(q.modes || []).join(", ")}]`);
    const body = encodeURIComponent(q.note || "");

    return `
      <article class="glass-panel relative overflow-hidden rounded-2xl bg-white/95 transition-all hover:border-[#65A30D]/45 hover:shadow-md">
        <div class="absolute top-0 bottom-0 left-0 w-1 ${meta.accent}" aria-hidden="true"></div>
        <div class="${compact ? "p-3.5 pl-4 sm:p-4 sm:pl-5" : "p-4 pl-5 sm:p-6 sm:pl-7"}">
          <div class="mb-3 flex flex-wrap items-start justify-between gap-2.5">
            <div class="flex min-w-0 flex-wrap items-center gap-1.5">
              <span class="max-w-full break-words rounded-full border border-[#65A30D]/40 bg-[#ECFCCB] px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[#3F6212]">
                ${escapeHtml(q.track)}
              </span>
              ${(q.modes || [])
                .map(
                  (m) =>
                    `<span class="max-w-full break-words rounded-full border border-[#0F172A]/10 bg-[#F4FAF0] px-2.5 py-0.5 font-mono-tech text-[11px] text-[#334155]">+ ${escapeHtml(m)}</span>`
                )
                .join("")}
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <span class="font-mono-tech text-[11px] text-[#475569]">${escapeHtml(formatDate(q.createdAt))}</span>
              <select
                data-quest-status-select="${escapeHtml(q.id)}"
                aria-label="Quest status"
                class="min-h-[28px] rounded-full border px-2.5 py-1 font-mono-tech text-[11px] font-semibold focus:outline-none ${meta.select}"
              >
                <option value="New" ${q.status === "New" ? "selected" : ""}>New</option>
                <option value="In Review" ${q.status === "In Review" ? "selected" : ""}>In Review</option>
                <option value="Completed" ${q.status === "Completed" ? "selected" : ""}>Completed</option>
              </select>
            </div>
          </div>

          <p class="${compact ? "mb-4 text-sm" : "mb-5 text-sm sm:text-base"} break-words leading-relaxed text-[#0F172A]">${escapeHtml(q.note)}</p>

          <div class="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#0F172A]/[0.08] pt-3 sm:gap-3 sm:pt-3.5">
            <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <a
                href="mailto:${EMAIL}?subject=${subject}&body=${body}"
                class="py-1 font-mono-tech text-xs font-semibold text-[#15803D] transition-colors hover:text-[#0F172A] hover:underline"
              >
                Reply via Email →
              </a>
              <button
                type="button"
                data-quest-copy="${escapeHtml(q.id)}"
                class="py-1 font-mono-tech text-xs text-[#475569] transition-colors hover:text-[#0F172A]"
              >
                Copy Brief
              </button>
            </div>
            <button
              type="button"
              data-quest-delete="${escapeHtml(q.id)}"
              class="py-1 font-mono-tech text-xs text-red-600 transition-colors hover:text-red-800 hover:underline"
            >
              Delete
            </button>
          </div>
        </div>
      </article>
    `;
  };

  const render = () => {
    const all = loadQuests();
    const newCount = all.filter((q) => !q.status || q.status === "New").length;
    const reviewCount = all.filter((q) => q.status === "In Review").length;
    const completedCount = all.filter((q) => q.status === "Completed").length;
    const rate = all.length > 0 ? Math.round((completedCount / all.length) * 100) : 0;

    if (statTotal) statTotal.textContent = String(all.length);
    if (statActive) statActive.textContent = String(newCount);
    if (statReview) statReview.textContent = String(reviewCount);
    if (statCompleted) statCompleted.textContent = String(completedCount);
    if (statProgressBar) statProgressBar.style.width = `${rate}%`;
    if (statCompletionRate) statCompletionRate.textContent = `${rate}% resolved`;

    const query = searchQuery.trim().toLowerCase();
    const filtered = all.filter((q) => {
      const status = q.status || "New";
      const matchesStatus = activeStatus === "all" || status === activeStatus;
      const matchesQuery =
        !query ||
        (q.track || "").toLowerCase().includes(query) ||
        (q.note || "").toLowerCase().includes(query) ||
        (q.modes || []).join(" ").toLowerCase().includes(query);
      return matchesStatus && matchesQuery;
    });

    if (!listEl) return;

    if (filtered.length === 0) {
      listEl.className = "space-y-4";
      listEl.innerHTML = `
        <div class="rounded-2xl border border-dashed border-[#65A30D]/40 bg-[#F4FAF0]/60 p-6 text-center sm:rounded-3xl sm:p-12">
          <div class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#65A30D]/30 bg-white text-[#15803D] shadow-sm">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48 2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48 2.83-2.83" />
            </svg>
          </div>
          <p class="font-display mb-2 text-xl font-bold text-[#0F172A] sm:text-2xl">
            ${all.length === 0 ? "No quests submitted yet" : "No matching quests"}
          </p>
          <p class="mx-auto mb-6 max-w-md text-sm text-[#475569]">
            ${
              all.length === 0
                ? "Head to the Collaboration Quest builder on your portfolio and submit your first idea spark."
                : "Try clearing your search or switching status filters."
            }
          </p>
          <a href="../#connect" class="gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold text-white">
            Create a Quest →
          </a>
        </div>
      `;
      return;
    }

    if (activeView === "board") {
      const columns = ["New", "In Review", "Completed"];
      listEl.className = "grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3";
      listEl.innerHTML = columns
        .map((col) => {
          const colItems = filtered.filter((q) => (q.status || "New") === col);
          const meta = getStatusMeta(col);
          return `
            <section class="flex min-w-0 flex-col rounded-2xl border border-[#0F172A]/[0.08] bg-[#F4FAF0]/50 p-3 sm:rounded-3xl sm:p-4">
              <div class="mb-4 flex items-center justify-between px-1">
                <div class="flex items-center gap-2">
                  <span class="h-2.5 w-2.5 rounded-full ${meta.dot}"></span>
                  <h2 class="font-display text-sm font-bold text-[#0F172A]">${col}</h2>
                </div>
                <span class="rounded-full border border-[#0F172A]/10 bg-white px-2.5 py-0.5 font-mono-tech text-[11px] font-semibold text-[#475569]">
                  ${colItems.length}
                </span>
              </div>
              <div class="space-y-3">
                ${
                  colItems.length > 0
                    ? colItems.map((q) => renderQuestCard(q, true)).join("")
                    : `<p class="rounded-2xl border border-dashed border-[#0F172A]/10 bg-white/60 p-6 text-center font-mono-tech text-xs text-[#64748B]">Empty column</p>`
                }
              </div>
            </section>
          `;
        })
        .join("");
    } else {
      listEl.className = "space-y-4";
      listEl.innerHTML = filtered.map((q) => renderQuestCard(q, false)).join("");
    }

    listEl.querySelectorAll("[data-quest-status-select]").forEach((sel) => {
      sel.addEventListener("change", () => {
        const id = sel.getAttribute("data-quest-status-select");
        const nextStatus = sel.value;
        const updated = loadQuests().map((item) =>
          item.id === id ? { ...item, status: nextStatus } : item
        );
        saveQuests(updated);
        render();
      });
    });

    listEl.querySelectorAll("[data-quest-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-quest-copy");
        const quest = loadQuests().find((item) => item.id === id);
        if (!quest) return;
        const text = `[${quest.track}] (${(quest.modes || []).join(", ")})\n${quest.note || ""}`;
        try {
          await navigator.clipboard.writeText(text);
          const original = btn.textContent;
          btn.textContent = "Copied!";
          setTimeout(() => {
            btn.textContent = original;
          }, 1400);
        } catch {
          // Clipboard permission unavailable
        }
      });
    });

    listEl.querySelectorAll("[data-quest-delete]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-quest-delete");
        const updated = loadQuests().filter((item) => item.id !== id);
        saveQuests(updated);
        render();
      });
    });
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStatus = btn.getAttribute("data-quest-status-filter") || "all";
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute("aria-pressed", String(active));
        b.classList.toggle("bg-[#ECFCCB]", active);
        b.classList.toggle("border-[#65A30D]/60", active);
        b.classList.toggle("font-semibold", active);
        b.classList.toggle("text-[#3F6212]", active);
        b.classList.toggle("text-[#475569]", !active);
      });
      render();
    });
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeView = btn.getAttribute("data-quest-view") || "list";
      viewBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute("aria-pressed", String(active));
        b.classList.toggle("bg-white", active);
        b.classList.toggle("font-semibold", active);
        b.classList.toggle("text-[#15803D]", active);
        b.classList.toggle("shadow-sm", active);
        b.classList.toggle("text-[#475569]", !active);
      });
      render();
    });
  });

  searchInput?.addEventListener("input", () => {
    searchQuery = searchInput.value;
    render();
  });

  exportBtn?.addEventListener("click", () => {
    const data = JSON.stringify(loadQuests(), null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "collaboration-quests.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  clearBtn?.addEventListener("click", () => {
    if (loadQuests().length === 0) return;
    if (!clearConfirmArmed) {
      clearConfirmArmed = true;
      clearBtn.textContent = "Confirm Clear?";
      setTimeout(() => {
        clearConfirmArmed = false;
        clearBtn.textContent = "Clear All";
      }, 3000);
      return;
    }
    clearConfirmArmed = false;
    clearBtn.textContent = "Clear All";
    localStorage.removeItem(STORAGE_KEY);
    render();
  });

  togglePassBtn?.addEventListener("click", () => {
    if (!loginPass) return;
    const showing = loginPass.type === "text";
    loginPass.type = showing ? "password" : "text";
    togglePassBtn.textContent = showing ? "SHOW" : "HIDE";
    togglePassBtn.setAttribute("aria-label", showing ? "Show passcode" : "Hide passcode");
  });

  logoutBtn?.addEventListener("click", () => {
    sessionStorage.removeItem(AUTH_SESSION_KEY);
    setUnlockedUI(false);
    if (loginPass) loginPass.value = "";
  });

  loginForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const enteredUser = (loginUser?.value || "").trim();
    const enteredPass = loginPass?.value || "";
    const hash = await sha256Hex(enteredPass);

    if (enteredUser === ALLOWED_USER && hash === PASS_HASH_HEX) {
      sessionStorage.setItem(AUTH_SESSION_KEY, "1");
      loginError?.classList.add("hidden");
      setUnlockedUI(true);
      render();
    } else if (loginError) {
      loginError.textContent = "Invalid username or passcode.";
      loginError.classList.remove("hidden");
    }
  });

  if (sessionStorage.getItem(AUTH_SESSION_KEY) === "1") {
    setUnlockedUI(true);
    render();
  } else {
    setUnlockedUI(false);
  }
})();
