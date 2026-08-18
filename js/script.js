// initial dom load
document.addEventListener("DOMContentLoaded", () => {
  initTheme();

  initMobileMenu();

  initNavbarScroll();

  initRevealAnimations();

  initActiveNavigation();

  initCurrentYear();

  initDemoButtons();

  initSmoothScroll();
});

// dark and light mode
function initTheme() {
  const themeToggle = document.getElementById("themeToggle");

  const themeToggleMobile = document.getElementById("themeToggleMobile");

  const savedTheme = localStorage.getItem("Petstay-theme");

  //   save theme for use next time
  if (savedTheme === "dark") {
    document.documentElement.classList.add("dark");
  } else if (savedTheme === "light") {
    document.documentElement.classList.remove("dark");
  } else {
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    if (prefersDark) {
      document.documentElement.classList.add("dark");
    }
  }

  updateThemeIcons();

  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
  }

  if (themeToggleMobile) {
    themeToggleMobile.addEventListener("click", toggleTheme);
  }
}

// toggle theme
function toggleTheme() {
  const html = document.documentElement;

  html.classList.toggle("dark");

  const isDark = html.classList.contains("dark");

  /*
   * Save user's choice.
   */

  localStorage.setItem("pawstay-theme", isDark ? "dark" : "light");

  updateThemeIcons();
}

// update theme icons
function updateThemeIcons() {
  const themeToggle = document.getElementById("themeToggle");

  const themeToggleMobile = document.getElementById("themeToggleMobile");

  const isDark = document.documentElement.classList.contains("dark");

  const icon = isDark ? "☀️" : "🌙";

  if (themeToggle) {
    themeToggle.textContent = icon;

    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode",
    );
  }

  if (themeToggleMobile) {
    themeToggleMobile.textContent = icon;

    themeToggleMobile.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode",
    );
  }
}

// mobile menu
function initMobileMenu() {
  const menuButton = document.getElementById("mobileMenuButton");

  const mobileMenu = document.getElementById("mobileMenu");

  if (!menuButton || !mobileMenu) {
    return;
  }

  menuButton.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");

    const isOpen = !mobileMenu.classList.contains("hidden");

    menuButton.textContent = isOpen ? "✕" : "☰";

    menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  const mobileLinks = mobileMenu.querySelectorAll("a");

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");

      menuButton.textContent = "☰";

      menuButton.setAttribute("aria-label", "Open menu");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !mobileMenu.classList.contains("hidden")) {
      mobileMenu.classList.add("hidden");

      menuButton.textContent = "☰";

      menuButton.setAttribute("aria-label", "Open menu");
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) {
      mobileMenu.classList.add("hidden");

      menuButton.textContent = "☰";
    }
  });
}

// Navbar scroll effort
function initNavbarScroll() {
  const navbar = document.querySelector("nav");

  if (!navbar) {
    return;
  }

  function updateNavbar() {
    if (window.scrollY > 20) {
      navbar.classList.add("navbar-scrolled");
    } else {
      navbar.classList.remove("navbar-scrolled");
    }
  }

  updateNavbar();

  window.addEventListener("scroll", updateNavbar, {
    passive: true,
  });
}

// scroll reveal animation
function initRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");

  if (!elements.length) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    },
  );

  elements.forEach((element) => {
    observer.observe(element);
  });
}

// active navigation
function initActiveNavigation() {
  const currentPage = window.location.pathname.split("/").pop();

  const page = currentPage === "" ? "index.html" : currentPage;

  const navLinks = document.querySelectorAll("nav a[href]");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");

    if (
      !href ||
      href.startsWith("#") ||
      href.startsWith("http") ||
      href.startsWith("mailto:")
    ) {
      return;
    }

    const linkPage = href.split("/").pop();

    if (linkPage === page) {
      link.classList.remove("text-gray-600", "dark:text-gray-300");

      link.classList.add("text-primary");
    }
  });
}

// showing a current year
function initCurrentYear() {
  const yearElements = document.querySelectorAll("#year");

  const currentYear = new Date().getFullYear();

  yearElements.forEach((element) => {
    element.textContent = currentYear;
  });
}

// demo buttons
function initDemoButtons() {
  const buttons = document.querySelectorAll("[data-demo-submit]");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      showToast("Thanks! This feature will be connected to the backend soon.");
    });
  });
}

// Toast notification
function showToast(message) {
  const oldToast = document.querySelector(".toast-message");

  if (oldToast) {
    oldToast.remove();
  }

  const toast = document.createElement("div");

  toast.className = "toast-message";

  toast.textContent = message;

  document.body.appendChild(toast);

  //   for auto remove
  setTimeout(() => {
    toast.style.opacity = "0";

    toast.style.transform = "translateY(10px)";

    toast.style.transition = "all 0.3s ease";

    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

// smooth scroll
function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);

      if (!target) {
        return;
      }

      event.preventDefault();

      const navbar = document.querySelector("nav");

      const navbarHeight = navbar ? navbar.offsetHeight : 0;

      const targetPosition =
        target.getBoundingClientRect().top + window.scrollY - navbarHeight - 10;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });
}

// loading
window.addEventListener("load", () => {
  document.body.classList.add("page-loaded");
});

// prevent links jumping
document.addEventListener("click", (event) => {
  const link = event.target.closest('a[href="#"]');

  if (!link) {
    return;
  }

  if (link.hasAttribute("data-real-link")) {
    return;
  }

  event.preventDefault();

  showToast("This feature is coming soon!");
});
