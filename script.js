// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Scroll progress bar & sticky header state
const scrollBar = document.getElementById("scroll-bar");
const siteHeader = document.getElementById("site-header");

function onScroll() {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
  if (scrollBar) scrollBar.style.transform = `scaleX(${progress})`;
  if (siteHeader) siteHeader.classList.toggle("is-scrolled", window.scrollY > 16);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile navigation drawer
const navToggle = document.getElementById("nav-toggle");
const mobileMenu = document.getElementById("mobile-menu");

if (navToggle && mobileMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isOpen));
    mobileMenu.hidden = isOpen;
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      mobileMenu.hidden = true;
    });
  });
}

// Active nav link highlight on scroll
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-link");
if ("IntersectionObserver" in window && sections.length) {
  const navIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((l) => {
            l.classList.toggle("is-active", l.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );
  sections.forEach((sec) => navIO.observe(sec));
}

// Split-letter masked reveal headings (inspired by ashdevs.com .wedo-letter)
document.querySelectorAll(".split-letters").forEach((heading) => {
  const text = heading.textContent.trim();
  heading.setAttribute("aria-label", text);
  heading.textContent = "";
  let idx = 0;

  text.split("").forEach((char) => {
    if (char === " ") {
      heading.appendChild(document.createTextNode(" "));
      return;
    }
    const wrap = document.createElement("span");
    wrap.className = "letter-wrap";
    wrap.setAttribute("aria-hidden", "true");

    const inner = document.createElement("span");
    inner.className = "letter-inner";
    inner.style.setProperty("--i", idx++);
    inner.textContent = char;

    wrap.appendChild(inner);
    heading.appendChild(wrap);
  });
});

// Scroll reveal observer for .reveal, .split-letters, and .start-project
const revealTargets = document.querySelectorAll(".reveal, .split-letters, .start-project");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add(e.target.classList.contains("reveal") ? "in" : "is-in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  revealTargets.forEach((el) => io.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("in", "is-in"));
}

// Interactive Capabilities Accordion (inspired by ashdevs.com .hww)
const hwwRows = document.querySelectorAll("[data-hww-row]");
hwwRows.forEach((row) => {
  const trigger = row.querySelector(".hww-trigger");
  if (!trigger) return;

  trigger.addEventListener("click", () => {
    const currentlyOpen = row.classList.contains("is-open");
    hwwRows.forEach((r) => {
      r.classList.remove("is-open");
      const btn = r.querySelector(".hww-trigger");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });

    if (!currentlyOpen) {
      row.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
    }
  });
});

// Project category filtering
const filterPills = document.querySelectorAll(".filter-pill");
const fztGrid = document.querySelector(".fzt-grid");
const projectTiles = document.querySelectorAll(".fzt-tile");
const projectCounter = document.getElementById("project-counter");

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const filter = pill.getAttribute("data-filter");
    filterPills.forEach((p) => {
      const active = p === pill;
      p.classList.toggle("is-active", active);
      p.setAttribute("aria-selected", String(active));
    });

    if (fztGrid) fztGrid.classList.toggle("is-filtered", filter !== "all");

    let visibleCount = 0;
    projectTiles.forEach((tile) => {
      const match = filter === "all" || tile.getAttribute("data-category") === filter;
      tile.classList.toggle("is-hidden", !match);
      if (match) visibleCount++;
    });

    if (projectCounter) {
      projectCounter.textContent = `Showing ${visibleCount} of ${projectTiles.length} projects`;
    }
  });
});

// Project Architecture Modal
const PROJECT_DATA = {
  flutter: {
    eyebrow: "01 / MOBILE DEVELOPMENT",
    title: "Flutter Mobile Application",
    stack: "Flutter · Dart · REST API",
    desc: "Developed a cross-platform mobile application using Flutter and Dart with clean state separation, structured API handling, and responsive mobile layouts.",
    points: [
      "Integrated external REST APIs with structured model serialization and error states.",
      "Implemented full CRUD (Create, Read, Update, Delete) operations.",
      "Added local caching and paginated list loading for smoother offline/low-network performance."
    ]
  },
  react: {
    eyebrow: "02 / WEB DEVELOPMENT",
    title: "React.js Web Application",
    stack: "React.js · JavaScript (ES6+)",
    desc: "Built an interactive single-page web application using React.js and modern JavaScript, emphasizing clean component composition and maintainability.",
    points: [
      "Engineered modular, component-based UI architecture.",
      "Created reusable UI components for consistent styling and rapid feature iteration.",
      "Managed interactive UI state and responsive viewports cleanly."
    ]
  },
  frontend: {
    eyebrow: "03 / FRONTEND DEVELOPMENT",
    title: "HTML, CSS & JavaScript Project",
    stack: "HTML5 · CSS3 · Vanilla JavaScript",
    desc: "Designed and developed a responsive website from scratch using semantic HTML, structured CSS layout systems, and vanilla JavaScript interactivity.",
    points: [
      "Crafted semantic, accessible HTML5 document structure.",
      "Styled responsive grids, typography hierarchy, and smooth interactive transitions.",
      "Implemented lightweight vanilla JavaScript features with zero external dependencies."
    ]
  }
};

