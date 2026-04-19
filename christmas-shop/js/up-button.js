(function () {
  const button = document.querySelector('.up-button');
  if (!button) return;

  function updateVisibility() {
    const isMobile = window.innerWidth <= 768;
    const isScrolled = window.scrollY > 300;

    if (isMobile && isScrolled) {
      button.classList.add('up-button--visible');
    } else {
      button.classList.remove('up-button--visible');
    }
  }

  button.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('scroll', updateVisibility);
  window.addEventListener('resize', updateVisibility);

  updateVisibility();
})();
