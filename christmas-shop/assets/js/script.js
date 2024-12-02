import { scrollToTop, showButton } from "./modules/top-btn.js";
import { toggleMenu } from "./modules/menu.js";

window.addEventListener('DOMContentLoaded', () => {
  scrollToTop();
  toggleMenu();
  showButton();
});