/* CompanionCast — interactions */

// ---------- Show roster ----------
const SHOWS = [
  { name: "Pink Shade", img: "shows/pink-shade.jpeg", url: "https://podcasts.apple.com/us/podcast/pink-shade/id1318549651" },
  { name: "Alison Rosen Is Your New Best Friend", img: "shows/alison-rosen.jpg", url: "https://podcasts.apple.com/us/podcast/alison-rosen-is-your-new-best-friend/id379453196" },
  { name: "Daily Dose of Dana", img: "shows/daily-dose-of-dana.webp", url: "https://podcasts.apple.com/us/podcast/daily-dose-of-dana/id1663554880" },
  { name: "Little Miss Recap", img: "shows/little-miss-recap.webp", url: "https://podcasts.apple.com/us/podcast/little-miss-recap/id1681407595" },
  { name: "Reality Steve Podcast", img: "shows/reality-steve.jpg", url: "https://podcasts.apple.com/us/podcast/reality-steve-podcast/id1182867683" },
  { name: "For Crying Out Loud", img: "shows/for-crying-out-loud.jpg", url: "https://podcasts.apple.com/us/podcast/for-crying-out-loud/id354082588" },
  { name: "Brandi Glanville Unfiltered", img: "shows/brandi-glanville.jpeg", url: "https://podcasts.apple.com/us/podcast/brandi-glanville-unfiltered/id735679006" },
  { name: "Teen Mom Trash Talk", img: "shows/teen-mom-trash-talk.jpg", url: "https://podcasts.apple.com/us/podcast/teen-mom-trash-talk/id1260809937" },
  { name: "Rose Pricks: A Bachelor Roast", img: "shows/rose-pricks.jpeg", url: "https://podcasts.apple.com/us/podcast/rose-pricks-a-bachelor-roast/id1123347203" },
  { name: "Childish", img: "shows/child-ish.webp", url: "https://podcasts.apple.com/us/podcast/childish/id1440327855" },
  { name: "90 Day Fiance Trash Talk", img: "shows/90-day-fiance-trash-talk.webp", url: "https://podcasts.apple.com/us/podcast/90-day-fiance-trash-talk/id1443605842" },
  { name: "She's All Bach", img: "shows/shes-all-bach.jpeg", url: "https://podcasts.apple.com/us/podcast/shes-all-bach/id1592508833" },
  { name: "Bad TV", img: "shows/bad-tv.jpeg", url: "https://podcasts.apple.com/us/podcast/bad-tv/id1193077828" },
  { name: "Drama Darling with Amy Phillips", img: "shows/drama-darling.jpg", url: "https://podcasts.apple.com/us/podcast/drama-darling-with-amy-phillips/id1684156555" },
  { name: "Catfish Trash Talk", img: "shows/catfish-trash-talk.jpg", url: "https://podcasts.apple.com/us/podcast/catfish-trash-talk/id1565194222" },
  { name: "Are You My Podcast?", img: "shows/are-you-my-podcast.webp", url: "https://podcasts.apple.com/us/podcast/are-you-my-podcast/id1543842894" },
  { name: "NFR Podcast", img: "shows/nfr-podcast.jpeg", url: "https://podcasts.apple.com/us/podcast/nfr-podcast/id1555301078" },
  { name: "Naked Lunch", img: "shows/naked-lunch.jpeg", url: "https://podcasts.apple.com/us/podcast/naked-lunch/id1620018481" },
  { name: "The Mix with Mani", img: "shows/the-mix.webp", url: "https://podcasts.apple.com/us/podcast/the-mix-with-mani/id1470175064" },
  { name: "Reality Bites", img: "shows/reality-bites.webp", url: "https://podcasts.apple.com/us/podcast/reality-bites/id1624392960" },
  { name: "Connect with Jonathan Mark", img: "shows/connect-with-john-mark.png", url: "https://podcasts.apple.com/us/podcast/connect-with-jonathan-mark/id1760009567" },
];

// brand family: pink #EB0086, blush #F5AEC9, aqua #AEF5F4 (fallback tiles shown while artwork loads)
const PALETTES = [
  ["#EB0086", "#F5AEC9"],
  ["#AEF5F4", "#2BB8B4"],
  ["#FF7FC6", "#D42D92"],
  ["#F5AEC9", "#EB0086"],
  ["#C10070", "#FF7FC6"],
  ["#2BB8B4", "#AEF5F4"],
  ["#EB0086", "#AEF5F4"],
];

const MIC_SVG =
  '<svg class="show-tile__mic" width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 3a3.5 3.5 0 0 0-3.5 3.5v5a3.5 3.5 0 0 0 7 0v-5A3.5 3.5 0 0 0 12 3z" fill="#fff" opacity=".9"/><path d="M6 11.5a6 6 0 0 0 12 0M12 17.5V21" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/></svg>';

const grid = document.getElementById("showsGrid");
SHOWS.forEach((show, i) => {
  const [c1, c2] = PALETTES[i % PALETTES.length];
  const angle = 115 + ((i * 37) % 90);
  const tile = document.createElement("a");
  tile.className = "show-tile reveal";
  tile.href = show.url;
  tile.target = "_blank";
  tile.rel = "noopener";
  tile.setAttribute("aria-label", `${show.name} (opens on Apple Podcasts)`);
  // gradient shows while the artwork loads, and stays as the fallback if it fails
  tile.style.background = `linear-gradient(${angle}deg, ${c1}, ${c2})`;
  const art = document.createElement("img");
  art.className = "show-tile__art";
  art.src = show.img;
  art.alt = "";
  art.loading = "lazy";
  art.addEventListener("error", () => {
    art.remove();
    tile.classList.add("show-tile--noart");
  });
  tile.appendChild(art);
  const overlay = document.createElement("span");
  overlay.className = "show-tile__overlay";
  overlay.innerHTML = `${MIC_SVG}<span class="show-tile__name">${show.name}</span>`;
  tile.appendChild(overlay);
  grid.appendChild(tile);
});

// ---------- Marquee (duplicate list so the 50% scroll loops seamlessly) ----------
const track = document.getElementById("marqueeTrack");
const marqueeHTML = SHOWS.map(
  (s) => `<span>${s.name}</span><span class="sep">✦</span>`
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
