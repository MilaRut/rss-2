import { createElement } from "./createElement.js";

export function showConfetti(parent) {
  const confettiContainer = createElement('div', ['confetti-container']);
  for (let i = 0; i < 50; i++) {
    const confetti = createElement('div', ['confetti']);
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.setProperty('--fall-duration', `${Math.random() * 3 + 3}s`);
    confetti.style.setProperty('--confetti-color', getRandomColor());
    confettiContainer.appendChild(confetti);
  }
  function getRandomColor() {
    const colors = ['rgba(255, 99, 71, 0.7)', 'rgba(255, 165, 0, 0.7)', 'rgba(50, 205, 50, 0.7)', 'rgba(30, 144, 255, 0.7)', 'rgba(255, 105, 180, 0.5)'];
    return colors[Math.floor(Math.random() * colors.length)];
  }
  parent.appendChild(confettiContainer);
}