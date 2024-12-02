import {getData} from './getdata';
import {createCard} from './card-template';

const bestGifts = document.querySelector('.best-gifts');

function getRandomObjects(data, count) {
  const shuffled = data.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

async function renderBestGifts() {
  if (!bestGifts) {
    return;
  }

  const giftsList = bestGifts.querySelector('.gifts__list');
  const data = await getData();
  const randomObjects = getRandomObjects(data, 4);
  for (let i = 0; i < 4; i++) {
    createCard(randomObjects[i], giftsList);
  }
}

export {renderBestGifts};
