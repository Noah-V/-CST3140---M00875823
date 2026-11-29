const heroImage = document.querySelector(".hero-lesson-image");
const lessonIcons = document.querySelectorAll(".lesson-icon");

lessonIcons.forEach(function (icon) {
	icon.addEventListener("click", function () {
		lessonIcons.forEach(function (item) {
			item.classList.remove("active");
		});
		icon.classList.add("active");
		heroImage.src = icon.dataset.image;
	});
});

const homeCartBtn = document.getElementById("homeCartBtn");
const homeCartDrawer = document.getElementById("homeCartDrawer");
const homeCartBackdrop = document.getElementById("homeCartBackdrop");
const homeCartClose = document.getElementById("homeCartClose");

function toggleHomeCart() {
	const isOpen = homeCartDrawer.classList.toggle("open");
	homeCartBackdrop.style.display = isOpen ? "block" : "none";
}

if (homeCartBtn) {
	homeCartBtn.addEventListener("click", toggleHomeCart);
	homeCartClose.addEventListener("click", toggleHomeCart);
	homeCartBackdrop.addEventListener("click", toggleHomeCart);
}
