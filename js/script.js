// Toggle class active humburger menu
const navbarNav = document.querySelector('.navbar-nav');
// Ketika hamburger menu di klik
document.querySelector('#hamburger-menu').onclick = () => {
    navbarNav.classList.toggle('active');
};

// Toggle class active untuk search form
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');

document.querySelector('#search-button').onclick = (e) => {
    searchForm.classList.toggle('active');
    searchBox.focus();
    e.preventDefault();
};

// Toggle class active untuk Shopping Cart
const shoppingCart = document.querySelector('.shopping-cart');

document.querySelector('#shopping-cart-button').onclick = (e) => {
    shoppingCart.classList.toggle('active');
    e.preventDefault();
};

//Bisa klik di luar elemen
const hm = document.querySelector('#hamburger-menu');
const sb = document.querySelector('#search-button');
const sc = document.querySelector('#shopping-cart-button');

document.addEventListener('click',function(e) {
    if (!hm.contains(e.target) && !navbarNav.contains(e.target)){
        navbarNav.classList.remove('active');
    }

    if (!sb.contains(e.target) && !searchForm.contains(e.target)){
       searchForm.classList.remove('active');
    }
    if (!sc.contains(e.target) && !shoppingCart.contains(e.target)){
       shoppingCart.classList.remove('active');
    }
});

//modal box
document.addEventListener("DOMContentLoaded", () => {
  const itemDetailModal = document.querySelector('#item-detail-modal');
  const itemDetailButtons = document.querySelectorAll('.item-detail-button');
  const closeIcon = document.querySelector('.modal .close-icon');

  // buka modal
  itemDetailButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      itemDetailModal.style.display = 'flex';
    });
  });

  // tutup modal (X)
  closeIcon.addEventListener('click', (e) => {
    e.preventDefault();
    itemDetailModal.style.display = 'none';
  });

  // tutup modal kalau klik di luar modal
  window.addEventListener('click', (e) => {
    if (e.target === itemDetailModal) {
      itemDetailModal.style.display = 'none';
    }
  });
});


