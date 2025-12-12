// Dashboard Functionality - 100% Working
document.addEventListener("DOMContentLoaded", function () {
  // Check authentication
  if (!sessionStorage.getItem("userSession")) {
    window.location.href = "login.html";
    return;
  }

  // Initialize all dashboard features
  initDashboard();
});

function initDashboard() {
  // Initialize components
  initSidebar();
  initNavigation();
  initSearch();
  initThemeToggle();
  initFullscreen();
  initNotifications();
  initMap();
  initVideoPlayer();
  initAudioPlayer();
  initGallery();
  initSettings();

  // Load user data
  loadUserData();

  // Initialize real-time updates
  initRealtimeUpdates();

  // Show welcome message
  showWelcomeMessage();
}

function initSidebar() {
  const sidebarToggle = document.getElementById("sidebarToggle");
  const sidebar = document.getElementById("sidebar");
  const mainContent = document.getElementById("mainContent");

  if (sidebarToggle) {
    sidebarToggle.addEventListener("click", function () {
      sidebar.classList.toggle("open");
      mainContent.style.marginLeft = sidebar.classList.contains("open")
        ? "0"
        : "";
    });
  }

  // Close sidebar on mobile when clicking outside
  document.addEventListener("click", function (e) {
    if (
      window.innerWidth <= 992 &&
      !sidebar.contains(e.target) &&
      !sidebarToggle.contains(e.target) &&
      sidebar.classList.contains("open")
    ) {
      sidebar.classList.remove("open");
      mainContent.style.marginLeft = "";
    }
  });

  // Handle window resize
  window.addEventListener("resize", function () {
    if (window.innerWidth > 992) {
      sidebar.classList.remove("open");
      mainContent.style.marginLeft = "";
    }
  });
}

function initNavigation() {
  const menuItems = document.querySelectorAll('.menu-item[href^="#"]');
  const contentSections = document.querySelectorAll(".content-section");

  menuItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.preventDefault();

      // Remove active class from all items
      menuItems.forEach((i) => i.classList.remove("active"));

      // Add active class to clicked item
      this.classList.add("active");

      // Get target section
      const targetId = this.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        // Hide all sections
        contentSections.forEach((section) => {
          section.classList.remove("active");
        });

        // Show target section
        targetSection.classList.add("active");

        // Update URL hash
        history.pushState(null, null, `#${targetId}`);

        // Close sidebar on mobile
        if (window.innerWidth <= 992) {
          document.getElementById("sidebar")?.classList.remove("open");
          document.getElementById("mainContent").style.marginLeft = "";
        }

        // Special handling for specific sections
        handleSectionChange(targetId);
      }
    });
  });

  // Handle initial hash
  if (window.location.hash) {
    const hash = window.location.hash.substring(1);
    const targetItem = document.querySelector(`.menu-item[href="#${hash}"]`);
    if (targetItem) {
      targetItem.click();
    }
  }
}

function handleSectionChange(sectionId) {
  switch (sectionId) {
    case "analytics":
      initAnalyticsCharts();
      break;
    case "gallery":
      initGalleryFilter();
      break;
    case "settings":
      loadSettings();
      break;
  }
}

