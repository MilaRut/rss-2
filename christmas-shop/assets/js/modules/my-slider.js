const sliderList = document.querySelector('.slider__list');
const prevBtn = document.querySelector('.slider__btn--prev');
const nextBtn = document.querySelector('.slider__btn--next');
const sliderWrapper = document.querySelector('.slider__wrapper');

let offset = 0;
let clicksCount;

function findOffset() {
  if (window.innerWidth > 768) {
    clicksCount = 3;
  } else {
    clicksCount = 6;
  }
}

function setStartState() {
  sliderList.style.transform = 'none';
  offset = 0;
  prevBtn.disabled = true;
  nextBtn.disabled = false;
  findOffset();
}


function updateBtns(offs, maxOffset) {
  if (offs >= 0) {
    prevBtn.disabled = true;
  } else {
    prevBtn.disabled = false;
  }

  if (Math.abs(offs) >= Math.abs(maxOffset)) {
    nextBtn.disabled = true;
  } else {
    nextBtn.disabled = false;
  }
}

function initSlider() {
  if (!sliderList) {
    return;
  }

  setStartState();

  let sliderWidth = Math.ceil(sliderList.clientWidth);
  let wrapperWidth = sliderWrapper.clientWidth;
  let timeout = false;


  prevBtn.addEventListener('click', () => {
    offset += Math.ceil((sliderWidth - wrapperWidth) / clicksCount);
    const maxOffset = Math.ceil((sliderWidth - wrapperWidth));
    updateBtns(offset, maxOffset);
    sliderList.style.transform = `translateX(${offset}px)`;
  });

  nextBtn.addEventListener('click', () => {
    offset -= Math.ceil((sliderWidth - wrapperWidth) / clicksCount);
    const maxOffset = Math.ceil((sliderWidth - wrapperWidth));
    updateBtns(offset, maxOffset);
    sliderList.style.transform = `translateX(${offset}px)`;
  });

  window.addEventListener('resize', function () {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      setStartState();
      sliderWidth = Math.ceil(sliderList.clientWidth);
      wrapperWidth = sliderWrapper.clientWidth;
      const maxOffset = Math.ceil((sliderWidth - wrapperWidth));
      updateBtns(offset, maxOffset);
    }, 200);
  });
}

export {initSlider};
