// Select elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu').querySelector('.nav-links');

// Toggle menu on click
hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('show');
});
