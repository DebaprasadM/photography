/* =========================================================
   BEAUTY PHOTO & VIDEO
   MAIN.JS PART 1
   ---------------------------------------------------------
   CONTENT:
   1. Loader Animation
   2. Sticky Navbar
   3. Mobile Menu
   4. Smooth Scrolling
   5. Back To Top Button
   6. Utility Functions
========================================================= */

"use strict";

/* =========================================================
   DOM READY
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initStickyNavbar();
  initMobileMenu();
  initSmoothScroll();
  initBackToTop();
});

/* =========================================================
   1. LOADER ANIMATION
========================================================= */

function initLoader() {
  const loader = document.getElementById("loader");

  if (!loader) return;

  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");

      document.body.classList.add("loaded");

      setTimeout(() => {
        loader.remove();
      }, 800);
    }, 1800);
  });
}

/* =========================================================
   2. STICKY NAVBAR
========================================================= */

function initStickyNavbar() {
  const header = document.querySelector(".header");

  if (!header) return;

  window.addEventListener(
    "scroll",
    throttle(() => {
      if (window.scrollY > 80) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }, 50),
  );
}

/* =========================================================
   3. MOBILE MENU
========================================================= */

function initMobileMenu() {
  const menuBtn = document.querySelector(".menu-btn");

  const navLinks = document.querySelector(".nav-links");

  if (!menuBtn || !navLinks) {
    return;
  }

  menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");

    navLinks.classList.toggle("active");

    document.body.classList.toggle("menu-open");
  });

  /* CLOSE AFTER CLICK */

  const links = navLinks.querySelectorAll("a");

  links.forEach((link) => {
    link.addEventListener("click", () => {
      menuBtn.classList.remove("active");

      navLinks.classList.remove("active");

      document.body.classList.remove("menu-open");
    });
  });

  /* CLOSE ON OUTSIDE CLICK */

  document.addEventListener("click", (e) => {
    if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
      menuBtn.classList.remove("active");

      navLinks.classList.remove("active");

      document.body.classList.remove("menu-open");
    }
  });
}

/* =========================================================
   4. SMOOTH SCROLLING
========================================================= */

function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");

      if (targetId === "#" || targetId.length < 2) {
        return;
      }

      const target = document.querySelector(targetId);

      if (!target) return;

      e.preventDefault();

      const offset = 90;

      const top = target.offsetTop - offset;

      window.scrollTo({
        top,
        behavior: "smooth",
      });
    });
  });
}

/* =========================================================
   5. BACK TO TOP
========================================================= */

function initBackToTop() {
  const button = document.getElementById("backToTop");

  if (!button) return;

  window.addEventListener(
    "scroll",
    throttle(() => {
      if (window.scrollY > 500) {
        button.classList.add("show");
      } else {
        button.classList.remove("show");
      }
    }, 50),
  );

  button.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

/* =========================================================
   6. THROTTLE UTILITY
========================================================= */

function throttle(callback, delay = 100) {
  let waiting = false;

  return (...args) => {
    if (waiting) return;

    callback(...args);

    waiting = true;

    setTimeout(() => {
      waiting = false;
    }, delay);
  };
}

/* =========================================================
   7. DEBOUNCE UTILITY
========================================================= */

function debounce(callback, delay = 300) {
  let timeout;

  return (...args) => {
    clearTimeout(timeout);

    timeout = setTimeout(() => callback(...args), delay);
  };
}

/* =========================================================
   8. VIEWPORT CHECK
========================================================= */

function isInViewport(element) {
  const rect = element.getBoundingClientRect();

  return rect.top < window.innerHeight && rect.bottom > 0;
}

/* =========================================================
   END OF PART 1
========================================================= */
/* =========================================================
   BEAUTY PHOTO & VIDEO
   MAIN.JS PART 2
   ---------------------------------------------------------
   CONTENT:
   9. Scroll Reveal Animation
   10. Counter Animation
   11. Custom Cursor
   12. Floating Card Animation
   13. Hero Parallax Effect
   14. Performance Helpers
========================================================= */

/*
=========================================================
ADD THESE INSIDE DOMContentLoaded()
=========================================================

initScrollReveal();
initCounters();
initCustomCursor();
initFloatingCards();
initHeroParallax();

=========================================================
*/

/* =========================================================
   9. SCROLL REVEAL
========================================================= */

function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    ".reveal, .fade-up, .fade-left, .fade-right, .zoom-in, .stagger",
  );

  if (!revealElements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");

          observer.unobserve(entry.target);
        }
      });
    },

    {
      threshold: 0.15,
      rootMargin: "0px 0px -60px 0px",
    },
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });
}

/* =========================================================
   10. COUNTER ANIMATION
========================================================= */

