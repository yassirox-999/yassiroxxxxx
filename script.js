// Products data with FIXED IMAGES and ALL SAME SIZES: S, M, L, XL, XXL
const products = [
    { id: 1, name: "Djellaba marocaine traditionnelle en tissu gris à motifs fins", price: "24.99", category: "men", image: "https://i.postimg.cc/Y9GLqSKx/591305970_1737573290242569_6532662253568658935_n.jpg", sale: false, sizes: ["S", "M", "L", "XL", "XXL"] },
    // ... (tous les autres produits)
];

// Cart functionality
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let currentCheckoutStep = 1;
let selectedPaymentMethod = null;
let checkoutData = {
    shipping: {},
    payment: {},
    orderNumber: 'CMD-' + Date.now().toString().slice(-8)
};

// Toutes vos fonctions (addToCart, renderProducts, etc.) vont ici
// ... (toutes les fonctions JavaScript)