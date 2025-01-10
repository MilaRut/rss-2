import { initGamePlay } from "./modules/gameplay.js";
import { handleKeyBlock } from "./modules/gameplay.js";

document.addEventListener('DOMContentLoaded', () => {
  initGamePlay();
  handleKeyBlock();
});
