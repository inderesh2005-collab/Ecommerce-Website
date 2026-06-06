// Product Data using live image URLs
const products = [
    { 
        id: 1, 
        name: "Wireless Headphones", 
        category: "electronics", 
        price: 500, 
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80" 
    },
    { 
        id: 2, 
        name: "Smartphone Case", 
        category: "accessories", 
        price: 125, 
        image: "images/phonecase.jpg" 
    },
    { 
        id: 3, 
        name: "Cotton T-Shirt", 
        category: "clothing", 
        price: 250, 
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&q=80" 
    },
    { 
        id: 4, 
        name: "Smart Watch", 
        category: "electronics", 
        price: 1500, 
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80" 
    },
    { 
        id: 5, 
        name: "Leather Wallet", 
        category: "accessories", 
        price: 150, 
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&q=80" 
    },
    { 
        id: 6, 
        name: "Denim Jeans", 
        category: "clothing", 
        price: 250, 
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&q=80" 
    }
];

let cart = [];
let currentCategory = 'all';
let currentMaxPrice = 1500;

const productGrid = document.getElementById('product-grid');
const categoryLinks = document.querySelectorAll('#category-filter a');
const priceFilter = document.getElementById('price-filter');
const priceDisplay = document.getElementById('price-display');
const cartCountDisplay = document.getElementById('cart-count');
const cartTotalDisplay = document.getElementById('cart-total');

function renderProducts() {
    productGrid.innerHTML = ''; 
    
    const filteredProducts = products.filter(product => {
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        const matchesPrice = product.price <= currentMaxPrice;
        return matchesCategory && matchesPrice;
    });

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        
        // Dynamic HTML injection with the img tag src attached to our data
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-img">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <button class="add-to-cart" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productGrid.appendChild(productCard);
    });
}

// Category Filters
categoryLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        categoryLinks.forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');
        currentCategory = e.target.getAttribute('data-category');
        renderProducts();
    });
});

// Price Filter
priceFilter.addEventListener('input', (e) => {
    currentMaxPrice = e.target.value;
    priceDisplay.textContent = currentMaxPrice;
    renderProducts();
});

// Shopping Cart Logic
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartUI();
}

function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartCountDisplay.textContent = totalItems;
    cartTotalDisplay.textContent = totalPrice.toFixed(2);
}

renderProducts();