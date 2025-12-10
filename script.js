// 1. قاعدة بيانات المنتجات
const products = [
    { id: 1, name: "ساعة ذكية", price: 50, category: "electronics", image: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQlPiHWfNzNlkaO7vTxUQT0tuSJh1qTUroRE8lu3Py4n40fHjIHNgQnR0JL-slJUAwOjPO-tTCoxz1fWEPguJPo_myTbTFwFOrNhXkabV3TF6_IGyukoMEcVFRkB_1zpDM6P6HPtg&usqp=CAc" },
    { id: 2, name: "سماعة بلوتوث", price: 30, category: "electronics", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRJdPinxJVM3LgyuymXSRTus7VgbJeVfr7UgQMNEYvz_beYJPtkF86-7_L_tbHoWdTpvisKJrfYWZM5x_rlEn83I9ANLV0eybdnR9lzVD4v4ok5c7cWXpbmFvO7JH0L0BpYDYjxRQ&usqp=CAc" },
    { id: 3, name: "حقيبة ظهر", price: 45, category: "fashion", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQCBYyWDtoa60iXwLif2KMCZKzGnSKjlpC14P3EPzsQ0NYt8EF80Y6oyeCVFoSC6cMCkcC7Hkp_kjUp5gCiutejw3dlu_Kvu-88sClt7Eg&usqp=CAc" },
    { id: 4, name: "نظارة شمسية", price: 20, category: "fashion", image: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcThtsJZH66D5lZIXOmkdRmp07xwOz2-OdP1XcjdSVfWTYd-SferzGZrkDBOZrxok7hFZvO0Z2z10aOYVz_82Boo6f0Oz6BklyviRktbQZCPT-EF3lxam2l762gH&usqp=CAc" },
    { id: 5, name: "ماوس جيمنج", price: 25, category: "electronics", image: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcRVkq-q0_TgYSS9_qCEP05o3GCBBPmGtQPoD5ru3mOR957hBLpgH-1swMC3GzewhO2XPpXnmLYDgVIYqynaTiFBhkJ8PKXDv7GLOvhULsqxHSqdgb1ZFUGDHNjyXXexxmTjW9KaOA&usqp=CAc" },
    { id: 6, name: "تيشيرت رياضي", price: 15, category: "fashion", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpT3Il7csaryGNTwfsZ0eM-dXvABCnpyeGSQ&s" },
]
let cart = [];
const productsGrid = document.getElementById('products-grid');

// 2. دالة عرض المنتجات
function renderProducts(items) {
    productsGrid.innerHTML = '';

    if (items.length === 0) {
        productsGrid.innerHTML = '<p style="text-align:center; width:100%">لا توجد نتائج بحث مطابقة 😞</p>';
        return;
    }

    items.forEach(product => {
        const card = document.createElement('div');
        card.classList.add('product-card');
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <span class="price">${product.price} $</span>
            <button class="add-btn" onclick="addToCart(${product.id})">أضف للسلة</button>
        `;
        productsGrid.appendChild(card);
    });
}

// 3. وظيفة البحث (Search)
function filterProducts() {
    const searchTerm = document.getElementById('search-bar').value.toLowerCase();

    const filteredItems = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
    );

    renderProducts(filteredItems);
}

// 4. وظيفة التصنيف (Category Filter)
function filterByCategory(category) {
    const buttons = document.querySelectorAll('.cat-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // التنشيط يتم تلقائياً بفضل event.target في onclick 
    event.target.classList.add('active');

    if (category === 'all') {
        renderProducts(products);
    } else {
        const filteredItems = products.filter(product => product.category === category);
        renderProducts(filteredItems);
    }
}

// 5. وظيفة إضافة منتج للسلة
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    cart.push(product);
    updateCartUI();

    const sidebar = document.getElementById('cart-sidebar');
    if (!sidebar.classList.contains('active')) {
        sidebar.classList.add('active');
    }
}

// 6. تحديث واجهة السلة (العدد والسعر والقائمة)
function updateCartUI() {
    document.getElementById('cart-count').textContent = cart.length;

    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `
            ${item.name} 
            <span>${item.price} $</span>
            <button onclick="removeFromCart(${index})" style="color:red; border:none; background:none; cursor:pointer">❌</button>
        `;
        cartItems.appendChild(li);
    });

    document.getElementById('total-price').textContent = total;
}

// 7. حذف عنصر من السلة
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// 8. فتح وإغلاق السلة
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
}

// 9. دالة لفتح نافذة الكاشير المنبثقة
function openCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    modal.style.display = 'block';

    document.getElementById('cart-sidebar').classList.remove('active');

    const summaryList = document.getElementById('modal-cart-summary');
    summaryList.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name}</span> 
            <span>${item.price} $</span>
        `;
        summaryList.appendChild(li);
    });

    document.getElementById('final-total').textContent = total;
}

// 10. دالة لإغلاق نافذة الكاشير
function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal');
    modal.style.display = 'none';
}

// 11. بدء عملية إتمام الشراء (من السلة الجانبية)
function checkout() {
    if (cart.length > 0) {
        openCheckoutModal();
    } else {
        alert("السلة فارغة! يرجى إضافة بعض المنتجات أولاً.");
    }
}

// 12. وظيفة تأكيد الطلب النهائية (التي تعمل عند إرسال النموذج)
document.getElementById('checkout-form').addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const address = document.getElementById('address').value;
    const payment = document.getElementById('payment').value;
    const finalTotal = document.getElementById('final-total').textContent;

    if (!name || !address || !payment) {
        alert("الرجاء ملء جميع حقول بيانات الشحن والدفع.");
        return;
    }

    alert(`🎉 تم تأكيد طلبك بنجاح!
    الاسم: ${name}
    العنوان: ${address}
    طريقة الدفع: ${payment === 'cash' ? 'الدفع عند الاستلام' : 'بطاقة ائتمانية'}
    المبلغ النهائي: ${finalTotal} دولار.
    سيتم توصيل طلبك قريباً.
    `);

    cart = [];
    updateCartUI();
    closeCheckoutModal();
});

// تشغيل العرض المبدئي لكل المنتجات عند تحميل الصفحة
renderProducts(products);