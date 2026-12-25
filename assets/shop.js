// One core, two stores: the tabs swap the store in the window
const tabs = [...document.querySelectorAll("[role=tab]")];
const root = document.querySelector(".shop");
const colors = { fazaah: ["#C98A1B", "#F6E8CB"], haneen: ["#B4395B", "#F3D9E0"] };
function show(tab, focus) {
  for (const t of tabs) {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  }
  const [strong, pale] = colors[tab.dataset.store];
  root.style.setProperty("--store", strong);
  root.style.setProperty("--store-pale", pale);
  if (focus) tab.focus();
}
for (const [i, tab] of tabs.entries()) {
  tab.addEventListener("click", () => show(tab));
  tab.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") show(tabs[(i + 1) % tabs.length], true);
  });
}
