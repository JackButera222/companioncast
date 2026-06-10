/* CompanionCast — interactions */

// ---------- Show roster ----------
const SHOWS = [
  "Pink Shade",
  "Alison Rosen Is Your New Best Friend",
  "Daily Dose of Dana",
  "Little Miss Recap",
  "Reality Steve Podcast",
  "For Crying Out Loud",
  "Brandi Glanville Unfiltered",
  "Teen Mom Trash Talk",
  "Rose Pricks: A Bachelor Roast",
  "Childish",
  "90 Day Fiance Trash Talk",
  "She's All Bach",
  "Bad TV",
  "Drama Darling with Amy Phillips",
  "Catfish Trash Talk",
  "Are You My Podcast?",
  "NFR Podcast",
  "Naked Lunch",
  "The Mix with Mani",
  "Reality Bites",
  "Connect with Jonathan Mark",
];

const PALETTES = [
  ["#E8456B", "#8E2B5C"],
  ["#3D2042", "#7A4E8C"],
  ["#E9A23B", "#C4622E"],
  ["#2F7C50", "#5BAE7A"],
  ["#C42E55", "#E9A23B"],
  ["#54356B", "#E8456B"],
  ["#1F5673", "#5BA3AE"],
];

const MIC_SVG =
  '<svg class="show-tile__mic" width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3a3.5 3.5 0 0 0-3.5 3.5v5a3.5 3.5 0 0 0 7 0v-5A3.5 3.5 0 0 0 12 3z" fill="#fff" opacity=".9"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5V21" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/></svg>';

const grid = document.getElementById("showsGrid");
SHOWS.forEach((name, i) => {
  const [c1, c2] = PALETTES[i % PALETTES.length];
  const angle = 115 + ((i * 37) % 90);
  const tile = document.createElement("div");
  tile.className = "show-tile reveal";
  tile.style.background = `linear-gradient(${angle}deg, ${c1}, ${c2})`;
  tile.innerHTML = `
    ${MIC_SVG}
    <span class="show-tile__initial">${name.charAt(0)}</span>
    <span class="show-tile__name">${name}</span>
  `;
  grid.appendChild(tile);
});

// ---------- Marquee (duplicate list so the 50% scroll loops seamlessly) ----------
const track = document.getElementById("marqueeTrack");
const marqueeHTML = SHOWS.map(
  (s) => `<span>${s}</span><span class="sep">✦</span>`
).join("");
track.innerHTML = marqueeHTML + marqueeHTML;

// ---------- Hero waveform ----------
const waveform = document.querySelector(".hero__waveform");
for (let i = 0; i < 48; i++) {
  const bar = document.createElement("span");
  const h = 14 + Math.abs(Math.sin(i * 0.55)) * 52 + Math.random() * 8;
  bar.style.height = `${h}px`;
  bar.style.animationDelay = `${(i * 0.07).toFixed(2)}s`;
  bar.style.animationDuration = `${(1.2 + Math.random() * 0.9).toFixed(2)}s`;
  waveform.appendChild(bar);
}

// ---------- Scroll reveal ----------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ---------- Animated stat counters ----------
function animateCount(el) {
  const target = parseFloat(el.dataset.count);
  const suffix = el.dataset.suffix || "";
  const decimals = String(el.dataset.count).includes(".") ? 1 : 0;
  const duration = 1600;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = (target * eased).toFixed(decimals) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll(".stat__num").forEach((el) => statObserver.observe(el));

// ---------- Nav: scrolled shadow + mobile menu ----------
const nav = document.querySelector(".nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("is-scrolled", window.scrollY > 10);
}, { passive: true });

const burger = document.getElementById("navBurger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", String(open));
});
navLinks.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navLinks.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }
});

// ---------- Testimonials carousel ----------
const tTrack = document.getElementById("testimonialTrack");
const tCards = tTrack.querySelectorAll(".t-card");
const tDots = document.getElementById("tDots");
let tIndex = 0;

tCards.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.setAttribute("aria-label", `Testimonial ${i + 1}`);
  if (i === 0) dot.classList.add("is-active");
  dot.addEventListener("click", () => goTo(i));
  tDots.appendChild(dot);
});

const cardStep = () =>
  tCards.length > 1 ? tCards[1].offsetLeft - tCards[0].offsetLeft : tTrack.clientWidth;

function goTo(i) {
  tIndex = (i + tCards.length) % tCards.length;
  tTrack.scrollTo({ left: tIndex * cardStep(), behavior: "smooth" });
}
document.getElementById("tPrev").addEventListener("click", () => goTo(tIndex - 1));
document.getElementById("tNext").addEventListener("click", () => goTo(tIndex + 1));

// keep dots in sync when the user swipes
tTrack.addEventListener("scroll", () => {
  const i = Math.round(tTrack.scrollLeft / cardStep());
  if (i !== tIndex && i >= 0 && i < tCards.length) {
    tIndex = i;
  }
  tDots.querySelectorAll("button").forEach((d, j) =>
    d.classList.toggle("is-active", j === tIndex)
  );
}, { passive: true });

// auto-advance, paused on hover
let tTimer = setInterval(() => goTo(tIndex + 1), 6000);
tTrack.closest(".testimonials__viewport").addEventListener("mouseenter", () => clearInterval(tTimer));
tTrack.closest(".testimonials__viewport").addEventListener("mouseleave", () => {
  tTimer = setInterval(() => goTo(tIndex + 1), 6000);
});

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();
