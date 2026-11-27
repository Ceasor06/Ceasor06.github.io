// if someone lands on your page with #footer-contact in the URL, remove it immediately
if (window.location.hash === "#footer-contact") {
  // scroll back to top instantly
  window.scrollTo(0, 0);
  // remove the hash without reloading
  history.replaceState(null, "", window.location.pathname + window.location.search);
}



// Check for a saved theme in localStorage
const savedTheme = localStorage.getItem('theme');

// Apply saved theme or default to light-theme
document.body.classList.remove('light-theme', 'dark-theme');

document.body.classList.add(
  savedTheme === 'dark-theme' ? 'dark-theme' : 'light-theme'
);

// Select the animated theme toggle
const themeToggleBtn = document.getElementById('theme-toggle');

// Update accessibility label
function updateThemeLabel() {
  const isDark = document.body.classList.contains('dark-theme');

  themeToggleBtn.setAttribute(
    'aria-label',
    isDark ? 'Switch to light mode' : 'Switch to dark mode'
  );
}

updateThemeLabel();

// Animated theme transition
themeToggleBtn.addEventListener('click', () => {

  const isDark =
    document.body.classList.contains('dark-theme');

  const newTheme =
    isDark ? 'light-theme' : 'dark-theme';

  const applyTheme = () => {
    document.body.classList.remove(
      'light-theme', 'dark-theme'
    );

    document.body.classList.add(newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeLabel();
  };

  // Fallback for unsupported browsers
  if (
    !document.startViewTransition ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    applyTheme();
    return;
  }

  // Start the animation from the theme icon
  const rect = themeToggleBtn.getBoundingClientRect();

  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;

  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  const root = document.documentElement;

  root.style.setProperty('--theme-x', `${x}px`);
  root.style.setProperty('--theme-y', `${y}px`);
  root.style.setProperty('--theme-radius', `${radius}px`);

  root.classList.add('theme-transition');

  const transition = document.startViewTransition(applyTheme);

  transition.finished.finally(() => {
    root.classList.remove('theme-transition');
  });
  });
// Smooth scroll to Skills Section
function scrollToSkills() {
  const modal = document.getElementById('skills-modal');

  if (modal && !modal.open) {
    modal.showModal();

    // Center each SVG's artwork
    modal.querySelectorAll('.skill-item > svg').forEach(svg => {
      const box = svg.getBBox();
      const view = svg.viewBox.baseVal;

      if (!box.width || !box.height ||
          !view.width || !view.height) return;

      const x = box.x + (box.width - view.width) / 2;
      const y = box.y + (box.height - view.height) / 2;

      svg.setAttribute(
        'viewBox',
        `${x} ${y} ${view.width} ${view.height}`
      );
    });
  }
}
// Close Skills modal when clicking outside
const skillsModal = document.getElementById('skills-modal');

skillsModal.addEventListener('click', (event) => {
  if (event.target !== skillsModal) return;

  const rect = skillsModal.getBoundingClientRect();

  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  ) {
    skillsModal.close();
  }
});

// intercept the footer‐contact link so it never sticks the hash in the URL
const footerLink = document.querySelector('a[href="#footer-contact"]');
if (footerLink) {
  footerLink.addEventListener('click', e => {
    e.preventDefault();
    document
      .getElementById('footer-contact')
      .scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', window.location.pathname + window.location.search);
  });
}


document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.work-item');
  let current = 0;
  setInterval(() => {
    items[current].classList.remove('active');
    current = (current + 1) % items.length;
    items[current].classList.add('active');
  }, 3000);
});


document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.work-experience-card .work-item');
  const dots  = document.querySelectorAll('.work-dots .dot');
  let current = 0;

  setInterval(() => {
    // hide current
    items[current].classList.remove('active');
    dots[current].classList.remove('active');

    // advance index
    current = (current + 1) % items.length;

    // show next
    items[current].classList.add('active');
    dots[current].classList.add('active');
  }, 3000);
});
// -- on DOM ready, sequence the load‑in fades --
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.fade-in').forEach(el => {
    // force a tiny timeout so CSS has parsed
    setTimeout(() => el.classList.add('animate'), 50);
  });
});

