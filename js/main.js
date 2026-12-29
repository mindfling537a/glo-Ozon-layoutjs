import cart from "./cart.js";

const app = (title) => {
  console.log(`app Hello main defer ${title}`);

  const siteTitle = document.getElementById('title');
  siteTitle.textContent = 'O-Zone on JS';

  // by import
  cart();
}


app('Dream Dim');
