// ============================================================
//  DevSheets — App Logic
// ============================================================

let activeFilter = "all";

// ── Render all sheets ──────────────────────────────────────
function renderSheets(sheets, query = "") {
  const container = document.getElementById("sheetsContainer");
  container.innerHTML = "";

  const filtered = sheets.filter(s =>
    activeFilter === "all" || s.lang === activeFilter
  );

  if (filtered.length === 0) {
    container.innerHTML = `<div class="no-results"><p>¯\\_(ツ)_/¯</p><p>No sheets match that filter.</p></div>`;
    return;
  }

  filtered.forEach(sheet => {
    const card = buildCard(sheet, query);
    container.appendChild(card);
  });
}

// ── Build a single card ──────────────────────────────────
function buildCard(sheet, query) {
  const card = document.createElement("div");
  card.className = "sheet-card";
  card.dataset.lang = sheet.lang;

  // Header
  const header = document.createElement("div");
  header.className = "card-header";
  header.innerHTML = `
    <div class="lang-icon" style="background:${sheet.iconBg};color:${sheet.accentColor};font-family:var(--mono);font-size:0.85rem;font-weight:700;">${sheet.icon}</div>
    <div class="card-title" style="color:${sheet.accentColor}">${sheet.title}</div>
    <span class="card-version">${sheet.version}</span>
    <a class="card-docs-link" href="${sheet.docsUrl}" target="_blank" rel="noopener">Docs ↗</a>
  `;
  card.appendChild(header);

  const body = document.createElement("div");
  body.className = "card-body";

  // Sections
  sheet.sections.forEach((sec, idx) => {
    const section = document.createElement("div");
    section.className = "section" + (idx === 0 ? " open" : "");

    const secHeader = document.createElement("div");
    secHeader.className = "section-header";
    secHeader.innerHTML = `
      <span class="section-tag ${sec.tagClass}">${sec.tag}</span>
      <span class="section-title">${sec.title}</span>
      <span class="section-toggle">▶</span>
    `;
    secHeader.addEventListener("click", () => section.classList.toggle("open"));
    section.appendChild(secHeader);

    const secBody = document.createElement("div");
    secBody.className = "section-body";
    secBody.innerHTML = buildSectionContent(sec, query);
    section.appendChild(secBody);
    body.appendChild(section);
  });

  card.appendChild(body);

  // Hide card if search matches nothing in it
  if (query && !cardMatchesQuery(sheet, query)) {
    card.classList.add("hidden");
  }

  return card;
}

// ── Build section content by type ────────────────────────
function buildSectionContent(sec, query) {
  switch (sec.type) {
    case "precedence": return buildPrecedenceTable(sec.rows, query);
    case "table":      return buildCodeTable(sec.rows, query);
    case "gotchas":    return buildGotchas(sec.items, query);
    default:           return "";
  }
}

function hl(text, query) {
  if (!query) return text;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return text.replace(new RegExp(`(${escaped})`, "gi"), '<mark class="highlight">$1</mark>');
}

function buildPrecedenceTable(rows, query) {
  const rowsHtml = rows.map(r => `
    <tr>
      <td class="prec-level">${r.level}</td>
      <td class="prec-ops">${hl(r.ops, query)}</td>
      <td class="prec-assoc">${r.assoc}</td>
      <td class="prec-desc">${hl(r.desc, query)}</td>
    </tr>
  `).join("");

  return `
    <table class="prec-table">
      <thead><tr>
        <th>#</th><th>Operators</th><th>Assoc</th><th>Description</th>
      </tr></thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  `;
}

function buildCodeTable(rows, query) {
  const rowsHtml = rows.map(r => `
    <tr>
      <td class="col-code">${hl(r.code, query)}</td>
      <td class="col-desc">${hl(r.desc, query)}</td>
      <td class="col-link">${r.link ? `<a href="${r.link}" target="_blank" rel="noopener">docs ↗</a>` : ""}</td>
    </tr>
  `).join("");

  return `<table class="code-table"><tbody>${rowsHtml}</tbody></table>`;
}

function buildGotchas(items, query) {
  const itemsHtml = items.map(item => `
    <li class="gotcha-item">
      <span class="gotcha-icon">⚠</span>
      <span class="gotcha-text">
        ${hl(item.text, query)}
        ${item.code ? `<br/><code class="gotcha-code">${hl(item.code, query)}</code>` : ""}
      </span>
    </li>
  `).join("");

  return `<ul class="gotcha-list">${itemsHtml}</ul>`;
}

// ── Search matching helper ───────────────────────────────
function cardMatchesQuery(sheet, query) {
  const q = query.toLowerCase();
  if (sheet.title.toLowerCase().includes(q)) return true;

  for (const sec of sheet.sections) {
    if (sec.title.toLowerCase().includes(q)) return true;
    if (sec.rows) {
      for (const r of sec.rows) {
        if ((r.code || r.ops || "").toLowerCase().includes(q)) return true;
        if ((r.desc || "").toLowerCase().includes(q)) return true;
      }
    }
    if (sec.items) {
      for (const item of sec.items) {
        if ((item.text || "").toLowerCase().includes(q)) return true;
        if ((item.code || "").toLowerCase().includes(q)) return true;
      }
    }
  }
  return false;
}

// ── Nav filter ──────────────────────────────────────────
document.getElementById("langNav").addEventListener("click", e => {
  const btn = e.target.closest(".nav-btn");
  if (!btn) return;
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.dataset.lang;
  renderSheets(SHEETS, document.getElementById("globalSearch").value.trim());
});

// ── Global search ────────────────────────────────────────
let searchTimer;
document.getElementById("globalSearch").addEventListener("input", e => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    renderSheets(SHEETS, e.target.value.trim());
  }, 180);
});

// ── Init ─────────────────────────────────────────────────
renderSheets(SHEETS);
