// router.js - Simple Hash Router

export const routes = {};
let routerStarted = false;

export function addRoute(path, handler, title = "") {
  if (typeof path !== "string" || typeof handler !== "function") {
    console.warn("⚠️ addRoute: parâmetros inválidos:", path, handler);
    return;
  }
  routes[path] = { handler, title };
}

export function startRouter(defaultRoute = "/") {
  if (routerStarted) return;
  routerStarted = true;

  const onHashChange = () => {
    const path = location.hash.replace(/^#/, "") || defaultRoute;
    const route = routes[path] || routes["/404"];

    if (!route) return;

    try {
      route.handler();
      if (route.title) document.title = route.title;
    } catch (err) {
      console.error(`❌ Erro ao processar rota "${path}":`, err);
      if (routes["/404"]) routes["/404"].handler();
    }
  };

  window.addEventListener("hashchange", onHashChange);
  window.addEventListener("load", onHashChange);
  onHashChange();
}

export function getCurrentPath() {
  return location.hash.replace(/^#/, "") || "/";
}

export function navigateTo(path, replace = false) {
  if (!path.startsWith("#")) path = `#${path}`;
  if (replace) {
    const url = new URL(location);
    url.hash = path;
    history.replaceState(null, "", url);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    location.hash = path;
  }
}