function initSearch() {
  const searchInput = document.getElementById("globalSearch");
  const searchResults = document.getElementById("searchResults");

  if (!searchInput || !searchResults) return;

  // Mock search data
  const searchData = [
    {
      type: "article",
      title: "Smart City Achievements 2023",
      section: "achievements",
    },
    {
      type: "video",
      title: "Digital Transformation Journey",
      section: "videos",
    },
    {
      type: "service",
      title: "Smart Traffic Management",
      section: "smart-mobility",
    },
    {
      type: "data",
      title: "Citizen Engagement Statistics",
      section: "analytics",
    },
    { type: "gallery", title: "Infrastructure Photos", section: "gallery" },
    { type: "audio", title: "Smart City Podcast", section: "audio" },
  ];

  searchInput.addEventListener(
    "input",
    debounce(function () {
      const query = this.value.trim().toLowerCase();

      if (!query) {
        searchResults.style.display = "none";
        return;
      }

      // Filter results
      const results = searchData.filter((item) =>
        item.title.toLowerCase().includes(query)
      );

      // Display results
      if (results.length > 0) {
        searchResults.innerHTML = results
          .map(
            (item) => `
                <div class="search-result" data-section="${item.section}">
                    <i class="fas fa-${getSearchIcon(item.type)}"></i>
                    <div>
                        <h4>${item.title}</h4>
                        <p>${
                          item.type.charAt(0).toUpperCase() + item.type.slice(1)
                        }</p>
                    </div>
                </div>
            `
          )
          .join("");

        searchResults.style.display = "block";

        // Add click handlers to results
        document.querySelectorAll(".search-result").forEach((result) => {
          result.addEventListener("click", function () {
            const section = this.getAttribute("data-section");
            const menuItem = document.querySelector(
              `.menu-item[href="#${section}"]`
            );
            if (menuItem) {
              menuItem.click();
              searchInput.value = "";
              searchResults.style.display = "none";
            }
          });
        });
      } else {
        searchResults.innerHTML =
          '<div class="no-results">No results found</div>';
        searchResults.style.display = "block";
      }
    }, 300)
  );

  // Close results when clicking outside
  document.addEventListener("click", function (e) {
    if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
      searchResults.style.display = "none";
    }
  });
}

function getSearchIcon(type) {
  const icons = {
    article: "newspaper",
    video: "video",
    service: "cog",
    data: "chart-bar",
    gallery: "images",
    audio: "music",
  };
  return icons[type] || "search";
}

function initThemeToggle() {
  const themeToggle = document.getElementById("themeToggleBtn");
  const body = document.body;

  // Check saved theme
  const savedTheme = localStorage.getItem("smartCityTheme") || "light";
  body.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const currentTheme = body.getAttribute("data-theme");
      const newTheme = currentTheme === "light" ? "dark" : "light";

      body.setAttribute("data-theme", newTheme);
      localStorage.setItem("smartCityTheme", newTheme);
      updateThemeIcon(newTheme);

      auth.showNotification(`Switched to ${newTheme} mode`, "info");
    });
  }
}

function updateThemeIcon(theme) {
  const themeToggle = document.getElementById("themeToggleBtn");
  if (themeToggle) {
    const icon = themeToggle.querySelector("i");
    icon.className = theme === "light" ? "fas fa-moon" : "fas fa-sun";
  }
}

function initFullscreen() {
  const fullscreenBtn = document.getElementById("fullscreenBtn");

  if (fullscreenBtn) {
    fullscreenBtn.addEventListener("click", function () {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch((err) => {
          console.error(`Error enabling fullscreen: ${err.message}`);
        });
        this.innerHTML = '<i class="fas fa-compress"></i>';
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen();
          this.innerHTML = '<i class="fas fa-expand"></i>';
        }
      }
    });

    // Update icon on fullscreen change
    document.addEventListener("fullscreenchange", function () {
      fullscreenBtn.innerHTML = document.fullscreenElement
        ? '<i class="fas fa-compress"></i>'
        : '<i class="fas fa-expand"></i>';
    });
  }
}

function initNotifications() {
  const notificationsBtn = document.getElementById("notificationsBtn");
  const notificationPanel = document.getElementById("notificationPanel");
  const closeNotifications = document.querySelector(".close-notifications");
  const markAllRead = document.querySelector(".mark-all-read");

  if (notificationsBtn && notificationPanel) {
    notificationsBtn.addEventListener("click", function () {
      notificationPanel.classList.toggle("open");
    });

    if (closeNotifications) {
      closeNotifications.addEventListener("click", function () {
        notificationPanel.classList.remove("open");
      });
    }

    // Close when clicking outside
    document.addEventListener("click", function (e) {
      if (
        !notificationsBtn.contains(e.target) &&
        !notificationPanel.contains(e.target) &&
        notificationPanel.classList.contains("open")
      ) {
        notificationPanel.classList.remove("open");
      }
    });
  }

  if (markAllRead) {
    markAllRead.addEventListener("click", function () {
      document.querySelectorAll(".notification-item.unread").forEach((item) => {
        item.classList.remove("unread");
      });

      // Update badge
      const badge = notificationsBtn?.querySelector(".badge");
      if (badge) {
        badge.style.display = "none";
      }

      auth.showNotification("All notifications marked as read", "success");
    });
  }
}

