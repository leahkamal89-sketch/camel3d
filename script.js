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

if (dialogAddCart) {
const colorClose = document.querySelector("#color-close");

colorClose.addEventListener("click", () => stylePopup.close());
}

if (dialogAddCart) {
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
}

const cartContent = document.querySelector(".cart-content");

const saveCart = () => {

  if (!cartContent) {
    return;
  }

  const cartItems = [];
  const cartBoxes = cartContent.querySelectorAll(".cart-box");

  cartBoxes.forEach(cartBox => {
    cartItems.push({
      title: cartBox.querySelector(".cart-product-title").textContent,
      color: cartBox.querySelector(".cart-color")?.textContent || "", 
      texture: cartBox.querySelector(".cart-texture")?.textContent || "",
      price: cartBox.querySelector(".cart-price").textContent,
      quantity: cartBox.querySelector(".number").textContent,
      image: cartBox.querySelector(".cart-img").src
    });
  });

  localStorage.setItem("cart", JSON.stringify(cartItems));
};

const loadCart = () => {

  if (!cartContent) {
    return;
  }

  const savedCart = localStorage.getItem("cart");
  if (!savedCart) {
    return;
  }

    const cartItems = JSON.parse(savedCart) || [];

    cartItems.forEach(item => {
      const cartBox = document.createElement("div");
      cartBox.classList.add("cart-box");
      cartBox.innerHTML = `
      <img src="${item.image}" class="cart-img">
            <div class="cart-detail">
                <h2 class="cart-product-title">${item.title}</h2>
                ${item.color ? `<span class="cart-color">${item.color}</span>` : ""}
                <span class="cart-texture">${item.texture}</span>
                <span class="cart-price">${item.price}</span>
                <div class="cart-quantity">
                    <button id="decrement">-</button>
                    <span class="number">${item.quantity}</span>
                    <button id="increment">+</button>
                </div>
            </div>
            <i class="ri-delete-bin-line cart-trash"></i>
        `;
        cartContent.appendChild(cartBox);

      cartBox.querySelector(".cart-trash").addEventListener("click", () => {
        const quantity = Number(
          cartBox.querySelector(".number").textContent
        );
        
        cartBox.remove();
        updateCartCount(-quantity);
        updateTotalPrice();
        saveCart();
    });

    cartBox.querySelector(".cart-quantity").addEventListener("click", event => {
      const numberElement = cartBox.querySelector(".number");
      const decrementButton = cartBox.querySelector("#decrement");
      let quantity = Number(numberElement.textContent);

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
      saveCart();
    });
  });

    cartItemCount = 0;

    cartItems.forEach(item => {
      cartItemCount += Number(item.quantity);
    });

    const cartItemCountBadge = document.querySelector(".cart-item-count");

    if (cartItemCountBadge) {
      if (cartItemCount > 0) {
        cartItemCountBadge.style.visibility = "visible";
        cartItemCountBadge.textContent = cartItemCount;
      } else {
        cartItemCountBadge.style.visibility = "hidden";
        cartItemCountBadge.textContent = "";
      }
    }
    updateTotalPrice();
};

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
          saveCart();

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
          saveCart();
        });

        updateCartCount(1);
        updateTotalPrice();
        saveCart();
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

const productimages = [
    "jewelry-organizer1.jpeg",
    "jewelryorganizer2.jpeg",
    "jewelryorganizer3.jpeg",
    "jewelryorganizer4.jpeg",
    "jewelryorganizer5.jpeg"
];

let currentProductImage = 0;

const productImage = document.querySelector(".product-image");
const leftProductButton = document.querySelector(".left-btn");
const rightProductButton = document.querySelector(".right-btn");

if (rightProductButton) {
rightProductButton.addEventListener("click", () => {
    currentProductImage++;

    if (currentProductImage >= productimages.length) {
        currentProductImage = 0;
    }

    productImage.src = productimages[currentProductImage];
});
}

if (leftProductButton) {
leftProductButton.addEventListener("click", () => {
    currentProductImage--;

    if (currentProductImage < 0) {
        currentProductImage = productimages.length - 1;
    }

    productImage.src = productimages[currentProductImage];
});
}

const puzzleimages =[
  "butterfly-puzzle.png",
  "testbutterflypic.png"
];

let currentPuzzleImage = 0;

