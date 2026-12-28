// प्रोडक्ट्स की लिस्ट
const PRODUCTS = [
    { id: 1, name: "Apple iPhone 15 (Blue, 128 GB)", price: 65999, rating: "4.6 ★", img: "📱" },
    { id: 2, name: "HP Pavilion Gaming Laptop", price: 58490, rating: "4.4 ★", img: "💻" },
    { id: 3, name: "Sony WH-1000XM5 Headphones", price: 24990, rating: "4.7 ★", img: "🎧" },
    { id: 4, name: "Nike Running Shoes (Black)", price: 3499, rating: "4.3 ★", img: "👟" },
    { id: 5, name: "Samsung 55-inch 4K Smart TV", price: 45999, rating: "4.5 ★", img: "📺" },
    { id: 6, name: "Titan Analog Watch for Men", price: 2995, rating: "4.4 ★", img: "⌚" },
     { id: 7, name: "Canon DSLR Camera", price: 42999, rating: "4.5 ★", img: "📷" },
    { id: 8, name: "Wildcraft Travel Backpack", price: 1499, rating: "4.2 ★", img: "🎒" }
];

let cart = [];

// स्क्रीन पर प्रोडक्ट कार्ड्स बनाने का फंक्शन
function renderProducts(items) {
    const container = document.getElementById("product-list");

    if (items.length === 0) {
        container.innerHTML = `<p class="no-results">कोई प्रोडक्ट नहीं मिला।</p>`;
        return;
    }

    container.innerHTML = items.map(p => `
        <div class="card">
            <div class="product-img">${p.img}</div>
            <div class="product-title">${p.name}</div>
            <div class="rating">${p.rating}</div>
            <div class="price">₹${p.price.toLocaleString('en-IN')}</div>
            <button class="btn-cart" onclick="addToCart(${p.id})">ADD TO CART</button>
        </div>
    `).join("");
}

// कार्ट अपडेट करने का फंक्शन
function updateCartUI() {
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    document.getElementById("cart-text").innerText = `🛒 Cart (${cart.length}) | ₹${total.toLocaleString('en-IN')}`;
}

// कार्ट में आइटम जोड़ने का फंक्शन
function addToCart(pid) {
    const product = PRODUCTS.find(p => p.id === pid);
    if (product) {
        cart.push(product);
        updateCartUI();
    }
}

// कार्ट खाली करने का फंक्शन
function clearCart() {
    cart = [];
    updateCartUI();
}

// सर्च करने का फंक्शन
function searchProducts() {
    const query = document.getElementById("search-input").value.toLowerCase();
    const filtered = PRODUCTS.filter(p => p.name.toLowerCase().includes(query));
    renderProducts(filtered);
}

// लोगो पर क्लिक करने से सर्च रीसेट होगा
function resetSearch() {
    document.getElementById("search-input").value = "";
    renderProducts(PRODUCTS);
}

// पेज लोड होते ही सारे प्रोडक्ट्स दिखाना
renderProducts(PRODUCTS);
