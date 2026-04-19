(function () {
  const numbers = document.querySelectorAll('.timer__number');
  if (numbers.length !== 4) return;

  function updateTimer() {
    const now = new Date();
    const nextYearUTC = Date.UTC(now.getUTCFullYear() + 1, 0, 1, 0, 0, 0);
    const diff = nextYearUTC - now.getTime();

    const totalSeconds = Math.max(0, Math.floor(diff / 1000));
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    numbers[0].textContent = days;
    numbers[1].textContent = hours;
    numbers[2].textContent = minutes;
    numbers[3].textContent = seconds;
  }

  updateTimer();
  setInterval(updateTimer, 1000);
})();
