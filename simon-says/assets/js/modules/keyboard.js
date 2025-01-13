import { createElement } from "./createElement.js";

export const keys = {
  easy: [['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']],
  medium: [['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M']],
  hard: [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M']
  ]
};

export function renderKeyboard(parent, level) {
  const keyboardContainer = createElement('div', ['kb-container']);

  const selectedKeys = keys[level];

  selectedKeys.forEach(row => {
    const keysRow = createElement('div', ['kb-row']);
    row.forEach((key) => {
      const letter = createElement('button', ['key'], { type: 'button', disabled: true }, key);
      keysRow.appendChild(letter);
    });
    keyboardContainer.appendChild(keysRow);
  });
  
  parent.appendChild(keyboardContainer);
}
