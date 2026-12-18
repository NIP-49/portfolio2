document.addEventListener('click', function (e) {
  var openBtn = e.target.closest('.open-contact');
  if (openBtn) {
    e.preventDefault();
    var modal = document.getElementById('contact-modal');
    if (modal) modal.style.display = 'flex';
    return;
  }
  var closeBtn = e.target.closest('.close-contact');
  if (closeBtn) {
    e.preventDefault();
    var modal = document.getElementById('contact-modal');
    if (modal) modal.style.display = 'none';
    return;
  }
  if (e.target.id === 'contact-modal') {
    e.target.style.display = 'none';
    return;
  }
  var link = e.target.closest('a');
  if (link) {
    var href = link.getAttribute('href');
    if (href && href.startsWith('#') && href !== '#' && href !== '#contact-modal') {
      var targetElement = document.querySelector(href);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    var modal = document.getElementById('contact-modal');
    if (modal && modal.style.display === 'flex') modal.style.display = 'none';
  }
});