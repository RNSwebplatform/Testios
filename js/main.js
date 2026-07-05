(function () {
  "use strict";

  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  const bookingForm = document.getElementById("booking-form");
  const carSelect = document.getElementById("car-select");
  const toast = document.getElementById("toast");
  const toastMessage = document.getElementById("toast-message");

  const carMap = {
    "Volkswagen Golf 8 R": "golf",
    "Mercedes-Benz C-Klasse": "mercedes",
    "BMW 3 Serie": "bmw",
    "Audi A4 Avant": "audi",
  };

  /* Mobile menu */
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      mobileNav.hidden = isOpen;
      mobileNav.classList.toggle("is-open", !isOpen);
      document.body.style.overflow = isOpen ? "" : "hidden";
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
        mobileNav.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }

  /* Reserve buttons on car cards */
  document.querySelectorAll(".car-reserve").forEach((btn) => {
    btn.addEventListener("click", () => {
      const carName = btn.dataset.carName;
      const value = carMap[carName];

      if (carSelect && value) {
        carSelect.value = value;
      }

      document.getElementById("reserveer")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* Date inputs — min date today */
  const today = new Date().toISOString().split("T")[0];
  const pickupInput = bookingForm?.querySelector('[name="pickup"]');
  const returnInput = bookingForm?.querySelector('[name="return"]');

  if (pickupInput) {
    pickupInput.min = today;
    pickupInput.addEventListener("change", () => {
      if (returnInput) {
        returnInput.min = pickupInput.value || today;
        if (returnInput.value && returnInput.value < pickupInput.value) {
          returnInput.value = pickupInput.value;
        }
      }
    });
  }

  if (returnInput) {
    returnInput.min = today;
  }

  /* Form submit */
  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = new FormData(bookingForm);
      const name = formData.get("name");
      const car = carSelect?.selectedOptions[0]?.textContent || "auto";

      showToast(`Bedankt ${name}! We bevestigen je ${car.split(" — ")[0]} binnen 2 uur.`);

      bookingForm.reset();
      if (pickupInput) pickupInput.min = today;
      if (returnInput) returnInput.min = today;
    });
  }

  function showToast(message) {
    if (!toast || !toastMessage) return;

    toastMessage.textContent = message;
    toast.hidden = false;

    requestAnimationFrame(() => {
      toast.classList.add("is-visible");
    });

    setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => {
        toast.hidden = true;
      }, 400);
    }, 4500);
  }

  /* Scroll reveal */
  const revealElements = document.querySelectorAll(
    ".car-card, .about-grid, .steps-list li, .booking-inner, .contact-grid"
  );

  revealElements.forEach((el) => el.classList.add("reveal"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealElements.forEach((el) => observer.observe(el));

  /* Header shadow on scroll */
  const header = document.querySelector(".site-header");
  let lastScroll = 0;

  window.addEventListener(
    "scroll",
    () => {
      const current = window.scrollY;
      if (!header) return;

      if (current > 60) {
        header.style.boxShadow = "0 4px 24px rgba(12, 31, 31, 0.08)";
      } else {
        header.style.boxShadow = "none";
      }

      lastScroll = current;
    },
    { passive: true }
  );
})();
