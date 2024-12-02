let date = new Date(Date.UTC(2025, 0, 1, 0, 0, 0));

const timer = document.querySelector('.timer');

function initCounts(el) {
  const daysNum = el.querySelector('.days-num');
  const hoursNum = el.querySelector('.hours-num');
  const minutesNum = el.querySelector('.minutes-num');
  const secondsNum = el.querySelector('.seconds-num');

  let now = new Date();
  let gap = date - now;

  if (now > date) {
    return;
  }

  let days = Math.floor(gap / 1000 / 60 / 60 / 24);
  let hours = Math.floor(gap / 1000 / 60 / 60) % 24;
  let minutes = Math.floor(gap / 1000 / 60) % 60;
  let seconds = Math.floor((gap / 1000) % 60);

  daysNum.innerText = days;
  hoursNum.innerText = hours;
  minutesNum.innerText = minutes;
  secondsNum.innerText = seconds;
}

const initTimer = () => {
  if (!timer) {
    return;
  }
  initCounts(timer);
  setTimeout(initTimer, 500);
};

export {initTimer};
