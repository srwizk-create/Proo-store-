function getProducts() {
    return JSON.parse(localStorage.getItem('products') || '[]');
}

function saveProducts(products) {
    localStorage.setItem('products', JSON.stringify(products));
}

function renderProducts() {
    const productList = document.getElementById('product-list');
    if (!productList) return;

    const products = getProducts();
    productList.innerHTML = '';

    products.forEach((p, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.description}</p>
            <p><b>${p.price} جنيه</b></p>
            <a class="btn" href="https://wa.me/201022518190?text=مرحبًا، أريد شراء: ${encodeURIComponent(p.name)} بسعر ${p.price} جنيه">اطلب عبر واتساب</a>
        `;
        productList.appendChild(card);
    });
}

function renderAdminProducts() {
    const adminList = document.getElementById('admin-product-list');
    if (!adminList) return;

    const products = getProducts();
    adminList.innerHTML = '';

    products.forEach((p, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${p.image}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.price} جنيه</p>
            <button onclick="deleteProduct(${index})" class="btn" style="background:red;">حذف</button>
        `;
        adminList.appendChild(card);
    });
}

function deleteProduct(index) {
    const products = getProducts();
    products.splice(index, 1);
    saveProducts(products);
    renderAdminProducts();
    renderProducts();
}

document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    renderAdminProducts();

    const form = document.getElementById('add-product-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const description = document.getElementById('description').value;
            const price = document.getElementById('price').value;
            const image = document.getElementById('image').value;

            const products = getProducts();
            products.push({ name, description, price, image });
            saveProducts(products);

            form.reset();
            renderAdminProducts();
        });
    }
});