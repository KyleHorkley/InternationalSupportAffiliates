"use strict";

(function main() {
	const container = document.getElementById("projectImages");

	function previousImage() {
		const containerScrollLeft = container.scrollLeft;

		container.scroll({
			top: 0,
			left: (containerScrollLeft > 0 ? containerScrollLeft : container.scrollWidth) - container.clientWidth,
			behavior: "smooth"
		});
	}

	function nextImage() {
		const containerScrollLeft = container.scrollLeft;
		const containerClientWidth = container.clientWidth;

		container.scroll({
			top: 0,
			left: containerScrollLeft < container.scrollWidth - containerClientWidth ? containerScrollLeft + containerClientWidth : 0,
			behavior: "smooth"
		});
	}

	window.addEventListener("load", () => container && window.requestAnimationFrame(() => {
		container.scrollLeft = 1;
		container.scrollLeft = 0;
	}), { once: true });
})();
