(function () {
	var links = window.ARMADROME_LINKS || {};
	// Point every data-link at its address; hide what has none yet.
	document.querySelectorAll("[data-link]").forEach(function (a) {
		var url = links[a.getAttribute("data-link")];
		if (url) a.href = url;
	});
	["discord", "youtube"].forEach(function (k) {
		if (links[k]) return;
		document.querySelectorAll(".needs-" + k).forEach(function (el) { el.style.display = "none"; });
		document.querySelectorAll(".needs-" + k + "-text").forEach(function (el) {
			el.textContent = "Tell us about it, with a screenshot if you can. Every report gets read.";
		});
	});
	// How many times the launcher has been downloaded, added up from GitHub's own counts for every
	// release (the website button plus launchers updating themselves). Kept for ten minutes so a
	// visitor clicking around stays well inside GitHub's limit of 60 lookups an hour.
	var counted = document.querySelectorAll(".needs-downloads");
	if (links.downloads && counted.length && window.fetch && window.Promise) {
		var show = function (n) {
			if (!(n > 0)) return;
			document.querySelectorAll("[data-downloads]").forEach(function (el) { el.textContent = n.toLocaleString("en-US"); });
			counted.forEach(function (el) { el.hidden = false; });
		};
		var cached = null;
		try { cached = JSON.parse(localStorage.getItem("armadrome-downloads") || "null"); } catch (e) { }
		if (cached && Date.now() - cached.at < 600000) {
			show(cached.n);
		} else {
			var total = 0;
			var page = function (p) {
				return fetch(links.downloads + "&page=" + p).then(function (r) {
					if (!r.ok) throw new Error("GitHub said " + r.status);
					return r.json();
				}).then(function (list) {
					list.forEach(function (rel) {
						(rel.assets || []).forEach(function (a) {
							if (a.name === "ArmadromeLauncher.exe") total += a.download_count;
						});
					});
					return list.length === 100 && p < 10 ? page(p + 1) : total;
				});
			};
			page(1).then(function (n) {
				try { localStorage.setItem("armadrome-downloads", JSON.stringify({ n: n, at: Date.now() })); } catch (e) { }
				show(n);
			}).catch(function () { if (cached) show(cached.n); });
		}
	}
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
