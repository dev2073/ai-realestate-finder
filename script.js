// Mobile menu functionality
document.addEventListener("DOMContentLoaded", function () {
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navMenu = document.querySelector(".nav-menu");

  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener("click", function () {
      navMenu.classList.toggle("nav-menu-open");
    });
  }

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('a[href^="#"]');
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        const navHeight = document.querySelector(".navbar").offsetHeight;
        const targetPosition = targetElement.offsetTop - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });

  // Add scroll effect to navbar
  let lastScrollTop = 0;
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", function () {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > lastScrollTop && scrollTop > 100) {
      navbar.style.transform = "translateY(-100%)";
    } else {
      navbar.style.transform = "translateY(0)";
    }

    // Add background blur effect when scrolling
    if (scrollTop > 50) {
      navbar.style.backgroundColor = "hsla(240, 10%, 98%, 0.95)";
    } else {
      navbar.style.backgroundColor = "hsla(240, 10%, 98%, 0.8)";
    }

    lastScrollTop = scrollTop;
  });

  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe elements for animation
  const animatedElements = document.querySelectorAll(
    ".benefit-card, .why-card, .faq-card, .testimonial-card, .cta-card"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });

  // CTA Button click handlers
  const ctaButtons = document.querySelectorAll(".btn-cta, .btn-cta-final");
  ctaButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Here you would typically redirect to your survey/form
      // For now, we'll just show an alert
      //alert(
      //"Reindirizzamento al questionario...\n\nIn una implementazione reale, questo porterebbe al tuo form di feedback.";
      //);

      // Example of actual redirect:
      window.open(
        "https://docs.google.com/forms/d/e/1FAIpQLSd8lLIrES45T_xkKM8m2IVn3oMF_VzVNCQKLowS_PvpcN0hMw/viewform",
        "_blank"
      );
    });
  });

  // Add hover effects to cards
  const cards = document.querySelectorAll(
    ".benefit-card, .why-card, .faq-card"
  );
  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-8px)";
    });

    card.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0)";
    });
  });

  // Typewriter effect for hero title (optional enhancement)
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    const text = heroTitle.textContent;
    heroTitle.textContent = "";
    let i = 0;

    function typeWriter() {
      if (i < text.length) {
        heroTitle.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
      }
    }

    // Start typewriter effect after a short delay
    setTimeout(typeWriter, 500);
  }

  // Add parallax effect to floating icons
  window.addEventListener("scroll", function () {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;

    const floatingIcons = document.querySelectorAll(".floating-icon");
    floatingIcons.forEach((icon, index) => {
      const speed = 0.3 + index * 0.1;
      icon.style.transform = `translateY(${scrolled * speed}px)`;
    });
  });

  // Add loading animation
  window.addEventListener("load", function () {
    document.body.classList.add("loaded");
  });
});

// Add CSS for mobile menu
const additionalCSS = `
.navbar {
    transition: transform 0.3s ease, background-color 0.3s ease;
}

.nav-menu-open {
    display: flex;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--background);
    border-top: 1px solid var(--border);
    padding: 1rem;
    gap: 1rem;
}

@media (max-width: 768px) {
    .nav-menu-open {
        display: flex;
    }
}

body.loaded {
    opacity: 1;
}

body {
    opacity: 0;
    transition: opacity 0.3s ease;
}
`;

// Inject additional CSS
const style = document.createElement("style");
style.textContent = additionalCSS;
document.head.appendChild(style);
