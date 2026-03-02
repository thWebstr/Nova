/* NovaCap Investments - Main Logic */

function go(name) {
  // Hide all pages
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  
  // Update nav links
  document.querySelectorAll('nav ul li a').forEach(a => a.classList.remove('active'));
  
  // Show target page
  const targetPage = document.getElementById('p-' + name);
  if (targetPage) {
    targetPage.classList.add('active');
  }
  
  // Update active link
  const navLink = document.getElementById('n-' + name);
  if (navLink) {
    navLink.classList.add('active');
  }

  // Close mobile menu if open
  const navList = document.querySelector('nav ul');
  const menuBtn = document.getElementById('menu-toggle');
  if (navList && navList.classList.contains('active')) {
    navList.classList.remove('active');
    if (menuBtn) menuBtn.classList.remove('open');
  }

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Animate stats if on home page
  if (name === 'home') {
    setTimeout(animateStats, 300);
  }
}

function sScroll(id) {
  // Wait for page to be visible if needed
  setTimeout(() => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100; // Account for fixed header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }, 150);
}

function animateStats() {
  document.querySelectorAll('#p-home .stat-num[data-t]').forEach(el => {
    const target = +el.dataset.t;
    const suffix = el.dataset.s || '';
    const prefix = el.dataset.p || '';
    const steps = 60;
    const dur = 1800;
    let step = 0;
    
    // Clear previous timer if any
    if (el._timer) clearInterval(el._timer);
    
    el._timer = setInterval(() => {
      step++;
      const val = Math.round((target / steps) * step);
      el.textContent = prefix + val.toLocaleString() + suffix;
      
      if (step >= steps) {
        el.textContent = prefix + target.toLocaleString() + suffix;
        clearInterval(el._timer);
      }
    }, dur / steps);
  });
}

function submitForm() {
  const successMsg = document.getElementById('form-success');
  if (successMsg) {
    successMsg.style.display = 'block';
    // Clear inputs would go here
    setTimeout(() => {
      successMsg.style.display = 'none';
    }, 5000);
  }
}

// Mobile Menu Toggle
function toggleMenu() {
  const navList = document.querySelector('nav ul');
  const menuBtn = document.getElementById('menu-toggle');
  if (navList) {
    navList.classList.toggle('active');
  }
  if (menuBtn) {
    menuBtn.classList.toggle('open');
  }
}

// Scroll Reveal Logic
function initScrollReveal() {
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Once revealed, no need to observe anymore
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}

// Initialize
window.addEventListener('load', () => {
  animateStats();
  initScrollReveal();
  
  // Attach event listener for mobile menu
  const menuBtn = document.getElementById('menu-toggle');
  if (menuBtn) {
    menuBtn.addEventListener('click', toggleMenu);
  }
});

// Refresh stats on home visibility
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && document.getElementById('p-home').classList.contains('active')) {
    animateStats();
  }
});
