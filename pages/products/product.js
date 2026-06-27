const params = new URLSearchParams(window.location.search);

const productId = Number(params.get("id"));

const product = products.find(p => p.id === productId);

document.getElementById("product-name").textContent = product.name;

document.getElementById("product-image").src = product.image;

document.getElementById("product-price").textContent =
"$" + product.price;

document.getElementById("product-description").textContent =
"High quality product from VulnShop.";
document
.getElementById("add-cart")
.addEventListener("click", () => {

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    alert("Added Successfully");

});