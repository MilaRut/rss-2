import { createElement } from "./createElement.js";
import { renderKeyboard } from "./keyboard.js";
import { keys } from "./keyboard.js";

const levels = ['easy', 'medium', 'hard'];
let currentLevel = 'easy';
let currentRound = 1;
let currentSequence = [];
let currentIndex = 0;
let keyupHandler;
let clickHandler;
let isDemoEnded = true;
let errors = 0;

function initGame() {
  const game = createElement('div', ['game']);
  document.body.appendChild(game);
  return game;
}

export function setStartScreen() {
  const game = initGame();

  const controlsContainer = createElement('div', ['controls']);
  game.appendChild(controlsContainer);

  const topContainer = createElement('div', ['top-container']);
  controlsContainer.appendChild(topContainer);

  const levelHeading = createElement('p', ['lvl-heading'], {}, 'Choose level');
  topContainer.appendChild(levelHeading);

  const levelContainer = createElement('div', ['lvl-container']);
  topContainer.appendChild(levelContainer);

  const btnsContainer = createElement('div', ['buttons-container']);
  controlsContainer.appendChild(btnsContainer);

  const startButton = createElement('button', ['start-button', 'start'], { type: 'button' }, 'Start Game');
  btnsContainer.appendChild(startButton);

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

  const feedback = createElement('span', ['feedback']);
  game.appendChild(feedback);

  startButton.addEventListener('click', () => {
    levelHeading.textContent = 'Level';
    document.querySelector('.lvl-input').classList.add('active');
    document.querySelectorAll('.lvl-label').forEach((label) => {
      label.style.pointerEvents = 'none';
    });
    startGame();
  });
}

function startGame() {
  const game = document.querySelector('.game');
  const startElements = document.querySelectorAll('.start');
  game.classList.add('started');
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
  game.classList.remove('started');
  document.body.removeChild(game);
  currentRound = 1;
  currentSequence = [];
  currentIndex = 0;
  setStartScreen();
}

function setRoundInterface() {
  const btnsContainer = document.querySelector('.buttons-container');
  const topContainer = document.querySelector('.top-container');
  const controls = document.querySelector('.controls');

  const roundCounter = createElement('p', ['round-counter'], {}, `Round: ${currentRound}`);
  topContainer.appendChild(roundCounter);


  const repeatBtn = createElement('button', ['repeat-btn'], { type: 'button' }, 'Repeat the sequence');
  btnsContainer.appendChild(repeatBtn);

  const nextRoundBtn = createElement('button', ['next-round-btn'], {}, 'Next round');
  nextRoundBtn.style.display = 'none';
  btnsContainer.appendChild(nextRoundBtn);

  const restartBtn = createElement('button', ['restart-btn'], { type: 'button' }, 'New game');
  btnsContainer.appendChild(restartBtn);

  const output = createElement('input', ['output'], { id: 'output', readonly: 'true' });
  controls.appendChild(output);

  restartBtn.addEventListener('click', () => {
    restartGame();
  });
}

function createRandomSequence(sequenceLength) {
  let sequence = [];
  const currentKeys = keys[currentLevel].flat();
  for (let i = 0; i < sequenceLength; i++) {
    const randomIndex = Math.floor(Math.random() * currentKeys.length);
    sequence.push(currentKeys[randomIndex]);
  }
  return sequence;
}

function showSequence(sequenceLength) {
  const repeatBtn = document.querySelector('.repeat-btn');
  const restartBtn = document.querySelector('.restart-btn');
  repeatBtn.disabled = true;
  restartBtn.disabled = true;
  isDemoEnded = false;
  let sequence = createRandomSequence(sequenceLength);
  currentSequence = sequence;
  console.log('currentSequence:', currentSequence);

  const buttons = document.querySelectorAll('.key');

  disableButtons(buttons);

  clearButtonsClass(buttons);

  sequence.forEach((char, index) => {
    const button = Array.from(buttons).find(btn => btn.textContent === char);
    if (button) {
      setTimeout(() => {
        button.classList.add('active');
        setTimeout(() => {
          button.classList.remove('active');
          if (index === sequence.length - 1) {
            isDemoEnded = true;
            enableButtons(buttons);
            repeatBtn.disabled = false;
            restartBtn.disabled = false;
          }
        }, 500);
      }, index * 1000);
    }
  });

  repeatBtn.addEventListener('click', () => {
    isDemoEnded = false;
    disableButtons(buttons);
    repeatBtn.disabled = true;
    restartBtn.disabled = true;
    const output = document.querySelector('.output');
    output.value = '';
    if (output.classList.contains('error')) {
      output.classList.remove('error');
    }
    document.querySelector('.feedback').textContent = '';
    if (errors === 0) {
      errors++;
    }
    currentSequence.forEach((char, index) => {
      const button = Array.from(buttons).find(btn => btn.textContent === char);
      if (button) {
        setTimeout(() => {
          button.classList.add('active');
          setTimeout(() => {
            button.classList.remove('active');
            if (index === currentSequence.length - 1) {
              isDemoEnded = true;
              enableButtons(buttons);
              restartBtn.disabled = false;
              currentIndex = 0;
              document.addEventListener('keyup', keyupHandler);
              document.addEventListener('click', clickHandler);
            }
          }, 500);
        }, index * 1200);
      }
    });
  });
}