function initCounters() {
  const counters = document.querySelectorAll(".counter");

  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        animateCounter(entry.target);

        observer.unobserve(entry.target);
      });
    },

    {
      threshold: 0.4,
    },
  );

  counters.forEach((counter) => {
    observer.observe(counter);
  });
}

function animateCounter(counter) {
  const target = Number(counter.dataset.target);

  const duration = 2000;

  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);

    const value = Math.floor(progress * target);

    counter.textContent = value.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      counter.textContent = target.toLocaleString() + "+";
    }
  }

  requestAnimationFrame(update);
}

/* =========================================================
   11. CUSTOM CURSOR
========================================================= */

function initCustomCursor() {
  const dot = document.querySelector(".cursor-dot");

  const outline = document.querySelector(".cursor-outline");

  if (!dot || !outline || window.innerWidth < 992) {
    return;
  }

  let mouseX = 0;
  let mouseY = 0;

  let outlineX = 0;
  let outlineY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
  });

  function animateCursor() {
    outlineX += (mouseX - outlineX) * 0.15;

    outlineY += (mouseY - outlineY) * 0.15;

    outline.style.transform = `translate(${outlineX}px, ${outlineY}px)`;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();

  const hoverElements = document.querySelectorAll(
    `
      a,
      button,
      .service-card,
      .portfolio-item,
      .film-card,
      .team-card,
      .package-card
      `,
  );

  hoverElements.forEach((element) => {
    element.addEventListener("mouseenter", () => {
      outline.classList.add("cursor-hover");
    });

    element.addEventListener("mouseleave", () => {
      outline.classList.remove("cursor-hover");
    });
  });
}

/* =========================================================
   12. FLOATING CARD ANIMATION
========================================================= */

function initFloatingCards() {
  const reviewCard = document.querySelector(".floating-review-card");

  const expCard = document.querySelector(".floating-exp-card");

  if (reviewCard) {
    reviewCard.animate(
      [
        {
          transform: "translateY(0px)",
        },

        {
          transform: "translateY(-15px)",
        },

        {
          transform: "translateY(0px)",
        },
      ],

      {
        duration: 3500,
        iterations: Infinity,
      },
    );
  }

  if (expCard) {
    expCard.animate(
      [
        {
          transform: "translateY(0px)",
        },

        {
          transform: "translateY(15px)",
        },

        {
          transform: "translateY(0px)",
        },
      ],

      {
        duration: 4000,
        iterations: Infinity,
      },
    );
  }
}

/* =========================================================
   13. HERO PARALLAX
========================================================= */

function initHeroParallax() {
  const heroImage = document.querySelector(".hero-showcase img");

  if (!heroImage) return;

  window.addEventListener(
    "scroll",

    throttle(() => {
      const scroll = window.pageYOffset;

      heroImage.style.transform = `translateY(${scroll * 0.08}px)`;
    }, 10),
  );
}

/* =========================================================
   14. PERFORMANCE HELPERS
========================================================= */

function lazyLoadImages() {
  const images = document.querySelectorAll("img[data-src]");

  if (!images.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const img = entry.target;

      img.src = img.dataset.src;

      observer.unobserve(img);
    });
  });

  images.forEach((img) => {
    observer.observe(img);
  });
}

/* =========================================================
   AUTO ADD REVEAL CLASS
========================================================= */

function autoRevealSections() {
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    if (!section.classList.contains("reveal")) {
      section.classList.add("reveal");
    }
  });
}

/* =========================================================
   REDUCED MOTION SUPPORT
========================================================= */

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* =========================================================
   END OF PART 2
========================================================= */
/* =========================================================
   BEAUTY PHOTO & VIDEO
   MAIN.JS PART 3
   ---------------------------------------------------------
   CONTENT:
   15. Portfolio Filter
   16. Gallery Lightbox
   17. Wedding Film Video Modal
   18. FAQ Accordion
   19. Keyboard Controls
   20. Touch Swipe Support
   21. Accessibility Enhancements
========================================================= */

/*
=========================================================
ADD THESE INSIDE DOMContentLoaded()
=========================================================

initPortfolioFilter();
initGalleryLightbox();
initVideoModal();
initFAQ();
enhanceAccessibility();

=========================================================
*/

/* =========================================================
   15. PORTFOLIO FILTER
========================================================= */

function initPortfolioFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  const portfolioItems = document.querySelectorAll(".portfolio-item");

  if (!filterButtons.length || !portfolioItems.length) {
    return;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      portfolioItems.forEach((item) => {
        if (filter === "all" || item.classList.contains(filter)) {
          item.style.display = "block";

          setTimeout(() => {
            item.style.opacity = 1;
            item.style.transform = "scale(1)";
          }, 100);
        } else {
          item.style.opacity = 0;
          item.style.transform = "scale(.9)";

          setTimeout(() => {
            item.style.display = "none";
          }, 300);
        }
      });
    });
  });
}

