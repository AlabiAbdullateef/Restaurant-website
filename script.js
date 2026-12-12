
  const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('nav-menu');

  btn.addEventListener('click', () => {
    const open = nav.classList.toggle('active');
    btn.innerHTML = open ? '&#10005;' : '&#9776;';
  })