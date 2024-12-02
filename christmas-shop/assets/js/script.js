import { scrollToTop, showButton } from "./modules/top-btn.js";
import { toggleMenu } from "./modules/menu.js";
import { initTimer } from "./modules/timer.js";
import { toggleTags } from "./modules/tags.js";

window.addEventListener('DOMContentLoaded', () => {
  scrollToTop();
  toggleMenu();
  showButton();
  initTimer();
  toggleTags();
});