const puzzleImage = document.querySelector(".puzzle-image");
const leftPuzzleButton = document.querySelector(".left-puzzle-btn");
const rightPuzzleButton = document.querySelector(".right-puzzle-btn");

if (puzzleImage && leftPuzzleButton && rightPuzzleButton) {

rightPuzzleButton.addEventListener("click", () => {
    currentPuzzleImage++;

    if (currentPuzzleImage >= puzzleimages.length) {
        currentPuzzleImage = 0;
    }

    puzzleImage.src = puzzleimages[currentPuzzleImage];
});

leftPuzzleButton.addEventListener("click", () => {
    currentPuzzleImage--;

    if (currentPuzzleImage < 0) {
        currentPuzzleImage = puzzleimages.length - 1;
    }

    puzzleImage.src = puzzleimages[currentPuzzleImage];
});

}

const organizerimages =[
  "organizer.png",
  "testorganizer.png"
];

let currentOrganizerImage = 0;

const organizerImage = document.querySelector(".organizer-image");
const leftOrganizerButton = document.querySelector(".left-organizer-btn");
const rightOrganizerButton = document.querySelector(".right-organizer-btn");


if (organizerImage && leftOrganizerButton && rightOrganizerButton) {

rightOrganizerButton.addEventListener("click", () => {
    currentOrganizerImage++;

    if (currentOrganizerImage >= organizerimages.length) {
        currentOrganizerImage = 0;
    }

    organizerImage.src = organizerimages[currentOrganizerImage];
});

leftOrganizerButton.addEventListener("click", () => {
    currentOrganizerImage--;

    if (currentOrganizerImage < 0) {
        currentOrganizerImage = organizerimages.length - 1;
    }

    organizerImage.src = organizerimages[currentOrganizerImage];
});

}

const puzzlePopup = document.querySelector("#puzzle-popup");
const puzzleDialogButton=document.querySelector(".puzzle-try-it");

if (puzzlePopup && puzzleDialogButton) {
  puzzleDialogButton.addEventListener("click", event => {

    puzzlePopup.showModal();
  });
}

const organizerPopup = document.querySelector("#organizer-popup");
const organizerDialogButton=document.querySelector(".organizer-try-it");

if (organizerPopup && organizerDialogButton) {
  organizerDialogButton.addEventListener("click", event => {

    organizerPopup.showModal();
  });
}

const realFileButton = document.getElementById("real-file");
const fileButton = document.getElementById("file-button");
const fileText = document.getElementById("file-text");

if (fileButton && realFileButton && fileText) {
fileButton.addEventListener("click", function() {
  realFileButton.click();
});
}

if (realFileButton && fileText) {
realFileButton.addEventListener("change", function() {
  if (realFileButton.value) {
    fileText.innerHTML = realFileButton.value.match(/[\/\\]([\w\d\s\.\-\(\)]+)$/)[1];
  }
  });
}

const fileButtonTwo = document.getElementById("file-button2");
const fileTextTwo = document.getElementById("file-text2");

if (fileButtonTwo && realFileButton && fileTextTwo) {
fileButtonTwo.addEventListener("click", function() {
  realFileButton.click();
});
}

if (realFileButton && fileTextTwo) {
realFileButton.addEventListener("change", function() {
  if (realFileButton.value) {
    fileTextTwo.innerHTML = realFileButton.value.match(/[\/\\]([\w\d\s\.\-\(\)]+)$/)[1];
  }
  });
}



const puzzleAddCart = document.querySelector("#puzzle-addcart");

if (puzzleAddCart) {
  puzzleAddCart.addEventListener("click", () => {

    if (!realFileButton.files.length) {
      alert("Please choose an image first.");
      return;
    }

    addCustomPuzzleToCart();

    puzzlePopup.close();
  });
}

