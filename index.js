// Navbar mobile menu toggle and login/logout toggle

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.querySelector(".nav-hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const desktopLinks = document.querySelectorAll(".nav-link");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  const btnSignIn = document.getElementById("btnSignIn");
  const btnLogout = document.getElementById("btnLogout");
  const mobileBtnSignIn = document.getElementById("mobileBtnSignIn");
  const mobileBtnLogout = document.getElementById("mobileBtnLogout");

  let isMenuOpen = false;
  let isLoggedIn = false;

  const setAuthState = (loggedIn) => {
    isLoggedIn = loggedIn;

    const updateButtons = (signBtn, logoutBtn) => {
      if (!signBtn || !logoutBtn) return;
      if (loggedIn) {
        signBtn.classList.remove("active");
        logoutBtn.classList.add("active");
      } else {
        signBtn.classList.add("active");
        logoutBtn.classList.remove("active");
      }
    };

    updateButtons(btnSignIn, btnLogout);
    updateButtons(mobileBtnSignIn, mobileBtnLogout);
  };

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", () => {
      isMenuOpen = !isMenuOpen;
      hamburger.classList.toggle("open", isMenuOpen);
      mobileMenu.classList.toggle("open", isMenuOpen);
    });
  }

  const closeMenu = () => {
    if (!isMenuOpen) return;
    isMenuOpen = false;
    if (hamburger) hamburger.classList.remove("open");
    if (mobileMenu) mobileMenu.classList.remove("open");
  };

  // Smooth scroll for all nav links
  const handleSmoothScroll = (event) => {
    const href = event.currentTarget.getAttribute("href");
    if (!href || !href.startsWith("#")) return;

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });

    // Close mobile menu after navigation
    if (event.currentTarget.classList.contains("mobile-nav-link")) {
      closeMenu();
    }
  };

  desktopLinks.forEach((link) =>
    link.addEventListener("click", handleSmoothScroll)
  );
  mobileLinks.forEach((link) =>
    link.addEventListener("click", handleSmoothScroll)
  );

  // Login / logout toggle behavior
  const attachAuthHandlers = (signBtn, logoutBtn) => {
    if (!signBtn || !logoutBtn) return;
    signBtn.addEventListener("click", () => setAuthState(true));
    logoutBtn.addEventListener("click", () => setAuthState(false));
  };

  attachAuthHandlers(btnSignIn, btnLogout);
  attachAuthHandlers(mobileBtnSignIn, mobileBtnLogout);

  // Initialize to logged-out state visually (Sign In highlighted)
  setAuthState(false);

  // Contact form basic validation & success message
  const form = document.getElementById("contactForm");
  const successEl = document.getElementById("formSuccess");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let isValid = true;
      successEl.textContent = "";

      const fields = [
        { id: "name", required: true, type: "text" },
        { id: "email", required: true, type: "email" },
        { id: "phone", required: false, type: "text" },
        { id: "message", required: true, type: "text" },
      ];

      fields.forEach((field) => {
        const input = document.getElementById(field.id);
        if (!input) return;

        const wrapper = input.closest(".form-field");
        const errorMsg = wrapper
          ? wrapper.querySelector(".error-message")
          : null;

        if (wrapper) {
          wrapper.classList.remove("invalid");
        }
        if (errorMsg) {
          errorMsg.textContent = "";
        }

        const value = input.value.trim();

        if (field.required && !value) {
          isValid = false;
          if (wrapper) wrapper.classList.add("invalid");
          if (errorMsg) errorMsg.textContent = "This field is required.";
          return;
        }

        if (field.type === "email" && value) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(value)) {
            isValid = false;
            if (wrapper) wrapper.classList.add("invalid");
            if (errorMsg) errorMsg.textContent = "Enter a valid email.";
          }
        }
      });

      if (!isValid) return;

      form.reset();
      if (successEl) {
        successEl.textContent =
          "Thank you! We’ve received your inquiry and will reach out soon.";
      }
    });
  }
});
