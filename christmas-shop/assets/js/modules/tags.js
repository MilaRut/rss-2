const tags = document.querySelectorAll('.tags__tag');

function resetAll(arr) {
  arr.forEach((el) => {
    if (el.classList.contains('is-current')) {
      el.classList.remove('is-current');
    }
  });
}


function toggleTags() {
  if (!tags) {
    return;
  }

  tags.forEach((tag) => {
    tag.addEventListener('click', () => {
      resetAll(tags);
      tag.classList.add('is-current');
      const currentTag = tag.dataset.tag;
      const allItems = document.querySelectorAll('.gifts__item');
      allItems.forEach((item) => {
        item.style.display = 'none';
        if (item.dataset.tag === currentTag) {
          item.style.display = 'flex';
        } else if (currentTag === 'all') {
          item.style.display = 'flex';
        }
      });
    });
  });
}

export {toggleTags};
