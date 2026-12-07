// BORGERSIDE – KARUSEL
const slides = document.querySelectorAll(".app-slide");
const dots = document.querySelectorAll(".carousel-dot");
const nextButton = document.getElementById("nextButton");
const prevButton = document.getElementById("prevButton");

if (slides.length > 0 && nextButton && prevButton) {

	let currentSlide = 0;

	function showSlide(index) {
		slides.forEach(slide => slide.classList.remove("active"));
		dots.forEach(dot => dot.classList.remove("active"));

		slides[index].classList.add("active");

		if (dots[index]) {
			dots[index].classList.add("active");
		}

		currentSlide = index;
	}

	nextButton.addEventListener("click", () => {
		currentSlide = (currentSlide + 1) % slides.length;
		showSlide(currentSlide);
	});

	prevButton.addEventListener("click", () => {
		currentSlide = (currentSlide - 1 + slides.length) % slides.length;
		showSlide(currentSlide);
	});

	dots.forEach((dot, index) => {
		dot.addEventListener("click", () => showSlide(index));
	});

	showSlide(0);
}


// FAQ-SIDE – ÅBN OG LUK SPØRGSMÅL
const questions = document.querySelectorAll(".faq-question");

questions.forEach(question => {
	question.addEventListener("click", () => {

		const item = question.closest(".faq-item");
		const isOpen = item.classList.contains("active");

		document.querySelectorAll(".faq-item").forEach(faq => {
			faq.classList.remove("active");
			faq.querySelector(".faq-icon").textContent = "+";
		});

		if (!isOpen) {
			item.classList.add("active");
			item.querySelector(".faq-icon").textContent = "−";
		}
	});
});


// MOBILMENU
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
        navigation.classList.toggle("active");

        menuToggle.textContent =
            navigation.classList.contains("active") ? "✕" : "☰";
    });
}