const modal = document.getElementById("project-modal");
const modalClose = document.getElementById("modal-close");

function closeModal() {
  if (modal) modal.hidden = true;
}

document.querySelectorAll("[data-open-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.getAttribute("data-open-modal");
    const data = PROJECT_DATA[key];
    if (!data || !modal) return;

    document.getElementById("modal-eyebrow").textContent = data.eyebrow;
    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-stack").textContent = data.stack;
    document.getElementById("modal-desc").textContent = data.desc;

    const list = document.getElementById("modal-points");
    list.innerHTML = "";
    data.points.forEach((pt) => {
      const li = document.createElement("li");
      li.textContent = pt;
      list.appendChild(li);
    });

    modal.hidden = false;
    if (modalClose) modalClose.focus();
  });
});

if (modalClose) modalClose.addEventListener("click", closeModal);
if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  modal.querySelector(".modal-discuss")?.addEventListener("click", closeModal);
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && !modal.hidden) closeModal();
});

// Copy email helper
const formFeedback = document.getElementById("form-feedback");
const copyEmailBtn = document.getElementById("copy-email-btn");

if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("nasrullahtamim@gmail.com");
      formFeedback.textContent = "Copied nasrullahtamim@gmail.com to clipboard!";
    } catch {
      formFeedback.textContent = "Email: nasrullahtamim@gmail.com";
    }
  });
}

// A short, tapered stroke follows one pointer and settles at rest.
(() => {
  const enabled = matchMedia('(prefers-reduced-motion: no-preference)');
  const ns = 'http://www.w3.org/2000/svg';
  const trail = document.createElementNS(ns, 'svg');
  trail.setAttribute('aria-hidden', 'true');
  trail.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1300;fill:none;stroke-linecap:round;opacity:.85';
  const points = Array.from({length: 16}, (_, i) => {
    const line = document.createElementNS(ns, 'path');
    const strength = 1 - i / 16;
    line.setAttribute('stroke-width', 0.4 + 2.3 * strength);
    line.setAttribute('stroke-opacity', strength);
    trail.append(line);
    return {x:0, y:0, line};
  });
  let x, y, frame = 0, lastTime = 0;
  function clear() {
    cancelAnimationFrame(frame);
    frame = lastTime = 0;
    trail.remove();
  }
  function draw(time) {
    const dt = lastTime ? time - lastTime : 16;
    lastTime = time;
    const follow = 1 - Math.exp(-Math.min(40, dt) / 17);
    let px = x, py = y, length = 0;
    for (const point of points) {
      point.x += (px - point.x) * follow;
      point.y += (py - point.y) * follow;
      length += Math.hypot(px - point.x, py - point.y);
      point.line.setAttribute('d', 'M' + px + ' ' + py + 'L' + point.x + ' ' + point.y);
      px = point.x;
      py = point.y;
    }
    if (length < 0.8) return clear();
    trail.style.opacity = Math.min(.85, length / 28);
    frame = requestAnimationFrame(draw);
  }
  function move(event) {
    if (!enabled.matches) return;
    const nextX = event.clientX, nextY = event.clientY;
    if (x == null || Math.hypot(nextX - x, nextY - y) > 220) {
      clear();
      x = nextX;
      y = nextY;
      return;
    }
    if (!frame) {
      for (const point of points) {
        point.x = x;
        point.y = y;
        point.line.removeAttribute('d');
      }
      document.body.append(trail);
      frame = requestAnimationFrame(draw);
    }
    trail.setAttribute('stroke', document.documentElement.dataset.theme === 'light' ? '#007d71' : '#58dbc1');
    x = nextX;
    y = nextY;
  }
  function reset() {
    clear();
    x = y = undefined;
  }
  let touching = false;
  function pointerMove(event) {
    if (touching || (event.pointerType === 'touch' && 'TouchEvent' in window)) return;
    move(event);
  }
  // Passive touch events continue after native scrolling cancels pointer events.
  function touchStart(event) {
    reset();
    touching = true;
    if (!enabled.matches || event.touches.length !== 1) return;
    move(event.touches[0]);
    const ring = document.createElement('span');
    if (!ring.animate) return;
    ring.setAttribute('aria-hidden', 'true');
    ring.style.cssText = 'position:fixed;pointer-events:none;z-index:1300;width:32px;height:32px;border:2px solid;border-radius:50%;';
    ring.style.left = (x - 16) + 'px';
    ring.style.top = (y - 16) + 'px';
    ring.style.color = document.documentElement.dataset.theme === 'light' ? '#007d71' : '#58dbc1';
    document.body.append(ring);
    const pulse = ring.animate([{transform:'scale(.55)',opacity:.9},{transform:'scale(1.65)',opacity:0}], {duration:350,easing:'ease-out'});
    pulse.onfinish = pulse.oncancel = () => ring.remove();
  }
  function touchEnd(event) {
    touching = event.touches.length > 0;
    if (touching || event.type === 'touchcancel') reset();
  }
  window.addEventListener('touchstart', touchStart, {passive:true});
  window.addEventListener('touchmove', event => {
    if (event.touches.length === 1) move(event.touches[0]);
  }, {passive:true});
  window.addEventListener('touchend', touchEnd, {passive:true});
  window.addEventListener('touchcancel', touchEnd, {passive:true});
  window.addEventListener('pointermove', pointerMove, {passive:true});
  document.documentElement.addEventListener('pointerleave', event => {
    if (!touching && event.pointerType !== 'touch') reset();
  });
  window.addEventListener('blur', () => { touching = false; reset(); });
  document.addEventListener('visibilitychange', reset);
  enabled.addEventListener('change', reset);
})();

