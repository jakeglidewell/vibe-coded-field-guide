const projectSections = [...document.querySelectorAll("[data-project]")];
const navigationLinks = [...document.querySelectorAll("[data-nav]")];
const hudNumber = document.querySelector("#hud-number");

const updateCurrentProject = (id, number) => {
  navigationLinks.forEach((link) => {
    const isCurrent = link.dataset.nav === id;
    if (isCurrent) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  hudNumber.textContent = number;
};

const observer = new IntersectionObserver(
  (entries) => {
    const current = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (current) updateCurrentProject(current.target.id, current.target.dataset.project);
  },
  { rootMargin: "-25% 0px -48%", threshold: [0.08, 0.25, 0.5] }
);

projectSections.forEach((section) => observer.observe(section));

document.addEventListener("keydown", (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.target.matches("input, textarea, select")) return;
  const destinations = { 1: "slopestyle", 2: "sideline", 3: "dopamine" };
  const destination = destinations[event.key];
  if (destination) document.querySelector(`#${destination}`).scrollIntoView({ behavior: "smooth" });
});
