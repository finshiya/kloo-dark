tailwind.config = {
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#fff33e",
        "background-light": "#000000",
        "background-dark": "#0f231c",
      },
      fontFamily: { display: "Public Sans" },
      borderRadius: {
        DEFAULT: "0.25rem",
        lg: "0.5rem",
        xl: "0.75rem",
        full: "9999px",
      },
    },
  },
};


// menu toggle
const toggleBtn = document.getElementById("mobile-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const iconOpen = document.getElementById("icon-open");
const iconClose = document.getElementById("icon-close");


toggleBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  iconOpen.classList.toggle("hidden");
  iconClose.classList.toggle("hidden");
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    mobileMenu.classList.add("hidden");
    iconOpen.classList.remove("hidden");
    iconClose.classList.add("hidden");
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("opacity-100", "translate-y-0");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll("[data-animate]").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll("[data-animate]").forEach((el) => {
      el.classList.remove("opacity-0", "translate-y-6");
      el.classList.add("opacity-100", "translate-y-0");
    });
  }

  const header = document.querySelector("header");
  const onScroll = () => {
    const scrolled = window.scrollY > 8;
    if (!header) return;
    header.classList.toggle("shadow-sm", scrolled);
    header.classList.toggle("backdrop-blur-md", scrolled);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});

  // Generate CAPTCHA
  function generateCaptcha() {
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let captcha = "";
    for (let i = 0; i < 5; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captcha;
  }

  let captchaCode = generateCaptcha();
  const captchaEl = document.getElementById("captcha");
  const captchaMessage = document.getElementById("captchaMessage");
  captchaEl.innerText = captchaCode;

  // Refresh CAPTCHA
  document.getElementById("refreshCaptcha").addEventListener("click", () => {
    captchaCode = generateCaptcha();
    captchaEl.innerText = captchaCode;
    captchaMessage.innerText = "";
  });
  
// Form submission
document.getElementById("contactForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const userCaptcha = document.getElementById("captchaInput").value.trim();
  const fullName = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // CAPTCHA validation
  if (userCaptcha !== captchaCode) {
    captchaMessage.style.color = "red";
    captchaMessage.innerText = "Incorrect CAPTCHA. Try again!";
    captchaCode = generateCaptcha();
    captchaEl.innerText = captchaCode;
    document.getElementById("captchaInput").value = "";

    setTimeout(() => {
      captchaMessage.innerText = "";
      document.getElementById("captchaInput").focus();
    }, 5000);

    return;
  }

  captchaMessage.style.color = "#039123";
  captchaMessage.innerText = "Sending message...";

  try {
    const data = {
      fullName: fullName,
      email: email,
      message: message,
      type : "kloo",
    };

    const response = await fetch("https://notifications.frugalscientific.com/send-email", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const out = await response.json();

    if (out.success) {
      captchaMessage.style.color = "#039123";
      captchaMessage.innerText = "Message sent successfully!";
      document.getElementById("contactForm").reset();
    } else {
      captchaMessage.style.color = "red";
      captchaMessage.innerText = "Failed to send message!";
    }

  } catch (error) {
    console.error(error);
    captchaMessage.style.color = "red";
    captchaMessage.innerText = "Server error!";
  }

  // Reset CAPTCHA
  captchaCode = generateCaptcha();
  captchaEl.innerText = captchaCode;
  document.getElementById("captchaInput").value = "";

  setTimeout(() => {
    captchaMessage.innerText = "";
  }, 5000);
});


   /* LOADER SPINNER */
  window.addEventListener("load", function () {
    const loader = document.getElementById("page-loader");
    loader.style.opacity = "0";
    loader.style.transition = "opacity 0.4s ease";

    setTimeout(() => {
      loader.style.display = "none";
    }, 400);
  });



  // testimonial
var swiper = new Swiper(".mySwiper", {
  loop: true,
  spaceBetween: 24,
  slidesPerView: 1,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 },
  },
});