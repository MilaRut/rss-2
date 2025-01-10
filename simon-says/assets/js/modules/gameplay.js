import { createElement } from "./createElement.js";
import { renderKeyboard } from "./keyboard.js";
import { keys } from "./keyboard.js";

const levels = ['easy', 'medium', 'hard'];
let currentLevel = 'easy';
let currentRound = 1;
let currentSequence = [];
let currentOutput = '';

function initGame() {
  const game = createElement('div', ['game']);
  document.body.appendChild(game);
  return game;
}

function setStartScreen() {
  const game = initGame();

  const controlsContainer = createElement('div', ['controls']);
  game.appendChild(controlsContainer);

  const startButton = createElement('button', ['start-button', 'start'], { type: 'button' }, 'Start Game');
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

function startGame() {
  const startElements = document.querySelectorAll('.start');
  startElements.forEach((elem) => {
    elem.style.display = 'none';
  })
  const buttons = document.querySelectorAll('.key');
  buttons.forEach((btn) => {
    btn.disabled = false;
  })
  setRoundInterface();
  startRound();
}

function restartGame() {
  const game = document.querySelector('.game');
  document.body.removeChild(game);
  initGamePlay();
}

function endGame() {
  alert('Game over');
  restartGame();
}

function setRoundInterface() {
  const controls = document.querySelector('.controls');

  const lvlIndicator = createElement('p', ['lvl-indicator'], {}, `Current level: ${currentLevel}`);
  controls.appendChild(lvlIndicator);

  const roundCounter = createElement('p', ['round-counter'], {}, `Current round: ${currentRound}`);
  controls.appendChild(roundCounter);

  const output = createElement('input', ['output'], { id: 'output', readonly: 'true' });
  controls.appendChild(output);

  const repeatBtn = createElement('button', ['repeat-btn'], { type: 'button' }, 'Repeat the sequence');
  controls.appendChild(repeatBtn);

  const restartBtn = createElement('button', ['restart-btn'], { type: 'button' }, 'New game');
  controls.appendChild(restartBtn);

  restartBtn.addEventListener('click', () => {
    restartGame();
  });
}

function createRandomSequence(length) {
  let sequence = [];
  const currentKeys = keys[currentLevel].flat();
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * currentKeys.length);
    sequence.push(currentKeys[randomIndex]);
  }
  return sequence;
}

function showSequence(startLength) {
  const sequence = createRandomSequence(startLength);
  currentSequence = sequence;
  const buttons = document.querySelectorAll('.key');

  blockBtns(buttons);

  buttons.forEach((button) => {
    if (button.classList.contains('active')) {
      button.classList.remove('active');
    }
  });

  sequence.forEach((char, index) => {
    const button = Array.from(buttons).find(btn => btn.textContent === char);
    if (button) {
      setTimeout(() => {
        button.classList.add('active');
        setTimeout(() => {
          button.classList.remove('active');
          if (index === sequence.length - 1) {
            unblockBtns(buttons);
          }
        }, 500);
      }, index * 1000);
    }
  });

  const repeatBtn = document.querySelector('.repeat-btn');
  repeatBtn.addEventListener('click', () => {
    blockBtns(buttons);
    sequence.forEach((char, index) => {
      const button = Array.from(buttons).find(btn => btn.textContent === char);
      if (button) {
        setTimeout(() => {
          button.classList.add('active');
          setTimeout(() => {
            button.classList.remove('active');
            if (index === sequence.length - 1) {
              unblockBtns(buttons);
            }
          }, 500);
        }, index * 1000);
      }
    });
    repeatBtn.disabled = true;
  });
}

function blockBtns(buttons) {
  buttons.forEach((btn) => {
    btn.disabled = true;
  });
}

function unblockBtns(buttons) {
  buttons.forEach((btn) => {
    btn.disabled = false;
  });
}

function handleInput(char) {
  const output = document.querySelector('.output');
  if (currentSequence.includes(char)) {
  output.value += char;
  } else {
    alert('Ошибка'); 
  }
}

function startRound() {
  const validCharacters = keys[currentLevel].flat().map(String);
  let currentLength = 2;
  showSequence(currentLength);

  document.addEventListener('keydown', (e) => {
    const char = e.key;
    
    if (validCharacters.includes(char)) {
      handleInput(char);
    }
  });
}



export function initGamePlay() {
  setStartScreen();
}
