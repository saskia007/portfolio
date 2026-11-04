const toggle = document.querySelector(".projects-toggle");
const projects = document.querySelector("#projects");

toggle.addEventListener("click", () => {
	const isExpanded = toggle.getAttribute("aria-expanded") === "true";

	toggle.setAttribute("aria-expanded", String(!isExpanded));
	projects.hidden = isExpanded;
	toggle.querySelector("span").textContent = isExpanded
		? "Découvrir mes projets"
		: "Masquer mes projets";
});