/* =========================================================
   16. GALLERY LIGHTBOX
========================================================= */

function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll(".portfolio-item img");

  const lightbox = document.getElementById("lightbox");

  const lightboxImage = document.getElementById("lightboxImage");

  const closeButton = document.querySelector(".lightbox-close");

  if (!galleryItems.length || !lightbox || !lightboxImage) {
    return;
  }

  let currentIndex = 0;

  const images = [...galleryItems].map((img) => img.src);

  galleryItems.forEach((image, index) => {
    image.addEventListener("click", () => {
      currentIndex = index;

      openLightbox(image.src, image.alt);
    });
  });

  closeButton?.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  function openLightbox(src, alt = "") {
    lightboxImage.src = src;
    lightboxImage.alt = alt;

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("active");

    document.body.style.overflow = "";
  }

  function nextImage() {
    currentIndex++;

    if (currentIndex >= images.length) {
      currentIndex = 0;
    }

    lightboxImage.src = images[currentIndex];
  }

  function prevImage() {
    currentIndex--;

    if (currentIndex < 0) {
      currentIndex = images.length - 1;
    }

    lightboxImage.src = images[currentIndex];
  }

  /* GLOBAL ACCESS */

  window.nextLightboxImage = nextImage;

  window.prevLightboxImage = prevImage;
}

/* =========================================================
   17. VIDEO MODAL
========================================================= */

function initVideoModal() {
  const buttons = document.querySelectorAll(".play-film-btn");

  const modal = document.getElementById("videoModal");

  const video = document.getElementById("modalVideo");

  const closeButton = document.querySelector(".video-close");

  if (!buttons.length || !modal || !video) {
    return;
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const videoSource = button.dataset.video;

      video.src = videoSource;

      modal.classList.add("active");

      document.body.style.overflow = "hidden";

      video.play();
    });
  });

  closeButton?.addEventListener("click", closeVideoModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeVideoModal();
    }
  });

  function closeVideoModal() {
    modal.classList.remove("active");

    document.body.style.overflow = "";

    video.pause();

    video.currentTime = 0;
  }

  window.closeVideoModal = closeVideoModal;
}

/* =========================================================
   18. FAQ ACCORDION
========================================================= */

function initFAQ() {
  const faqItems = document.querySelectorAll(".faq-item");

  if (!faqItems.length) return;

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    question.addEventListener("click", () => {
      const active = item.classList.contains("active");

      faqItems.forEach((faq) => {
        faq.classList.remove("active");
      });

      if (!active) {
        item.classList.add("active");
      }
    });
  });
}

/* =========================================================
   19. KEYBOARD CONTROLS
========================================================= */

document.addEventListener("keydown", (e) => {
  const lightbox = document.getElementById("lightbox");

  const videoModal = document.getElementById("videoModal");

  if (e.key === "Escape") {
    lightbox?.classList.remove("active");

    if (videoModal?.classList.contains("active")) {
      window.closeVideoModal?.();
    }
  }

  if (lightbox?.classList.contains("active")) {
    if (e.key === "ArrowRight") {
      window.nextLightboxImage?.();
    }

    if (e.key === "ArrowLeft") {
      window.prevLightboxImage?.();
    }
  }
});

/* =========================================================
   20. TOUCH SWIPE SUPPORT
========================================================= */

function enableTouchSwipe() {
  const lightbox = document.getElementById("lightbox");

  if (!lightbox) return;

  let startX = 0;

  lightbox.addEventListener("touchstart", (e) => {
    startX = e.changedTouches[0].screenX;
  });

  lightbox.addEventListener("touchend", (e) => {
    const endX = e.changedTouches[0].screenX;

    const diff = startX - endX;

    if (Math.abs(diff) < 50) {
      return;
    }

    if (diff > 0) {
      window.nextLightboxImage?.();
    } else {
      window.prevLightboxImage?.();
    }
  });
}

/* =========================================================
   21. ACCESSIBILITY
========================================================= */

function enhanceAccessibility() {
  const images = document.querySelectorAll("img");

  images.forEach((img) => {
    if (!img.hasAttribute("alt")) {
      img.alt = "Beauty Photo & Video";
    }
  });

  const buttons = document.querySelectorAll("button");

  buttons.forEach((button) => {
    if (!button.getAttribute("aria-label")) {
      const text = button.textContent.trim();

      if (text) {
        button.setAttribute("aria-label", text);
      }
    }
  });
}

/* =========================================================
   INIT TOUCH SUPPORT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  enableTouchSwipe();
});

/* =========================================================
   END OF PART 3
========================================================= */
/* =========================================================
   BEAUTY PHOTO & VIDEO
   MAIN.JS PART 4 (FINAL)
   ---------------------------------------------------------
   CONTENT:
   22. Booking Form
   23. Query Form
   24. Newsletter Form
   25. Toast Notifications
   26. API Ready Submit Handlers
   27. Final Initialization
========================================================= */

