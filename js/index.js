import { fetchData } from "./fetch_api.js";

(() => fetchData())();

let images = [
  "https://www.shutterstock.com/image-vector/super-sale-discount-e-commerce-260nw-1384030046.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIpp4MSsXAxtq9fTZPtedUTyeyz7Dtg-_9PxpbKzSSlw&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQEyzj0FzMxarx1yWp1eLD4rGRxmItd9BbYQOegGKTACOo4R9UknYlRKBo&s=10",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeO3qUcLBSylNXjtOV67ciDvd92eT-O_92XTxLlEGOaQ&s=10",
];

let index = 0;

function showImage() {
  document.getElementById("img").src = images[index];
}
showImage();

function prev() {
  index--;
  if (index < 0) {
    index = images.length - 1;
  }
  showImage();
}
document.getElementById("prev").addEventListener("click", prev);

function next() {
  index++;
  if (index == images.length - 1) {
    index = 0;
  }
  showImage();
}
document.getElementById("next").addEventListener("click", next);

setInterval(() => next(), 2000);

(() => {
  let items = JSON.parse(localStorage.getItem("products"));
  items = items.slice(0, 6);

  document.getElementById("category_items").innerHTML = `
  ${items
    .map((item) => {
      return `
       <div class="category-card">  
            <img
                class="category-image"
                src="${item.image}"
                alt="${item.title}"
            >
            <p class="category-name">${item.category}</p>
        </div>
        `;
    })
    .join("")}
  `;
})();

(() => {
  let items = JSON.parse(localStorage.getItem("products"));
  items = items.slice(10, 15);

  document.getElementById("best_seller_items").innerHTML = `
    ${items
      .map((product) => {
        return `
        <div class="product-card">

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

                    <button class="product-button" >
                        Add to Cart
                    </button>
                </div>
            </div>

        </div>
            `;
      })
      .join("")}
    `;
})();
