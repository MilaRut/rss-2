function getTag(str) {
  return str.split(' ')[1].toLowerCase();
}

function getPoints(str) {
  return Number(str.slice(1)) / 100;
}

function renderModal(data) {
  const modal = document.querySelector('.modal');
  const body = document.querySelector('body');
  const modalImage = modal.querySelector('.modal__image img');
  const modalTag = modal.querySelector('.modal__tag');
  const modalTitle = modal.querySelector('.modal__title');
  const modalDescription = modal.querySelector('.modal__description');
  const features = modal.querySelector('.modal__features-list');
  const modalCloseElements = document.querySelectorAll('[data-close-modal]');

  modalImage.src = `./assets/img/gift-for-${getTag(data.category)}.png`;
  modalImage.setAttribute('alt', data.name);
  modalTag.textContent = data.category;
  modalTag.setAttribute('data-tag', getTag(data.category));
  modalTitle.textContent = data.name;
  modalDescription.textContent = data.description;
  features.innerHTML = '';
  for (let [key, value] of Object.entries(data.superpowers)) {
    const li = document.createElement('li');
    li.className = 'modal__features-item';
    li.innerHTML = `
      <span class="modal__features-name">${key.charAt(0).toUpperCase()}${key.slice(1)}</span>
      <span class="modal__features-sum">${value}</span>
    `;
    const icons = document.createElement('div');
    icons.classList = 'modal__features-icons';
    for (let i = 0; i < 5; i++) {
      const icon = document.createElement('span');
      icon.classList = 'modal__snowflake-icon';
      if (i < getPoints(value)) {
        icon.classList.add('is-active');
      }
      icon.innerHTML = `
        <svg width="16" height="16" fill="currentColor">
          <use xlink:href="./assets/img/sprite.svg#snowflake"></use>
        </svg>
      `;
      icons.appendChild(icon);
    }
    li.appendChild(icons);
    features.appendChild(li);
  }

  modal.classList.add('is-active');
  const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
  body.classList.add('no-scroll');
  body.style.paddingRight = `${scrollBarWidth}px`;

  modalCloseElements.forEach((el) => {
    el.addEventListener('click', () => {
      modal.classList.remove('is-active');
      body.classList.remove('no-scroll');
      body.style.paddingRight = ''
    });
  });
}

export function createCard(data, parent) {
  const card = document.createElement('li');
  card.dataset.tag = getTag(data.category);
  card.classList = 'gifts__item';
  card.innerHTML =
    `<div class="gifts__image">
      <img src="./assets/img/gift-for-${getTag(data.category)}.png" width="310" height="230" alt="${data.name}.">
    </div>
    <div class="gifts__description">
      <span class="gifts__tag" data-tag="${getTag(data.category)}">${data.category}</span>
      <p class="gifts__title">${data.name}</p>
    </div>`;

  parent.appendChild(card);
  card.addEventListener('click', () => {
    renderModal(data, card);
  });
}