// Let visitors review and send in their own email app.
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  const message = contactForm.elements.namedItem('message');
  message.addEventListener('input', () => message.setCustomValidity(''));
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(contactForm);
    const field = key => data.get(key).trim();
    if (!field('message')) {
      message.setCustomValidity('Please enter a message.');
      message.reportValidity();
      return;
    }
    const body = [field('message'), '', 'Name: ' + field('name'), 'Email: ' + field('email')].join('\r\n');
    const draft = contactForm.action + '?subject=' + encodeURIComponent(field('subject')) + '&body=' + encodeURIComponent(body);
    document.getElementById('draft-status').textContent = 'If no draft opens, email nasrullahtamim@gmail.com directly. Your message is still here.';
    window.location.href = draft;
  });
}

// Let tall cards scroll fully into view before pinning them.
if (fztGrid && 'ResizeObserver' in window) {
  const cardSizes = new ResizeObserver(entries => {
    for (const {target} of entries) {
      if (target.offsetHeight) target.style.setProperty('--card-height', target.offsetHeight + 'px');
    }
  });
  document.querySelectorAll('.fzt-tile, .education-stack > *').forEach(tile => cardSizes.observe(tile));
  fztGrid.addEventListener('focusin', event => {
    if (!event.target.matches(':focus-visible')) return;
    const tile = event.target.closest('.fzt-tile');
    if (tile) tile.scrollIntoView({block:'start', behavior:'instant'});
  });
}

// Measure the untransformed grid so swiping back reverses the same paths.
(() => {
  const grid = document.querySelector('.toolkit');
  if (!grid) return;
  const cards = Array.from(grid.children);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const angles = [-9, 7, -5, 10, -2];
  let paths = [], pending = false, previous = -1;

  function measure() {
    previous = -1;
    const centerX = grid.clientWidth / 2;
    const centerY = cards[0].offsetHeight / 2 + 24;
    paths = cards.map((card, i) => ({
      x: centerX - card.offsetLeft - card.offsetWidth / 2,
      y: centerY - card.offsetTop - card.offsetHeight / 2,
      scale: Math.min(0.94, (grid.clientWidth > 720 ? 510 : grid.clientWidth * 0.88) / card.offsetWidth),
      angle: angles[i] || 0
    }));
    schedule();
  }

  function draw() {
    pending = false;
    const top = grid.getBoundingClientRect().top;
    const progress = reduced.matches ? 1 : Math.max(0, Math.min(1, (0.78 - top / innerHeight) / 0.55));
    if (progress === previous) return;
    previous = progress;
    grid.classList.toggle('is-spreading', progress > 0 && progress < 1);
    cards.forEach((card, i) => {
      if (progress === 1) {
        card.style.removeProperty('transform');
        return;
      }
      const {x,y,scale,angle} = paths[i];
      const step = Math.max(0, Math.min(1, (progress - i * 0.035) / 0.86));
      const remaining = 1 - step * step * (3 - 2 * step);
      card.style.transform = 'translate(' + x * remaining + 'px,' + y * remaining + 'px) rotate(' +
        angle * remaining + 'deg) scale(' + (1 - (1 - scale) * remaining) + ')';
    });
  }

  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(draw);
  }
  measure();
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', measure);
  reduced.addEventListener('change', schedule);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(measure);
    [grid, ...cards, document.body].forEach(element => observer.observe(element));
  }
})();
