(function () {
  const list = document.querySelector('.catalog__list');
  const buttons = document.querySelectorAll('.catalog__filter');

  if (!list || !buttons.length || !window.giftsData) return;

  const categoryClassMap = {
    'For Work': 'work',
    'For Health': 'health',
    'For Harmony': 'harmony'
  };

  const categoryImageMap = {
    'For Work': 'img/gift-for-work.png',
    'For Health': 'img/gift-for-health.png',
    'For Harmony': 'img/gift-for-harmony.png'
  };

  function createGiftCard(gift) {
    const card = document.createElement('article');
    card.className = 'gift';
    card.dataset.name = gift.name;
    card.dataset.category = gift.category.toLowerCase().replace('for ', '');
    card.innerHTML = `
      <div class="gift__image-box">
        <img class="gift__image" src="${categoryImageMap[gift.category]}" alt="${gift.name}">
      </div>
      <div class="gift__description">
        <p class="gift__category gift__category--${categoryClassMap[gift.category]}">${gift.category}</p>
        <p class="gift__name">${gift.name}</p>
      </div>
    `;
    return card;
  }

  function renderCards(filter = 'all') {
    list.innerHTML = '';

    const filtered = filter === 'all'
      ? window.giftsData
      : window.giftsData.filter(
          (gift) => gift.category.toLowerCase() === `for ${filter}`
        );

    filtered.forEach((gift) => list.append(createGiftCard(gift)));
  }

  function setActiveButton(activeBtn) {
    buttons.forEach((btn) => btn.classList.remove('catalog__filter--active'));
    activeBtn.classList.add('catalog__filter--active');
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      setActiveButton(btn);
      renderCards(filter);
    });
  });

  renderCards('all');
})();
