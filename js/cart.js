console.log("Hello footer index");

const cart = () => {
  // расбота с модальным окном корзины
  const cartBtn = document.getElementById("cart");   // .cart-btn
  const cartModal = document.querySelector(".cart"); // .modal .cart-overlay``
  const cartClose = cartModal.querySelector(".cart-close");

  const openCart = (e) => {
    if (cartModal) {
      // todo переделать с помощью класса close open
      // cartModal.classList.add('flex');
      cartModal.style.display = "flex";
    }
  };

  const closeCart = (e) => {
    if (cartModal) {
      // todo modal close
      // cartModal.classList.remove("flex");
      cartModal.style.display = "";
    }
  };

  if (cartBtn) {
    cartBtn.addEventListener("click", openCart);
  }

  if (cartClose) {
    cartClose.addEventListener("click", closeCart);
  }
};

export default cart;
