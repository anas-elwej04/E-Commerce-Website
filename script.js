// Retrieve or Initialize Cart Array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Add to Cart Function
function addToCart(productId, productName, productPrice, productImage) {
    // Check if the product already exists in the cart
    const existingProduct = cart.find((item) => item.id === productId);
    if (existingProduct) {
        existingProduct.quantity += 1; // Increment quantity
    } else {
        // Add new product to the cart
        cart.push({
            id: productId,
            name: productName,
            price: parseFloat(productPrice),
            image: productImage,
            quantity: 1,
        });
    }

    // Save the cart to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Produit ajouté au panier !");
}

// Add Event Listeners to "Acheter Maintenant" Buttons
document.querySelectorAll(".buy-now").forEach((button) => {
    button.addEventListener("click", (event) => {
        const productId = button.dataset.id;
        const productName = button.dataset.name;
        const productPrice = button.dataset.price;
        const productImage = button.dataset.image;

        addToCart(productId, productName, productPrice, productImage);
    });
});
