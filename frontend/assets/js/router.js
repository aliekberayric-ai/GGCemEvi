/* =========================================================
   Mini Router + Screen Transitions
   - Hash-based: #/events
   - Übergang: Overlay an/aus
   ========================================================= */

const Router = (() => {
  const routes = {};

  function on(path, renderFn) {
    routes[path] = renderFn;
  }

  async function go(path) {
    location.hash = `#${path}`;
  }

  async function render() {
    const overlay = document.getElementById("transitionOverlay");
    const app = document.getElementById("app");

    // Transition start
    overlay.classList.add("active");
    await new Promise(r => setTimeout(r, 220));

    const hash = location.hash.replace("#", "") || "/";
    const view = routes[hash] ?? routes["/404"];

    app.innerHTML = "";
    await view(app);

    // i18n anwenden auf neu gerenderte Elemente
    I18N.apply(app);

    // Transition end
    await new Promise(r => setTimeout(r, 80));
    overlay.classList.remove("active");
  }

  function start() {
    window.addEventListener("hashchange", render);
    render();
  }

  return { on, go, start };
})();