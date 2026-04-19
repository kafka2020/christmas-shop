(function () {
  const container = document.querySelector('.best__gifts');
  if (!container || !window.giftsData) return;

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

  function shuffle(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function createGiftCard(gift) {
    const card = document.createElement('article');
    card.className = 'gift';
    card.dataset.name = gift.name;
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

  function renderRandomGifts() {
    container.innerHTML = '';
    shuffle(window.giftsData)
      .slice(0, 4)
      .forEach((gift) => container.append(createGiftCard(gift)));
  }

  renderRandomGifts();
})();
