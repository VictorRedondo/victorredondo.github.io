// Public links, in one place. Leave a value empty to hide every button or link that uses it.
// Live at vredondo.com/homie. Public releases live in the public repo VictorRedondo/homie-app.
const HOMIE_LINKS = {
  github:   "https://github.com/VictorRedondo/homie-app",
  releases: "https://github.com/VictorRedondo/homie-app/releases/latest",
  obtainium:"https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/VictorRedondo/homie-app",
  discord:  "https://discord.gg/AAzMeAFvfw",
  kofi:     "https://ko-fi.com/vdevaporeta",
  email:    "mailto:homie.app@icloud.com"
};
document.querySelectorAll("[data-link]").forEach(a => {
  const url = HOMIE_LINKS[a.dataset.link];
  if (url) { a.href = url; return; }
  // Buttons and footer links disappear; links inside sentences become plain text.
  if (a.closest("footer")) {
    // Drop the " · " separator next to it so the footer doesn't start or end with one.
    const sep = n => n && n.nodeType === 3 && n.textContent.trim() === "·";
    if (sep(a.nextSibling)) a.nextSibling.remove(); else if (sep(a.previousSibling)) a.previousSibling.remove();
    a.remove();
  } else if (a.classList.contains("btn")) a.classList.add("unset");
  else { a.removeAttribute("href"); a.title = "Coming soon"; }
});
// Blocks that only make sense with a link (e.g. the email contact line).
document.querySelectorAll("[data-show]").forEach(el => {
  if (!HOMIE_LINKS[el.dataset.show]) el.hidden = true;
});
