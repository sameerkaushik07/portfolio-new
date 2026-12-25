const siteHeader = document.querySelector('.site-header');

function updateHeaderHeight() {
  document.documentElement.style.setProperty('--site-header-height', `${siteHeader.offsetHeight}px`);
}

updateHeaderHeight();
new ResizeObserver(updateHeaderHeight).observe(siteHeader);

const previewDialog = document.querySelector('#project-preview');
const previewTitle = document.querySelector('#preview-title');
const previewImage = previewDialog.querySelector('img');

if (typeof previewDialog.showModal === 'function') {
  document.querySelectorAll('[data-preview]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }

      event.preventDefault();
      const thumbnail = link.querySelector('img');
      previewTitle.textContent = link.dataset.preview;
      previewImage.alt = thumbnail.alt;
      previewImage.src = link.href;
      previewDialog.showModal();
    });
  });
}
