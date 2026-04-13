
const canvas = document.getElementById("bg");
const ctx = canvas.getContext("2d");

let orbs = [];
const ORB_COUNT = 40;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

class Orb {
  constructor() {
    this.reset();
  }

  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;

    // ✅ Smaller, more elegant circles
    this.radius = Math.random() * 20 + 5;

    // smooth slow motion
    this.dx = (Math.random() - 0.5) * 0.25;
    this.dy = (Math.random() - 0.5) * 0.25;

    // subtle glow
    this.opacity = Math.random() * 0.25 + 0.08;
  }

  move() {
    this.x += this.dx;
    this.y += this.dy;

    // bounce edges smoothly
    if (this.x < 0 || this.x > canvas.width) this.dx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.dy *= -1;
  }

  draw() {
    const gradient = ctx.createRadialGradient(
      this.x, this.y, this.radius * 0.2,
      this.x, this.y, this.radius
    );

    gradient.addColorStop(0, `rgba(0,255,180,${this.opacity})`);
    gradient.addColorStop(1, "rgba(0,255,180,0)");

    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
  }
}

// create orbs
for (let i = 0; i < ORB_COUNT; i++) {
  orbs.push(new Orb());
}

function drawConnections() {
  for (let i = 0; i < orbs.length; i++) {
    for (let j = i + 1; j < orbs.length; j++) {
      let dx = orbs[i].x - orbs[j].x;
      let dy = orbs[i].y - orbs[j].y;
      let dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 120) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(0,255,180,${0.04 - dist / 3500})`;
        ctx.lineWidth = 1;
        ctx.moveTo(orbs[i].x, orbs[i].y);
        ctx.lineTo(orbs[j].x, orbs[j].y);
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.fillStyle = "rgba(3, 23, 18, 0.25)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  orbs.forEach(o => {
    o.move();
    o.draw();
  });

  drawConnections();

  requestAnimationFrame(animate);
}

animate();


//=========================GSAP =========================//

  gsap.registerPlugin(ScrollTrigger);

    function splitText() {
        const titles = document.querySelectorAll('.main-title');
        titles.forEach(t => {
            const text = t.getAttribute('data-text');
            t.innerHTML = '';
            [...text].forEach(c => {
                const span = document.createElement('span');
                span.className = 'char';
                span.innerHTML = c === ' ' ? '&nbsp;' : c;
                t.appendChild(span);
            });
        });
    }
    splitText();

    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.from("nav", { y: -30, opacity: 0, duration: 1 })
      .from(".user-name", { opacity: 0, y: 20, duration: 1 }, "-=1")
      .from(".text-front .char, .text-behind .char", {
          opacity: 0,
          y: 60,
          rotationX: -90,
          stagger: 0.04,
          duration: 1.2
      }, "-=0.8")
      .from(".bridge-tagline", { opacity: 0, y: 15, duration: 1 }, "-=0.6")
      .to(".hero-cta-btn", { 
          opacity: 1, 
          y: 0, 
          duration: 0.8 
      }, "-=0.4")
      .from(".hero-subtitle", { opacity: 0, y: 15, duration: 1 }, "-=0.4");

    // Motion Effect
    gsap.to(".main-title-group", {
        y: -10,
        duration: 2.5,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1
    });

    // Lighting Pulse
    gsap.to(".text-behind .char", {
        textShadow: "0px 0px 15px #46b499, 0px 0px 30px #D4AF37",
        color: "#ffffff",
        duration: 1,
        stagger: { each: 0.1, yoyo: true, repeat: -1 },
        ease: "power1.inOut"
    });


        //=======================Skills Section GSAP======================//

    // Initial Appearance
    gsap.from(".skill-wide-card", {
        scrollTrigger: {
            trigger: ".skills-column-wrapper",
            start: "top 85%",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    });

    // Bar Animation
    gsap.utils.toArray(".skill-fill").forEach(fill => {
        gsap.to(fill, {
            scrollTrigger: {
                trigger: fill,
                start: "top 95%",
            },
            width: fill.getAttribute("data-width"),
            duration: 2,
            ease: "expo.out"
        });
    });
    // ==========end=============//

(function() {
  "use strict";

  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
  }

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });



  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Init typed.js
   */
  const selectTyped = document.querySelector('.typed');
  if (selectTyped) {
    let typed_strings = selectTyped.getAttribute('data-typed-items');
    typed_strings = typed_strings.split(',');
    new Typed('.typed', {
      strings: typed_strings,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000
    });
  }

  /**
   * Animate the skills items on reveal
   */
  let skillsAnimation = document.querySelectorAll('.skills-animation');
  skillsAnimation.forEach((item) => {
    new Waypoint({
      element: item,
      offset: '80%',
      handler: function(direction) {
        let progress = item.querySelectorAll('.progress .progress-bar');
        progress.forEach(el => {
          el.style.width = el.getAttribute('aria-valuenow') + '%';
        });
      }
    });
  });

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);

})();