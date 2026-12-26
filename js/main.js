/* GRANAT d.o.o. */

// === POSTAVKE: upisati prije objave ===
const CONFIG = {
  phone: "+385988382282",  // za gumb "Nazovi"
  email: "info@granat.hr",
  whatsapp: "385988382282" // samo znamenke, s pozivnim brojem države
};

const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

$("#year").textContent = new Date().getFullYear();

// Kontakt poveznice (dok nisu upisane, vode na obrazac)
if (CONFIG.phone) $$(".js-tel").forEach(a => (a.href = "tel:" + CONFIG.phone));
if (CONFIG.email) $$(".js-mail").forEach(a => (a.href = "mailto:" + CONFIG.email));
if (CONFIG.whatsapp) $(".js-wa").href = "https://wa.me/" + CONFIG.whatsapp;

// Mobilni izbornik
const burger = $(".burger"), nav = $("#nav");
const setMenu = open => {
  nav.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", open);
};
burger.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
nav.addEventListener("click", e => e.target.closest("a") && setMenu(false));
document.addEventListener("keydown", e => e.key === "Escape" && setMenu(false));

// Pojavljivanje pri skrolanju
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  $$(".reveal").forEach(el => io.observe(el));
}

// Galerija: filtar i "Prikaži više" (po 12 slika)
const shots = $$(".shot"), moreBtn = $("#more"), STEP = 12;
let filter = "sve", limit = STEP;
const matching = () => shots.filter(s => filter === "sve" || s.dataset.cat === filter);
const render = () => {
  const list = matching();
  shots.forEach(s => (s.hidden = true));
  list.slice(0, limit).forEach(s => (s.hidden = false));
  moreBtn.hidden = list.length <= limit;
  moreBtn.textContent = `Prikaži više (${list.length - limit})`;
};
$$(".filters button").forEach(btn => btn.addEventListener("click", () => {
  $$(".filters button").forEach(b => b.setAttribute("aria-pressed", b === btn));
  filter = btn.dataset.filter;
  limit = STEP;
  render();
}));
moreBtn.addEventListener("click", () => { limit += STEP; render(); });
render();

// Galerija: lightbox (kreće se samo kroz filtrirane slike)
const box = $("#lightbox");
let current = 0;
const visible = () => shots.filter(s => !s.hidden);
const show = i => {
  const list = visible();
  current = (i + list.length) % list.length;
  const img = $("img", list[current]);
  $("img", box).src = img.src;
  $("img", box).alt = img.alt;
  $("figcaption", box).textContent = $("span", list[current]).textContent;
};
shots.forEach(s => s.addEventListener("click", () => { show(visible().indexOf(s)); box.showModal(); }));
$(".lightbox__close").addEventListener("click", () => box.close());
$(".lightbox__prev").addEventListener("click", () => show(current - 1));
$(".lightbox__next").addEventListener("click", () => show(current + 1));
box.addEventListener("click", e => e.target === box && box.close());
box.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});

// Obavijest o kolačićima
const cookie = $("#cookie");
let seen = false;
try { seen = !!localStorage.getItem("granat-cookie"); } catch {}
cookie.hidden = seen;
$("button", cookie).addEventListener("click", () => {
  cookie.hidden = true;
  try { localStorage.setItem("granat-cookie", "1"); } catch {}
});

// Rotirajuće recenzije: stvarne su u js/recenzije.js, a ovo su sažeci dok ih nema
const SAZECI = [
  { text: "Točnost i poštivanje dogovorenih termina.", by: "Sažetak recenzija" },
  { text: "Pedantan, odgovoran i kvalitetan rad.", by: "Sažetak recenzija" },
  { text: "Ugodno, susretljivo i stručno osoblje.", by: "Sažetak recenzija" },
  { text: "Kupci nas preporučuju drugima.", by: "Sažetak recenzija" }
];
const stvarne = RECENZIJE.filter(r => r.zvjezdice > 3)
  .map(r => ({ text: r.tekst, by: "★".repeat(r.zvjezdice) + " " + r.ime }));
const REVIEWS = stvarne.length ? stvarne : SAZECI;
(() => {
  const root = $(".reviews"), slide = $(".reviews__slide", root), dots = $(".reviews__dots", root);
  let at = 0, paused = false, elapsed = 0;
  const size = t => slide.classList.toggle("is-long", t.length > 220);
  const go = i => {
    at = (i + REVIEWS.length) % REVIEWS.length;
    slide.classList.add("is-changing");
    elapsed = 0;
    setTimeout(() => {
      size(REVIEWS[at].text);
      $(".reviews__text", slide).textContent = REVIEWS[at].text;
      $(".reviews__by", slide).textContent = REVIEWS[at].by;
      slide.classList.remove("is-changing");
    }, 250);
    [...dots.children].forEach((d, n) => d.setAttribute("aria-current", n === at));
  };
  if (stvarne.length) {
    $(".eyebrow", root).textContent = "Recenzije s Googlea s 4 i 5 zvjezdica";
    size(REVIEWS[0].text);
    $(".reviews__text", slide).textContent = REVIEWS[0].text;
    $(".reviews__by", slide).textContent = REVIEWS[0].by;
  }
  REVIEWS.forEach((_, i) => {
    const d = document.createElement("button");
    d.type = "button";
    d.setAttribute("aria-label", "Recenzija " + (i + 1));
    d.setAttribute("aria-current", i === 0);
    d.addEventListener("click", () => go(i));
    dots.append(d);
  });
  ["mouseenter", "focusin"].forEach(e => root.addEventListener(e, () => (paused = true)));
  ["mouseleave", "focusout"].forEach(e => root.addEventListener(e, () => (paused = false)));
  // Uz smanjene animacije tekst se i dalje izmjenjuje, samo bez pretapanja (CSS)
  // Duže recenzije ostaju dulje (najmanje 5 s)
  setInterval(() => {
    if (paused || document.hidden) return;
    if (++elapsed >= Math.max(5, Math.ceil(REVIEWS[at].text.length / 18))) go(at + 1);
  }, 1000);
})();
