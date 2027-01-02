// Cuenta visitas, clics en «Descargar» y videos que se empiezan a ver. No usa cookies ni guarda nada en el navegador.
// Manda la página, el sitio desde donde se llegó y nada más; lo recibe servidor_licencias/src/visitas.ts.
(() => {
  const paginas = { "": "portada", "index.html": "portada", "tutorial.html": "tutorial", "zl6-a-excel.html": "guia-zl6" };
  const pagina = paginas[location.pathname.split("/").pop()];
  if (!pagina || location.hostname !== "riegouniversal.cl") return;
  const datos = new URLSearchParams(location.search);
  let sitio = "";
  try { sitio = new URL(document.referrer).hostname; } catch { /* se entró directo */ }
  // ?de=… sirve para enlaces de aplicaciones que no dicen de dónde se viene; Facebook e Instagram agregan fbclid
  const origen = datos.get("de") || sitio || (datos.has("fbclid") ? "fbclid" : "");
  const avisar = (evento, detalle = "") =>
    navigator.sendBeacon("https://riego-licencias.riego-universal.workers.dev/api/visita", JSON.stringify({ evento, pagina, detalle, origen }));

  const [entrada] = performance.getEntriesByType("navigation");
  if (!entrada || entrada.type === "navigate") avisar("visita"); // volver atrás o recargar no es otra visita
  for (const enlace of document.querySelectorAll('a[href$=".exe"]')) enlace.addEventListener("click", () => avisar("descarga"));
  for (const video of document.querySelectorAll("video")) {
    const numero = /videos\/(\d+)-/.exec(video.getAttribute("src") || "");
    if (numero) video.addEventListener("play", () => avisar("video", numero[1]), { once: true });
  }
})();
