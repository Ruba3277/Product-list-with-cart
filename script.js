const cartItems = document.querySelector(".cart-items");

let cartData = [];

function renderCart() {
    cartItems.innerHTML = "";
    let cartCount = 0;
    let cartTotal = 0;
    const cartTotalElement = document.querySelector(".cart-total-price");
    const cartCountElement  = document.querySelector(".cart-count");
    
    cartData.forEach(item => {

        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");

        const itemDetails = document.createElement("div");
        itemDetails.classList.add("item-details");

        itemDetails.innerHTML = `<p>${item.name}</p>
        <span class="item-quantity">${item.quantity}x</span>
        <span class="item-price">@ $${item.price.toFixed(2)}</span>
        <span class="item-total">
        $${(item.quantity * item.price).toFixed(2)}</span>`;
        
        const removeItem = document.createElement("button");
        removeItem.type = "button";
        removeItem.classList.add("remove-btn");
        removeItem.setAttribute("aria-label", `Remove ${item.name} from cart`);

        const img = document.createElement("img");
        img.src = "./assets/images/icon-remove-item.svg";
        
        removeItem.appendChild(img);
        cartItem.appendChild(itemDetails);
        cartItem.appendChild(removeItem);
        

        removeItem.addEventListener("click", ()=>{
            cartData = cartData.filter(cartProduct => cartProduct.name !== item.name);
            item.productCard.classList.remove("added");
            item.picture.classList.remove("added-to-cart");
            renderCart();
        });
           
        cartItems.appendChild(cartItem);
        

        
        cartCount = cartCount + item.quantity;
        
        });
    cartCountElement.textContent =   cartCount;
    const cartCTA = document.querySelector(".cart-cta");
    const emptyCart = document.querySelector(".empty-cart");
    if (cartData.length > 0) {
        cartCTA.classList.add("visible");
        emptyCart.classList.add("visible");
    }
    else{
        cartCTA.classList.remove("visible");
        emptyCart.classList.remove("visible");
    }

    const itemTotals = document.querySelectorAll(".item-total");
    itemTotals.forEach(item => {
        cartTotal += parseFloat(item.textContent.replace("$", ""));
        
    });
    cartTotalElement.textContent=`$${cartTotal.toFixed(2)}`;
    
}


