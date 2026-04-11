const linksHead = document.querySelectorAll('.menu-list__link');
const mainScroll = document.querySelector('.main__scroll');
const newArray = [...linksHead, mainScroll];
newArray.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const ID = link.getAttribute('href').substring(1);

    document
      .getElementById(ID)
      .scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});
