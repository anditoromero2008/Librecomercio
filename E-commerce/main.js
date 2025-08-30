// Datos de productos variados con imágenes reales
const products = [
    // Tecnología
    { id: 1, name: "MacBook Pro M3", price: 1299, description: "Laptop profesional con chip M3 para máximo rendimiento", category: "tecnologia", rating: 4.9, image: "imagenes/macbook-img.jpeg" },
    { id: 2, name: "iPhone 15 Pro", price: 999, description: "El smartphone más avanzado con cámara profesional", category: "tecnologia", rating: 4.8, image: "imagenes/iphone15pro-img.jpg" },
    // Electrodomésticos
    { id: 3, name: "Licuadora Oster", price: 89, description: "Licuadora potente para todo tipo de preparaciones", category: "electrodomesticos", rating: 4.7, image: "imagenes/licuadoraoster-img.jpg" },
    { id: 4, name: "Microondas Samsung", price: 120, description: "Microondas digital con grill y descongelado rápido", category: "electrodomesticos", rating: 4.6, image: "imagenes/microondasSamsung-img.jpg" },
    // Perfumes
    { id: 5, name: "Perfume Chanel N°5", price: 150, description: "Fragancia clásica y elegante para mujer", category: "perfumes", rating: 4.9, image: "imagenes/chanel5-img.jpg" },
    { id: 6, name: "Perfume Dior Sauvage", price: 135, description: "Aroma intenso y masculino", category: "perfumes", rating: 4.8, image: "imagenes/PerfumeDior-img.jpg" },
    // Ropa
    { id: 7, name: "Polera Nike Dri-FIT", price: 35, description: "Polera deportiva transpirable", category: "ropa", rating: 4.7, image: "imagenes/PoleraNikeDri-FIT-img.jpg" },
    { id: 8, name: "Jeans Levi's 501", price: 60, description: "Jeans clásicos y resistentes", category: "ropa", rating: 4.8, image: "imagenes/JeanLevis-img.jpg" },
    // Juguetes
    { id: 9, name: "Lego Star Wars", price: 80, description: "Set de construcción para fans de Star Wars", category: "juguetes", rating: 4.9, image: "imagenes/LegoStarWars-img.jpg" },
    { id: 10, name: "Muñeca Barbie Dreamhouse", price: 110, description: "Casa de muñecas con accesorios", category: "juguetes", rating: 4.7, image: "imagenes/MuñecaBarbieDreamhouse-img.jpg" },
    // Hogar
    { id: 11, name: "Sofá 3 cuerpos", price: 450, description: "Sofá cómodo y elegante para tu living", category: "hogar", rating: 4.8, image: "imagenes/Sofá3cuerpos-img.jpg" },
    { id: 12, name: "Lámpara de pie LED", price: 70, description: "Lámpara moderna y regulable", category: "hogar", rating: 4.6, image: "imagenes/LámparadepieLED-img.jpg" },
    // Deportes
    { id: 13, name: "Balón de fútbol Adidas", price: 25, description: "Balón oficial para entrenamiento y partidos", category: "deportes", rating: 4.7, image: "imagenes/BalóndefútbolAdidas-img.jpg" },
    { id: 14, name: "Bicicleta Mountain Bike", price: 320, description: "Bicicleta resistente para todo terreno", category: "deportes", rating: 4.8, image: "imagenes/BicicletaMountainBike-img.jpg" },
    // Belleza
    { id: 15, name: "Plancha de pelo GHD", price: 180, description: "Alisado profesional y rápido", category: "belleza", rating: 4.9, image: "imagenes/PlanchadepeloGHD-img.jpg" },
    { id: 16, name: "Set de maquillaje Maybelline", price: 45, description: "Kit completo para un look perfecto", category: "belleza", rating: 4.8, image: "imagenes/SetdemaquillajeMaybelline-img.jpg" }
];

// Carrito y productos actuales
let cart = [];
let currentProducts = [...products];

// Inicializar la página
document.addEventListener('DOMContentLoaded', function() {
    renderProducts(currentProducts);
    updateCartCount();
});

