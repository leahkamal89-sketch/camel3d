const cartIcon = document.querySelector("#cart-icon");
const cart = document.querySelector(".cart");
const cartClose = document.querySelector("#cart-close");

cartIcon.addEventListener("click", () => cart.classList.add("active"));
cartClose.addEventListener("click", () => cart.classList.remove("active"));

const stylePopup = document.querySelector("#style-popup");
const dialogAddCart = document.querySelector("#dialog-add-cart");
let selectedProduct = null;

const addCartButtons=document.querySelectorAll(".full-addcart");
addCartButtons.forEach(button=> {
  button.addEventListener("click", event => {
    selectedProduct = event.target.closest(".product");

    stylePopup.showModal();
  });
});

dialogAddCart.addEventListener("click", event => {
  event.preventDefault();

  const selectedColor = document.querySelector(
    'input[name="color"]:checked'
  );

  const selectedTexture = document.querySelector(
    'input[name="texture"]:checked'
  );

  if (!selectedColor) {
    alert("Please select a color.");
    return;
  }

  if (!selectedTexture) {
    alert("Please select a texture.");
    return;
  }

  addToCart(selectedProduct, selectedColor.value, selectedTexture.value);

  stylePopup.close();
});

const cartContent = document.querySelector(".cart-content");

const addToCart = (productBox,color,texture) => {
  const productImgSrc = productBox.querySelector("img").src;
  const productTitle = productBox.querySelector(".product-titles").textContent;
  const productPrice = productBox.querySelector(".price").textContent;

  const cartItems = cartContent.querySelectorAll(".cart-box");
  for (let item of cartItems) {
      const itemTitle = item.querySelector(".cart-product-title").textContent;
      const itemColor = item.querySelector(".cart-color").textContent;
      const itemTexture = item.querySelector(".cart-texture").textContent;

    if (
      itemTitle === productTitle &&
      itemColor === `Color: ${color}` &&
      itemTexture === `${texture}`
    ) {
      alert("This item with this color and texture is already in the cart. To buy multiple, increase quantity in your cart.");
      return;
    }
  }

  const cartBox = document.createElement("div");
  cartBox.classList.add("cart-box");
  cartBox.innerHTML = `
  <img src="${productImgSrc}" class="cart-img">
        <div class="cart-detail">
          <h2 class="cart-product-title">${productTitle}</h2>
          <span class="cart-color">Color: ${color}</span>
          <span class="cart-texture">${texture}</span>
          <span class="cart-price">${productPrice}</span>
          <div class="cart-quantity">
            <button id="decrement">-</button>
            <span class="number">1</span>
            <button id="increment">+</button>
          </div>
        </div>
        <i class="ri-delete-bin-line cart-trash"></i>
        `;

        cartContent.appendChild(cartBox);

        cartBox.querySelector(".cart-trash").addEventListener("click", () => {
          cartBox.remove();

           updateCartCount(-1);

          updateTotalPrice();

        });

        cartBox.querySelector(".cart-quantity").addEventListener("click", event => {
          const numberElement = cartBox.querySelector(".number");
          const decrementButton = cartBox.querySelector("#decrement");
          let quantity = numberElement.textContent;

          if (event.target.id === "decrement" && quantity > 1) {
            quantity--;
            updateCartCount(-1);
            if (quantity === 1) {
              decrementButton.style.color = "#999";
            }
          } else if (event.target.id === "increment") {
            quantity++;
            updateCartCount(1);
            decrementButton.style.color = "#333";
          }

          numberElement.textContent = quantity;

          updateTotalPrice();
        });

        updateCartCount(1);

        updateTotalPrice();
      };

      const updateTotalPrice = () => {
        const totalPriceElement = document.querySelector(".total-price");
        const CartBoxes = cartContent.querySelectorAll(".cart-box");
        let total = 0;
        CartBoxes.forEach(cartBox => {
            const priceElement = cartBox.querySelector(".cart-price");
            const quantityElement = cartBox.querySelector(".number");
            const price = priceElement.textContent.replace("$","");
            const quantity = quantityElement.textContent;
            total += price * quantity;
        });
        totalPriceElement.textContent = `$${total}`;
      };
      
      let cartItemCount = 0;
      const updateCartCount = change => {
        const cartItemCountBadge = document.querySelector(".cart-item-count");
        cartItemCount += change;
        if (cartItemCount > 0) {
          cartItemCountBadge.style.visibility = "visible";
          cartItemCountBadge.textContent = cartItemCount;
        } else {
          cartItemCountBadge.style.visibility = "hidden";
          cartItemCountBadge.textContent = "";
        }
      };

const images = [
    "jewelry-organizer1.jpeg",
    "jewelryorganizer2.jpeg",
    "jewelryorganizer3.jpeg",
    "jewelryorganizer4.jpeg",
    "jewelryorganizer5.jpeg"
];

let currentImage = 0;

const productImage = document.querySelector(".product-image");
const leftButton = document.querySelector(".left-btn");
const rightButton = document.querySelector(".right-btn");

rightButton.addEventListener("click", () => {
    currentImage++;

    if (currentImage >= images.length) {
        currentImage = 0;
    }

    productImage.src = images[currentImage];
});

leftButton.addEventListener("click", () => {
    currentImage--;

    if (currentImage < 0) {
        currentImage = images.length - 1;
    }

    productImage.src = images[currentImage];
});