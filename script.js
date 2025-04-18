"use strict";

function resetImageScrollPosition() {
	const container = document.getElementById("projectImages");

	window.requestAnimationFrame(() => {
		container.scrollLeft = 1;
		container.scrollLeft = 0;
	});
}

function previousImage() {
	const container = document.getElementById("projectImages");

	container.scroll({
		top: 0,
		left: container.scrollLeft > 0 ? container.scrollLeft - container.clientWidth : container.scrollWidth - container.clientWidth,
		behavior: "smooth"
	});
}

function nextImage() {
	const container = document.getElementById("projectImages");

	container.scroll({
		top: 0,
		left: container.scrollLeft < container.scrollWidth - container.clientWidth ? container.scrollLeft + container.clientWidth : 0,
		behavior: "smooth"
	});
}

window.addEventListener("load", () => document.getElementById("projectImages") && resetImageScrollPosition());
