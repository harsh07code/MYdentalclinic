// js/main.js

document.addEventListener("DOMContentLoaded", () => {
  // Mobile Menu Toggle
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger) {
    // Accessibility: init aria-expanded
    hamburger.setAttribute("aria-expanded", "false");
    
    // Create backdrop element
    const backdrop = document.createElement("div");
    backdrop.className = "menu-backdrop";
    document.body.appendChild(backdrop);
    
    function closeMenu() {
      hamburger.classList.remove("active");
      navLinks.classList.remove("active");
      backdrop.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
    
    hamburger.addEventListener("click", () => {
      const isActive = hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
      backdrop.classList.toggle("active");
      hamburger.setAttribute("aria-expanded", isActive);
      
      // Prevent scrolling when menu is open
      if (isActive) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "";
      }
    });
    
    // Close menu when clicking backdrop
    backdrop.addEventListener("click", closeMenu);

    // Close mobile menu when clicking a link
    document.querySelectorAll(".nav-links a:not(.dropdown > a)").forEach(link => {
      link.addEventListener("click", closeMenu);
    });
  }

  // Sticky Navbar background/shadow on scroll
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Testimonial Auto-Play Slider (Basic Implementation)
  const slides = document.querySelectorAll(".testimonial-slide");
  if (slides.length > 1) {
    let currentSlide = 0;
    setInterval(() => {
      slides[currentSlide].classList.remove("active");
      slides[currentSlide].style.display = "none";
      
      currentSlide = (currentSlide + 1) % slides.length;
      
      slides[currentSlide].classList.add("active");
      slides[currentSlide].style.display = "block";
    }, 4000);
  }

  // FAQ Accordion (used on FAQ Page)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    if (question) {
      question.addEventListener('click', () => {
        // Optional: Close others
        // faqItems.forEach(i => { if(i !== item) i.classList.remove('active'); });
        item.classList.toggle('active');
        const icon = question.querySelector('i.fas');
        if (icon) {
          if (item.classList.contains('active')) {
            icon.classList.replace('fa-plus', 'fa-minus');
          } else {
            icon.classList.replace('fa-minus', 'fa-plus');
          }
        }
      });
    }
  });
});
