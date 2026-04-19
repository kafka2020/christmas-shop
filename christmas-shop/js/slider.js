(function () {
  const slider = document.querySelector('.slider');
  const wrapper = document.querySelector('.slider__wrapper');
  const prevBtn = document.querySelector('.slider__button--prev');
  const nextBtn = document.querySelector('.slider__button--next');

  if (!slider || !wrapper || !prevBtn || !nextBtn) return;

  let step = 0;
  let maxStep = 0;
  let cardWidth = 0;

  function getGap() {
    return 20;
  }

  function getVisibleOffset() {
    const containerWidth = slider.querySelector('.slider__container').offsetWidth;
    const wrapperWidth = wrapper.scrollWidth;
    return Math.max(0, wrapperWidth - containerWidth);
  }

  function getStepsCount() {
    return window.innerWidth <= 768 ? 6 : 3;
  }

  function recalc() {
    const totalOffset = getVisibleOffset();
    maxStep = getStepsCount();
    cardWidth = totalOffset / maxStep;
    step = 0;
    update();
  }

  function update() {
    wrapper.style.transform = `translateX(-${step * cardWidth}px)`;
    prevBtn.disabled = step === 0;
    nextBtn.disabled = step === maxStep;
  }

  prevBtn.addEventListener('click', () => {
    if (step > 0) {
      step -= 1;
      update();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (step < maxStep) {
      step += 1;
      update();
    }
  });

  window.addEventListener('resize', recalc);
  recalc();
})();
