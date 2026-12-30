const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'मेनू बंद करा' : 'मेनू उघडा');
  });

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'मेनू उघडा');
  }));
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const searchInput = document.getElementById('serviceSearch');
const searchStatus = document.getElementById('searchStatus');
const serviceCards = [...document.querySelectorAll('.service-card')];

if (searchInput) {
  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLocaleLowerCase('mr');
    let visible = 0;
    serviceCards.forEach(card => {
      const match = card.textContent.toLocaleLowerCase('mr').includes(query);
      card.hidden = !match;
      if (match) visible++;
    });
    if (searchStatus) {
      searchStatus.textContent = query && visible === 0
        ? 'या नावाची सेवा सापडली नाही. दुसरा शब्द वापरून शोधा.'
        : query ? visible + ' सेवा सापडल्या.' : '';
    }
  });
}
