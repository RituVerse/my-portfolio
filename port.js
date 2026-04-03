/**
 * RITU YADAV PORTFOLIO — script.js
 * Features: Particles, Typing, Scroll Reveal, Skill Bars,
 *           Cursor, Navbar, Form, Back-to-Top, Active Nav
 */

/* =============================================
   1. CUSTOM CURSOR
   ============================================= */
   const cursorDot = document.getElementById('cursorDot');
   const cursorRing = document.getElementById('cursorRing');
   
   let mouseX = 0, mouseY = 0;
   let ringX = 0, ringY = 0;
   
   document.addEventListener('mousemove', (e) => {
     mouseX = e.clientX;
     mouseY = e.clientY;
     cursorDot.style.left = mouseX + 'px';
     cursorDot.style.top = mouseY + 'px';
   });
   
   // Smooth cursor ring follow
   function animateRing() {
     ringX += (mouseX - ringX) * 0.12;
     ringY += (mouseY - ringY) * 0.12;
     cursorRing.style.left = ringX + 'px';
     cursorRing.style.top = ringY + 'px';
     requestAnimationFrame(animateRing);
   }
   animateRing();
   
   // Hover effect on interactive elements
   const hoverTargets = document.querySelectorAll('a, button, .skill-card, .project-card, .stat-card, .cl-chip');
   hoverTargets.forEach(el => {
     el.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
     el.addEventListener('mouseleave', () => cursorRing.classList.remove('hover'));
   });
   
   
   /* =============================================
      2. PARTICLE BACKGROUND
      ============================================= */
   const canvas = document.getElementById('particleCanvas');
   const ctx = canvas.getContext('2d');
   
   let particles = [];
   let animFrameId;
   
   function resizeCanvas() {
     canvas.width = window.innerWidth;
     canvas.height = window.innerHeight;
   }
   resizeCanvas();
   window.addEventListener('resize', resizeCanvas);
   
   class Particle {
     constructor() {
       this.reset();
     }
   
     reset() {
       this.x = Math.random() * canvas.width;
       this.y = Math.random() * canvas.height;
       this.size = Math.random() * 1.5 + 0.3;
       this.speedX = (Math.random() - 0.5) * 0.25;
       this.speedY = (Math.random() - 0.5) * 0.25;
       this.opacity = Math.random() * 0.4 + 0.05;
       this.color = Math.random() > 0.5 ? '0, 212, 255' : '168, 85, 247';
       this.life = 0;
       this.maxLife = Math.random() * 400 + 200;
     }
   
     update() {
       this.x += this.speedX;
       this.y += this.speedY;
       this.life++;
       if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height || this.life > this.maxLife) {
         this.reset();
       }
     }
   
     draw() {
       ctx.save();
       ctx.globalAlpha = this.opacity * (1 - this.life / this.maxLife);
       ctx.fillStyle = `rgb(${this.color})`;
       ctx.shadowColor = `rgba(${this.color}, 0.6)`;
       ctx.shadowBlur = 4;
       ctx.beginPath();
       ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
       ctx.fill();
       ctx.restore();
     }
   }
   
   // Init particles
   for (let i = 0; i < 90; i++) {
     particles.push(new Particle());
   }
   
   // Connect nearby particles
   function drawConnections() {
     for (let i = 0; i < particles.length; i++) {
       for (let j = i + 1; j < particles.length; j++) {
         const dx = particles[i].x - particles[j].x;
         const dy = particles[i].y - particles[j].y;
         const dist = Math.sqrt(dx * dx + dy * dy);
         if (dist < 100) {
           ctx.save();
           ctx.globalAlpha = (1 - dist / 100) * 0.07;
           ctx.strokeStyle = 'rgba(0, 212, 255, 1)';
           ctx.lineWidth = 0.5;
           ctx.beginPath();
           ctx.moveTo(particles[i].x, particles[i].y);
           ctx.lineTo(particles[j].x, particles[j].y);
           ctx.stroke();
           ctx.restore();
         }
       }
     }
   }
   
   function animateParticles() {
     ctx.clearRect(0, 0, canvas.width, canvas.height);
     particles.forEach(p => { p.update(); p.draw(); });
     drawConnections();
     animFrameId = requestAnimationFrame(animateParticles);
   }
   animateParticles();
   
   
   /* =============================================
      3. TYPING ANIMATION
      ============================================= */
   const typedEl = document.getElementById('typedText');
   const phrases = [
     'ECE Student @ LU',
     'Aspiring Web Developer',
     'C & JS Programmer',
     'Tech Enthusiast',
     'Problem Solver',
     'Building the Future ✨'
   ];
   
   let phraseIndex = 0;
   let charIndex = 0;
   let isDeleting = false;
   let typingTimeout;
   
   function type() {
     const current = phrases[phraseIndex];
   
     if (!isDeleting) {
       typedEl.textContent = current.substring(0, charIndex + 1);
       charIndex++;
       if (charIndex === current.length) {
         isDeleting = true;
         typingTimeout = setTimeout(type, 1800);
         return;
       }
       typingTimeout = setTimeout(type, 65);
     } else {
       typedEl.textContent = current.substring(0, charIndex - 1);
       charIndex--;
       if (charIndex === 0) {
         isDeleting = false;
         phraseIndex = (phraseIndex + 1) % phrases.length;
         typingTimeout = setTimeout(type, 400);
         return;
       }
       typingTimeout = setTimeout(type, 35);
     }
   }
   
   setTimeout(type, 1000);
   
   
   /* =============================================
      4. NAVBAR SCROLL & HAMBURGER
      ============================================= */
   const navbar = document.getElementById('navbar');
   const hamburger = document.getElementById('hamburger');
   const navLinks = document.getElementById('navLinks');
   
   window.addEventListener('scroll', () => {
     if (window.scrollY > 50) {
       navbar.classList.add('scrolled');
     } else {
       navbar.classList.remove('scrolled');
     }
     updateActiveNav();
     toggleBackToTop();
   });
   
   hamburger.addEventListener('click', () => {
     hamburger.classList.toggle('open');
     navLinks.classList.toggle('open');
   });
   
   // Close menu on link click
   document.querySelectorAll('.nav-link').forEach(link => {
     link.addEventListener('click', () => {
       hamburger.classList.remove('open');
       navLinks.classList.remove('open');
     });
   });
   
   
   /* =============================================
      5. ACTIVE NAV LINK ON SCROLL
      ============================================= */
   function updateActiveNav() {
     const sections = document.querySelectorAll('section[id]');
     const navLinkEls = document.querySelectorAll('.nav-link');
     const scrollPos = window.scrollY + 120;
   
     sections.forEach(section => {
       const top = section.offsetTop;
       const height = section.offsetHeight;
       const id = section.getAttribute('id');
   
       if (scrollPos >= top && scrollPos < top + height) {
         navLinkEls.forEach(link => {
           link.classList.remove('active');
           if (link.getAttribute('href') === `#${id}`) {
             link.classList.add('active');
           }
         });
       }
     });
   }
   
   
   /* =============================================
      6. SCROLL REVEAL
      ============================================= */
   const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
   
   const revealObserver = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
       if (entry.isIntersecting) {
         entry.target.classList.add('visible');
       }
     });
   }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
   
   revealElements.forEach(el => revealObserver.observe(el));
   
   // Hero elements start visible
   document.querySelectorAll('.hero .reveal-up, .hero .reveal-right').forEach(el => {
     setTimeout(() => el.classList.add('visible'), 100);
   });
   
   
   /* =============================================
      7. ANIMATED SKILL BARS
      ============================================= */
   const skillBars = document.querySelectorAll('.skill-bar');
   
   const skillObserver = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
       if (entry.isIntersecting) {
         const bar = entry.target;
         const level = bar.getAttribute('data-level');
         const fill = bar.querySelector('.skill-fill');
         setTimeout(() => {
           fill.style.width = level + '%';
         }, 200);
         skillObserver.unobserve(bar);
       }
     });
   }, { threshold: 0.5 });
   
   skillBars.forEach(bar => skillObserver.observe(bar));
   
   
   /* =============================================
      8. BACK TO TOP
      ============================================= */
   const backToTop = document.getElementById('backToTop');
   
   function toggleBackToTop() {
     if (window.scrollY > 400) {
       backToTop.classList.add('visible');
     } else {
       backToTop.classList.remove('visible');
     }
   }
   
   backToTop.addEventListener('click', () => {
     window.scrollTo({ top: 0, behavior: 'smooth' });
   });
   
   
   /* =============================================
      9. CONTACT FORM
      ============================================= */
   const contactForm = document.getElementById('contactForm');
   const formSuccess = document.getElementById('formSuccess');
   
   contactForm.addEventListener('submit', (e) => {
     e.preventDefault();
   
     const btn = contactForm.querySelector('.btn-submit');
     const btnText = btn.querySelector('.btn-text');
     const btnLoading = btn.querySelector('.btn-loading');
   
     // Simulate send
     btnText.style.display = 'none';
     btnLoading.style.display = 'flex';
     btn.disabled = true;
   
     setTimeout(() => {
       btnText.style.display = 'flex';
       btnLoading.style.display = 'none';
       btn.disabled = false;
       formSuccess.style.display = 'flex';
       contactForm.reset();
   
       setTimeout(() => {
         formSuccess.style.display = 'none';
       }, 4000);
     }, 1800);
   });
   
   
   /* =============================================
      10. SMOOTH SCROLL FOR NAV LINKS
      ============================================= */
   document.querySelectorAll('a[href^="#"]').forEach(anchor => {
     anchor.addEventListener('click', function(e) {
       const target = document.querySelector(this.getAttribute('href'));
       if (target) {
         e.preventDefault();
         const offset = target.getBoundingClientRect().top + window.scrollY - 80;
         window.scrollTo({ top: offset, behavior: 'smooth' });
       }
     });
   });
   
   
   /* =============================================
      11. TILT EFFECT ON PROJECT CARDS
      ============================================= */
   document.querySelectorAll('.project-card').forEach(card => {
     card.addEventListener('mousemove', (e) => {
       const rect = card.getBoundingClientRect();
       const x = e.clientX - rect.left;
       const y = e.clientY - rect.top;
       const centerX = rect.width / 2;
       const centerY = rect.height / 2;
       const rotateX = (y - centerY) / centerY * -5;
       const rotateY = (x - centerX) / centerX * 5;
       card.style.transform = `translateY(-8px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
       card.style.transition = 'transform 0.1s ease';
     });
   
     card.addEventListener('mouseleave', () => {
       card.style.transform = '';
       card.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
     });
   });
   
   
   /* =============================================
      12. STAT CARDS COUNT-UP
      ============================================= */
   // (Optional future enhancement placeholder - already impressive without)
   
   
   /* =============================================
      13. PAGE LOAD — Remove initial flicker
      ============================================= */
   window.addEventListener('load', () => {
     document.body.style.opacity = '0';
     document.body.style.transition = 'opacity 0.5s ease';
     requestAnimationFrame(() => {
       document.body.style.opacity = '1';
     });
   
     // Trigger hero animations slightly after load
     setTimeout(() => {
       document.querySelectorAll('.hero .reveal-up, .hero .reveal-right').forEach((el, i) => {
         setTimeout(() => el.classList.add('visible'), i * 100);
       });
     }, 200);
   });
   
   
   /* =============================================
      14. GLITCH HOVER ON SECTION TITLES (subtle)
      ============================================= */
   document.querySelectorAll('.section-title').forEach(title => {
     title.addEventListener('mouseenter', function() {
       this.style.filter = 'hue-rotate(20deg)';
       this.style.transition = 'filter 0.3s';
     });
     title.addEventListener('mouseleave', function() {
       this.style.filter = 'none';
     });
   });
   
   
   /* =============================================
      15. TIMELINE ANIMATION
      ============================================= */
   const timelineItems = document.querySelectorAll('.timeline-item');
   
   const timelineObserver = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
       if (entry.isIntersecting) {
         entry.target.style.opacity = '1';
         entry.target.style.transform = 'none';
         timelineObserver.unobserve(entry.target);
       }
     });
   }, { threshold: 0.2 });
   
   timelineItems.forEach((item, i) => {
     item.style.opacity = '0';
     item.style.transform = i % 2 === 0 ? 'translateX(-30px)' : 'translateX(30px)';
     item.style.transition = `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`;
     timelineObserver.observe(item);
   });
   