/* =========================================================
   22. BOOKING FORM
========================================================= */

function initBookingForm() {
  const form = document.getElementById("bookingForm");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!validateForm(form)) {
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');

    submitBtn.classList.add("btn-loading");

    try {
      const formData = getFormData(form);

      console.log("Booking Data:", formData);

      /*
        =====================================
        FUTURE EXPRESS API
        =====================================

        await fetch(
          "/api/booking",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json"
            },
            body: JSON.stringify(
              formData
            )
          }
        );

        */

      await wait(1200);

      showToast("Booking request submitted successfully!");

      form.reset();
    } catch (error) {
      console.error(error);

      showToast("Something went wrong.", "error");
    } finally {
      submitBtn.classList.remove("btn-loading");
    }
  });
}

/* =========================================================
   23. QUERY FORM
========================================================= */

function initQueryForm() {
  const form = document.getElementById("queryForm");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!validateForm(form)) {
      return;
    }

    try {
      const formData = getFormData(form);

      console.log("Customer Query:", formData);

      await wait(1000);

      showToast("Query submitted successfully!");

      form.reset();
    } catch (error) {
      console.error(error);

      showToast("Unable to submit query.", "error");
    }
  });
}

/* =========================================================
   24. NEWSLETTER
========================================================= */

function initNewsletterForm() {
  const form = document.getElementById("newsletterForm");

  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const emailInput = form.querySelector('input[type="email"]');

    const email = emailInput.value.trim();

    if (!isValidEmail(email)) {
      showToast("Please enter a valid email address.", "error");

      return;
    }

    try {
      console.log("Newsletter:", email);

      await wait(800);

      showToast("Successfully subscribed!");

      form.reset();
    } catch (error) {
      showToast("Subscription failed.", "error");
    }
  });
}

/* =========================================================
   25. TOAST NOTIFICATION
========================================================= */

function showToast(message, type = "success") {
  const toast = document.getElementById("toast");

  const text = document.getElementById("toastMessage");

  if (!toast || !text) return;

  text.textContent = message;

  const icon = toast.querySelector(".toast-icon i");

  if (icon) {
    if (type === "error") {
      icon.className = "fa-solid fa-circle-xmark";

      icon.style.color = "#ff4d6d";
    } else {
      icon.className = "fa-solid fa-circle-check";

      icon.style.color = "#39d98a";
    }
  }

  toast.classList.add("show");

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 4000);
}

/* =========================================================
   26. FORM VALIDATION
========================================================= */

function validateForm(form) {
  let valid = true;

  const fields = form.querySelectorAll("input, textarea, select");

  fields.forEach((field) => {
    field.classList.remove("input-error", "input-success");

    if (field.hasAttribute("required")) {
      if (!field.value.trim()) {
        field.classList.add("input-error");

        valid = false;
      } else {
        field.classList.add("input-success");
      }
    }

    if (field.type === "email") {
      if (field.value && !isValidEmail(field.value)) {
        field.classList.add("input-error");

        valid = false;
      }
    }
  });

  if (!valid) {
    showToast("Please fill all required fields correctly.", "error");
  }

  return valid;
}

/* =========================================================
   EMAIL VALIDATION
========================================================= */

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* =========================================================
   GET FORM DATA
========================================================= */

function getFormData(form) {
  const data = {};

  new FormData(form).forEach((value, key) => {
    data[key] = value;
  });

  return data;
}

/* =========================================================
   HELPER DELAY
========================================================= */

function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

/* =========================================================
   AUTO CURRENT YEAR
========================================================= */

function setCurrentYear() {
  const year = document.getElementById("currentYear");

  if (year) {
    year.textContent = new Date().getFullYear();
  }
}

/* =========================================================
   FINAL APP INIT
========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* PART 1 */

  initLoader();
  initStickyNavbar();
  initMobileMenu();
  initSmoothScroll();
  initBackToTop();

  /* PART 2 */

  initScrollReveal();
  initCounters();
  initCustomCursor();
  initFloatingCards();
  initHeroParallax();

  /* PART 3 */

  initPortfolioFilter();
  initGalleryLightbox();
  initVideoModal();
  initFAQ();
  enhanceAccessibility();
  enableTouchSwipe();

  /* PART 4 */

  initBookingForm();
  initQueryForm();
  initNewsletterForm();

  /* UTILITIES */

  lazyLoadImages();
  // autoRevealSections();
  setCurrentYear();

  console.log("Beauty Photo & Video Initialized Successfully");
});
setTimeout(() => {
  initMobileMenu();
}, 100);
/* =========================================================
   END OF MAIN.JS
========================================================= */