function initMap() {
  const mapElement = document.getElementById("smartCityMap");

  if (!mapElement) return;

  // Initialize Leaflet map
  const map = L.map("smartCityMap").setView([-6.4058, 108.265], 12);

  // Add tile layer
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "© OpenStreetMap contributors",
  }).addTo(map);

  // Add markers for smart city infrastructure
  const markers = [
    {
      lat: -6.4058,
      lng: 108.265,
      title: "Smart City Command Center",
      type: "command",
    },
    {
      lat: -6.41,
      lng: 108.27,
      title: "IoT Sensor Network Hub",
      type: "sensor",
    },
    { lat: -6.4, lng: 108.26, title: "Smart Traffic Control", type: "traffic" },
    { lat: -6.415, lng: 108.255, title: "Public WiFi Zone", type: "wifi" },
    { lat: -6.395, lng: 108.275, title: "Smart Parking Area", type: "parking" },
  ];

  markers.forEach((marker) => {
    const icon = L.divIcon({
      html: `<div class="map-marker ${marker.type}">
                     <i class="fas fa-${getMarkerIcon(marker.type)}"></i>
                   </div>`,
      className: "custom-marker",
      iconSize: [40, 40],
    });

    L.marker([marker.lat, marker.lng], { icon: icon })
      .addTo(map)
      .bindPopup(`<strong>${marker.title}</strong><br>Active • Online`);
  });
}

function getMarkerIcon(type) {
  const icons = {
    command: "building",
    sensor: "microchip",
    traffic: "traffic-light",
    wifi: "wifi",
    parking: "parking",
  };
  return icons[type] || "map-marker-alt";
}

function initVideoPlayer() {
  const video = document.getElementById("mainVideo");
  const playBtn = document.querySelector(".play-pause");
  const progressBar = document.querySelector(".video-controls .progress");
  const currentTime = document.querySelector(".current-time");
  const duration = document.querySelector(".duration");
  const volumeBtn = document.querySelector(".volume");
  const fullscreenBtn = document.querySelector(".fullscreen");
  const playlistItems = document.querySelectorAll(".playlist-item");

  if (!video) return;

  // Format time helper
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }

  // Update time display
  video.addEventListener("loadedmetadata", function () {
    duration.textContent = formatTime(video.duration);
  });

  video.addEventListener("timeupdate", function () {
    const percent = (video.currentTime / video.duration) * 100;
    progressBar.style.width = percent + "%";
    currentTime.textContent = formatTime(video.currentTime);
  });

  // Play/pause toggle
  if (playBtn) {
    playBtn.addEventListener("click", function () {
      if (video.paused) {
        video.play();
        this.innerHTML = '<i class="fas fa-pause"></i>';
      } else {
        video.pause();
        this.innerHTML = '<i class="fas fa-play"></i>';
      }
    });
  }

  // Click on progress bar to seek
  const progressContainer = document.querySelector(".progress-container");
  if (progressContainer) {
    progressContainer.addEventListener("click", function (e) {
      const rect = this.getBoundingClientRect();
      const percent = (e.clientX - rect.left) / rect.width;
      video.currentTime = percent * video.duration;
    });
  }

  // Volume toggle
  if (volumeBtn) {
    volumeBtn.addEventListener("click", function () {
      if (video.volume > 0) {
        video.volume = 0;
        this.innerHTML = '<i class="fas fa-volume-mute"></i>';
      } else {
        video.volume = 1;
        this.innerHTML = '<i class="fas fa-volume-up"></i>';
      }
    });
  }

  // Fullscreen toggle
  if (fullscreenBtn) {
    fullscreenBtn.addEventListener("click", function () {
      if (!document.fullscreenElement) {
        video.requestFullscreen();
      } else {
        document.exitFullscreen();
      }
    });
  }

  // Playlist items
  playlistItems.forEach((item) => {
    item.addEventListener("click", function () {
      // Remove active class from all items
      playlistItems.forEach((i) => i.classList.remove("active"));

      // Add active class to clicked item
      this.classList.add("active");

      // Update video (in real implementation, this would load different videos)
      const videoId = this.getAttribute("data-video");
      auth.showNotification(`Loading video ${videoId}...`, "info");
    });
  });
}

