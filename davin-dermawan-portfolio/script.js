// Navigasi mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
});

document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) lucide.createIcons();
  });
});

// Tahun otomatis
document.getElementById("year").textContent = new Date().getFullYear();

// Tombol salin email
const copyButton = document.getElementById("copyEmail");
const toast = document.getElementById("toast");

copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("davindvnd@gmail.com");
    toast.textContent = "Alamat email berhasil disalin.";
  } catch (error) {
    toast.textContent = "Email: davindvnd@gmail.com";
  }
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2300);
});

// Tombol kembali ke atas
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 450);
});
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Animasi kemunculan elemen saat masuk viewport
const revealTargets = document.querySelectorAll(
  ".section-heading, .panel, .mindset-panel, .contact-panel"
);
revealTargets.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => observer.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("revealed"));
}

// Ikon Lucide
if (window.lucide) lucide.createIcons();
