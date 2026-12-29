console.log("Hello footer index");

// расбота с модальным окном корзины
const cartBtn = document.getElementById("cart");
const cartModal = document.querySelector(".cart");
const cartClose = cartModal.querySelector(".cart-close");

// todo переделать с помощью класса close open
const openCart = () => {
  if (cartModal) {
    cartModal.style.display = "flex";
  }
};

const closeCart = () => {
  if (cartModal) {
    cartModal.style.display = "";
  }
};

if (cartBtn) {
  cartBtn.addEventListener("click", (e) => {
    console.log(e.target.closest("#cart"));
    openCart();
  });
}

if (cartClose) {
  cartClose.addEventListener("click", (e) => {
    closeCart();
  });
}