async function getProducts() {
    
    
    const response = await fetch("./data.json");
    
    
    const products = await response.json();
    

    

    products.forEach(product => {
        const productsGrid = document.getElementById("products-grid");
        const productCard = document.createElement("article");

        productCard.classList.add("product-card");
        productsGrid.appendChild(productCard);

        const picture = document.createElement("picture");
       
        const desktopSource = document.createElement("source");
        desktopSource.media = "(min-width: 1024px)";
        desktopSource.srcset = product.image.desktop;

        const tabletSource = document.createElement("source");
        tabletSource.media = "(min-width: 768px)";
        tabletSource.srcset = product.image.tablet;

        const productImage = document.createElement("img");
        productImage.src = product.image.mobile;
        productImage.alt = product.name;
        productImage.loading = "lazy";
        
        picture.appendChild(desktopSource);
        picture.appendChild(tabletSource);
        picture.appendChild(productImage);
        productCard.appendChild(picture);
        
        const addToCartBtn = document.createElement("button");
        addToCartBtn.type = "button";
        addToCartBtn.classList.add("add-to-cart-btn");

        const quantityControl = document.createElement("div");
        quantityControl.classList.add("quantity-control");

        

        addToCartBtn.addEventListener("click", () => {
            
            const existingItem = cartData.find(item => item.name === product.name);

            const newItem = {name: product.name, price: product.price, quantity: 1, productCard: productCard,  image: product.image.thumbnail,
            picture: picture}

            if (existingItem) {
                existingItem.quantity++;
            }
            else{ cartData.push(newItem);}
            productCard.classList.add("added");
            productCard.querySelector("picture").classList.add("added-to-cart");
            renderCart();
        });

        
        const cartIcon = document.createElement("img");
        cartIcon.src = "./assets/images/icon-add-to-cart.svg";
        cartIcon.alt = "";
        addToCartBtn.appendChild(cartIcon);
        addToCartBtn.append("Add to Cart");

        
        const imageWrapper = document.createElement("div");
        imageWrapper.classList.add("image-wrapper");

        imageWrapper.appendChild(picture);

        imageWrapper.appendChild(addToCartBtn);
        
        const minusBtn = document.createElement("button");
        minusBtn.type = "button";
        minusBtn.classList.add("minus-btn");
        minusBtn.setAttribute("aria-label", "Decrease quantity");

        const minusIcon = document.createElement("img");
        minusIcon.src = "./assets/images/icon-decrement-quantity.svg";
        
        minusBtn.appendChild(minusIcon);

        const plusBtn = document.createElement("button");
        plusBtn.type = "button";
        plusBtn.classList.add("plus-btn");
        plusBtn.setAttribute("aria-label", "Increase quantity");

        const plusIcon = document.createElement("img");
        plusIcon.src = "./assets/images/icon-increment-quantity.svg";
        
        plusBtn.appendChild(plusIcon);
        plusIcon.classList.add("plus-icon");

        const quantityDisplay = document.createElement("input");
        quantityDisplay.type = "number";
        quantityDisplay.classList.add("quantity");
        quantityDisplay.value = 1;
        quantityDisplay.min = 1;
        quantityDisplay.name = "quantity";
        quantityDisplay.id = `quantity-${product.name}`;

        quantityControl.append(minusBtn, quantityDisplay, plusBtn);


        imageWrapper.appendChild(quantityControl);

        quantityDisplay.addEventListener("input", () => {
            const existingItem = cartData.find(item => item.name === product.name);

            existingItem.quantity = Number(quantityDisplay.value);

            renderCart();
        });

        plusBtn.addEventListener("click", () => {
            
            const existingItem = cartData.find(item => item.name === product.name);

            existingItem.quantity++;
            quantityDisplay.value = existingItem.quantity;

            renderCart();
        });
        minusBtn.addEventListener("click", () => {
            if (Number(quantityDisplay.value) > 1) {
                const existingItem = cartData.find(item => item.name === product.name);
                existingItem.quantity--;
                quantityDisplay.value = existingItem.quantity;

                renderCart();
            }    
        });
       
        productCard.appendChild(imageWrapper);
        
        const category = document.createElement("p");
        category.textContent  = product.category
        category.classList.add("category");
        productCard.appendChild(category);
        
        const productName = document.createElement("h2");
        productName.textContent  = product.name;
        productName.classList.add("product-name");
        productCard.appendChild(productName);

        const productPrice = document.createElement("p");
        productPrice.textContent  = `$${product.price.toFixed(2)}`;
        productPrice.classList.add("product-price");
        productCard.appendChild(productPrice);
    });
    
}
getProducts();
renderCart();

const orderConfirmation = document.querySelector(".order-confirmation");
const confirmOrderBtn = document.querySelector(".confirm-order-btn");
const confirmedProducts  = document.querySelector(".confirmed-items-list");

let orderData = [];

confirmOrderBtn.addEventListener("click", () => {
    orderConfirmation.showModal();
    orderData = cartData.slice();

    confirmedProducts.innerHTML = "";


    orderData.forEach(item => {
    const confirmedItem = document.createElement("div");
    confirmedItem.classList.add("confirmed-item");

    const confirmedItemImage = document.createElement("img")
    confirmedItemImage.src = item.image;
    confirmedItemImage.alt = item.name;
    confirmedItemImage.classList.add("confirmed-item-img");

    const confirmedItemDetails = document.createElement("div");
    confirmedItemDetails.classList.add("confirmed-item-details"); 
    
    confirmedItemDetails.innerHTML = `<p>${item.name}</p>
        <span class="item-quantity">${item.quantity}x</span>
        <span class="item-price">@ $${item.price.toFixed(2)}</span>`

    const confirmedItemTotal = document.createElement("span");
    confirmedItemTotal.classList.add("item-total");

    confirmedItemTotal.textContent =`$${(item.quantity * item.price).toFixed(2)}`;    

    confirmedItem.append(confirmedItemImage,confirmedItemDetails,confirmedItemTotal);
    confirmedProducts.appendChild(confirmedItem);

    });

    
    const confirmedTotalPrice = document.querySelector(".confirmed-total-price");
    const orderTotal = orderData.reduce((total, item) => {
    return total + (item.price * item.quantity);
     }, 0);

    confirmedTotalPrice.textContent = `$${orderTotal.toFixed(2)}`;
});

const newOrderBtn = document.querySelector(".new-order-btn");


newOrderBtn.addEventListener("click", () => {
    orderConfirmation.close();
     document.querySelectorAll(".product-card").forEach(card => {
        card.classList.remove("added");
        card.querySelector("picture").classList.remove("added-to-cart");
        card.querySelector(".quantity").value = 1;
    });
    cartData = [];
    renderCart();
});

