import {getData} from './getdata';
import {createCard} from './card-template';

const catalog = document.querySelector('.catalog');

function shuffleCards(cards) {
  for (let i = cards.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

async function renderGifts() {
  if (!catalog) {
    return;
  }

  const giftsList = catalog.querySelector('.gifts__list');
  const data = await getData();

  shuffleCards(data).forEach((card) => {
    createCard(card, giftsList);
  });
}

export {renderGifts};
