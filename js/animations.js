// js/animations.js

// Make sure GSAP and ScrollTrigger are loaded before running this
document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    // Initial fade in for the whole <body> or loader
    gsap.from("body", { duration: 1, opacity: 0, ease: "power2.inOut" });

    // Hero Section staggered animations
    const heroElements = document.querySelectorAll(".fade-up-hero");
    if (heroElements.length > 0) {
      gsap.fromTo(heroElements, 
        { y: 50, opacity: 0, autoAlpha: 0 },
        { 
          y: 0, 
          opacity: 1, 
          autoAlpha: 1, 
          duration: 1, 
          stagger: 0.15, 
          ease: "power3.out",
          delay: 0.2
        }
      );
    }

    // Scroll-triggered staggered animations (Services, Doctor, Features)
    const scrollElements = document.querySelectorAll(".fade-up-scroll");
    scrollElements.forEach(el => {
      gsap.fromTo(el, 
        { y: 40, opacity: 0, autoAlpha: 0 },
        {
          scrollTrigger: {
            trigger: el,
            start: "top 85%", // Trigger when top of element is 85% down viewport
            toggleActions: "play none none reverse"
          },
          y: 0,
          opacity: 1,
          autoAlpha: 1,
          duration: 0.8,
          ease: "power2.out"
        }
      );
    });

    // Stats Counter Animation (Triggered when entering viewport)
    const counters = document.querySelectorAll(".counter");
    if (counters.length > 0) {
      ScrollTrigger.create({
        trigger: ".stats-section",
        start: "top 80%",
        onEnter: () => {
          counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            gsap.to(counter, {
              innerHTML: target,
              duration: 2,
              ease: "power1.out",
              snap: { innerHTML: 1 },
              onUpdate: function() {
                // Ensure no decimals are shown
                counter.innerHTML = Math.round(this.targets()[0].innerHTML);
              }
            });
          });
        },
        once: true // Only animate once
      });
    }

  } else {
    console.warn("GSAP or ScrollTrigger not loaded.");
    // Fallback: simply show elements if GSAP fails
    document.querySelectorAll(".fade-up-hero, .fade-up-scroll").forEach(el => {
      el.style.opacity = 1;
      el.style.visibility = "visible";
      el.style.transform = "translateY(0)";
    });
  }
});

// 3D Floating Tooth — Hero Section
function initToothModel() {
  const canvas = document.getElementById('tooth-3d-canvas');
  if (!canvas) return;
  
  if (window.innerWidth < 768) {
    canvas.style.display = 'none';
    return;
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

  renderer.setSize(400, 400);
  renderer.setClearColor(0x000000, 0);
  canvas.appendChild(renderer.domElement);

  // Tooth shape using merged geometries
  const toothGroup = new THREE.Group();

  // Main tooth body
  const bodyGeo = new THREE.CapsuleGeometry ? 
    new THREE.CapsuleGeometry(0.6, 1.2, 8, 16) :
    new THREE.CylinderGeometry(0.5, 0.6, 1.4, 16);
  const toothMat = new THREE.MeshPhongMaterial({
    color: 0xF5F5F0,
    shininess: 100,
    specular: 0xFFFFFF,
    transparent: true,
    opacity: 0.95
  });
  const toothBody = new THREE.Mesh(bodyGeo, toothMat);
  toothGroup.add(toothBody);

  // Root 1
  const root1Geo = new THREE.CylinderGeometry(0.15, 0.05, 0.8, 8);
  const root1 = new THREE.Mesh(root1Geo, toothMat);
  root1.position.set(-0.25, -1.1, 0);
  root1.rotation.z = 0.2;
  toothGroup.add(root1);

  // Root 2
  const root2Geo = new THREE.CylinderGeometry(0.15, 0.05, 0.8, 8);
  const root2 = new THREE.Mesh(root2Geo, toothMat);
  root2.position.set(0.25, -1.1, 0);
  root2.rotation.z = -0.2;
  toothGroup.add(root2);

  scene.add(toothGroup);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0x0A7EA4, 2, 10);
  pointLight1.position.set(3, 3, 3);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0x4CAF82, 1, 10);
  pointLight2.position.set(-3, -2, 2);
  scene.add(pointLight2);

  camera.position.z = 4;

  // Floating + rotation animation
  let floatAngle = 0;
  function animate() {
    requestAnimationFrame(animate);
    floatAngle += 0.01;
    toothGroup.rotation.y += 0.008;
    toothGroup.position.y = Math.sin(floatAngle) * 0.15;
    renderer.render(scene, camera);
  }
  animate();
}

// Initialize 3D tilt on all service cards
function initTiltCards() {
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
      max: 15,
      speed: 400,
      glare: true,
      "max-glare": 0.3,
      scale: 1.05
    });
  }
}

// Floating Particles — Hero Background
function initParticles() {
  // Skip particles on mobile — performance
  if (window.innerWidth < 768) return;
  if (typeof particlesJS === 'undefined') return;

  particlesJS('particles-js', {
    particles: {
      number: { value: 40, density: { enable: true, value_area: 800 } },
      color: { value: ['#0A7EA4', '#4CAF82', '#1A3C5E'] },
      shape: { type: 'circle' },
      opacity: { value: 0.4, random: true },
      size: { value: 3, random: true },
      line_linked: {
        enable: true,
        distance: 150,
        color: '#0A7EA4',
        opacity: 0.2,
        width: 1
      },
      move: {
        enable: true,
        speed: 1.5,
        direction: 'none',
        random: true,
        out_mode: 'out'
      }
    },
    interactivity: {
      detect_on: 'canvas',
      events: {
        onhover: { enable: true, mode: 'repulse' },
        onclick: { enable: false }
      }
    },
    retina_detect: true
  });
}


window.addEventListener('load', () => {
  initToothModel();
  initTiltCards();
  initParticles();
});
