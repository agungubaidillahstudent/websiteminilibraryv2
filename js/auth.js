// Authentication System - 100% Functional
document.addEventListener("DOMContentLoaded", function () {
  // Check if already logged in
  checkAuthStatus();

  // Initialize login functionality
  initLogin();

  // Initialize theme
  initTheme();
});

function checkAuthStatus() {
  const isLoggedIn = localStorage.getItem("smartCityLoggedIn");
  const currentPage = window.location.pathname.split("/").pop();

  // If logged in and trying to access login page, redirect to biodata
  if (isLoggedIn === "true" && currentPage === "login.html") {
    window.location.href = "biodata.html";
    return;
  }

  // If not logged in and trying to access protected pages, redirect to login
  const protectedPages = ["biodata.html", "dashboard.html"];
  if (!isLoggedIn && protectedPages.includes(currentPage)) {
    window.location.href = "login.html";
    return;
  }

  // If on dashboard and no session, check sessionStorage
  if (
    currentPage === "dashboard.html" &&
    !sessionStorage.getItem("userSession")
  ) {
    localStorage.removeItem("smartCityLoggedIn");
    window.location.href = "login.html";
  }
}

function initLogin() {
  const loginForm = document.getElementById("loginForm");
  const togglePassword = document.getElementById("togglePassword");
  const forgotPasswordBtn = document.getElementById("forgotPassword");
  const requestAccessBtn = document.getElementById("requestAccess");
  const loginButton = document.getElementById("loginButton");

  if (!loginForm) return;

  // Toggle password visibility
  if (togglePassword) {
    togglePassword.addEventListener("click", function () {
      const passwordInput = document.getElementById("password");
      const icon = this.querySelector("i");

      if (passwordInput.type === "password") {
        passwordInput.type = "text";
        icon.className = "fas fa-eye-slash";
      } else {
        passwordInput.type = "password";
        icon.className = "fas fa-eye";
      }
    });
  }

  // Login form submission
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    handleLogin();
  });

  // Forgot password modal
  if (forgotPasswordBtn) {
    forgotPasswordBtn.addEventListener("click", function (e) {
      e.preventDefault();
      openForgotPasswordModal();
    });
  }

  // Request access
  if (requestAccessBtn) {
    requestAccessBtn.addEventListener("click", function (e) {
      e.preventDefault();
      showNotification(
        "Access request feature would be implemented in production.",
        "info"
      );
    });
  }

  // Login button click (alternative)
  if (loginButton) {
    loginButton.addEventListener("click", handleLogin);
  }
}

function handleLogin() {
  const username = document.getElementById("username")?.value.trim();
  const password = document.getElementById("password")?.value.trim();
  const rememberMe = document.getElementById("rememberMe")?.checked;
  const loginButton = document.getElementById("loginButton");

  // Validate inputs
  if (!username || !password) {
    showNotification("Please fill in all fields", "error");
    return;
  }

  // Demo credentials (multiple options)
  const validCredentials = [
    { username: "smartcity_user", password: "indramayu123" },
    { username: "admin", password: "admin123" },
    { username: "user", password: "user123" },
    { username: "guest", password: "guest123" },
  ];

  // Check credentials
  const isValid = validCredentials.some(
    (cred) => cred.username === username && cred.password === password
  );

  if (!isValid) {
    showNotification(
      "Invalid username or password. Try: smartcity_user / indramayu123",
      "error"
    );
    return;
  }

  // Show loading state
  if (loginButton) {
    const originalText = loginButton.innerHTML;
    loginButton.innerHTML =
      '<i class="fas fa-spinner fa-spin"></i> Authenticating...';
    loginButton.disabled = true;
  }

  // Simulate API call
  setTimeout(() => {
    // Store login state
    localStorage.setItem("smartCityLoggedIn", "true");

    if (rememberMe) {
      localStorage.setItem("smartCityRemember", "true");
      localStorage.setItem("smartCityUsername", username);
    }

    // Create user session
    const userSession = {
      username: username,
      role: getRoleByUsername(username),
      loginTime: new Date().toISOString(),
      token: generateToken(),
    };

    sessionStorage.setItem("userSession", JSON.stringify(userSession));

    // Show success notification
    showNotification(
      "Login successful! Redirecting to team profile...",
      "success"
    );

    // Redirect to biodata page
    setTimeout(() => {
      window.location.href = "biodata.html";
    }, 1500);
  }, 1500);
}

