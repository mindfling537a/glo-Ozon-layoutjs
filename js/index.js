console.log('Hello footer index');

// расбота с модальным окном корзины
const cartBtn = document.getElementById('cart');
const cartModal = document.querySelector('.cart');
const cartClose = cartModal.querySelector(".cart-close");

if (cartBtn) {
  cartBtn.addEventListener('click', e => {
    console.log(e.target.closest('#cart'));
    console.log('Откроем модальную корзину');
    
    if (cartModal) {
      cartModal.style.display = 'flex';
    }
  })
}

if (cartClose) {
  cartClose.addEventListener('click', e => {
    console.log('ЗАКРОЕМ модальную корзину');
    
    if (cartModal) {
      cartModal.style.display = '';
    }
  })
}