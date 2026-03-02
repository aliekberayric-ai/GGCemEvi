/* =========================================================
   App bootstrap
   - Init language
   - Routes rendern
   ========================================================= */

document.getElementById("year").textContent = new Date().getFullYear();

const langSelect = document.getElementById("langSelect");
langSelect.addEventListener("change", () => I18N.load(langSelect.value));

// Beispiel: Login Button (später an Backend koppeln)
document.getElementById("loginBtn").addEventListener("click", () => {
  Router.go("/admin");
});

// Routes
Router.on("/", async (root) => {
  root.innerHTML = `
    <div class="grid grid-2">
      <section class="card">
        <h1 data-i18n="home.title"></h1>
        <p data-i18n="home.lead"></p>
      </section>

      <section class="card">
        <h3>Quick Links</h3>
        <div class="grid">
          <button class="btn" onclick="location.hash='#/events'">Events</button>
          <button class="btn" onclick="location.hash='#/gallery'">Galerie</button>
          <button class="btn" onclick="location.hash='#/forms'">Formulare</button>
        </div>
      </section>
    </div>
  `;
});

Router.on("/events", async (root) => {
  root.innerHTML = `
    <section class="card">
      <h1 data-i18n="events.title"></h1>
      <p style="color:rgba(255,255,255,.7)">Hier kommen Events aus der Datenbank. Admins können anlegen/ändern.</p>
      <div id="eventsList" class="grid" style="margin-top:12px"></div>
    </section>
  `;

  // Demo: später via API: GET /api/events
  const list = root.querySelector("#eventsList");
  const demo = [
    { title: "Cem Abend", date: "2026-03-10", place: "Gustavsburg" },
    { title: "Mitgliederversammlung", date: "2026-03-25", place: "Saal 2" }
  ];
  list.innerHTML = demo.map(e => `
    <div class="card">
      <div style="font-weight:700">${e.title}</div>
      <div style="color:rgba(255,255,255,.7)">${e.date} • ${e.place}</div>
    </div>
  `).join("");
});

Router.on("/gallery", async (root) => {
  root.innerHTML = `
    <section class="card">
      <h1 data-i18n="gallery.title"></h1>
      <p style="color:rgba(255,255,255,.7)">Archiv: Galerien anlegen, erweitern, bearbeiten (nur freigegebene User).</p>

      <div class="thumb-grid" style="margin-top:12px" id="thumbs"></div>
    </section>
  `;

  // Demo: später via API: GET /api/galleries
  const thumbs = root.querySelector("#thumbs");
  const demo = [
    { title: "2025 – Sommerfest", img: "./assets/img/demo1.jpg" },
    { title: "2025 – Kulturabend", img: "./assets/img/demo2.jpg" },
    { title: "Archiv – Renovierung", img: "./assets/img/demo3.jpg" },
    { title: "Jugend", img: "./assets/img/demo4.jpg" }
  ];

  thumbs.innerHTML = demo.map(g => `
    <div class="thumb" onclick="alert('Open gallery: ${g.title} (später: Router + API)')">
      <img src="${g.img}" alt="${g.title}">
      <div class="cap">${g.title}</div>
    </div>
  `).join("");
});

Router.on("/forms", async (root) => {
  root.innerHTML = `
    <section class="card">
      <h1 data-i18n="forms.title"></h1>

      <div class="grid grid-2" style="margin-top:12px">
        <div class="card">
          <h3>Mitgliedsanmeldung</h3>
          <form id="memberForm" class="grid" style="margin-top:10px">
            <input name="fullName" placeholder="Name" required class="select" />
            <input name="email" placeholder="E-Mail" type="email" required class="select" />
            <select name="memberType" class="select" required>
              <option value="">Mitgliedstyp wählen</option>
              <option value="FAMILY">Familie</option>
              <option value="SPOUSE">Ehepartner</option>
              <option value="SINGLE">Single</option>
              <option value="PENSIONER">Rentner</option>
            </select>
            <input name="yearsMember" placeholder="Jahre Mitglied (Zahl)" type="number" min="0" class="select" />
            <button class="btn" type="submit">Senden</button>
          </form>
          <div id="memberFormMsg" style="margin-top:10px;color:rgba(255,255,255,.75)"></div>
        </div>

        <div class="card">
          <h3>Beratungs-/Vorsorge</h3>
          <p style="color:rgba(255,255,255,.7)">Separates Formular, später mit PDF + Archiv + Berechnung.</p>
        </div>
      </div>
    </section>
  `;

  const form = root.querySelector("#memberForm");
  const msg = root.querySelector("#memberFormMsg");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = Object.fromEntries(new FormData(form).entries());

    // später: POST /api/forms/membership
    // Demo: simulieren
    msg.textContent = "Formular wurde aufgenommen (Demo). In echt wird es ans Backend gesendet + archiviert.";
    form.reset();
  });
});

Router.on("/admin", async (root) => {
  root.innerHTML = `
    <section class="card">
      <h1 data-i18n="admin.title"></h1>
      <p style="color:rgba(255,255,255,.7)">
        Hier kommt: Login, Rollen/Rechte, CRUD für Events/Galerien/Formulare, Logs, Rechnungen.
      </p>
      <div class="grid grid-2" style="margin-top:12px">
        <div class="card">
          <h3>Login (Demo UI)</h3>
          <input class="select" placeholder="Username" />
          <input class="select" placeholder="Passwort" type="password" />
          <button class="btn">Einloggen</button>
        </div>
        <div class="card">
          <h3>Audit Log</h3>
          <p style="color:rgba(255,255,255,.7)">
            Backend schreibt: wer wann was erstellt/geändert/gelöscht hat (inkl. Datei/Link).
          </p>
        </div>
      </div>
    </section>
  `;
});

Router.on("/404", async (root) => {
  root.innerHTML = `<section class="card"><h1>404</h1><p>Seite nicht gefunden.</p></section>`;
});

// Start
(async () => {
  await I18N.load("de"); // default
  Router.start();
})();