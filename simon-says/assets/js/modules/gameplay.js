import { createElement } from "./createElement.js";
import { renderKeyboard } from "./keyboard.js";

const levels = ['easy', 'medium', 'hard'];
let keysBlocked = false;
let currentLevel = 'easy';
let currentRound = 1;

function initGame() {
  const game = createElement('div', ['game']);
  document.body.appendChild(game);
  return game;
}

function setStartScreen() {
  const game = initGame();

  const controlsContainer = createElement('div', ['controls']);
  game.appendChild(controlsContainer);

  const startButton = createElement('button', ['start-button', 'start'], {}, 'Start Game');
  controlsContainer.appendChild(startButton);

  const levelHeading = createElement('p', ['lvl-heading', 'start'], {}, 'Choose level');
  controlsContainer.appendChild(levelHeading);

  const levelContainer = createElement('div', ['lvl-container', 'start']);
  controlsContainer.appendChild(levelContainer);

  levels.forEach((level) => {
    const label = createElement('label', ['lvl-label'], { for: level }, level.toUpperCase());
    const input = createElement('input', ['lvl-input'], { id: level, name: 'level', type: 'radio', value: level });
    levelContainer.appendChild(input);
    levelContainer.appendChild(label);
    if (level === currentLevel) {
      input.checked = true;
    }

    input.addEventListener('change', () => {
      currentLevel = level;
      const currentKeyboard = game.querySelector('.kb-container');
      if (currentKeyboard) {
        game.removeChild(currentKeyboard);
      }
      renderKeyboard(game, currentLevel);
    })
  });
  renderKeyboard(game, currentLevel);

  startButton.addEventListener('click', () => {
    startGame();
  });
}

function setRoundInterface() {
  const controls = document.querySelector('.controls');
  
  const lvlIndicator = createElement('p', ['lvl-indicator'], {}, `Current level: ${currentLevel}`);
  controls.appendChild(lvlIndicator);

  const roundCounter = createElement('p', ['round-counter'], {}, `Current round: ${currentRound}`);
  controls.appendChild(roundCounter);

  const output = createElement('input', ['output-input'], { id: 'output', readonly: 'true' });
  controls.appendChild(output);

  const repeatBtn = createElement('button', ['repeat-btn'], {}, 'Repeat the sequence');
  controls.appendChild(repeatBtn);

  const restartBtn = createElement('button', ['restart-btn'], {}, 'New game');
  controls.appendChild(restartBtn);

  restartBtn.addEventListener('click', () => {
    const game = document.querySelector('.game');
    document.body.removeChild(game);
    initGamePlay();
  });
}

function createRandomSequence() {
  const keys = document.querySelectorAll('.key');
  const sequence = [];
  

}

export function initGamePlay() {
  setStartScreen();
}

function startGame() {
  const startElements = document.querySelectorAll('.start');
  startElements.forEach((elem) => {
    elem.style.display = 'none';
  })
  setRoundInterface();
  startRound();
}

function startRound() {
  createRandomSequence();
}




// export function handleKeyBlock() {
//   const keys = document.querySelectorAll('.key');

//   if (!keys.length) {
//     setTimeout(handleKeyBlock, 200);
//     return;
//   }

//   function blockKeys() {
//     keys.forEach((key) => {
//       key.disabled = true;
//     });
//     keysBlocked = true;
//   }

//   function unblockKeys() {
//     keys.forEach((key) => {
//       key.disabled = false;
//     });
//     keysBlocked = false;
//   }
// }