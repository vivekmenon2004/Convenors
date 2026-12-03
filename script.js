/* ==========================================================================
   CONFERENCE CONFIGURATION & DATA (EDIT HERE ONLY)
   ========================================================================== */

/**
 * 1. CONFERENCE DATE (ISO 8601 format: "YYYY-MM-DDTHH:MM:SS+05:30")
 * REPLACE ME: Update this single variable when the conference date is finalised.
 */
const CONFERENCE_DATE = "2027-02-18T09:00:00+05:30";

/**
 * 2. KEY PEOPLE / RESOURCE PERSONS DATA
 * REPLACE ME: Edit, add, or remove entries in each category below.
 * - Leave `photo: ""` to show the built-in placeholder avatar,
 *   or provide an image path/URL (e.g., "images/person.jpg").
 */
const COMMITTEE_DATA = {
  chiefPatron: {
    title: "Chief Patron",
    featured: true,
    members: [
      {
        name: "Name Placeholder – Chief Patron",
        designation: "Manager / Chief Patron Designation Placeholder",
        institution: "Marian College Kuttikkanam (Autonomous)",
        photo: "" // REPLACE ME: e.g. "assets/images/chief-patron.jpg"
      }
    ]
  },
  patron: {
    title: "Patron",
    featured: true,
    members: [
      {
        name: "Name Placeholder – Patron",
        designation: "Principal / Patron Designation Placeholder",
        institution: "Marian College Kuttikkanam (Autonomous)",
        photo: "" // REPLACE ME
      }
    ]
  },
  advisors: {
    title: "Board of Advisors",
    featured: false,
    members: [
      {
        name: "Name Placeholder – Advisor 1",
        designation: "Professor & Dean (Placeholder)",
        institution: "Partner University / Institute",
        photo: "" // REPLACE ME
      },
      {
        name: "Name Placeholder – Advisor 2",
        designation: "Senior AI Scientist (Placeholder)",
        institution: "National Research Lab",
        photo: "" // REPLACE ME
      },
      {
        name: "Name Placeholder – Advisor 3",
        designation: "Director of Academics (Placeholder)",
        institution: "Marian College Kuttikkanam (Autonomous)",
        photo: "" // REPLACE ME
      },
      {
        name: "Name Placeholder – Advisor 4",
        designation: "Industry Advisory Lead (Placeholder)",
        institution: "Technology Partner Organisation",
        photo: "" // REPLACE ME
      }
    ]
  },
  convenors: {
    title: "Convenors",
    featured: true,
    members: [
      {
        name: "Name Placeholder – Convenor 1",
        designation: "Head & Associate Professor (Placeholder)",
        institution: "PG Department of Computer Applications, Marian College",
        photo: "" // REPLACE ME
      },
      {
        name: "Name Placeholder – Convenor 2",
        designation: "Assistant Professor & Conference Convenor (Placeholder)",
        institution: "PG Department of Computer Applications, Marian College",
        photo: "" // REPLACE ME
      }
    ]
  },
  organisingCommittee: {
    title: "Organising Committee",
    featured: false,
    members: [
      {
        name: "Name Placeholder – Member 1",
        designation: "Faculty Coordinator (Placeholder)",
        institution: "PG Dept. of Computer Applications",
        photo: "" // REPLACE ME
      },
      {
        name: "Name Placeholder – Member 2",
        designation: "Technical Chair (Placeholder)",
        institution: "PG Dept. of Computer Applications",
        photo: "" // REPLACE ME
      },
      {
        name: "Name Placeholder – Member 3",
        designation: "Publication Chair (Placeholder)",
        institution: "PG Dept. of Computer Applications",
        photo: "" // REPLACE ME
      },
      {
        name: "Name Placeholder – Member 4",
        designation: "Registration & Hospitality (Placeholder)",
        institution: "PG Dept. of Computer Applications",
        photo: "" // REPLACE ME
      }
    ]
  }
};

/**
 * 3. KEYNOTE SPEAKERS / INVITED TALKS DATA
 * REPLACE ME: Update with confirmed keynote speakers and invited talks.
 */
const SPEAKERS_DATA = [
  {
    name: "Dr. Name Placeholder – Keynote 1",
    designation: "Chief AI Architect (Placeholder)",
    institution: "Global AI Research Institute",
    photo: "" // REPLACE ME
  },
  {
    name: "Prof. Name Placeholder – Keynote 2",
    designation: "Professor of Machine Learning (Placeholder)",
    institution: "Institute of Technology",
    photo: "" // REPLACE ME
  },
  {
    name: "Dr. Name Placeholder – Invited Talk 1",
    designation: "Lead Ethics Researcher (Placeholder)",
    institution: "Responsible AI Consortium",
    photo: "" // REPLACE ME
  },
  {
    name: "Name Placeholder – Invited Talk 2",
    designation: "VP of Applied AI (Placeholder)",
    institution: "Enterprise Innovation Labs",
    photo: "" // REPLACE ME
  }
];

/* ==========================================================================
   RENDERING HELPERS
   ========================================================================== */

