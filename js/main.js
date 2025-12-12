// Main JavaScript File - Additional Functionality
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all interactive components
  initInteractiveComponents();
  initSmoothScrolling();
  initTeamAnimations();
  initProgressBars();
  initCounters();

  // Handle continue button
  const continueBtn = document.getElementById("continueToDashboard");
  if (continueBtn) {
    continueBtn.addEventListener("click", function (e) {
      e.preventDefault();

      // Add loading animation
      this.innerHTML =
        '<i class="fas fa-spinner fa-spin"></i> Preparing Dashboard...';
      this.disabled = true;

      // Simulate loading delay
      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 2000);
    });
  }

  // Handle back to login if needed
  const backToLoginBtn = document.getElementById("backToLogin");
  if (backToLoginBtn) {
    backToLoginBtn.addEventListener("click", function () {
      localStorage.removeItem("isLoggedIn");
      window.location.href = "login.html";
    });
  }
});

function initInteractiveComponents() {
  // Member card hover effects
  const memberCards = document.querySelectorAll(".member-card");
  memberCards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-10px) scale(1.02)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)";
    });
  });

  // Contact button animations
  const contactLinks = document.querySelectorAll(".member-contact a");
  contactLinks.forEach((link) => {
    link.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-3px) rotate(5deg)";
    });

    link.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) rotate(0)";
    });
  });

  // Timeline item animations
  const timelineItems = document.querySelectorAll(".timeline-item");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateX(0)";
        }
      });
    },
    { threshold: 0.3 }
  );

  timelineItems.forEach((item, index) => {
    item.style.opacity = "0";
    item.style.transform = "translateX(-20px)";
    item.style.transition = `opacity 0.5s ease ${
      index * 0.1
    }s, transform 0.5s ease ${index * 0.1}s`;
    observer.observe(item);
  });
}

function initSmoothScrolling() {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: "smooth",
        });
      }
    });
  });
}

function initTeamAnimations() {
  // Animate team members on scroll
  const teamMembers = document.querySelectorAll(".member-card");
  const memberObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add("animate-in");
          }, index * 200);
        }
      });
    },
    { threshold: 0.1 }
  );

  teamMembers.forEach((member) => {
    memberObserver.observe(member);
  });

  // Add animation class
  const style = document.createElement("style");
  style.textContent = `
        .member-card.animate-in {
            animation: cardSlideUp 0.6s ease forwards;
        }
        
        @keyframes cardSlideUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
  document.head.appendChild(style);
}

function initProgressBars() {
  // Animate progress bars when in view
  const progressBars = document.querySelectorAll(".progress-bar");
  const progressObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const width = entry.target.style.width;
          entry.target.style.width = "0%";

          setTimeout(() => {
            entry.target.style.transition = "width 1.5s ease-in-out";
            entry.target.style.width = width;
          }, 300);
        }
      });
    },
    { threshold: 0.5 }
  );

  progressBars.forEach((bar) => {
    progressObserver.observe(bar);
  });
}

function initCounters() {
  // Animate counter numbers
  const counters = document.querySelectorAll(".stat h3");
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const finalValue = parseInt(target.textContent);
          const duration = 2000;
          const step = finalValue / (duration / 16);
          let current = 0;

          const timer = setInterval(() => {
            current += step;
            if (current >= finalValue) {
              target.textContent = finalValue.toLocaleString();
              clearInterval(timer);
            } else {
              target.textContent = Math.floor(current).toLocaleString();
            }
          }, 16);

          counterObserver.unobserve(target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => {
    if (counter.textContent.match(/^\d/)) {
      counterObserver.observe(counter);
    }
  });
}

// Utility function for notifications
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = `global-notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${
              type === "success"
                ? "check-circle"
                : type === "error"
                ? "exclamation-circle"
                : "info-circle"
            }"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;

  // Add styles dynamically
  const style = document.createElement("style");
  style.textContent = `
        .global-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4361ee;
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
            z-index: 10000;
            animation: slideInRight 0.3s ease;
            max-width: 400px;
            transform: translateX(120%);
        }
        
        .global-notification.notification-success {
            background: #10b981;
        }
        
        .global-notification.notification-error {
            background: #ef4444;
        }
        
        .global-notification .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .global-notification .notification-close {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 5px;
            border-radius: 5px;
            transition: background 0.3s ease;
        }
        
        .global-notification .notification-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(120%);
            }
            to {
                transform: translateX(0);
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
            }
            to {
                transform: translateX(120%);
            }
        }
    `;

  if (!document.getElementById("global-notification-styles")) {
    style.id = "global-notification-styles";
    document.head.appendChild(style);
  }

  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 10);

  // Close functionality
  const closeBtn = notification.querySelector(".notification-close");
  closeBtn.addEventListener("click", () => {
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

// Export functions for use in other files
window.utils = {
  showNotification,
  debounce: function (func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },
};