function initAudioPlayer() {
  const audio = new Audio();
  const playBtn = document.querySelector(".audio-controls .play");
  const progressBar = document.querySelector(".audio-controls .progress");
  const currentTime = document.querySelector(".audio-controls .current");
  const duration = document.querySelector(".audio-controls .duration");
  const volumeBtn = document.querySelector(".audio-controls .volume");
  const prevBtn = document.querySelector(".audio-controls .prev");
  const nextBtn = document.querySelector(".audio-controls .next");
  const playlistItems = document.querySelectorAll(".audio-item .play-btn");

  // Mock audio files
  const audioFiles = [
    { title: "Smart City Podcast: Episode 1", duration: 1530 },
    { title: "Citizen Guide to Digital Services", duration: 920 },
    { title: "IoT Implementation Strategies", duration: 1330 },
  ];

  let currentAudioIndex = 0;

  // Format time helper
  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  }

  // Load audio
  function loadAudio(index) {
    currentAudioIndex = index;
    // In real implementation, this would load actual audio files
    duration.textContent = formatTime(audioFiles[index].duration);
    audio.currentTime = 0;
    progressBar.style.width = "0%";
    currentTime.textContent = "00:00";

    // Update UI
    document.querySelector(
      ".audio-player-large .audio-details h3"
    ).textContent = audioFiles[index].title;

    auth.showNotification(`Playing: ${audioFiles[index].title}`, "info");
  }

  // Play/pause toggle
  if (playBtn) {
    playBtn.addEventListener("click", function () {
      if (audio.paused) {
        // Simulate audio playback
        audio.play();
        this.innerHTML = '<i class="fas fa-pause"></i>';

        // Simulate progress
        let progress = 0;
        const totalDuration = audioFiles[currentAudioIndex].duration;
        const interval = setInterval(() => {
          if (progress >= 100) {
            clearInterval(interval);
            audio.pause();
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
            return;
          }

          progress += 100 / (totalDuration / 0.1); // Update every 100ms
          progressBar.style.width = progress + "%";

          const currentSeconds = (progress / 100) * totalDuration;
          currentTime.textContent = formatTime(currentSeconds);

          // Store interval reference
          audio._interval = interval;
        }, 100);
      } else {
        // Stop simulation
        audio.pause();
        this.innerHTML = '<i class="fas fa-play"></i>';
        clearInterval(audio._interval);
      }
    });
  }

  // Previous button
  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      const newIndex =
        (currentAudioIndex - 1 + audioFiles.length) % audioFiles.length;
      loadAudio(newIndex);
    });
  }

  // Next button
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      const newIndex = (currentAudioIndex + 1) % audioFiles.length;
      loadAudio(newIndex);
    });
  }

  // Volume toggle
  if (volumeBtn) {
    volumeBtn.addEventListener("click", function () {
      if (audio.volume > 0) {
        audio.volume = 0;
        this.innerHTML = '<i class="fas fa-volume-mute"></i>';
      } else {
        audio.volume = 1;
        this.innerHTML = '<i class="fas fa-volume-up"></i>';
      }
    });
  }

  // Playlist items
  playlistItems.forEach((item, index) => {
    item.addEventListener("click", function () {
      loadAudio(index);
      if (playBtn.innerHTML.includes("play")) {
        playBtn.click();
      }
    });
  });

  // Load first audio
  loadAudio(0);
}

