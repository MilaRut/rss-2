import {setScrollDelay} from "./modules/scroll-delay.js";
import {scrollToTop, showButton} from "./modules/top-btn.js";
import {toggleMenu} from "./modules/menu.js";
import {initTimer} from "./modules/timer.js";
import {toggleTags} from "./modules/tags.js";
import {initSlider} from "./modules/my-slider.js";
import {renderBestGifts} from "./modules/best-gifts.js";
import {renderGifts} from "./modules/catalog.js";

window.addEventListener('DOMContentLoaded', () => {
  scrollToTop();
  toggleMenu();
  showButton();
  initTimer();
  toggleTags();
  initSlider();
  renderBestGifts();
  renderGifts();
  setScrollDelay();
});