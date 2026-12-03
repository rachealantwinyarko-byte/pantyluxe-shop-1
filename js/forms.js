// Small bits of behaviour shared by the pages: header search, order form, contact form, newsletter.
const SHOP_WHATSAPP = "233209402028";   // 0209402028 in international format
const SHOP_EMAIL = "rakkiebrooks@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
// Header search: press Enter to search the shop.
const headerSearch = document.getElementById("header-search");
if (headerSearch) {
headerSearch.addEventListener("keydown", e => {
if (e.key === "Enter" && headerSearch.value.trim()) {
location.href = "shop.html?search=" + encodeURIComponent(headerSearch.value.trim());
}
});
}

// Order form (shop.html): fill "Your Order" from the cart, then send.
const orderForm = document.getElementById("checkout-form");
if (orderForm) {
const items = document.getElementById("order-items");
const fill = () => {
const s = cartSummary();
if (!s.empty) items.value = s.text + "\nTotal: " + formatPrice(s.total);
};
fill();
window.addEventListener("storage", fill);
window.addEventListener("hashchange", fill);
orderForm.addEventListener("submit", e => {
e.preventDefault();
const method = document.getElementById("payment-method").value;
if (method === "online") {
toast("Online payment is coming soon. Please choose WhatsApp for now.");
return;
}
const text = [
"New PANTYLUXE order",
"Name: " + document.getElementById("customer-name").value,
"Phone: " + document.getElementById("customer-phone").value,
"Email: " + document.getElementById("customer-email").value,
"Delivery address: " + document.getElementById("customer-address").value,
"",
"Order:",
items.value,
].join("\n");
window.open(`https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank");
});
}

// Contact form: opens the visitor's email app with the message filled in.
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
contactForm.addEventListener("submit", e => {
e.preventDefault();
const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const message = document.getElementById("message").value;
location.href = `mailto:${SHOP_EMAIL}?subject=${encodeURIComponent("Message from " + name)}&body=${encodeURIComponent(message + "\n\n" + name + " (" + email + ")")}`;
});
}

// Newsletter form
const news = document.querySelector(".newsletter-form");
if (news) {
news.addEventListener("submit", e => {
e.preventDefault();
news.reset();
toast("Thanks for subscribing!");
});
}
});