const addCustomPuzzleToCart = () => {
  const uploadedFile = realFileButton.files[0];
  const fileName = uploadedFile.name;
  

  const cartItems = cartContent.querySelectorAll(".cart-box");

   for (let item of cartItems) {

    const itemTitle = item.querySelector(".cart-product-title").textContent;
    const itemTexture = item.querySelector(".cart-texture").textContent;
    if (itemTitle === "Custom Organizer" && 
      itemTexture  === `Image: ${fileName}`) {
      alert("This item with this image is already in the cart. To buy multiple, increase quantity in your cart.");
      return;
    }
  }

  const reader = new FileReader();
  reader.onload = function(event) {
    const uploadedImage = event.target.result;

  const cartBox = document.createElement("div");
  cartBox.classList.add("cart-box");

  cartBox.innerHTML = `
    <img src="${uploadedImage}" class="cart-img">
    <div class="cart-detail">
      <h2 class="cart-product-title">Custom Puzzle</h2>
      <span class="cart-texture">
        Image: ${fileName}
      </span>
      <span class="cart-price">$20.00</span>
      <div class="cart-quantity">
        <button id="decrement">-</button>
        <span class="number">1</span>
        <button id="increment">+</button>
      </div>
    </div>
    <i class="ri-delete-bin-line cart-trash"></i>
  `;

  cartContent.appendChild(cartBox);
   const decrementButton = cartBox.querySelector("#decrement");
    decrementButton.style.color = "#999";

  cartBox.querySelector(".cart-trash").addEventListener("click", () => {
    cartBox.remove();

    updateCartCount(-1);
    updateTotalPrice();
    saveCart();
  });

  cartBox.querySelector(".cart-quantity").addEventListener("click", event => {

    const numberElement = cartBox.querySelector(".number");
    const decrementButton = cartBox.querySelector("#decrement");

    let quantity = Number(numberElement.textContent);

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
    saveCart();
  });

  updateCartCount(1);
  updateTotalPrice();
  saveCart();
};
reader.readAsDataURL(uploadedFile);
};

if (puzzleDialogButton) {
const puzzleClose = document.querySelector("#puzzle-close");

puzzleClose.addEventListener("click", () => puzzlePopup.close());
}

if (organizerDialogButton) {
const organizerClose = document.querySelector("#organizer-close");

organizerClose.addEventListener("click", () => organizerPopup.close());
}

const organizerAddCart = document.querySelector("#organizer-addcart");

if (organizerAddCart) {
  organizerAddCart.addEventListener("click", () => {

    if (!realFileButton.files.length) {
      alert("Please choose an image first.");
      return;
    }

    addCustomOrganizerToCart();

    organizerPopup.close();
  });
}

const addCustomOrganizerToCart = () => {
  const uploadedFile = realFileButton.files[0];
  const fileName = uploadedFile.name;
  const uploadedImage = URL.createObjectURL(uploadedFile);

  const cartItems = cartContent.querySelectorAll(".cart-box");

  for (let item of cartItems) {

    const itemTitle = item.querySelector(".cart-product-title").textContent;
    const itemTexture = item.querySelector(".cart-texture").textContent;
    if (itemTitle === "Custom Organizer" && 
      itemTexture  === `Image: ${fileName}`) {
      alert("This item with this image is already in the cart. To buy multiple, increase quantity in your cart.");
      return;
    }
  }


  const reader = new FileReader();
  reader.onload = function(event) {
    const uploadedImage = event.target.result;

  const cartBox = document.createElement("div");
  cartBox.classList.add("cart-box");

  cartBox.innerHTML = `
    <img src="${uploadedImage}" class="cart-img">
    <div class="cart-detail">
      <h2 class="cart-product-title">Custom Organizer</h2>
      <span class="cart-texture">
        Image: ${fileName}
      </span>
      <span class="cart-price">$20.00</span>
      <div class="cart-quantity">
        <button id="decrement">-</button>
        <span class="number">1</span>
        <button id="increment">+</button>
      </div>
    </div>
    <i class="ri-delete-bin-line cart-trash"></i>
  `;

  cartContent.appendChild(cartBox);
   const decrementButton = cartBox.querySelector("#decrement");
    decrementButton.style.color = "#999";

  cartBox.querySelector(".cart-trash").addEventListener("click", () => {
    cartBox.remove();

    updateCartCount(-1);
    updateTotalPrice();
    saveCart();
  });

  cartBox.querySelector(".cart-quantity").addEventListener("click", event => {

    const numberElement = cartBox.querySelector(".number");
    const decrementButton = cartBox.querySelector("#decrement");

    let quantity = Number(numberElement.textContent);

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
    saveCart();
  });

  updateCartCount(1);
  updateTotalPrice();
  saveCart();
};

  reader.readAsDataURL(uploadedFile);
};

const registerForm = document.querySelector("#register-form");

if (registerForm) {
    registerForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.querySelector("#register-email").value;
        const password = document.querySelector("#register-password").value;

        try {
            const response = await fetch("http://127.0.0.1:8000/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.detail);
                return;
            }

            alert("Account created successfully!");
            window.location.href = "login.html";

        } catch (error) {
            console.error(error);
            alert("Could not connect to the server.");
        }
    });
}