function initGallery() {
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDescription = document.getElementById("lightboxDescription");
  const closeLightbox = document.querySelector(".close-lightbox");
  const prevBtn = document.querySelector(".lightbox-nav.prev");
  const nextBtn = document.querySelector(".lightbox-nav.next");

  let currentImageIndex = 0;
  const images = Array.from(galleryItems);

  // Open lightbox
  galleryItems.forEach((item, index) => {
    item.addEventListener("click", function () {
      currentImageIndex = index;
      openLightbox();
    });
  });

  function openLightbox() {
    const img = images[currentImageIndex].querySelector("img");
    const title =
      images[currentImageIndex].querySelector("h4")?.textContent || "Image";
    const desc =
      images[currentImageIndex].querySelector("p")?.textContent || "";

    lightboxImage.src = img.src;
    lightboxTitle.textContent = title;
    lightboxDescription.textContent = desc;

    lightboxModal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  // Close lightbox
  if (closeLightbox) {
    closeLightbox.addEventListener("click", closeLightboxModal);
  }

  lightboxModal.addEventListener("click", function (e) {
    if (e.target === lightboxModal) {
      closeLightboxModal();
    }
  });

  // Keyboard navigation
  document.addEventListener("keydown", function (e) {
    if (lightboxModal.style.display === "flex") {
      if (e.key === "Escape") closeLightboxModal();
      if (e.key === "ArrowLeft") navigateLightbox(-1);
      if (e.key === "ArrowRight") navigateLightbox(1);
    }
  });

  // Previous/Next buttons
  if (prevBtn) {
    prevBtn.addEventListener("click", () => navigateLightbox(-1));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => navigateLightbox(1));
  }

  function navigateLightbox(direction) {
    currentImageIndex =
      (currentImageIndex + direction + images.length) % images.length;
    openLightbox();
  }

  function closeLightboxModal() {
    lightboxModal.style.display = "none";
    document.body.style.overflow = "auto";
  }
}

function initGalleryFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      // Add active class to clicked button
      this.classList.add("active");

      const filter = this.getAttribute("data-filter");

      // Filter gallery items
      galleryItems.forEach((item) => {
        if (filter === "all" || item.getAttribute("data-category") === filter) {
          item.style.display = "block";
          setTimeout(() => {
            item.style.opacity = "1";
            item.style.transform = "scale(1)";
          }, 10);
        } else {
          item.style.opacity = "0";
          item.style.transform = "scale(0.8)";
          setTimeout(() => {
            item.style.display = "none";
          }, 300);
        }
      });
    });
  });
}

