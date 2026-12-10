// Paste your Google Apps Script Web App URL here (see README):
const ENDPOINT = "https://script.google.com/macros/s/AKfycbyZfzRkoNweszHqbQSJ0kqcyKgbOeEsG0grCESfQWzVh7CbtCAxg6ihv9sG2_EEoy5D/exec";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const KEY = "gr_waitlisted", EKEY = "gr_email", reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
$("#y").textContent = new Date().getFullYear();

const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .15 });
$$(".rv").forEach(el => io.observe(el));

const scr = $$(".s"); let i = 0, t;
const show = n => scr.forEach((s, k) => s.classList.toggle("on", k === n));
new IntersectionObserver(([e]) => {
  clearInterval(t);
  if (e.isIntersecting) { show(i); if (!reduce) t = setInterval(() => { i = (i + 1) % scr.length; show(i); }, 4200); }
}, { threshold: .4 }).observe($(".phone"));

// "You're on the waitlist" screen
function showDone(email) { $("#em").textContent = email || "—"; $("#done").hidden = false; document.body.style.overflow = "hidden"; }
try { if (localStorage.getItem(KEY)) showDone(localStorage.getItem(EKEY)); } catch (e) {}

$$(".wl").forEach(f => f.addEventListener("submit", async ev => {
  ev.preventDefault();
  const email = f.email.value.trim(), area = "", err = f.parentElement.querySelector(".err"), b = f.querySelector("button");
  if (f.website.value) { showDone(email); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { err.textContent = "Enter a valid email, like you@example.com."; f.email.focus(); return; }
  if (!ENDPOINT) { err.textContent = "Waitlist isn’t connected yet. Please try again soon."; return; }
  b.disabled = true; err.textContent = "";
  try {
    const r = await fetch(ENDPOINT, { method: "POST", body: new URLSearchParams({ email, area, source: location.href }) });
    if ((await r.text()).trim() !== "ok") throw new Error("not saved");
    try { localStorage.setItem(KEY, "1"); localStorage.setItem(EKEY, email); } catch (e) {}
    showDone(email);
  } catch (e) { err.textContent = "Couldn’t save that right now. Please try again in a minute."; console.error("Waitlist error:", e); }
  finally { b.disabled = false; }
}));

// Settings menu (the three dots)
const bk = $("#bk");
const openM = () => { bk.hidden = false; $("#x").focus(); };
const closeM = () => { bk.hidden = true; $("#dots").focus(); };
$("#dots").onclick = openM; $("#x").onclick = closeM;
bk.addEventListener("click", e => { if (e.target === bk) closeM(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !bk.hidden) closeM(); });
$$(".tabs button").forEach(b => b.onclick = () => {
  $$(".tabs button").forEach(x => x.classList.toggle("on", x === b));
  $$(".tp").forEach(p => p.hidden = p.id !== "t-" + b.dataset.t);
  $("#pt").textContent = b.textContent.trim();
});
$("#logout").onclick = () => {
  try { localStorage.removeItem(KEY); localStorage.removeItem(EKEY); } catch (e) {}
  bk.hidden = true; $("#done").hidden = true; document.body.style.overflow = "";
  $$(".wl").forEach(f => f.reset()); scrollTo(0, 0);
  setTimeout(() => $(".wl input[name=email]").focus({ preventScroll: true }), 50);
};

$$(".login").forEach(a => a.addEventListener("click", ev => {
  ev.preventDefault();
  scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  $("#hint").textContent = "Accounts aren’t open yet. Enter your email to join the waitlist and we’ll let you in at launch.";
  setTimeout(() => $(".wl input[name=email]").focus({ preventScroll: true }), reduce ? 0 : 500);
}));