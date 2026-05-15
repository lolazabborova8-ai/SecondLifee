const products = [
    
    { id: 1, cat: 'Одежда', title: 'Топ', price: 95000, desc: 'Стильный летний топ.', img: 'https://i.pinimg.com/736x/6a/47/31/6a4731e5c2b54deebc81c37a44059b7a.jpg' },
    { id: 2, cat: 'Одежда', title: 'Платье', price: 150000, desc: 'Элегантное платье.', img: 'https://i.pinimg.com/avif/736x/53/f8/65/53f8651ceb87041e5005e97f8976f096.avf' },
    { id: 3, cat: 'Одежда', title: 'Комплект', price: 200000, desc: 'Удобный комплект на каждый день.', img: 'https://assets-cf.armani.com/image/upload/f_auto,q_auto:best,ar_4:5,w_1350,c_fill/GW002825_TE13592_U8038_D_SS2026.jpg' },
    { id: 4, cat: 'Одежда', title: 'Футболка', price: 70000, desc: 'Базовая хлопковая футболка.', img: 'https://i.pinimg.com/avif/736x/4d/e7/53/4de753c13d702290770e626987f598b3.avf' },
    { id: 5, cat: 'Одежда', title: 'Худи', price: 100000, desc: 'Теплое худи с капюшоном.', img: 'https://i.pinimg.com/avif/1200x/3d/e6/0d/3de60d547efe21e5185084eef32cdbd2.avf' },
    
    
    { id: 6, cat: 'Техника', title: 'AirPods Max', price: 410000, desc: 'Премиальный звук.', img: 'https://i.pinimg.com/736x/fa/c8/ff/fac8ffe302624f9ce9db8750703dedd4.jpg' },
    { id: 7, cat: 'Техника', title: 'Instax mini12', price: 570000, desc: 'Камера мгновенной печати.', img: 'https://i.pinimg.com/736x/cf/ce/35/cfce35658273c25fc99d12a518a78a74.jpg' },
    { id: 8, cat: 'Техника', title: 'Apple watch', price: 600000, desc: 'Умные часы.', img: 'https://i.pinimg.com/avif/736x/58/01/02/580102109d76a8aa631cc584069916c4.avf' },
    { id: 9, cat: 'Техника', title: 'Dyson', price: 4500000, desc: 'Стайлер для волос.', img: 'https://i.pinimg.com/736x/da/c5/f6/dac5f62b393f3d64c463278f51668f3f.jpg' },
    { id: 10, cat: 'Техника', title: 'MacBook pro', price: 7000000, desc: 'Мощный ноутбук для работы.', img: 'https://i.pinimg.com/736x/57/d4/a5/57d4a54cd3c188ec2f01fa08d933784f.jpg' },
    
   
    { id: 11, cat: 'Аксессуары', title: 'Серги', price: 45000, desc: 'Изящные украшения.', img: 'https://i.pinimg.com/736x/14/b7/73/14b773454c8d3b32252dab0eb8d696f7.jpg' },
    { id: 12, cat: 'Аксессуары', title: 'Заколки', price: 30000, desc: 'Набор стильных заколок.', img: 'https://i.pinimg.com/736x/8e/8d/9b/8e8d9b1ad6474341152f7dc2a3efbab4.jpg' },
    { id: 13, cat: 'Аксессуары', title: 'Сумка', price: 95000, desc: 'Кожаная сумка.', img: 'https://i.pinimg.com/736x/dc/c7/b8/dcc7b83c82d2029119dddef4673c9344.jpg' },
    { id: 14, cat: 'Аксессуары', title: 'Цепочка', price: 40000, desc: 'Минималистичная цепочка.', img: 'https://i.pinimg.com/736x/47/a2/08/47a208511d05aa4e7cd047b64b92775d.jpg' },
    { id: 15, cat: 'Аксессуары', title: 'Брелок', price: 45000, desc: 'Милый аксессуар для ключей.', img: 'https://i.pinimg.com/736x/fc/ce/be/fccebe1639bc7fa3ec1314fb87a5e66a.jpg' },
    

    { id: 16, cat: 'Дом', title: 'Коврик', price: 150000, desc: 'Мягкий коврик для дома.', img: 'https://i.pinimg.com/736x/ab/63/90/ab6390e9d9beb91ff0ee22b4c93d7352.jpg' },
    { id: 17, cat: 'Дом', title: 'Набор посуды', price: 560000, desc: 'Керамическая посуда.', img: 'https://i.pinimg.com/736x/95/f9/a0/95f9a0ddc5fa49ec9178ff596b0bd4e1.jpg' },
    { id: 18, cat: 'Дом', title: 'Стеклянный набор', price: 300000, desc: 'Набор прозрачной посуды.', img: 'https://i.pinimg.com/736x/35/ba/bc/35babcff61c04545215a97917c518983.jpg' },
    { id: 19, cat: 'Дом', title: 'Корзины', price: 200000, desc: 'Плетеные корзины для хранения.', img: 'https://i.pinimg.com/736x/22/2c/99/222c9995d06597003c8bd2a232ccdd9d.jpg' },
    { id: 20, cat: 'Дом', title: 'Диван', price: 400000, desc: 'Комфортный диван.', img: 'https://i.pinimg.com/736x/34/dc/c2/34dcc24550971402dc86ce572531e914.jpg' }
];

