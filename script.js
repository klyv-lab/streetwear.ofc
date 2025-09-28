// Scroll animations
function handleScrollAnimations() {
  const elements = document.querySelectorAll('.manifesto-block, .editorial-item, .footer-logo, .footer-links a');
  elements.forEach((element, index) => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    if (elementTop < window.innerHeight - elementVisible) {
      element.classList.add('visible');
    }
  });
}

// Stagger footer link animations
function animateFooterLinks() {
  const footerLinks = document.querySelectorAll('.footer-links a');
  const footerTop = document.querySelector('.footer').getBoundingClientRect().top;
  if (footerTop < window.innerHeight - 150) {
    footerLinks.forEach((link, index) => {
      setTimeout(() => { link.classList.add('visible'); }, index * 200);
    });
  }
}

// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

window.addEventListener('scroll', () => {
  handleScrollAnimations();
  animateFooterLinks();
});

// Initial check
handleScrollAnimations();
animateFooterLinks();