// Renderizar productos con imagen real
function renderProducts(productsToRender) {
    const productsGrid = document.getElementById('productsGrid');
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #AC9484;">No se encontraron productos.</p>';
        return;
    }
    productsGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" />
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <div class="stars">
                        ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                    </div>
                    <span class="rating-text">(${product.rating})</span>
                </div>
                <div class="product-price">$${product.price.toLocaleString()}</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i>
                    Agregar al Carrito
                </button>
            </div>
        </div>
    `).join('');
}

// Agregar producto al carrito
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    updateCartCount();
    showSuccessMessage();
    renderCartItems();
}

// Actualizar contador del carrito
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

// Mostrar mensaje de éxito
function showSuccessMessage() {
    const message = document.getElementById('successMessage');
    message.classList.add('show');
    setTimeout(() => {
        message.classList.remove('show');
    }, 3000);
}

// Mostrar/ocultar carrito
function toggleCart() {
    const cartModal = document.getElementById('cartModal');
    cartModal.classList.toggle('active');
    renderCartItems();
}

// Renderizar productos del carrito con imagen real
function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart" style="font-size: 3rem; margin-bottom: 1rem; color: #C9BBB5;"></i>
                <p>Tu carrito está vacío</p>
            </div>
        `;
        cartTotal.style.display = 'none';
        return;
    }
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}" />
            </div>
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${(item.price * item.quantity).toLocaleString()}</div>
            </div>
            <div class="quantity-controls">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('totalAmount').textContent = total.toLocaleString();
    cartTotal.style.display = 'block';
}

// Actualizar cantidad
function updateQuantity(productId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(productId);
        return;
    }
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        updateCartCount();
        renderCartItems();
    }
}

// Eliminar producto del carrito
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartCount();
    renderCartItems();
}

// Filtrar productos por categoría
function filterProducts(category) {
    if (category === 'all') {
        currentProducts = [...products];
    } else {
        currentProducts = products.filter(product => product.category === category);
    }
    renderProducts(currentProducts);
    document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
}

// Búsqueda en tiempo real
document.querySelector('.search-box').addEventListener('input', function(e) {
    const searchTerm = e.target.value.toLowerCase();
    if (searchTerm === '') {
        currentProducts = [...products];
    } else {
        currentProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }
    renderProducts(currentProducts);
});

// Búsqueda por botón
document.querySelector('.search-btn').addEventListener('click', function() {
    const searchTerm = document.querySelector('.search-box').value.toLowerCase();
    if (searchTerm === '') {
        currentProducts = [...products];
    } else {
        currentProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
    }
    renderProducts(currentProducts);
    if (searchTerm !== '') {
        document.getElementById('productos').scrollIntoView({ behavior: 'smooth' });
    }
});

// Checkout
function checkout() {
    if (cart.length === 0) {
        alert('Tu carrito está vacío');
        return;
    }
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (confirm(`¿Confirmar compra de ${itemCount} productos por ${total.toLocaleString()}?`)) {
        cart = [];
        updateCartCount();
        toggleCart();
        alert('¡Compra realizada exitosamente! Recibirás un email de confirmación.');
    }
}

// Cerrar carrito al hacer clic fuera
document.getElementById('cartModal').addEventListener('click', function(e) {
    if (e.target === this) {
        toggleCart();
    }
});

// Scroll suave para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Resaltar navegación activa
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-item a');
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Mensaje de bienvenida
function showAlert(message) {
    const alertDiv = document.createElement('div');
    alertDiv.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: var(--primary-color);
        color: white;
        padding: 1rem 2rem;
        border-radius: var(--border-radius);
        z-index: 3000;
        box-shadow: var(--box-shadow);
    `;
    alertDiv.textContent = message;
    document.body.appendChild(alertDiv);
    setTimeout(() => {
        document.body.removeChild(alertDiv);
    }, 3000);
}

// Accesibilidad: teclado
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const cartModal = document.getElementById('cartModal');
        if (cartModal.classList.contains('active')) {
            toggleCart();
        }
    }
    if (e.key === 'Enter' && e.target.classList.contains('search-box')) {
        document.querySelector('.search-btn').click();
    }
});

// Inicialización visual y bienvenida
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        document.body.style.opacity = '1';
        document.body.style.transition = 'opacity 0.3s ease';
    }, 100);
    setTimeout(() => {
        showAlert('¡Bienvenido a Librecomercio! Explora miles de productos de todas las categorías.');
    }, 1000);
});