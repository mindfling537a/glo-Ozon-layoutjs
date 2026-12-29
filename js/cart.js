console.log("Hello footer index");

// расбота с модальным окном корзины
const cartBtn = document.getElementById("cart");
const cartModal = document.querySelector(".cart");
const cartClose = cartModal.querySelector(".cart-close");

const openCart = (e) => {
  if (cartModal) {
    // что такое всплытие событий
    console.log(e?.target);
    console.log(e?.target.closest("#cart"));
    // todo переделать с помощью класса close open
    cartModal.style.display = "flex";
  }
};

const closeCart = () => {
  if (cartModal) {
    cartModal.style.display = "";
  }
};

if (cartBtn) {
  cartBtn.addEventListener("click", openCart);
}

if (cartClose) {
  cartClose.addEventListener("click", closeCart);
}
