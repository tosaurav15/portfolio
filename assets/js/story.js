/* The arrival question from the prototype: pick an answer, see the page it gives. Without this file both pages show. */
(() => {
  document.querySelectorAll(".st-try").forEach((box) => {
    const btns = [...box.querySelectorAll("button")], figs = [...box.querySelectorAll("figure")];
    const show = (i) => { btns.forEach((b, k) => b.setAttribute("aria-pressed", String(k === i))); figs.forEach((f, k) => { f.hidden = k !== i; }); };
    btns.forEach((b, i) => b.addEventListener("click", () => show(i)));
    box.classList.add("js-try"); show(0);
  });
})();

/* Light and dark, one screen: the slider moves the edge between the two pictures. */
document.querySelectorAll(".cmp").forEach((box) => {
  const r = box.querySelector("input"); if (!r) return;
  const set = () => box.style.setProperty("--x", r.value + "%"); r.addEventListener("input", set); set();
});

/* Every screen opens larger: click it, or use the button on it. Esc, the button or a click outside closes it. */
(() => {
  const imgs = [...document.querySelectorAll("main figure > img.st-shot")].filter((i) => !i.closest(".cmp"));
  if (!imgs.length || !("showModal" in HTMLDialogElement.prototype)) return;
  const d = document.createElement("dialog"); d.className = "zoom"; d.setAttribute("aria-label", "Screen, enlarged"); d.setAttribute("data-lenis-prevent", "");
  d.innerHTML = '<button type="button" class="zoom-x">Close</button><div class="zoom-in" tabindex="0"><img alt=""></div>';
  document.body.append(d);
  const big = d.querySelector("img"), box = d.querySelector(".zoom-in");
  const open = (i) => {
    big.src = i.currentSrc || i.src; big.alt = i.alt;
    const w = +i.getAttribute("width") || i.naturalWidth, h = +i.getAttribute("height") || i.naturalHeight;
    const fit = Math.min(w, box.clientWidth || innerWidth * .94, (innerHeight * .84) * w / h);
    big.style.width = Math.round(innerWidth < 860 && w > h ? Math.min(w, innerWidth * 2.2) : h > w ? fit : Math.min(w, innerWidth * .94)) + "px";
    d.showModal(); document.documentElement.classList.add("zoomed"); box.scrollTo(0, 0);
  };
  imgs.forEach((i) => {
    i.classList.add("can-zoom"); i.addEventListener("click", () => open(i));
    const b = document.createElement("button"); b.type = "button"; b.className = "zoom-b"; b.setAttribute("aria-label", "Enlarge: " + i.alt);
    b.innerHTML = '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M9.5 2.5h4v4M13.5 2.5L9 7M6.5 13.5h-4v-4M2.5 13.5L7 9"/></svg>';
    b.addEventListener("click", () => open(i)); i.after(b);
  });
  d.addEventListener("click", (e) => { if (e.target !== big) d.close(); });
  d.addEventListener("close", () => document.documentElement.classList.remove("zoomed"));
})();
