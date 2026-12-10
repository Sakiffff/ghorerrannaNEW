// Paste your Google Apps Script Web App URL here (see README):
const ENDPOINT = "https://script.google.com/macros/s/AKfycbyZfzRkoNweszHqbQSJ0kqcyKgbOeEsG0grCESfQWzVh7CbtCAxg6ihv9sG2_EEoy5D/exec";
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const KEY = "gr_waitlisted", reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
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

function joined() { $$(".wl").forEach(f => f.hidden = true); $$(".ok").forEach(o => o.hidden = false); $("#hint").textContent = ""; }
try { if (localStorage.getItem(KEY)) joined(); } catch (e) {}

$$(".wl").forEach(f => f.addEventListener("submit", async ev => {
  ev.preventDefault();
  const email = f.email.value.trim(), area = "", err = f.parentElement.querySelector(".err"), b = f.querySelector("button");
  if (f.website.value) { joined(); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { err.textContent = "Enter a valid email, like you@example.com."; f.email.focus(); return; }
  if (!ENDPOINT) { err.textContent = "Waitlist isn’t connected yet. Please try again soon."; return; }
  b.disabled = true; err.textContent = "";
  try {
    const r = await fetch(ENDPOINT, { method: "POST", body: new URLSearchParams({ email, area, source: location.href }) });
    if ((await r.text()).trim() !== "ok") throw new Error("not saved");
    try { localStorage.setItem(KEY, "1"); } catch (e) {}
    joined();
  } catch (e) { err.textContent = "Couldn’t save that right now. Please try again in a minute."; console.error("Waitlist error:", e); }
  finally { b.disabled = false; }
}));

$$(".login").forEach(a => a.addEventListener("click", ev => {
  ev.preventDefault();
  scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  try { if (localStorage.getItem(KEY)) { $("#hint").textContent = ""; return; } } catch (e) {}
  $("#hint").textContent = "Accounts aren’t open yet. Enter your email to join the waitlist and we’ll let you in at launch.";
  setTimeout(() => $(".wl input[name=email]").focus({ preventScroll: true }), reduce ? 0 : 500);
}));
