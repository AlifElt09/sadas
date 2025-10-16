  (function () {
    const opts = { root: null, threshold: 0.25 };
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const nums = entry.target.querySelectorAll('.stats-number');
        nums.forEach(el => {
          const target = parseFloat(el.getAttribute('data-target')) || 0;
          const suffix = el.getAttribute('data-suffix') || '';
          // simple increment animation
          let start = 0;
          const duration = 1200;
          const startTime = performance.now();
          (function tick(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const value = target * progress;
            // for decimals with one place (like 4.8) keep 1 decimal
            el.textContent = (target % 1 !== 0) ? (Math.round(value * 10) / 10) + suffix : Math.round(value) + suffix;
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = (target % 1 !== 0 ? target : Math.round(target)) + suffix;
          })(startTime);
        });
        observer.disconnect();
      });
    }, opts);

    const hero = document.querySelector('#home .container, #home .position-relative');
    if (hero) observer.observe(hero);
  })();

  
// JavaScript for animations and interactions
document.addEventListener('DOMContentLoaded', function() {
    // Intro animation
    const introScreen = document.getElementById('introScreen');
    const progressFill = document.getElementById('progressFill');
    
    // Simulate loading progress
    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            // Fade out intro screen
            introScreen.style.opacity = '0';
            setTimeout(() => {
                introScreen.style.display = 'none';
                // Trigger scroll animations
                animateOnScroll();
            }, 800);
        }
        progressFill.style.width = progress + '%';
    }, 100);
    
    // Scroll animations
    function animateOnScroll() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach(element => {
            element.classList.add('appear');
        });
    }
    
    // Add scroll event for additional animations
    window.addEventListener('scroll', function() {
        const elements = document.querySelectorAll('.animate-on-scroll:not(.appear)');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('appear');
            }
        });
    });
    
    // Cart button animation
    const cartButtons = document.querySelectorAll('.btn-cart');
    cartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const originalText = this.innerHTML;
            this.innerHTML = '<i class="bi bi-check2"></i> Added!';
            this.classList.remove('btn-cart');
            this.classList.add('btn-success');
            
            setTimeout(() => {
                this.innerHTML = originalText;
                this.classList.add('btn-cart');
                this.classList.remove('btn-success');
            }, 2000);
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-sm');
        } else {
            navbar.classList.remove('shadow-sm');
        }
    });
});

