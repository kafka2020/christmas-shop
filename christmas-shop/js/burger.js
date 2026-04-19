(function () {
  const burger = document.querySelector('.header__burger');
  const menu = document.querySelector('.menu');
  const body = document.body;

  if (!burger || !menu) return;

  const menuLinks = menu.querySelectorAll('.menu__link');

  function openMenu() {
    burger.classList.add('header__burger--active');
    menu.classList.add('menu--open');
    body.classList.add('no-scroll');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Закрыть меню');
  }

  function closeMenu() {
    burger.classList.remove('header__burger--active');
    menu.classList.remove('menu--open');
    body.classList.remove('no-scroll');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Открыть меню');
  }

  burger.addEventListener('click', () => {
    if (menu.classList.contains('menu--open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  menuLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) closeMenu();
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMenu();
  });
})();