function getRoleByUsername(username) {
  const roles = {
    admin: "Administrator",
    smartcity_user: "Smart City User",
    user: "Regular User",
    guest: "Guest User",
  };
  return roles[username] || "Smart City User";
}

function generateToken() {
  return (
    "token_" + Math.random().toString(36).substr(2) + Date.now().toString(36)
  );
}

function openForgotPasswordModal() {
  const modal = document.getElementById("forgotPasswordModal");
  const closeBtn = modal.querySelector(".close-modal");
  const sendBtn = document.getElementById("sendReset");

  modal.style.display = "flex";

  // Close modal
  closeBtn.onclick = function () {
    modal.style.display = "none";
  };

  // Close when clicking outside
  window.onclick = function (event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  };

  // Send reset email
  if (sendBtn) {
    sendBtn.onclick = function () {
      const email = document.getElementById("resetEmail").value;
      if (!email || !validateEmail(email)) {
        showNotification("Please enter a valid email address", "error");
        return;
      }

      showNotification("Password reset link sent to " + email, "success");
      modal.style.display = "none";
    };
  }
}

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function initTheme() {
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

      showNotification(`Switched to ${newTheme} mode`, "info");
    });
  }
}

function updateThemeIcon(theme) {
  const themeToggle =
    document.getElementById("themeToggleBtn") ||
    document.getElementById("themeToggle");

  if (themeToggle) {
    const icon = themeToggle.querySelector("i");
    if (icon) {
      icon.className = theme === "light" ? "fas fa-moon" : "fas fa-sun";
    }
  }
}

// Notification System
function showNotification(message, type = "info") {
  const container =
    document.getElementById("notificationContainer") ||
    createNotificationContainer();

  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        z-index: 9999;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
        transform: translateX(120%);
    `;

  // Add animation keyframes
  if (!document.getElementById("notification-animations")) {
    const style = document.createElement("style");
    style.id = "notification-animations";
    style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(120%); }
                to { transform: translateX(0); }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); }
                to { transform: translateX(120%); }
            }
        `;
    document.head.appendChild(style);
  }

  container.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 10);

  // Close button functionality
  const closeBtn = notification.querySelector(".notification-close");
  closeBtn.addEventListener("click", function () {
    notification.style.animation = "slideOutRight 0.3s ease";
    setTimeout(() => {
      notification.remove();
    }, 300);
  });

  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.animation = "slideOutRight 0.3s ease";
      setTimeout(() => {
        notification.remove();
      }, 300);
    }
  }, 5000);
}

function getNotificationIcon(type) {
  const icons = {
    success: "check-circle",
    error: "exclamation-circle",
    warning: "exclamation-triangle",
    info: "info-circle",
  };
  return icons[type] || "info-circle";
}

function getNotificationColor(type) {
  const colors = {
    success: "#10b981",
    error: "#ef4444",
    warning: "#f59e0b",
    info: "#3b82f6",
  };
  return colors[type] || "#3b82f6";
}

function createNotificationContainer() {
  const container = document.createElement("div");
  container.id = "notificationContainer";
  container.className = "notification-container";
  document.body.appendChild(container);
  return container;
}

// Logout functionality
function handleLogout() {
  // Clear all storage
  localStorage.removeItem("smartCityLoggedIn");
  localStorage.removeItem("smartCityRemember");
  sessionStorage.clear();

  // Show logout notification
  showNotification("Logged out successfully. Redirecting to login...", "info");

  // Redirect to login
  setTimeout(() => {
    window.location.href = "login.html";
  }, 1500);
}

// Export functions for use in other files
window.auth = {
  logout: handleLogout,
  showNotification: showNotification,
  getCurrentUser: function () {
    const session = sessionStorage.getItem("userSession");
    return session ? JSON.parse(session) : null;
  },
};

// Initialize logout button if exists
document.addEventListener("click", function (e) {
  if (e.target.closest("#logoutBtn")) {
    e.preventDefault();
    handleLogout();
  }
});