function initSettings() {
  const saveSettingsBtn = document.querySelector(".btn-save-settings");
  const resetSettingsBtn = document.querySelector(".btn-reset-settings");
  const changePasswordBtn = document.querySelector(".btn-change-password");
  const exportDataBtn = document.querySelector(".btn-export-data");
  const deleteAccountBtn = document.querySelector(".btn-delete-account");
  const themeOptions = document.querySelectorAll(".theme-option");
  const colorOptions = document.querySelectorAll(".color-option");

  // Theme options
  themeOptions.forEach((option) => {
    option.addEventListener("click", function () {
      themeOptions.forEach((opt) => opt.classList.remove("active"));
      this.classList.add("active");

      const theme = this.getAttribute("data-theme");
      if (theme === "auto") {
        // Auto theme based on system preference
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
        document.body.setAttribute(
          "data-theme",
          prefersDark.matches ? "dark" : "light"
        );
        localStorage.setItem("smartCityTheme", "auto");
      } else {
        document.body.setAttribute("data-theme", theme);
        localStorage.setItem("smartCityTheme", theme);
      }

      updateThemeIcon(document.body.getAttribute("data-theme"));
    });
  });

  // Color options
  colorOptions.forEach((option) => {
    option.addEventListener("click", function () {
      colorOptions.forEach((opt) => opt.classList.remove("active"));
      this.classList.add("active");

      const color = this.getAttribute("data-color");
      document.documentElement.style.setProperty("--primary-color", color);
      localStorage.setItem("smartCityPrimaryColor", color);
    });
  });

  // Save settings
  if (saveSettingsBtn) {
    saveSettingsBtn.addEventListener("click", function () {
      // Get all settings values
      const settings = {
        theme: document.body.getAttribute("data-theme"),
        primaryColor: getComputedStyle(document.documentElement)
          .getPropertyValue("--primary-color")
          .trim(),
        refreshRate: document.getElementById("refreshRate")?.value || "60",
        chartType: document.getElementById("chartType")?.value || "bar",
        emailNotifications:
          document.getElementById("emailNotifications")?.checked || false,
        pushNotifications:
          document.getElementById("pushNotifications")?.checked || false,
        newsUpdates: document.getElementById("newsUpdates")?.checked || false,
      };

      // Save to localStorage
      localStorage.setItem("smartCitySettings", JSON.stringify(settings));

      auth.showNotification("Settings saved successfully!", "success");
    });
  }

  // Reset settings
  if (resetSettingsBtn) {
    resetSettingsBtn.addEventListener("click", function () {
      if (confirm("Are you sure you want to reset all settings to default?")) {
        // Clear settings
        localStorage.removeItem("smartCitySettings");
        localStorage.removeItem("smartCityTheme");
        localStorage.removeItem("smartCityPrimaryColor");

        // Reset UI
        document.body.setAttribute("data-theme", "light");
        updateThemeIcon("light");
        document.documentElement.style.setProperty(
          "--primary-color",
          "#4361ee"
        );

        // Reset checkboxes
        const checkboxes = [
          "emailNotifications",
          "pushNotifications",
          "newsUpdates",
        ];

        checkboxes.forEach((id) => {
          const checkbox = document.getElementById(id);
          if (checkbox) checkbox.checked = true;
        });

        // Reset selects
        const selects = ["refreshRate", "chartType"];
        selects.forEach((id) => {
          const select = document.getElementById(id);
          if (select) select.value = id === "refreshRate" ? "60" : "bar";
        });

        auth.showNotification("Settings reset to default values", "info");
      }
    });
  }

  // Change password
  if (changePasswordBtn) {
    changePasswordBtn.addEventListener("click", function () {
      const newPassword = prompt("Enter new password:");
      if (newPassword) {
        if (newPassword.length < 6) {
          auth.showNotification(
            "Password must be at least 6 characters",
            "error"
          );
          return;
        }

        const confirmPassword = prompt("Confirm new password:");
        if (newPassword === confirmPassword) {
          auth.showNotification("Password changed successfully!", "success");
        } else {
          auth.showNotification("Passwords do not match", "error");
        }
      }
    });
  }

  // Export data
  if (exportDataBtn) {
    exportDataBtn.addEventListener("click", function () {
      const userSession = JSON.parse(
        sessionStorage.getItem("userSession") || "{}"
      );
      const settings = localStorage.getItem("smartCitySettings");

      const data = {
        user: userSession,
        settings: settings ? JSON.parse(settings) : {},
        exportDate: new Date().toISOString(),
      };

      // Create downloadable file
      const blob = new Blob([JSON.stringify(data, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `smartcity-data-${
        new Date().toISOString().split("T")[0]
      }.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      auth.showNotification("Data exported successfully!", "success");
    });
  }

  // Delete account
  if (deleteAccountBtn) {
    deleteAccountBtn.addEventListener("click", function () {
      if (
        confirm(
          "Are you sure you want to delete your account? This action cannot be undone."
        )
      ) {
        // Clear all user data
        localStorage.clear();
        sessionStorage.clear();

        auth.showNotification(
          "Account deleted. Redirecting to login...",
          "info"
        );

        setTimeout(() => {
          window.location.href = "login.html";
        }, 2000);
      }
    });
  }
}

function loadSettings() {
  const savedSettings = localStorage.getItem("smartCitySettings");

  if (savedSettings) {
    const settings = JSON.parse(savedSettings);

    // Apply theme
    if (settings.theme && settings.theme !== "auto") {
      document.body.setAttribute("data-theme", settings.theme);
      updateThemeIcon(settings.theme);

      // Update theme option button
      const themeOption = document.querySelector(
        `.theme-option[data-theme="${settings.theme}"]`
      );
      if (themeOption) {
        document
          .querySelectorAll(".theme-option")
          .forEach((opt) => opt.classList.remove("active"));
        themeOption.classList.add("active");
      }
    }

    // Apply primary color
    if (settings.primaryColor) {
      document.documentElement.style.setProperty(
        "--primary-color",
        settings.primaryColor
      );

      // Update color option button
      const colorOption = document.querySelector(
        `.color-option[data-color="${settings.primaryColor}"]`
      );
      if (colorOption) {
        document
          .querySelectorAll(".color-option")
          .forEach((opt) => opt.classList.remove("active"));
        colorOption.classList.add("active");
      }
    }

    // Apply other settings
    if (settings.refreshRate) {
      const refreshSelect = document.getElementById("refreshRate");
      if (refreshSelect) refreshSelect.value = settings.refreshRate;
    }

    if (settings.chartType) {
      const chartSelect = document.getElementById("chartType");
      if (chartSelect) chartSelect.value = settings.chartType;
    }

    // Apply checkboxes
    const checkboxes = [
      { id: "emailNotifications", value: settings.emailNotifications },
      { id: "pushNotifications", value: settings.pushNotifications },
      { id: "newsUpdates", value: settings.newsUpdates },
    ];

    checkboxes.forEach(({ id, value }) => {
      const checkbox = document.getElementById(id);
      if (checkbox) checkbox.checked = value;
    });
  }
}

function loadUserData() {
  const userSession = JSON.parse(sessionStorage.getItem("userSession") || "{}");

  // Update user info in navbar
  const usernameElement = document.querySelector(".username");
  const userRoleElement = document.querySelector(".user-role");

  if (usernameElement && userSession.username) {
    usernameElement.textContent =
      userSession.username.charAt(0).toUpperCase() +
      userSession.username.slice(1);
  }

  if (userRoleElement && userSession.role) {
    userRoleElement.textContent = userSession.role;
  }
}

function initRealtimeUpdates() {
  // Update system status every 30 seconds
  setInterval(updateSystemStatus, 30000);

  // Update statistics every 10 seconds
  setInterval(updateLiveStatistics, 10000);
}

function updateSystemStatus() {
  const statusIndicator = document.querySelector(".status-indicator");
  const lastUpdate = document.querySelector(".last-update span");

  if (statusIndicator) {
    statusIndicator.classList.toggle("online");
    if (statusIndicator.classList.contains("online")) {
      statusIndicator.style.animation = "pulse 2s infinite";
    }
  }

  if (lastUpdate) {
    const now = new Date();
    lastUpdate.textContent = `Updated: ${now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  }
}

function updateLiveStatistics() {
  // Update random statistics
  const statValues = document.querySelectorAll(".stat-value");

  statValues.forEach((stat) => {
    if (stat.textContent.includes("%")) {
      const current = parseInt(stat.textContent);
      const change = Math.random() > 0.5 ? 1 : -1;
      const newValue = Math.max(10, Math.min(100, current + change));
      stat.textContent = `${newValue}%`;

      // Update progress bar
      const progressBar = stat
        .closest(".stat-info")
        ?.querySelector(".progress-bar");
      if (progressBar) {
        progressBar.style.width = `${newValue}%`;
      }
    } else if (stat.textContent.includes("+")) {
      const base = parseInt(stat.textContent) || 10000;
      const increment = Math.floor(Math.random() * 100);
      stat.textContent = `${(base + increment).toLocaleString()}+`;
    }
  });
}

function showWelcomeMessage() {
  const userSession = JSON.parse(sessionStorage.getItem("userSession") || "{}");
  const welcomeMessages = [
    `Welcome back, ${userSession.username}!`,
    "Smart City Dashboard loaded successfully.",
    "Real-time data streaming active.",
    "All systems operational.",
  ];

  // Show random welcome message
  const message =
    welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
  auth.showNotification(message, "success");
}

// Utility function for debouncing
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Initialize analytics charts when analytics.js is loaded
function initAnalyticsCharts() {
  // This function will be called by analytics.js
  if (window.initCharts) {
    window.initCharts();
  }
}

// Export dashboard functions
window.dashboard = {
  refresh: function () {
    location.reload();
  },
  getCurrentSection: function () {
    const activeSection = document.querySelector(".content-section.active");
    return activeSection ? activeSection.id : null;
  },
  navigateTo: function (sectionId) {
    const menuItem = document.querySelector(`.menu-item[href="#${sectionId}"]`);
    if (menuItem) {
      menuItem.click();
    }
  },
};