const loginForm = document.querySelector("#login-form");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        
        const email = document.querySelector("#login-email").value;
        const password = document.querySelector("#login-password").value;

      try {
            const response = await fetch("http://127.0.0.1:8000/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                alert(data.detail);
                return;
            }

            localStorage.setItem("token", data.token);

            window.location.href = "account.html";

        } catch (error) {
            console.error(error);
            alert("Could not connect to the server.");
        }
    });
}

const token = localStorage.getItem("token");

if (token) {
    fetch("http://127.0.0.1:8000/me", {
        method: "GET",
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })
    .then(response => response.json())
    .then(data => {
        console.log("Current user:", data);
    })
    .catch(error => {
        console.error("Error:", error);
    });
}

const logoutButton = document.querySelector("#logout");

if (logoutButton) {
    logoutButton.addEventListener("click", () => {
        localStorage.removeItem("token");
        window.location.href = "login.html";
    });
}

const userIcon = document.querySelector("#user-icon");

if (userIcon) {
  userIcon.addEventListener("click", (event) => {
    event.preventDefault();
    const currentToken = localStorage.getItem("token");
    if (currentToken) {
      window.location.href = "account.html";
    } else {
      window.location.href = "login.html";
    }
  });
}

if (window.location.pathname.endsWith("account.html")) {
  const currentToken = localStorage.getItem("token");
  if (!currentToken) {
    window.location.href = "login.html";
  }
}

const accountCartContent = document.querySelector("#account-cart-content");
const loadAccountCart = () => {
  if (!accountCartContent) {
    return;
  }

  const savedCart = localStorage.getItem("cart");
  if (!savedCart) {
    return;
  }

  const cartItems = JSON.parse(savedCart) || [];

  cartItems.forEach((item, index) => {
    const cartBox = document.createElement("div");
    cartBox.classList.add("account-cart-box");
    cartBox.innerHTML = `
      <img src="${item.image}" class="cart-img">
      <div class="account-cart-detail">
        <h2 class="account-cart-product-title">${item.title}</h2>
        ${item.color ? `<span class="account-cart-color">${item.color}</span>` : ""}
        <span class="account-cart-texture">${item.texture}</span>
        <span class="account-cart-price">${item.price}</span>
        <div class="account-cart-quantity">
          <button id="decrement">-</button>
          <span class="number">${item.quantity}</span>
          <button id="increment">+</button>
        </div>
      </div>
      <i class="ri-delete-bin-line account-cart-trash"></i>
    `;
    accountCartContent.appendChild(cartBox);

 cartBox.querySelector(".account-cart-trash").addEventListener("click", () => {
    cartItems.splice(index,1);
    localStorage.setItem("cart", JSON.stringify(cartItems));
    cartBox.remove();
    location.reload();
 });

  cartBox.querySelector(".account-cart-quantity").addEventListener("click", event => {
    const numberElement = cartBox.querySelector(".number");
    const decrementButton = cartBox.querySelector("#decrement");

    let quantity = Number(numberElement.textContent);

    if (event.target.id === "decrement") {
      if (quantity > 1) {
      quantity--;
      updateCartCount(-1);
      if (quantity === 1) {
        decrementButton.style.color = "#999";
      }

    }
    } else if (event.target.id === "increment") {
      quantity++;
      updateCartCount(1);
      decrementButton.style.color = "#333";
    }

    numberElement.textContent = quantity;

    cartItems[index].quantity = quantity;
    localStorage.setItem("cart", JSON.stringify(cartItems));

    cartContent.innerHTML = "";
    loadCart();

  });
  
});

};

      const updateTotalPrice = () => {
        const totalPriceElement = document.querySelectorAll(".total-price");

        if (!cartContent) {
          return;
        }

        const CartBoxes = cartContent.querySelectorAll(".cart-box");
        let total = 0;
        CartBoxes.forEach(cartBox => {
            const priceElement = cartBox.querySelector(".cart-price");
            const quantityElement = cartBox.querySelector(".number");
            const price = priceElement.textContent.replace("$","");
            const quantity = quantityElement.textContent;
            total += price * quantity;
        });
        totalPriceElement.forEach(totalPriceElement => {
          totalPriceElement.textContent = `$${total.toFixed(2)}`;
        });
      };

loadAccountCart();
loadCart();