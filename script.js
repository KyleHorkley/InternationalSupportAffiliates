/* Main */
(function main() {
	/* Core */
	function addAction(element, action) {
		element.addEventListener("click", (event) => {
			event.preventDefault();
			action(false, event);
		});

		element.addEventListener("keydown", (event) => {
			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault();
				action(true, event);
			}
		});
	}

	/* Slideshow */
	const container = document.getElementById("projectImages");

	/* Slideshow */
	function initializeSlideshow() {
		window.requestAnimationFrame(() => {
			container.scrollLeft = 1;
			container.scrollLeft = 0;
		});

		const containerMetrics = {
			clientWidth: container.clientWidth,
			scrollWidth: container.scrollWidth
		};

		function updateContainerMetrics() {
			containerMetrics.clientWidth = container.clientWidth;
			containerMetrics.scrollWidth = container.scrollWidth;
		}

		addAction(document.getElementById("slideshowButtonPrevious"), () => {
			const containerScrollLeft = container.scrollLeft;

			container.scroll({
				top: 0,
				left: (containerScrollLeft > 0 ? containerScrollLeft : containerMetrics.scrollWidth) - containerMetrics.clientWidth,
				behavior: "smooth"
			});
		});

		addAction(document.getElementById("slideshowButtonNext"), () => {
			const containerScrollLeft = container.scrollLeft;

			container.scroll({
				top: 0,
				left: containerScrollLeft < containerMetrics.scrollWidth - containerMetrics.clientWidth ? containerScrollLeft + containerMetrics.clientWidth : 0,
				behavior: "smooth"
			});
		});

		window.addEventListener("resize", updateContainerMetrics, { passive: true });
	}

	window.addEventListener("load", () => container && initializeSlideshow(), { once: true });
})();
