// Product catalogue. Change prices here and every page updates.
// gender: "Women" or "Men"  |  category: the group shown as a filter button
const PRODUCTS = [
{ id: 1,  name: "Cotton Brazilian Panty",          gender: "Women", category: "Panties",    price: 15,  image: "images/panties/cotton-brazilian.jpeg",          featured: true },
{ id: 2,  name: "Cotton T-string Panty",           gender: "Women", category: "Panties",    price: 15,  image: "images/panties/cotton-t-string.jpeg",           featured: false },
{ id: 3,  name: "Lace Bikini Panty",               gender: "Women", category: "Panties",    price: 15,  image: "images/panties/lace-bikini.jpeg",               featured: true },
{ id: 4,  name: "Lace Classic Panty",              gender: "Women", category: "Panties",    price: 15,  image: "images/panties/lace-classic.jpeg",              featured: false },
{ id: 5,  name: "Lace G-string Panty (Style 1)",   gender: "Women", category: "Panties",    price: 15,  image: "images/panties/lace-g-string-1.jpeg",           featured: false },
{ id: 6,  name: "Lace G-string Panty (Style 2)",   gender: "Women", category: "Panties",    price: 15,  image: "images/panties/lace-g-string-2.jpeg",           featured: false },
{ id: 7,  name: "Lace Mini Thong Panty",           gender: "Women", category: "Panties",    price: 15,  image: "images/panties/lace-mini-thong.jpeg",           featured: false },
{ id: 8,  name: "Lace Tanga Panty",                gender: "Women", category: "Panties",    price: 15,  image: "images/panties/lace-tanga.jpeg",                featured: false },
{ id: 9,  name: "Lace & Silicon G-string Panty",   gender: "Women", category: "Panties",    price: 15,  image: "images/panties/lace-silicon-g-string.jpeg",     featured: false },
{ id: 10, name: "Lace Cheeky Panty",               gender: "Women", category: "Panties",    price: 15,  image: "images/panties/lace-cheeky.jpeg",               featured: false },
{ id: 11, name: "Lace String Panty",               gender: "Women", category: "Panties",    price: 15,  image: "images/panties/lace-string.jpeg",               featured: false },
{ id: 12, name: "Silicon & Lace G-string Panty",   gender: "Women", category: "Panties",    price: 15,  image: "images/panties/silicon-lace-g-string.jpeg",     featured: false },
{ id: 13, name: "Silicon Cheeky Panty",            gender: "Women", category: "Panties",    price: 15,  image: "images/panties/silicon-cheeky.jpeg",            featured: false },
{ id: 14, name: "Silicon G-string Panty (Style 1)",gender: "Women", category: "Panties",    price: 15,  image: "images/panties/silicon-g-string-1.jpeg",        featured: false },
{ id: 15, name: "Silicon G-string Panty (Style 2)",gender: "Women", category: "Panties",    price: 15,  image: "images/panties/silicon-g-string-2.jpeg",        featured: false },
{ id: 16, name: "Brassiere (Style 1)",             gender: "Women", category: "Brassieres", price: 55,  image: "images/brassieres/brassiere-1.jpeg",            featured: false },
{ id: 17, name: "Brassiere (Style 2)",             gender: "Women", category: "Brassieres", price: 65,  image: "images/brassieres/brassiere-2.jpeg",            featured: true },
{ id: 18, name: "Silicon Underwear (Style 1)",     gender: "Women", category: "Underwear",  price: 40,  image: "images/underwear/silicon-underwear-1.jpeg",     featured: false },
{ id: 19, name: "Silicon Underwear (Style 2)",     gender: "Women", category: "Underwear",  price: 40,  image: "images/underwear/silicon-underwear-2.jpeg",     featured: false },
{ id: 20, name: "Boxers",                          gender: "Men",   category: "Boxers",     price: 35,  image: "images/boxers/boxers.jpeg",                     featured: false },
{ id: 21, name: "Zara Boxers",                     gender: "Men",   category: "Boxers",     price: 45,  image: "images/boxers/zara-boxers.jpeg",                featured: true },
{ id: 22, name: "3in1 Zara Boxers",                gender: "Men",   category: "Boxers",     price: 120, image: "images/boxers/3in1-zara-boxers.jpeg",           featured: false },
{ id: 23, name: "3in1 Louis Vuitton Boxers",       gender: "Men",   category: "Boxers",     price: 120, image: "images/boxers/3in1-louis-vuitton-boxers.jpeg",  featured: false },
{ id: 24, name: "3in1 Calvin Klein Boxers",        gender: "Men",   category: "Boxers",     price: 120, image: "images/boxers/3in1-calvin-klein-boxers.jpeg",   featured: false },
{ id: 25, name: "Chase Deer Singlets",             gender: "Men",   category: "Singlets",   price: 40,  image: "images/singlets/chase-deer-singlets.jpeg",      featured: false },
{ id: 26, name: "3in1 Singlet",                    gender: "Men",   category: "Singlets",   price: 120, image: "images/singlets/3in1-singlet.jpeg",             featured: false },
{ id: 27, name: "3in1 Inner Shirt",                gender: "Men",   category: "Singlets",   price: 150, image: "images/singlets/3in1-inner-shirt.jpeg",         featured: false },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

function formatPrice(n) {
return "GH₵" + n.toFixed(2);
}

// Builds the image for a product card and for the cart.
function productMedia(p) {
return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
}

function productCard(p) {
return `
<article class="product-card">
${productMedia(p)}
<div class="product-details">
<h3>${p.name}</h3>
<p class="price">${formatPrice(p.price)}</p>
<button class="btn btn-small" data-add="${p.id}">Add to cart</button>
</div>
</article>`;
}