// -- on scroll, fade in any .scroll-fade-in when they hit the viewport --
const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.38 });

document.querySelectorAll('.scroll-fade-in').forEach(el => {
  observer.observe(el);
});




// your existing constants
// const fullText   = "Hi! I'm Atharv 👋";
// const out        = document.getElementById("typing-header");
// let   pos        = 0;
// const charDelay  = 150;    // ms between each character
// const startDelay = 1000;   // ms before we kick off typing

// function typeChar() {
//   if (pos < fullText.length) {
//     out.textContent += fullText[pos++];
//     setTimeout(typeChar, charDelay);
//   }
// }

// window.addEventListener("DOMContentLoaded", () => {
//   setTimeout(typeChar, startDelay);
// });


document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.new-card').forEach(card => {
    const images = card.querySelectorAll('.fun-image');

    if (images.length < 2) return;

    let current = 0;
    let timer;

    const mobile = window.matchMedia('(max-width: 768px)');

    const showNext = () => {
      images[current].classList.remove('active');
      current = (current + 1) % images.length;
      images[current].classList.add('active');
    };

    const start = () => {
      clearInterval(timer);
      timer = setInterval(showNext, 2000);
    };

    const stop = () => {
      clearInterval(timer);
      images.forEach((img, idx) =>
        img.classList.toggle('active', idx === 0)
      );
      current = 0;
    };

    // Desktop: activate on hover
    card.addEventListener('mouseenter', () => {
      if (!mobile.matches) start();
    });

    card.addEventListener('mouseleave', () => {
      if (!mobile.matches) stop();
    });

    // Mobile: automatic slideshow
    const updateMode = () => {
      stop();
      if (mobile.matches) start();
    };

    mobile.addEventListener('change', updateMode);
    updateMode();
  });
});


const fullText = "I'm an AI and Machine Learning engineer with a Master's degree in Engineering Science from the University at Buffalo. My work focuses on deep learning and language model development, particularly transformer architectures, tokenization, pretraining, fine-tuning, and model evaluation. I'm interested in building efficient AI systems and understanding how they learn, scale, and generalize.";
const out      = document.getElementById("typing-desc");
let   pos      = 0;
const delay    = 50;   // ms between chars

// *first* reveal the <p> so its box is already laid out:
out.classList.add("visible");

// now type character‐by‐character
function typeNext() {
  if (pos < fullText.length) {
    out.textContent += fullText[pos++];
    setTimeout(typeNext, delay);
  } else {
    // once done, hide the cursor if you like:
    document.getElementById("typing-cursor").style.visibility = "hidden";
  }
}

// kick it off after a small pause
setTimeout(typeNext, 300);


const menuBtn = document.getElementById('mobile-menu-btn');
const mobileNav = document.getElementById('mobile-nav');

menuBtn.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});

// Gradient interaction for desktop and mobile
document.querySelectorAll('.card:not(.project-card)').forEach(card => {
  let timer;

  // Desktop hover
  card.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') {
      clearTimeout(timer);
      card.classList.add('gradient-active');
    }
  });

  card.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') {
      card.classList.remove('gradient-active');
    }
  });

  // Mobile touch
  card.addEventListener('pointerup', (event) => {
    if (event.pointerType === 'touch' ||
        event.pointerType === 'pen') {

      clearTimeout(timer);
      card.classList.add('gradient-active');

      timer = setTimeout(() => {
        card.classList.remove('gradient-active');
      }, 4000);
    }
  });
});

// Transition between floating and footer socials
document.addEventListener('DOMContentLoaded', () => {
  const footerSocials = document.querySelector('.footer-socials');

  if (!footerSocials || !('IntersectionObserver' in window)) return;

  document.body.classList.add('social-animation-ready');

  const socialObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      document.body.classList.toggle(
        'footer-socials-visible',
        entry.isIntersecting
      );
    });
  }, {
    threshold: 0.25
  });

  socialObserver.observe(footerSocials);
});