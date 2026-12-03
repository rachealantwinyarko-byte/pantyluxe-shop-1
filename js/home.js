document.addEventListener("DOMContentLoaded", () => {
const featured = document.getElementById("featured-grid");
featured.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(productCard).join("");
});
