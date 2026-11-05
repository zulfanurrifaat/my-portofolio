document.addEventListener('DOMContentLoaded', () => {
  // --- Sticky Navigation Header & Active Link Highlighting ---
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Add shadow / background to navbar when scrolled
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Dynamic active link highlighting depending on scroll position
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= (sectionTop - 150)) {
        current = section.getAttribute('id');
      }
    });

    // Map detailed sections to navbar items
    let navTarget = current;
    if (current === 'skills' || current === 'experience') {
      navTarget = 'about';
    } else if (current === 'certificates') {
      navTarget = 'projects';
    }

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${navTarget}`) {
        link.classList.add('active');
      }
    });
  });

  // --- Mobile Hamburger Navigation Toggle ---
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const navMenu = document.getElementById('nav-menu');
  const menuIcon = menuToggleBtn.querySelector('i');

  menuToggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Toggle burger/close icon
    if (navMenu.classList.contains('active')) {
      menuIcon.className = 'fa-solid fa-xmark';
    } else {
      menuIcon.className = 'fa-solid fa-bars';
    }
  });

  // Automatically close mobile menu when link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
      menuIcon.className = 'fa-solid fa-bars';
    });
  });

  // --- Intersection Observer (Scroll Reveal) ---
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once shown if we only want animate-once effect
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15, // Trigger when 15% of section is visible
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // --- Interactive IoT Lamp Simulation ---
  const iotToggleBtn = document.getElementById('iot-toggle-btn');
  const iotLampDevice = document.getElementById('iot-lamp-device');
  const circuitLine1 = document.getElementById('circuit-line-1');
  const circuitLine2 = document.getElementById('circuit-line-2');

  // Start with device active/on by default to look lively
  let isLampOn = true;
  
  function updateLampState() {
    if (isLampOn) {
      iotLampDevice.classList.add('on');
      circuitLine1.classList.add('active');
      circuitLine2.classList.add('active');
      iotToggleBtn.textContent = 'Turn Off';
      iotToggleBtn.style.background = '#EF4444'; // Red for turn-off state
      iotToggleBtn.style.borderColor = '#EF4444';
      iotToggleBtn.style.color = '#FFFFFF';
    } else {
      iotLampDevice.classList.remove('on');
      circuitLine1.classList.remove('active');
      circuitLine2.classList.remove('active');
      iotToggleBtn.textContent = 'Turn On';
      iotToggleBtn.style.background = 'var(--accent)'; // Cyan for turn-on state
      iotToggleBtn.style.borderColor = 'var(--accent)';
      iotToggleBtn.style.color = '#0A0A0A';
    }
  }

  // Initialize lamp state
  updateLampState();

  iotToggleBtn.addEventListener('click', () => {
    isLampOn = !isLampOn;
    updateLampState();
  });
});
