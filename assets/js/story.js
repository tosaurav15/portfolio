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
