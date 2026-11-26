(() => {
  const search = document.querySelector('#search-dialog');
  const booking = document.querySelector('#booking-dialog');
  const searchArea = document.querySelector('.search-workarea');
  const bookingForm = document.querySelector('#appointment-form');
  const searchHome = searchArea.parentElement;
  const bookingHome = bookingForm.parentElement;

  function openBooking(service, pkg, homeVisit = false) {
    if (service) bookingForm.elements.service.value = service;
    if (pkg) bookingForm.elements.package.value = pkg;
    if (homeVisit) bookingForm.elements.visit.value = 'Home sample collection';
    if (booking.open) return;
    booking.querySelector('.visit-dialog-content').append(bookingForm);
    booking.showModal();
  }

  search.addEventListener('close', () => {
    searchHome.append(searchArea);
    if (search.returnValue !== 'book') openBooking();
  });
  booking.addEventListener('close', () => bookingHome.append(bookingForm));
  document.querySelectorAll('[data-featured-booking]').forEach(button => {
    button.addEventListener('click', () => {
      if (button.dataset.featuredBooking === 'master') {
        bookingForm.elements.service.value = '';
        openBooking('', PACKAGES[1].name);
      } else {
        bookingForm.elements.package.value = '';
        openBooking(screeningOptions[0]);
      }
      bookingForm.elements.name.focus();
    });
  });

  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.href);
    const samePage = url.pathname === location.pathname || (url.pathname.endsWith('/index.html') && url.pathname.slice(0, -10) === location.pathname);
    if (url.origin !== location.origin || !samePage || url.hash !== '#appointment') return;
    event.preventDefault();
    const service = url.searchParams.get('service');
    const pkg = url.searchParams.get('package');
    if (service) bookingForm.elements.package.value = '';
    if (pkg) bookingForm.elements.service.value = '';
    link.closest('dialog')?.close('book');
    openBooking(service, pkg, link.closest('.home-sample') !== null);
  });

  if (location.hash === '#appointment') {
    openBooking();
    return;
  }
  function showSearch() {
    if (location.hash || search.open) return;
    if (booking.open) booking.close();
    search.returnValue = '';
    search.querySelector('.visit-dialog-content').append(searchArea);
    search.showModal();
    document.querySelector('#genx-search-input').focus();
  }

  showSearch();
  window.addEventListener('pageshow', event => {
    if (event.persisted) showSearch();
  });
})();
