const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");
toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("enquiry-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const note = document.getElementById("form-note");
  note.textContent = "Thanks — the form is currently a preview. Add your preferred studio email or form endpoint to enable sending enquiries.";
});