let currentCat = 'Все';
let cart = [];

const grid = document.getElementById('grid');
const searchInput = document.getElementById('searchInput');

function render() {
    const search = searchInput.value.toLowerCase();
    grid.innerHTML = '';
    
    let categories = currentCat === 'Все' ? ['Одежда', 'Техника', 'Дом', 'Аксессуары'] : [currentCat];

    categories.forEach(cat => {
        const filtered = products.filter(p => p.cat === cat && p.title.toLowerCase().includes(search));
        
        if (filtered.length > 0) {
            if (currentCat === 'Все') {
                const header = document.createElement('h2');
                header.className = 'category-header';
                header.innerText = cat;
                grid.appendChild(header);
            }

            filtered.forEach(p => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <img src="${p.img}" alt="${p.title}" onclick="openProduct('${p.title}', ${p.price}, '${p.img}', '${p.desc || "Описание отсутствует"}')">
                    <h4 style="margin: 10px 0 5px">${p.title}</h4>
                    <div style="font-weight:bold; color: #d81b60; margin-bottom: 10px;">${p.price.toLocaleString()} сум</div>
                    <button class="buy-btn" onclick="addToCart('${p.title}', ${p.price})">В корзину</button>
                `;
                grid.appendChild(card);
            });
        }
    });
}


window.openProduct = function(title, price, img, desc) {
    document.getElementById('detailImg').src = img;
    document.getElementById('detailTitle').innerText = title;
    document.getElementById('detailDesc').innerText = desc;
    document.getElementById('detailPrice').innerHTML = `<b style="color: #d81b60; font-size: 1.3rem;">${price.toLocaleString()} сум</b>`;
    
    document.getElementById('detailBuyBtn').onclick = () => { addToCart(title, price); closeModal('productModal'); };
    openModal('productModal');
};


document.querySelectorAll('.nav-bar .nav-btn').forEach(btn => {
    btn.onclick = (e) => {
        currentCat = e.target.innerText.trim();
        document.querySelectorAll('.nav-bar .nav-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        render();
    };
});

searchInput.oninput = render;


window.addToCart = (title, price) => {
    cart.push({ title, price });
    updateCart();
};

function updateCart() {
    document.getElementById('cartCount').innerText = cart.length;
    document.getElementById('totalSum').innerText = cart.reduce((s, i) => s + i.price, 0).toLocaleString();
    document.getElementById('cartItems').innerHTML = cart.map(i => `
        <div style="display:flex; justify-content:space-between; margin-bottom:8px;">
            <span>${i.title}</span><b>${i.price.toLocaleString()} сум</b>
        </div>
    `).join('');
}


const openModal = (id) => document.getElementById(id).style.display = 'flex';
const closeModal = (id) => document.getElementById(id).style.display = 'none';

document.getElementById('btnOpenSell').onclick = () => openModal('sellModal');
document.getElementById('btnOpenCart').onclick = () => openModal('cartModal');
document.getElementById('btnToPayment').onclick = () => { closeModal('cartModal'); openModal('paymentModal'); };

window.onclick = (e) => { if (e.target.className === 'modal') e.target.style.display = 'none'; };


document.getElementById('iFile').onchange = function() {
    const label = document.getElementById('fileNameLabel');
    label.innerText = this.files[0] ? "Выбран файл: " + this.files[0].name : "";
};

document.getElementById('btnPublish').onclick = function() {
    const title = document.getElementById('iName').value;
    const price = parseInt(document.getElementById('iPrice').value);
    const desc = document.getElementById('iDesc').value;
    const cat = document.getElementById('iCat').value;
    const imgUrl = document.getElementById('iImgUrl').value;
    const fileInput = document.getElementById('iFile');

    if (!title || !price) {
        alert("Заполните название и цену!");
        return;
    }

    const addNewProduct = (imageSrc) => {
        products.unshift({ 
            cat, 
            title, 
            price, 
            desc, 
            img: imageSrc || 'https://via.placeholder.com/400x300?text=No+Image' 
        });
        render();
        closeModal('sellModal');
        
        document.getElementById('iName').value = '';
        document.getElementById('iPrice').value = '';
        document.getElementById('iDesc').value = '';
        document.getElementById('iImgUrl').value = '';
        fileInput.value = '';
        document.getElementById('fileNameLabel').innerText = '';
    };

   
    if (fileInput.files && fileInput.files[0]) {
      
        const reader = new FileReader();
        reader.onload = function(e) {
            addNewProduct(e.target.result);
        };
        reader.readAsDataURL(fileInput.files[0]);
    } else if (imgUrl) {
        
        addNewProduct(imgUrl);
    } else {
       
        addNewProduct('https://picsum.photos/seed/' + Math.random() + '/400/300');
    }
};

document.getElementById('btnFinish').onclick = () => {
    alert("Заказ оформлен!");
    cart = []; updateCart(); closeModal('paymentModal');
};

render();