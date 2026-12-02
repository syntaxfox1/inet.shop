 "use client";

 import Image from "next/image";
import { useMemo, useState } from "react";

const products = [
  { id: 1, brand: "Balenciaga", name: "Oversized Hoodie", category: "Одежда", type: "sweatshirt", price: 115000, color: "graphite", tag: "ПОПУЛЯРНОЕ", sizes: ["S", "M", "L", "XL"], photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Hoodie_m7agar.jpg?width=900", photoCredit: "YoussefTahoun · CC0", photoSource: "https://commons.wikimedia.org/wiki/File:Hoodie_m7agar.jpg" },
  { id: 2, brand: "Gucci", name: "Bamboo Bag (1960–65)", category: "Аксессуары", type: "bag", price: 79000, color: "sand", tag: "ПОПУЛЯРНОЕ", sizes: ["Универсальный"], photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Gucci,_bamboo_bag,_1960-65_ca._(firenze,_archivio_storico_gucci).jpg?width=900", photoCredit: "Sailko · CC BY 3.0", photoSource: "https://commons.wikimedia.org/wiki/File:Gucci,_bamboo_bag,_1960-65_ca._(firenze,_archivio_storico_gucci).jpg" },
  { id: 3, brand: "Prada", name: "Re-Nylon Bucket Hat", category: "Аксессуары", type: "cap", price: 85000, color: "black", tag: "НОВИНКА", sizes: ["Универсальный"] },
  { id: 4, brand: "Louis Vuitton", name: "Monogram Shoulder Bag", category: "Аксессуары", type: "bag", price: 245000, color: "brown", sizes: ["Универсальный"], photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Louis_Vuitton_Bag_(2523153428).jpg?width=900", photoCredit: "Sandra Cohen-Rose & Colin Rose · CC BY-SA 2.0", photoSource: "https://commons.wikimedia.org/wiki/File:Louis_Vuitton_Bag_(2523153428).jpg" },
  { id: 5, brand: "Chanel", name: "Classic Flap Bag", category: "Аксессуары", type: "bag", price: 980000, color: "black", tag: "ПОПУЛЯРНОЕ", sizes: ["Универсальный"], photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Chanel_Bag_(1099059431).jpg?width=900", photoCredit: "Sandra Cohen-Rose & Colin Rose · CC BY 2.0", photoSource: "https://commons.wikimedia.org/wiki/File:Chanel_Bag_(1099059431).jpg" },
  { id: 6, brand: "Nike", name: "Air Force 1 '07", category: "Обувь", type: "sneaker", price: 15990, color: "white", tag: "ХИТ", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"], photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Air_Force_1.JPG?width=900", photoCredit: "Xanor · CC0", photoSource: "https://commons.wikimedia.org/wiki/File:Air_Force_1.JPG" },
  { id: 7, brand: "adidas", name: "Samba OG", category: "Обувь", type: "sneaker", price: 13990, color: "white", tag: "ХИТ", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"], photo: "https://commons.wikimedia.org/wiki/Special:FilePath/Adidas_Samba.jpg?width=900", photoCredit: "Pangalau · CC BY-SA 4.0", photoSource: "https://commons.wikimedia.org/wiki/File:Adidas_Samba.jpg" },
  { id: 8, brand: "New Balance", name: "2002R", category: "Обувь", type: "sneaker", price: 32990, color: "stone", sizes: ["36", "37", "38", "39", "40", "41", "42", "43"], photo: "https://commons.wikimedia.org/wiki/Special:FilePath/New_Balance_2002R.jpg?width=900", photoCredit: "LeDroider · CC0", photoSource: "https://commons.wikimedia.org/wiki/File:New_Balance_2002R.jpg" },
];

const brands = [
  { name: "Gucci", country: "Италия", description: "Итальянская мода и аксессуары" },
  { name: "Prada", country: "Италия", description: "Современная классика и инновации" },
  { name: "Louis Vuitton", country: "Франция", description: "Кожаные изделия и путешествия" },
  { name: "Chanel", country: "Франция", description: "Французский дом моды" },
  { name: "Balenciaga", country: "Франция", description: "Современная одежда и обувь" },
  { name: "Nike", country: "США", description: "Спортивная одежда и sneakers" },
  { name: "adidas", country: "Германия", description: "Спорт и уличный стиль" },
  { name: "New Balance", country: "США", description: "Кроссовки и спортивная одежда" },
];

const categories = ["Все товары", "Одежда", "Аксессуары", "Обувь"];
const formatPrice = (value) => `${value.toLocaleString("ru-RU")} ₽`;

function ProductArt({ type, color }) {
  const shape = {
    tee: <><path d="m81 51 24 11 24-11 20 9 22 28-17 13-13-12v83H69V89L56 101 39 88l22-28z" /><path d="M92 57c2 12 22 12 26 0" className="store-art-seam" /><path d="M77 91v68m52-68v68" className="store-art-seam" /></>,
    jacket: <><path d="m78 49 27 12 27-12 21 13 14 31-17 9-12-17v87H72V85l-12 17-17-9 14-31z" /><path d="m105 62-2 110m-16-113c3 12 24 12 29 0m-41 56h18m34 0h18" className="store-art-seam" /><circle cx="109" cy="82" r="2" className="store-art-button" /><circle cx="109" cy="99" r="2" className="store-art-button" /></>,
    sweatshirt: <><path d="M79 54 57 62 39 96l19 11 11-16v80h82V91l12 16 19-11-18-34-22-8c-5 17-54 17-63 0Z" /><path d="M89 57c4 13 29 14 34 0m-39 97h50m-83-60 12 8m93-8-12 8" className="store-art-seam" /></>,
    trousers: <><path d="M72 52h70l12 119h-31l-13-72-9 72H69z" /><path d="M72 66h70M107 53l2 19m-42 71h34m10 0h33" className="store-art-seam" /></>,
    bag: <><path d="M58 84h94l9 84H49z" /><path d="M78 85V69a27 27 0 0 1 54 0v16m-27 21v26m-12-13h24" className="store-art-seam" /><path d="M68 97h74" className="store-art-seam" /></>,
    cap: <><path d="M49 120a58 58 0 0 1 116 0v6H49z" /><path d="M49 120c30 7 72 8 116 1 8 0 15 7 8 13-27 18-88 20-124 2-9-5-8-13 0-16Zm58-48v48" className="store-art-seam" /></>,
    belt: <><path d="M42 96h130v36H42z" /><path d="M94 88h34v52H94z" className="store-art-seam" /><circle cx="109" cy="114" r="7" className="store-art-button" /><circle cx="67" cy="114" r="2" className="store-art-button" /><circle cx="80" cy="114" r="2" className="store-art-button" /><circle cx="146" cy="114" r="2" className="store-art-button" /></>,
    shirt: <><path d="m80 48 25 14 25-14 20 11 22 29-17 13-14-13v84H69V88l-14 13-17-13 22-29z" /><path d="m81 50 24 21 25-22m-25 22v82m-31-72 18 2m46-2-18 2" className="store-art-seam" /><circle cx="109" cy="90" r="1.8" className="store-art-button" /><circle cx="109" cy="106" r="1.8" className="store-art-button" /></>,
    sneaker: <><path d="M43 133c12-4 23-22 31-41 4-9 13-11 20-5l22 18c13 10 26 15 43 17 12 1 19 9 19 20v12H42c-8 0-13-4-13-10 0-5 5-9 14-11Z" /><path d="M40 143c38 5 97 5 138 0m-91-48 18 17m-3-24 18 18m-2-25 18 18" className="store-art-seam" /><path d="M78 132h72" className="store-art-seam" /></>,
  }[type];

  return <div className={`store-product-art store-art--${color}`}><span className="store-art-glow" /><svg viewBox="0 0 220 220" role="img" aria-label="Иллюстрация товара"><ellipse cx="110" cy="183" rx="60" ry="8" className="store-art-shadow" /><g className={`store-art-object store-art-object--${color}`}>{shape}</g></svg><span className="store-art-index">N° {String(products.find((item) => item.type === type)?.id || 1).padStart(2, "0")}</span></div>;
}

function ProductVisual({ product, showCredit = false, priority = false }) {
  if (!product.photo) {
    return <ProductArt type={product.type} color={product.color} />;
  }

  return (
    <div className={`store-product-art store-art--${product.color} store-product-photo`}>
      <Image src={product.photo} alt={`${product.brand} ${product.name}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" unoptimized loading={priority ? "eager" : "lazy"} />
      {showCredit && <a className="store-photo-credit" href={product.photoSource} target="_blank" rel="noreferrer">{product.photoCredit}</a>}
    </div>
  );
}

function CartIcon() {
  return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 4h2l2.4 11.1a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 1.9-1.4L22 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>;
}

export default function StoreApp() {
  const [category, setCategory] = useState("Все товары");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popular");
  const [selectedBrand, setSelectedBrand] = useState("");
  const [sizes, setSizes] = useState({});
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [success, setSuccess] = useState(false);
  const [toast, setToast] = useState("");
  const [brandCatalogOpen, setBrandCatalogOpen] = useState(false);
  const [deliveryOpen, setDeliveryOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [deliverySaved, setDeliverySaved] = useState(false);

  const visibleProducts = useMemo(() => {
    const result = products.filter((product) =>
      (category === "Все товары" || product.category === category) &&
      (!selectedBrand || product.brand === selectedBrand) &&
      `${product.brand} ${product.name} ${product.category}`.toLowerCase().includes(search.toLowerCase())
    );
    if (sort === "price-up") result.sort((a, b) => a.price - b.price);
    if (sort === "price-down") result.sort((a, b) => b.price - a.price);
    return result;
  }, [category, search, sort, selectedBrand]);

  const cartItems = Object.entries(cart).map(([key, quantity]) => {
    const [id, size] = key.split(":");
    return { product: products.find((item) => item.id === Number(id)), size, quantity, key };
  }).filter((item) => item.product);
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  function addToCart(product) {
    const size = sizes[product.id] || product.sizes[0];
    const key = `${product.id}:${size}`;
    setCart((items) => ({ ...items, [key]: (items[key] || 0) + 1 }));
    setToast(`${product.name} добавлен в корзину`);
    window.setTimeout(() => setToast(""), 2400);
  }

  function changeQuantity(key, delta) {
    setCart((items) => {
      const quantity = (items[key] || 0) + delta;
      if (quantity <= 0) {
        const next = { ...items };
        delete next[key];
        return next;
      }
      return { ...items, [key]: quantity };
    });
  }

  function placeOrder(event) {
    event.preventDefault();
    setCart({});
    setSuccess(true);
    setCheckout(false);
  }

  function saveDelivery(event) {
    event.preventDefault();
    setDeliverySaved(true);
  }

  function selectBrand(brand) {
    setSelectedBrand(brand);
    setCategory("Все товары");
    setSearch("");
    setBrandCatalogOpen(false);
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="store-shell">
      <header className="store-header">
        <a className="store-logo" href="/todo-next-player/"><span>N</span>ORTH<span className="store-logo-dot">.</span></a>
        <nav className="store-nav" aria-label="Навигация магазина"><a className="store-nav-active" href="#catalog">Каталог</a><a href="#brands" onClick={(event) => { event.preventDefault(); setBrandCatalogOpen(true); }}>О бренде</a><a href="#delivery" onClick={(event) => { event.preventDefault(); setDeliverySaved(false); setDeliveryOpen(true); }}>Доставка</a></nav>
        <div className="store-header-actions"><label className="store-search"><span>⌕</span><input aria-label="Поиск товаров" value={search} onChange={(event) => { setSearch(event.target.value); document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" }); }} placeholder="Поиск" /></label><a className="store-crm-link" href="/todo-next-player/crm/">CRM <span>↗</span></a><button className="store-cart-button" onClick={() => { setCartOpen(true); setSuccess(false); }} aria-label={`Корзина, товаров: ${cartCount}`}><CartIcon /><span>Корзина</span><b>{cartCount}</b></button></div>
      </header>

      <section className="store-hero">
        <div className="store-hero-copy"><h1>Форма<br />следует за<br /><em>тобой</em></h1><a className="store-button store-button--yellow" href="#catalog">Смотреть коллекцию <span>↘</span></a></div>
        <div className="store-hero-visual"><div className="store-hero-sun" /><div className="store-hero-grid" /><div className="store-hero-product"><ProductVisual product={products[5]} priority /></div><div className="store-hero-caption"><b>{products[5].name}</b></div></div>
      </section>

      <section className="store-promo-banners" id="about" aria-label="Баннеры брендов">
        <button className="store-promo-banner store-promo-banner--nike" onClick={() => selectBrand("Nike")} aria-label={`Показать ${products[5].name}`}>
          <span className="store-promo-copy"><b>{products[5].name}</b></span>
          <div className="store-promo-image"><ProductVisual product={products[5]} /></div>
        </button>
        <button className="store-promo-banner store-promo-banner--gucci" onClick={() => selectBrand("Gucci")}>
          <span className="store-promo-copy"><span>АРХИВ · GUCCI</span><b>Bamboo Bag</b><small>Модель 1960–65 годов</small><i>Смотреть коллекцию ↗</i></span>
          <div className="store-promo-image"><ProductVisual product={products[1]} /></div>
        </button>
        <button className="store-promo-banner store-promo-banner--chanel" onClick={() => selectBrand("Chanel")}>
          <span className="store-promo-copy"><span>АКСЕССУАРЫ · CHANEL</span><b>Classic Flap</b><small>Классическая модель в подборке</small><i>Смотреть коллекцию ↗</i></span>
          <div className="store-promo-image"><ProductVisual product={products[4]} /></div>
        </button>
      </section>

      <section className="store-catalog" id="catalog">
        <div className="store-section-head"><div><span className="store-kicker">БРЕНДОВАЯ ПОДБОРКА · 2026</span><h2>Знаковые <em>вещи</em></h2></div><span className="store-product-total">{visibleProducts.length} ПОЗИЦИЙ</span></div>
        <div className="store-catalog-controls"><div className="store-categories" role="group" aria-label="Категории товаров">{categories.map((item) => <button key={item} className={category === item ? "active" : ""} onClick={() => setCategory(item)}>{item}</button>)}{selectedBrand && <button className="store-brand-filter" onClick={() => setSelectedBrand("")}>{selectedBrand} ×</button>}</div><label className="store-sort">Сортировка <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="popular">По популярности</option><option value="price-up">Сначала дешевле</option><option value="price-down">Сначала дороже</option></select></label></div>
        {visibleProducts.length ? <div className="store-products">{visibleProducts.map((product) => <article className="store-product" key={product.id}><div className="store-product-image"><ProductVisual product={product} showCredit={product.brand !== "Nike"} />{product.tag && product.brand !== "Nike" && <span className={`store-product-tag${product.tag === "ХИТ" ? " store-product-tag--hit" : ""}`}>{product.tag}</span>}<button className="store-product-quick" onClick={() => addToCart(product)} aria-label={`Добавить ${product.brand} ${product.name} в корзину`}>＋</button>{product.brand !== "Nike" && <span className="store-product-brandmark">{product.brand}</span>}</div><div className="store-product-meta"><div><span>{product.brand.toUpperCase()} · {product.category.toUpperCase()}</span><b>{product.name}</b></div><strong>{formatPrice(product.price)}</strong></div><div className="store-product-buy">{product.sizes.length > 1 ? <label><span>РАЗМЕР</span><select aria-label={`Размер для ${product.name}`} value={sizes[product.id] || product.sizes[1]} onChange={(event) => setSizes((current) => ({ ...current, [product.id]: event.target.value }))}>{product.sizes.map((size) => <option key={size}>{size}</option>)}</select></label> : <span className="store-one-size">УНИВЕРСАЛЬНЫЙ РАЗМЕР</span>}<button onClick={() => addToCart(product)}>В корзину <span>↗</span></button></div></article>)}</div> : <div className="store-empty"><span>⌕</span><b>Ничего не найдено</b><p>Попробуйте изменить запрос или выбрать другую категорию</p></div>}
        <p className="store-catalog-disclaimer">Демонстрационная подборка известных линеек Магазин не является официальным представителем брендов; цены и наличие указаны для макета</p>
      </section>

      <section className="store-quote"><span className="store-kicker">НАША ФИЛОСОФИЯ</span><p>«Хорошая вещь не требует<br />внимания Она просто <em>работает</em>»</p><span>— КОМАНДА NORTH</span><div className="store-quote-mark">“</div></section>

      <section className="store-bottom" id="delivery"><div><h2>Найди свою<br /><em>форму</em></h2><p>Доставка по всей России · оплата при получении или онлайн</p><a className="store-button store-button--yellow" href="#catalog">Перейти в каталог <span>↗</span></a></div><div className="store-bottom-art"><div className="store-bottom-ring" /><ProductVisual product={products[3]} /><span>СОЗДАНО<br />НА КАЖДЫЙ ДЕНЬ</span></div></section>

      <footer className="store-footer"><a className="store-logo" href="/todo-next-player/"><span>N</span>ORTH<span className="store-logo-dot">.</span></a><span>© 2026 NORTH · Одежда для своего ритма</span><a href="/todo-next-player/crm/">Управление магазином <span>↗</span></a><a href="#catalog">Вверх ↑</a></footer>
      <div className="store-demo-note">ДЕМО-МАГАЗИН · ЗАКАЗЫ НЕ ОТПРАВЛЯЮТСЯ И НЕ ОПЛАЧИВАЮТСЯ</div>

      {toast && <div className="store-toast" role="status">{toast}</div>}
      {brandCatalogOpen && <div className="store-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setBrandCatalogOpen(false); }}><section className="store-info-modal store-brands-modal" role="dialog" aria-modal="true" aria-labelledby="store-brands-title"><button className="store-modal-close" onClick={() => setBrandCatalogOpen(false)} aria-label="Закрыть">×</button><span className="store-kicker">МИРОВАЯ МОДА · 2026</span><h2 id="store-brands-title">Выбери свой <em>бренд</em></h2><p className="store-modal-intro">Популярные модные дома и спортивные марки — нажми на карточку, чтобы посмотреть позиции</p><div className="store-brand-grid">{brands.map((brand) => <button className="store-brand-card" key={brand.name} onClick={() => selectBrand(brand.name)}><span className="store-brand-country">{brand.country}</span><b>{brand.name}</b><small>{brand.description}</small><span className="store-brand-arrow">Смотреть вещи <i>↗</i></span></button>)}</div><p className="store-brand-legal">Названия брендов принадлежат их владельцам; подборка демонстрационная и не означает официальное партнёрство</p></section></div>}
      {deliveryOpen && <div className="store-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDeliveryOpen(false); }}><section className="store-info-modal store-delivery-modal" role="dialog" aria-modal="true" aria-labelledby="store-delivery-title"><button className="store-modal-close" onClick={() => setDeliveryOpen(false)} aria-label="Закрыть">×</button><span className="store-kicker">ДОСТАВКА · 2026</span><h2 id="store-delivery-title">Доставка и оплата</h2>{deliverySaved ? <div className="store-delivery-success"><span>✓</span><b>Готово для демо</b><p>Способ оплаты и адрес останутся только на этой странице; заказ не отправляется</p><button className="store-button store-button--yellow" onClick={() => setDeliveryOpen(false)}>Понятно</button></div> : <form className="store-delivery-form" onSubmit={saveDelivery}><fieldset><legend>Выбрать способ оплаты</legend><label className={`store-payment-option${paymentMethod === "card" ? " selected" : ""}`}><input type="radio" name="payment" value="card" checked={paymentMethod === "card"} onChange={() => setPaymentMethod("card")} /><span><b>Картой онлайн</b><small>Демо-оплата · без списания средств</small></span><i>01</i></label><label className={`store-payment-option${paymentMethod === "arrival" ? " selected" : ""}`}><input type="radio" name="payment" value="arrival" checked={paymentMethod === "arrival"} onChange={() => setPaymentMethod("arrival")} /><span><b>При получении</b><small>Оплата курьеру или в пункте выдачи</small></span><i>02</i></label></fieldset><fieldset><legend>Укажите адрес</legend><label>Город<input name="city" placeholder="Например, Москва" required /></label><label>Улица и дом<input name="address" placeholder="Улица, дом, квартира" required /></label><label>Индекс <span className="store-optional">(необязательно)</span><input name="postcode" inputMode="numeric" placeholder="000000" /></label></fieldset><p className="store-delivery-demo-note">Демо-режим: данные не сохраняются и не отправляются</p><button className="store-button store-button--yellow store-delivery-submit" type="submit">Сохранить для демо <span>→</span></button></form>}</section></div>}
      {cartOpen && <div className="store-cart-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><aside className="store-cart-drawer" aria-label="Корзина"><div className="store-cart-head"><div><span className="store-kicker">NORTH / КОРЗИНА</span><h2>{success ? "Спасибо!" : "Твои покупки"} <small>{cartCount}</small></h2></div><button onClick={() => setCartOpen(false)} aria-label="Закрыть корзину">×</button></div>{success ? <div className="store-order-success"><span>✓</span><h3>Заказ оформлен в демо</h3><p>Это демонстрация: заказ не отправлен продавцу, а оплата не производилась</p><button className="store-button store-button--yellow" onClick={() => { setCartOpen(false); setSuccess(false); }}>Продолжить покупки</button></div> : checkout ? <><form className="store-checkout" onSubmit={placeOrder}><p>Оставь данные для оформления демо-заказа; не вводи реальные контакты</p><label>Имя<input name="name" placeholder="Как к тебе обращаться" required /></label><label>Email<input name="email" type="email" placeholder="name@example.com" required /></label><label>Телефон<input name="phone" type="tel" placeholder="+7 900 000-00-00" required /></label><label>Город и адрес<input name="address" placeholder="Город, улица, дом" required /></label><div className="store-cart-total"><span>Итого</span><b>{formatPrice(cartTotal)}</b></div><button className="store-button store-button--yellow store-checkout-submit" type="submit">Подтвердить демо-заказ <span>→</span></button><button className="store-back-button" type="button" onClick={() => setCheckout(false)}>← Вернуться в корзину</button></form></> : <>{cartItems.length ? <><div className="store-cart-items">{cartItems.map(({ product, size, quantity, key }) => <article className="store-cart-item" key={key}><div className="store-cart-thumb"><ProductVisual product={product} /></div><div className="store-cart-item-info"><span>{product.category}</span><b>{product.name}</b><small>Размер: {size}</small><strong>{formatPrice(product.price)}</strong><div className="store-quantity"><button onClick={() => changeQuantity(key, -1)} aria-label="Уменьшить количество">−</button><span>{quantity}</span><button onClick={() => changeQuantity(key, 1)} aria-label="Увеличить количество">＋</button></div></div><button className="store-cart-remove" onClick={() => changeQuantity(key, -quantity)} aria-label={`Удалить ${product.name} из корзины`}>×</button></article>)}</div><div className="store-cart-bottom"><div className="store-cart-total"><span>Итого</span><b>{formatPrice(cartTotal)}</b></div><button className="store-button store-button--yellow store-checkout-submit" onClick={() => setCheckout(true)}>Оформить заказ <span>→</span></button><p>Демо-режим: заказ не отправляется и не оплачивается</p></div></> : <div className="store-cart-empty"><span>□</span><b>Пока пусто</b><p>Добавь что-нибудь из коллекции</p><button className="store-button store-button--yellow" onClick={() => setCartOpen(false)}>К покупкам</button></div>}</>}</aside></div>}
    </main>
  );
}
