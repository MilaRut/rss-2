const navLinks = document.querySelectorAll('.nav__link--anchor');

function setScrollDelay() {
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      const target = document.querySelector(href);
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    });
  });
}

export {setScrollDelay};