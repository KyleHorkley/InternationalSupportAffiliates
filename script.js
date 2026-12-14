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

		const slideshowButtonPrevious = document.getElementById("slideshowButtonPrevious");
		const slideshowButtonNext = document.getElementById("slideshowButtonNext");

		if (slideshowButtonPrevious && slideshowButtonNext) {
			const containerMetrics = {
				scrollWidth: container.scrollWidth,
				clientWidth: container.clientWidth
			};

			addAction(slideshowButtonPrevious, () => {
				const containerScrollLeft = container.scrollLeft;

				container.scroll({
					top: 0,
					left: (containerScrollLeft > 0 ? containerScrollLeft : containerMetrics.scrollWidth) - containerMetrics.clientWidth,
					behavior: "smooth"
				});
			});

			addAction(slideshowButtonNext, () => {
				const containerScrollLeft = container.scrollLeft;

				container.scroll({
					top: 0,
					left: containerScrollLeft < containerMetrics.scrollWidth - containerMetrics.clientWidth ? containerScrollLeft + containerMetrics.clientWidth : 0,
					behavior: "smooth"
				});
			});

			window.addEventListener("resize", () => {
				containerMetrics.scrollWidth = container.scrollWidth;
				containerMetrics.clientWidth = container.clientWidth;
			}, { passive: true });
		}
	}

	container && window.addEventListener("load", initializeSlideshow, { once: true });
})();
