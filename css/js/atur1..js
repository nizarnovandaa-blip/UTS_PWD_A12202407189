/* =============================================
    DATABASE PRODUK & VARIABEL GLOBAL
   ============================================= */

// Data Produk (Kita pakai versi yang ini, yang ada emoji dan rating)
const products = [
    { id: 1, name: 'Smartphone XR Pro', price: 4500000, category: 'Elektronik', image: '📱', rating: 4.5 },
    { id: 2, name: 'Laptop Gaming RGB', price: 12000000, category: 'Elektronik', image: '💻', rating: 4.8 },
    { id: 3, name: 'Kemeja Batik Premium', price: 350000, category: 'Fashion', image: '👔', rating: 4.3 },
    { id: 4, name: 'Sepatu Sneakers', price: 750000, category: 'Fashion', image: '👟', rating: 4.6 },
    { id: 5, name: 'Kopi Arabica 500g', price: 125000, category: 'Makanan', image: '☕', rating: 4.7 },
    { id: 6, name: 'Madu Murni 1kg', price: 180000, category: 'Makanan', image: '🍯', rating: 4.4 },
    { id: 7, name: 'Smartwatch Sport', price: 2100000, category: 'Elektronik', image: '⌚', rating: 4.7 },
    { id: 8, name: 'Tas Ransel Canvas', price: 320000, category: 'Fashion', image: '🎒', rating: 4.4 }
];

// Variabel untuk keranjang dan filter
let cart = [];
let currentFilter = 'Semua';

/* =============================================
    FUNGSI-FUNGSI UTAMA
   ============================================= */

// Format Harga (Contoh: 125000 -> Rp 125.000)
function formatPrice(price) {
    return 'Rp ' + price.toLocaleString('id-ID');
}
/* =============================================
   FITUR PEMBAYARAN AMAN
   ============================================= */
function togglePembayaranAman() {
    const infoBox = document.getElementById('pembayaranAmanInfo');
    if (infoBox) {
        infoBox.style.display = 'block';
    }
}

function closePembayaranAman() {
    const infoBox = document.getElementById('pembayaranAmanInfo');
    if (infoBox) {
        infoBox.style.display = 'none';
    }
}

// Aktifkan saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    const pembayaranBtn = document.getElementById('pembayaranAman');
    if (pembayaranBtn) {
        pembayaranBtn.addEventListener('click', togglePembayaranAman);
    }
});


// Tampilkan Produk ke Halaman
function displayProducts(productsToShow) {
    const productList = document.getElementById('productList');
    if (!productList) return; // Pengaman jika elemen tidak ada
    
    productList.innerHTML = ''; // Kosongkan daftar produk

    productsToShow.forEach(product => {
        // Ini adalah template untuk satu kartu produk
        const productCard = `
            <div class="product-card">
                <div class="product-image">${product.image}</div>
                <div class="product-info">
                    <div class="product-rating">⭐ ${product.rating}</div>
                    <h3>${product.name}</h3>
                    <p class="product-category">${product.category}</p>
                    <p class="product-price">${formatPrice(product.price)}</p>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        Tambah ke Keranjang
                    </button>
                </div>
            </div>
        `;
        productList.innerHTML += productCard; // Tambahkan kartu ke halaman
    });
}

// Filter Kategori
// PENTING: Ubah HTML Anda menjadi onclick="filterCategory('NamaKategori', this)"
function filterCategory(category, element) {
    currentFilter = category;
    
    // Update tombol aktif
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    if (element) {
        element.classList.add('active'); // 'element' adalah 'this' dari HTML
    }

    // Filter produk
    let filtered = category === 'Semua' 
        ? products 
        : products.filter(p => p.category === category);
    
    // Terapkan juga filter pencarian yang mungkin sedang aktif
    const searchInput = document.getElementById('searchInput');
    if (searchInput && searchInput.value) {
        const searchTerm = searchInput.value.toLowerCase();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchTerm)
        );
    }
    
    displayProducts(filtered);
}

// Tambah ke Keranjang
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    // alert('Produk ditambahkan ke keranjang!'); // Anda bisa hapus 'alert' jika dirasa mengganggu
}

// Update Tampilan Keranjang (Sidebar)
function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const totalPrice = document.getElementById('totalPrice');

    if (!cartItems || !cartCount || !totalPrice) return; // Pengaman

    // Update jumlah item di ikon keranjang
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Jika keranjang kosong
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Keranjang Anda kosong</div>';
        totalPrice.textContent = 'Rp 0';
        return;
    }

    // Tampilkan item keranjang
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const cartItem = `
            <div class="cart-item">
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="quantity-controls">
                        <button onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Hapus</button>
                    </div>
                </div>
            </div>
        `;
        cartItems.innerHTML += cartItem;
    });

    // Update total harga
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = formatPrice(total);
}

// Update Jumlah Produk di Keranjang (+ / -)
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            // Hapus item jika jumlahnya 0 atau kurang
            removeFromCart(productId);
        } else {
            updateCart();
        }
    }
}

// Hapus dari Keranjang
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// Toggle Sidebar Keranjang
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('overlay');
    
    if (sidebar && overlay) {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    }
}

/* =============================================
   3. INISIALISASI & EVENT LISTENERS
   ============================================= */

// Menjalankan kode setelah halaman HTML selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Tampilkan semua produk saat pertama kali muat
    displayProducts(products); 

    // 2. Pasang listener untuk kotak pencarian
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            
            // Filter berdasarkan pencarian
            let filtered = products.filter(p => 
                p.name.toLowerCase().includes(searchTerm)
            );
            
            // Gabungkan dengan filter kategori yang sedang aktif
            if (currentFilter !== 'Semua') {
                filtered = filtered.filter(p => p.category === currentFilter);
            }
            
            displayProducts(filtered);
        });
    }
});

// -- Catatan: Fungsi-fungsi seperti filterCategory, addToCart, dll.
// -- tidak perlu ada di dalam DOMContentLoaded agar bisa dipanggil
// -- oleh 'onclick' di HTML Anda.