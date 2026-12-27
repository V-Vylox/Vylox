(function () {
  const config = window.VYLOX_CONFIG;
  const hotspotData = window.VYLOX_HOTSPOTS;

  // Bind social links from config
  ["navGithub", "mobGithub", "heroGithub", "wikiGithub", "footGithub", "modalGithub"].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.href = config.githubUrl;
  });

  ["navDiscord", "mobDiscord", "heroDiscord", "wikiDiscord", "footDiscord", "modalDiscord"].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.href = config.discordUrl;
  });

  // Elements
  const previewStage = document.getElementById("previewStage");
  const hotspotLayer = document.getElementById("hotspotLayer");
  const currentScreenBadge = document.getElementById("currentScreenBadge");
  const toggleHintsBtn = document.getElementById("toggleHintsBtn");
  const shotImgs = document.querySelectorAll(".preview-img");
  const shotPills = document.querySelectorAll(".shot-pill");
  const toast = document.getElementById("toast");

  let showHints = false;
  let lastInstance = "Test";
  let launchTimer = null;
  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("visible");
    }, 2800);
  }

  // Handle download buttons
  function handleDownloadClick() {
    if (config.downloadReady && config.downloadUrl) {
      window.open(config.downloadUrl, "_blank", "noopener,noreferrer");
      return;
    }
    showToast("Download isn't available yet — .exe & auto-updater are coming soon.");
  }

  document.getElementById("heroDownloadBtn").addEventListener("click", handleDownloadClick);
  document.getElementById("modalDownloadBtn").addEventListener("click", handleDownloadClick);

  // Render invisible hotspots for the active screenshot
  function renderHotspots(screenId) {
    hotspotLayer.innerHTML = "";
    const screenSpots = hotspotData.screens[screenId] || [];
    const spots = hotspotData.sidebar.concat(screenSpots);

    spots.forEach(function (spot) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hotspot";
      btn.dataset.action = spot.action;
      btn.setAttribute("aria-label", spot.label);
      btn.title = spot.label;
      btn.style.left = spot.left + "%";
      btn.style.top = spot.top + "%";
      btn.style.width = spot.width + "%";
      btn.style.height = spot.height + "%";

      btn.addEventListener("click", function () {
        if (spot.action === "nav") {
          setScreen(spot.target);
        } else if (spot.action === "play") {
          attemptLaunch(spot.target || "Test");
        }
      });

      hotspotLayer.appendChild(btn);
    });
  }

  function setScreen(screenId) {
    if (!hotspotData.labels[screenId]) return;
    currentScreenBadge.textContent = "Screen: " + hotspotData.labels[screenId];

    shotImgs.forEach(function (img) {
      img.classList.toggle("active", img.dataset.shot === screenId);
    });

    shotPills.forEach(function (pill) {
      pill.classList.toggle("active", pill.dataset.nav === screenId);
    });

    renderHotspots(screenId);
  }

  shotPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      setScreen(pill.dataset.nav);
    });
  });

  toggleHintsBtn.addEventListener("click", function () {
    showHints = !showHints;
    previewStage.classList.toggle("show-hints", showHints);
    toggleHintsBtn.textContent = showHints ? "Hide Clickable Areas" : "Show Clickable Areas";
  });

  // Mobile menu
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const menuIconOpen = document.getElementById("menuIconOpen");
  const menuIconClose = document.getElementById("menuIconClose");

  function setMenuOpen(open) {
    mobileMenu.classList.toggle("hidden", !open);
    menuIconOpen.classList.toggle("hidden", open);
    menuIconClose.classList.toggle("hidden", !open);
    menuToggle.setAttribute("aria-expanded", String(open));
  }

  menuToggle.addEventListener("click", function () {
    setMenuOpen(mobileMenu.classList.contains("hidden"));
  });

  document.querySelectorAll(".mobile-link").forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuOpen(false);
    });
  });

  // Wiki accordion
  document.querySelectorAll(".wiki-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const item = trigger.closest(".wiki-item");
      const isOpen = item.getAttribute("data-open") === "true";
      item.setAttribute("data-open", String(!isOpen));
    });
  });

  // Roblox-style protocol launch check
  const launchModal = document.getElementById("launchModal");
  const launchChecking = document.getElementById("launchChecking");
  const launchCheckingText = document.getElementById("launchCheckingText");
  const launchMissing = document.getElementById("launchMissing");
  const launchMissingText = document.getElementById("launchMissingText");
  const launchOpened = document.getElementById("launchOpened");

  function showModalState(state) {
    launchChecking.classList.toggle("hidden", state !== "checking");
    launchMissing.classList.toggle("hidden", state !== "missing");
    launchOpened.classList.toggle("hidden", state !== "opened");
  }

  function closeModal() {
    launchModal.classList.add("hidden");
    clearTimeout(launchTimer);
  }

  document.getElementById("closeLaunchModal").addEventListener("click", closeModal);
  launchModal.addEventListener("click", function (event) {
    if (event.target === launchModal) closeModal();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !launchModal.classList.contains("hidden")) {
      closeModal();
    }
  });

  document.getElementById("retryLaunchBtn").addEventListener("click", function () {
    attemptLaunch(lastInstance);
  });

  function attemptLaunch(instanceName) {
    lastInstance = instanceName || "Test";
    launchModal.classList.remove("hidden");
    launchCheckingText.textContent = 'Checking if Vylox Launcher is installed to launch "' + lastInstance + '"...';
    launchMissingText.textContent = 'We couldn\'t detect Vylox Launcher on your device for "' + lastInstance + '". Download and install it to launch directly from the browser.';
    showModalState("checking");

    let appDetected = false;
    const protocolUrl = config.protocolScheme + "?instance=" + encodeURIComponent(lastInstance);

    function onDetected() {
      appDetected = true;
      clearTimeout(launchTimer);
      showModalState("opened");
      cleanup();
    }

    function onVisibilityChange() {
      if (document.hidden) onDetected();
    }

    function cleanup() {
      window.removeEventListener("blur", onDetected);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    }

    window.addEventListener("blur", onDetected);
    document.addEventListener("visibilitychange", onVisibilityChange);

    try {
      const iframe = document.createElement("iframe");
      iframe.style.display = "none";
      iframe.src = protocolUrl;
      document.body.appendChild(iframe);
      setTimeout(function () {
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
      }, 1000);
    } catch (err) {
      // Proceed to fallback prompt
    }

    clearTimeout(launchTimer);
    launchTimer = setTimeout(function () {
      cleanup();
      if (!appDetected) showModalState("missing");
    }, 1700);
  }

  // Init
  setScreen("home");
})();
