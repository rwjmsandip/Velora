
function showProducts() {
    let products = JSON.parse(localStorage.getItem("products"))
    console.log(products);

    document.getElementById("container").innerHTML = `
    ${products.map((product ) => {
        return `
        <div class="product-card"  >

            <div class="product-image-wrapper">
                <img 
                    class="product-image"
                    src="${product.image}"
                    alt="${product.title}"
                >
            </div>

            <div class="product-details">
                <p class="product-category">
                    ${product.category}
                </p>

                <h3 class="product-title">
                    ${product.title}
                </h3>

                <div class="product-rating">
                    <span class="rating-value">
                        ★ ${product.rating.rate}
                    </span>
                    <span class="rating-count">
                        (${product.rating.count} reviews)
                    </span>
                </div>

                <div class="product-footer">
                    <h4 class="product-price">
                        $${product.price}
                    </h4>

                    <button class="product-button" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>

        </div>
    `;

    }).join("")
        }
    `
}

showProducts()

function addToCart(id){
    alert(id)
}