const PLACEHOLDER_AVATAR_SVG = `
  <svg class="person-card__placeholder-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v3h20v-3c0-3.33-6.67-5-10-5z"/>
  </svg>
`;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function createPersonCard(person) {
  const safeName = escapeHtml(person.name);
  const safeRole = escapeHtml(person.designation);
  const safeOrg = escapeHtml(person.institution);
  const hasPhoto = Boolean(person.photo && person.photo.trim() !== "");

  const avatarMarkup = hasPhoto
    ? `<img src="${escapeHtml(person.photo)}" alt="${safeName}" loading="lazy" onerror="this.parentElement.innerHTML = PLACEHOLDER_AVATAR_SVG;">`
    : PLACEHOLDER_AVATAR_SVG;

  return `
    <article class="card person-card">
      <div class="person-card__avatar">
        ${avatarMarkup}
      </div>
      <h4 class="person-card__name">${safeName}</h4>
      <p class="person-card__role">${safeRole}</p>
      <p class="person-card__org">${safeOrg}</p>
    </article>
  `;
}

function renderCommittee(filterKey = "all") {
  const container = document.getElementById("committee-container");
  if (!container) return;

  const entries = Object.entries(COMMITTEE_DATA).filter(([key]) =>
    filterKey === "all" ? true : key === filterKey
  );

  container.innerHTML = entries
    .map(([, group]) => {
      const gridClass = group.featured
        ? "people-grid people-grid--featured"
        : "people-grid people-grid--4";

      return `
        <div class="committee-group">
          <h3 class="committee-group__title">${escapeHtml(group.title)}</h3>
          <div class="${gridClass}">
            ${group.members.map(createPersonCard).join("")}
          </div>
        </div>
      `;
    })
    .join("");
}

function renderSpeakers() {
  const container = document.getElementById("speakers-container");
  if (!container) return;
  container.innerHTML = SPEAKERS_DATA.map(createPersonCard).join("");
}

/* ==========================================================================
   COUNTDOWN TIMER
   ========================================================================== */

function initCountdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-minutes");
  const secsEl = document.getElementById("cd-seconds");
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetTime = new Date(CONFERENCE_DATE).getTime();

  function update() {
    const now = Date.now();
    const diff = targetTime - now;

    if (Number.isNaN(targetTime) || diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
    secsEl.textContent = String(secs).padStart(2, "0");
  }

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   NAVBAR: STICKY SHRINK, MOBILE MENU, ACTIVE SECTION HIGHLIGHTING
   ========================================================================== */

function initNavigation() {
  const header = document.getElementById("site-header");
  const toggleBtn = document.getElementById("nav-toggle");
  const nav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".navbar__link"));

  // Shrink navbar on scroll
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 36);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile drawer toggle
  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active link highlighting on scroll
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === activeId);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* ==========================================================================
   INTERACTIVE TABS (COMMITTEE FILTER & SCHEDULE DAYS)
   ========================================================================== */

function initTabs() {
  // Committee filter tabs
  const filterTabs = document.querySelectorAll("[data-committee-filter]");
  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderCommittee(tab.dataset.committeeFilter);
    });
  });

  // Schedule Day 1 / Day 2 tabs
  const scheduleTabs = document.querySelectorAll(".schedule-tab");
  const schedulePanels = document.querySelectorAll(".schedule-panel");

  scheduleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = `panel-${tab.dataset.day}`;
      scheduleTabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      schedulePanels.forEach((panel) => {
        const isMatch = panel.id === targetId;
        panel.classList.toggle("is-active", isMatch);
        panel.hidden = !isMatch;
      });
    });
  });
}

/* ==========================================================================
   SCROLL REVEAL ANIMATION
   ========================================================================== */

function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   HERO NEURAL-NETWORK BACKGROUND PATTERN (MARIAN COLOURS)
   ========================================================================== */

function initNeuralCanvas() {
  const canvas = document.getElementById("neural-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let nodes = [];

  function resize() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
    const count = Math.min(48, Math.max(18, Math.floor((width * height) / 22000)));
    nodes = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: idx % 5 === 0 ? 3 : 2,
      accent: idx % 5 === 0
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (!reduceMotion) {
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;
      }

      // Draw edges
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145) {
          const alpha = (1 - dist / 145) * 0.28;
          ctx.strokeStyle = a.accent || b.accent
            ? `rgba(155, 3, 2, ${alpha * 1.35})`
            : `rgba(255, 255, 255, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Draw node
      ctx.fillStyle = a.accent ? "rgba(218, 52, 51, 0.85)" : "rgba(255, 255, 255, 0.65)";
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!reduceMotion) {
      requestAnimationFrame(draw);
    }
  }

  window.addEventListener("resize", () => {
    resize();
    if (reduceMotion) draw();
  });

  resize();
  draw();
}

/* ==========================================================================
   INITIALISE APP
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  renderCommittee("all");
  renderSpeakers();
  initCountdown();
  initNavigation();
  initTabs();
  initScrollReveal();
  initNeuralCanvas();
});
