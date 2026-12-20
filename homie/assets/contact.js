// Contact form: builds an email in the visitor's own mail app (mailto). Nothing is sent to any server.
(() => {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const to = ["homie.app", "icloud.com"].join("@"); // not written whole, to keep simple scrapers away
  const $ = id => document.getElementById(id);
  const v = id => $(id).value.trim();
  const clean = s => s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
  document.querySelectorAll("[data-mail]").forEach(el => { el.textContent = to; });
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (v("website")) return; // honeypot: bots fill it, people never see it
    const ok = v("cf-name") && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v("cf-email")) && v("cf-topic") && v("cf-msg") && $("cf-accept").checked;
    $("cf-error").hidden = ok;
    if (!ok) return;
    const name = clean(v("cf-name")).slice(0, 100), topic = clean(v("cf-topic"));
    const subject = `[Homie] ${topic} · ${name}`;
    const device = clean(v("cf-device")).slice(0, 120);
    const body = `${clean(v("cf-msg")).slice(0, 5000)}\n\n—\n${name}\n${clean(v("cf-email"))}\n${topic}${device ? "\n" + device : ""}`;
    $("cf-preview").textContent = `${to}\n${subject}\n\n${body}`;
    location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    form.hidden = true; $("cf-done").hidden = false;
  });
  $("cf-copy").addEventListener("click", async e => {
    try { await navigator.clipboard.writeText($("cf-preview").textContent); e.currentTarget.textContent = form.dataset.copied; } catch (_) {}
  });
})();
