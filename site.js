(function () {
	var links = window.ARMADROME_LINKS || {};
	// Point every data-link at its address; hide what has none yet.
	document.querySelectorAll("[data-link]").forEach(function (a) {
		var url = links[a.getAttribute("data-link")];
		if (url) a.href = url;
	});
	// The Steam buttons start hidden in the HTML (so they never flash up while there's no store
	// page yet) and only appear once links.steam is filled in.
	if (links.steam) document.querySelectorAll(".needs-steam").forEach(function (el) { el.hidden = false; });
	["discord", "youtube", "steam"].forEach(function (k) {
		if (links[k]) return;
		document.querySelectorAll(".needs-" + k).forEach(function (el) { el.style.display = "none"; });
		document.querySelectorAll(".needs-" + k + "-text").forEach(function (el) {
			el.textContent = "Tell us about it, with a screenshot if you can. Every report gets read.";
		});
	});
	// Screenshots open full size over the page.
	var viewer = document.getElementById("viewer");
	if (viewer && viewer.showModal) {
		var img = viewer.querySelector("img");
		document.querySelectorAll(".shots a").forEach(function (a) {
			a.addEventListener("click", function (e) {
				e.preventDefault();
				img.src = a.href;
				img.alt = a.querySelector("img").alt;
				viewer.showModal();
			});
		});
		viewer.addEventListener("click", function () { viewer.close(); });
	}
	// Don't spend a phone's data on the background video.
	var v = document.querySelector(".hero-video");
	if (v && window.matchMedia("(max-width: 700px), (prefers-reduced-motion: reduce)").matches) {
		v.removeAttribute("autoplay");
		v.pause();
	}
})();
