// База данных блюд (легко расширяется или подключается к CMS/API)
const menuData = [
    {
        id: 1,
        title: "Тонкоцу Рамен",
        category: "ramen",
        weight: "450 г",
        price: 690,
        desc: "Наваристый свиной бульон 12-часовой томления, лапша рамен, свинина тясю, маринованное яйцо адзитама, нори.",
        img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 2,
        title: "Том Ям с креветками",
        category: "ramen",
        weight: "420 г",
        price: 750,
        desc: "Классический тайский остро-кислый суп на кокосовом молоке с тигровыми креветками, грибами шиитаке и рисом.",
        img: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 3,
        title: "Ролл Дракон с угрем",
        category: "rolls",
        weight: "260 г",
        price: 820,
        desc: "Копченый угорь унаги, тигровая креветка темпура, авокадо, сливочный сыр, соус унаги и кунжут.",
        img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 4,
        title: "Острый тунец Татаки",
        category: "rolls",
        weight: "240 г",
        price: 780,
        desc: "Опаленный тунец блюфин, спайси соус, огурец, икра тобико и зеленый лук.",
        img: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 5,
        title: "Утка по-пекински",
        category: "hot",
        weight: "320 г",
        price: 980,
        desc: "Хрустящая утиная грудка, пшеничные блинчики, свежий огурец, лук-порей и сливовый соус хойсин.",
        img: "https://images.unsplash.com/photo-1518492104633-130d0cc84637?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 6,
        title: "Пад Тай с курицей",
        category: "hot",
        weight: "350 г",
        price: 620,
        desc: "Рисовая лапша вок с куриным филе, ростки сои, тамариндовый соус, дробленый арахис и лайм.",
        img: "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 7,
        title: "Матча Латте Юдзу",
        category: "drinks",
        weight: "300 мл",
        price: 390,
        desc: "Церемониальный японский чай матча с пюре цитруса юдзу и миндальным молоком.",
        img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80"
    },
    {
        id: 8,
        title: "Лимонад Личи-Имбирь",
        category: "drinks",
        weight: "400 мл",
        price: 360,
        desc: "Освежающий домашний лимонад на основе пюре личи, свежего корня имбиря и мяты.",
        img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=600&q=80"
    }
];

let cart = JSON.parse(localStorage.getItem('kintsugi_cart')) || [];

// Элементы DOM
const menuGrid = document.getElementById('menu-grid');
const tabBtns = document.querySelectorAll('.tab-btn');
const cartDrawer = document.getElementById('cart-drawer');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalEl = document.getElementById('cart-total-price');
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');

// 1. Рендер меню
function renderMenu(category = 'all') {
    const filtered = category === 'all' 
        ? menuData 
        : menuData.filter(item => item.category === category);

    menuGrid.innerHTML = filtered.map(dish => `
        <article class="dish-card">
            <img src="${dish.img}" alt="${dish.title}" class="dish-card__img" loading="lazy">
            <div class="dish-card__body">
[05.12.2026 4:30] ¡иɯʎdʞ ин ʞɐʞ 'ɐнɔɐdʞǝdu qнεиЖ 🇺🇿: <div class="dish-card__top">
                    <h3 class="dish-card__title">${dish.title}</h3>
                    <span class="dish-card__weight">${dish.weight}</span>
                </div>
                <p class="dish-card__desc">${dish.desc}</p>
                <div class="dish-card__bottom">
                    <span class="dish-card__price">${dish.price} ₽</span>
                    <button class="add-btn" onclick="addToCart(${dish.id})">+ В корзину</button>
                </div>
            </div>
        </article>
    ).join('');
}

// Фильтрация по вкладкам
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderMenu(btn.dataset.category);
    });
});

// 2. Логика корзины
function addToCart(id) {
    const dish = menuData.find(item => item.id === id);
    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty += 1;
    } else {
        cart.push({ ...dish, qty: 1 });
    }
    updateCart();
}

function changeQty(id, delta) {
    const item = cart.find(item => item.id === id);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== id);
    }
    updateCart();
}

function updateCart() {
    localStorage.setItem('kintsugi_cart', JSON.stringify(cart));
    
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCountEl.textContent = totalCount;
    cartTotalEl.textContent = ${totalPrice} ₽;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="cart-empty">Корзина пока пуста</p>';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => 
        <div class="cart-item">
            <div>
                <div class="cart-item__title">${item.title}</div>
                <div class="cart-item__price">${item.price * item.qty} ₽</div>
            </div>
            <div class="cart-item__controls">
                <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                <span>${item.qty}</span>
                <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
            </div>
        </div>
    ).join('');
}

// Открытие / закрытие корзины
document.getElementById('cart-open-btn').addEventListener('click', () => cartDrawer.classList.add('open'));
document.getElementById('cart-close-btn').addEventListener('click', () => cartDrawer.classList.remove('open'));
document.getElementById('cart-overlay').addEventListener('click', () => cartDrawer.classList.remove('open'));

document.getElementById('checkout-btn').addEventListener('click', () => {
    if (cart.length === 0) return;
    alert('Заказ принят! Менеджер свяжется с вами для подтверждения адреса доставки.');
    cart = [];
    updateCart();
    cartDrawer.classList.remove('open');
});

// 3. Мобильное меню (Бургер)
burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    nav.classList.toggle('active');
});

document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        nav.classList.remove('active');
    });
});

// 4. Форма бронирования
document.getElementById('booking-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('guest-name').value;
    const date = document.getElementById('guest-date').value;
    const time = document.getElementById('guest-time').value;
    const status = document.getElementById('booking-status');

    status.textContent = Спасибо, ${name}! Столик на ${date} в ${time} предварительно забронирован.`;
    e.target.reset();
});

// Инициализация при загрузке
renderMenu();
updateCart();