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
    });
  });
}

export {toggleTags};
