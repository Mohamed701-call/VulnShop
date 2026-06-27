const productsContainer = document.getElementById("products");

products.forEach(product => {

    productsContainer.innerHTML += `

        <div class="card">

            <img src="${product.image}">

            <h3>${product.name}</h3>

            <p>$${product.price}</p>

            <button>

                View Product

            </button>

        </div>

    `;

});