function disableButtons(buttons) {
  buttons.forEach((btn) => {
    btn.disabled = true;
  });
}

function enableButtons(buttons) {
  buttons.forEach((btn) => {
    btn.disabled = false;
  });
}

function clearButtonsClass(buttons) {
  buttons.forEach((button) => {
    if (button.classList.contains('active')) {
      button.classList.remove('active');
    }
  });
}

const isEnglishLayout = (char) => {
  const charCode = char.charCodeAt(0);
  return (
    (charCode >= 65 && charCode <= 90) ||
    (charCode >= 97 && charCode <= 122) ||
    (charCode >= 48 && charCode <= 57)
  );
};

function startRound() {
  document.querySelector('.feedback').textContent = '';
  document.querySelector('.round-counter').textContent = `Current round: ${currentRound}`;
  document.querySelector('.repeat-btn').disabled = false;
  document.querySelector('.repeat-btn').style.display = 'block';

  console.log('');
  console.log('Раунд', currentRound);

  let currentLength = currentRound * 2;
  errors = 0;

  const validCharacters = keys[currentLevel].flat().map(String);
  showSequence(currentLength);

  if (keyupHandler) {
    document.removeEventListener('keyup', keyupHandler);
  }

  if (clickHandler) {
    document.removeEventListener('click', clickHandler);
  }

  keyupHandler = (e) => {
    if (isDemoEnded) {
      const char = e.key;
      console.log('');
      console.log('ввод', char.toUpperCase());
      console.log('проверка', currentSequence[currentIndex]);
      if (currentLevel == 'medium' || currentLevel == 'hard') {
        if (!isEnglishLayout(char)) {
          document.querySelector('.feedback').textContent = 'Please switch to English';
          return;
        }
      }
      if (validCharacters.includes(char.toUpperCase())) {
        document.querySelector('.feedback').textContent = '';
        handleInput(char);
      }
    }
  };

  clickHandler = (e) => {
    if (isDemoEnded && e.target.classList.contains('key')) {
      const btn = e.target;
      const char = btn.textContent.toUpperCase();
      console.log('');
      console.log('ввод с виртуальной клавиатуры', char.toUpperCase());
      console.log('проверка', currentSequence[currentIndex]);
      if (validCharacters.includes(char.toUpperCase())) {
        handleInput(char);
      }
    }
  };

  document.addEventListener('keyup', keyupHandler);
  document.addEventListener('click', clickHandler);
}

function handleInput(char) {
  const buttons = document.querySelectorAll('.key');
  const output = document.querySelector('.output');

  clearButtonsClass(buttons);

  const button = Array.from(buttons).find(btn => btn.textContent.toUpperCase() === char.toUpperCase());

  if (char.toUpperCase() === currentSequence[currentIndex]) {
    if (button) {
      button.classList.add('active');
      setTimeout(() => {
        button.classList.remove('active');
      }, 200);
    }
    output.value += char.toUpperCase();
    currentIndex++;

    if (currentIndex === currentSequence.length) {
      document.querySelector('.feedback').textContent = 'Correct! Press the button "Next round"!';
      document.removeEventListener('keyup', keyupHandler);
      document.removeEventListener('click', clickHandler);
      currentRound++;
      if (currentRound === 6) {
        document.querySelector('.feedback').textContent = 'You win! Wanna play again? Press the button "New Game".';
        return;
      }
      currentSequence = [];
      currentIndex = 0;

      const repeatBtn = document.querySelector('.repeat-btn');
      const nextRoundBtn = document.querySelector('.next-round-btn');
      repeatBtn.style.display = 'none';
      nextRoundBtn.style.display = 'block';

      const handleNextRound = () => {
        nextRoundBtn.style.display = 'none';
        output.value = '';
        startRound();
        nextRoundBtn.removeEventListener('click', handleNextRound);
      };

      nextRoundBtn.addEventListener('click', handleNextRound);
    }
  } else {
    output.value += char.toUpperCase();
    output.classList.add('error');
    document.removeEventListener('keyup', keyupHandler);
    document.removeEventListener('click', clickHandler);
    currentIndex = 0;
    if (button) {
      button.classList.add('error');
      setTimeout(() => {
        button.classList.remove('error');
      }, 300);
    }
    errors++;
    if (errors > 1) {
      document.querySelector('.feedback').textContent = 'You lost! You can restart the game. Press the button "New Game".';
      return;
    }

    document.querySelector('.feedback').textContent = 'Wrong! Try again! Press the button "Repeat the sequence".';
    document.removeEventListener('keyup', keyupHandler);
    document.removeEventListener('click', clickHandler);
  }
}
