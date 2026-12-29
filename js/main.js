'use strict';

const app = (title) => {
  console.log(`Hello main defer ${title}`);

  const siteTitle = document.getElementById('title');
  siteTitle.textContent = 'O-Zone on JS';

  const cart = document.getElementById('cart');
  const counter = cart.querySelector('.counter');
  if (counter) {
    counter.textContent = 12;
  }
}


app('Dream Dim');
