const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.getElementById('serviceSearch').addEventListener('input', event => {
  const query = event.target.value.trim().toLocaleLowerCase('mr');
  document.querySelectorAll('.service-card').forEach(card => {
    card.hidden = !card.textContent.toLocaleLowerCase('mr').includes(query);
  });
});