// Renders the projects and skills from data.js, then wires up the
// scroll animations and the section dots.

(() => {
  const { projects, skills, icons } = window.PORTFOLIO;
  const root = document.documentElement;


  // ---- Rendering helpers -------------------------------------------------

  function iconFor(name) {
    const entry = icons[name];
    if (!entry) return "";
    const colour = entry.mono ? "mono-icon" : "colored";
    return `<i class="devicon-${entry.icon} ${colour}" aria-hidden="true"></i>`;
  }

  function renderTags(names) {
    const tags = names.map((name) => `<span class="tag">${iconFor(name)}${name}</span>`);
    return `<div class="tags">${tags.join("")}</div>`;
  }

  function renderStats(stats) {
    const items = stats.map(
      (s) => `<div class="stat"><strong>${s.value}</strong><span>${s.label}</span></div>`
    );
    return `<div class="stats">${items.join("")}</div>`;
  }

  function renderChart(chart) {
    if (!chart) return "";
    const max = Math.max(...chart.rows.map((r) => r.value));
    const rows = chart.rows.map((row, i) => {
      const best = i === 0 ? " is-best" : "";
      const width = ((row.value / max) * 100).toFixed(1);
      return `
        <span class="chart-label${best}">${row.label}</span>
        <i class="chart-bar${best}" style="width:${width}%"></i>
        <em class="chart-value${best}">${row.value.toFixed(1)}</em>`;
    });
    return `<div class="chart"><p class="chart-title">${chart.title}</p>${rows.join("")}</div>`;
  }

  function renderLinks(links) {
    const buttons = links.map(
      (l) => `<a class="btn" href="${l.url}"><i class="devicon-github-original"></i>${l.label} ↗</a>`
    );
    return `<div class="project-links">${buttons.join("")}</div>`;
  }

  function renderProject(p) {
    return `
      <article class="project-card${p.featured ? " project-card--featured" : ""}">
        <div>
          ${p.featured ? `<p class="featured-badge">★ Flagship project</p>` : ""}
          <p class="project-kind">${p.kind}</p>
          <h3>${p.title}</h3>
          <p class="project-desc">${p.description}</p>
          <ul class="project-points">${p.points.map((pt) => `<li>${pt}</li>`).join("")}</ul>
        </div>
        <div class="project-side">
          ${renderStats(p.stats)}
          ${renderTags(p.tech)}
          ${renderChart(p.chart)}
          ${p.note ? `<p class="nda-note">${p.note}</p>` : ""}
          ${renderLinks(p.links)}
        </div>
      </article>`;
  }

  function renderSkill(s) {
    return `<div class="skill-card"><h3>${s.group}</h3>${renderTags(s.items)}</div>`;
  }

  // The featured project always comes first, whatever its place in data.js
  const ordered = [...projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  document.getElementById("project-list").innerHTML = ordered.map(renderProject).join("");
  document.getElementById("skill-grid").innerHTML = skills.map(renderSkill).join("");


  // ---- Build-in animation for items as they scroll into view -------------
  // Items reset once they are fully off screen, so they build in again
  // every time you come back to them.

  root.classList.add("js");

  function markChildren(selector, stagger) {
    document.querySelectorAll(selector).forEach((parent) => {
      [...parent.children].forEach((child, i) => {
        child.classList.add("reveal");
        child.style.setProperty("--delay", `${(i * stagger).toFixed(2)}s`);
      });
    });
  }

  markChildren(".project-points", 0.06);
  markChildren(".tags", 0.03);
  markChildren(".stats", 0.1);
  markChildren(".skill-grid", 0.07);
  markChildren(".timeline", 0.12);

  const revealObserver = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.target.classList.toggle("is-visible", e.isIntersecting)),
    { threshold: 0 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));


  // ---- Section dots ------------------------------------------------------

  const sections = ["top", "projects", "skills", "contact"].map((id) => document.getElementById(id));
  const dots = [...document.querySelectorAll(".section-dots a")];
  let frameRequested = false;

  function updateActiveDot() {
    frameRequested = false;
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= innerHeight * 0.45) current = i;
    });
    const atBottom = innerHeight + scrollY >= root.scrollHeight - 4;
    if (atBottom) current = sections.length - 1;
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === current));
  }

  function requestUpdate() {
    if (!frameRequested) {
      frameRequested = true;
      requestAnimationFrame(updateActiveDot);
    }
  }

  addEventListener("scroll", requestUpdate, { passive: true });
  addEventListener("resize", requestUpdate);
  updateActiveDot();
})();
