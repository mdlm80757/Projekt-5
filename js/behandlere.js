const menuIkon = document.getElementById("menuToggle");
const menu = document.getElementById("navigation");

if (menuIkon && menu) {
	menuIkon.addEventListener("click", function() {
		menu.classList.toggle("active");
	});
}
