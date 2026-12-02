"use client";

import { useMemo, useState } from "react";

const demoContacts = [
  { id: 1, name: "Анна Смирнова", company: "Northstar Studio", email: "anna@example.com", value: 185000, status: "Переговоры", initials: "АС", color: "lilac" },
  { id: 2, name: "Марк Волков", company: "Forma Group", email: "mark@example.com", value: 92000, status: "Новый", initials: "МВ", color: "blue" },
  { id: 3, name: "Елена Морозова", company: "Lumen Space", email: "elena@example.com", value: 248000, status: "Клиент", initials: "ЕМ", color: "peach" },
  { id: 4, name: "Даниил Ким", company: "Orbit Digital", email: "daniil@example.com", value: 136000, status: "В работе", initials: "ДК", color: "mint" },
  { id: 5, name: "София Орлова", company: "Morrow & Co", email: "sofia@example.com", value: 76000, status: "Новый", initials: "СО", color: "rose" },
];

const demoUsers = [
  { id: 1, name: "Александр Петров", email: "alex@example.com", role: "Администратор", initials: "АП" },
  { id: 2, name: "Мария Соколова", email: "maria@example.com", role: "Менеджер", initials: "МС" },
  { id: 3, name: "Илья Новиков", email: "ilya@example.com", role: "Менеджер", initials: "ИН" },
];

const orderProducts = [
  { id: "nike-af1", brand: "Nike", name: "Air Force 1 '07", price: 15990 },
  { id: "adidas-samba", brand: "adidas", name: "Samba OG", price: 13990 },
  { id: "gucci-bamboo", brand: "Gucci", name: "Bamboo Bag", price: 79000 },
  { id: "lv-bag", brand: "Louis Vuitton", name: "Monogram Shoulder Bag", price: 245000 },
  { id: "chanel-flap", brand: "Chanel", name: "Classic Flap Bag", price: 980000 },
];

const demoOrders = [
  { id: "N-2607-001", customer: "Анна Смирнова", email: "anna@example.com", brand: "adidas", product: "Samba OG", quantity: 1, total: 13990, status: "Доставлен", paymentStatus: "Оплачен", createdAt: "2026-07-14T12:00:00" },
  { id: "N-2608-002", customer: "Марк Волков", email: "mark@example.com", brand: "Chanel", product: "Classic Flap Bag", quantity: 1, total: 980000, status: "Доставлен", paymentStatus: "Оплачен", createdAt: "2026-08-08T12:00:00" },
  { id: "N-2609-003", customer: "Елена Морозова", email: "elena@example.com", brand: "Gucci", product: "Bamboo Bag", quantity: 1, total: 79000, status: "Собирается", paymentStatus: "Ожидает", createdAt: "2026-09-22T12:00:00" },
  { id: "N-2610-004", customer: "Даниил Ким", email: "daniil@example.com", brand: "Nike", product: "Air Force 1 '07", quantity: 2, total: 31980, status: "Отправлен", paymentStatus: "Оплачен", createdAt: "2026-10-10T12:00:00" },
  { id: "N-2611-005", customer: "София Орлова", email: "sofia@example.com", brand: "Louis Vuitton", product: "Monogram Shoulder Bag", quantity: 1, total: 245000, status: "Новый", paymentStatus: "Ожидает", createdAt: "2026-11-18T12:00:00" },
];

const navigation = [
  { id: "overview", label: "Обзор", icon: "▦" },
  { id: "sales", label: "Продажи", icon: "↗" },
  { id: "orders", label: "Заказы", icon: "▣" },
  { id: "billing", label: "Billing system", icon: "₽" },
  { id: "deals", label: "Сделки", icon: "▱" },
  { id: "contacts", label: "Контакты", icon: "♧" },
  { id: "team", label: "Команда", icon: "♙" },
];

const formatMoney = (value) => `₽ ${value.toLocaleString("ru-RU")}`;

function Avatar({ initials, color = "yellow" }) {
  return <span className={`crm-avatar crm-avatar--${color}`}>{initials}</span>;
}

function AuthScreen({ onEnter }) {
  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");

  function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") || "");
    const email = String(form.get("email") || "").trim();
    const name = String(form.get("name") || "").trim();
    if (!email || password.length < 8) {
      setError("Введите email и пароль длиной не менее 8 символов.");
      return;
    }
    if (mode === "register" && !name) {
      setError("Укажите имя для демо-профиля.");
      return;
    }
    onEnter(name || email.split("@")[0], email);
  }

  return (
    <main className="crm-auth">
      <div className="crm-auth-card">
        <a className="crm-brand" href="/todo-next-player/crm/"><span className="crm-brand-mark">n</span>north<span className="crm-brand-dot">.</span></a>
        <span className="crm-eyebrow">CRM WORKSPACE <i>• ДЕМО</i></span>
        <h1>{mode === "login" ? "Рады видеть вас снова" : "Создайте демо-профиль"}</h1>
        <p className="crm-muted">Контакты, сделки и команда — в одном пространстве.</p>
        <div className="crm-auth-tabs">
          <button type="button" className={mode === "login" ? "active" : ""} onClick={() => { setMode("login"); setError(""); }}>Вход</button>
          <button type="button" className={mode === "register" ? "active" : ""} onClick={() => { setMode("register"); setError(""); }}>Регистрация</button>
        </div>
        <form className="crm-form" onSubmit={submit}>
          {mode === "register" && <label>Имя<input name="name" autoComplete="name" placeholder="Например, Анна Смирнова" required /></label>}
          <label>Рабочий email<input name="email" type="email" autoComplete="email" placeholder="name@company.com" required /></label>
          <label>Пароль<input name="password" type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} placeholder="Не менее 8 символов" minLength={8} required /></label>
          {error && <p className="crm-error" role="alert">{error}</p>}
          <button className="crm-button crm-button--yellow crm-full-button" type="submit">{mode === "login" ? "Войти в демо" : "Создать демо-профиль"} <span>→</span></button>
        </form>
        <div className="crm-notice"><span>◇</span><p><b>Демонстрационный режим</b><br />Не вводите реальные пароли или данные клиентов. Вход условный; все изменения сбрасываются после перезагрузки.</p></div>
      </div>
      <div className="crm-auth-art"><span>СИСТЕМА ПРОДАЖ · 2026</span><h2>Работайте<br />с фокусом.</h2><p>Порядок в процессах.<br />Внимание к отношениям.</p><div className="crm-art-chart"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="crm-art-caption"><span>ВАША КОМАНДА</span><b>Всё важное. На виду.</b><em>↗ 18.6%</em></div></div>
    </main>
  );
}

export default function CrmApp() {
  const [authenticated, setAuthenticated] = useState(false);
  const [profile, setProfile] = useState("Александр Петров");
  const [section, setSection] = useState("overview");
  const [contacts, setContacts] = useState(demoContacts);
  const [users, setUsers] = useState(demoUsers);
  const [orders, setOrders] = useState(demoOrders);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState("");
  const [notice, setNotice] = useState("");

  const matches = useMemo(() => contacts.filter((contact) =>
    `${contact.name} ${contact.company} ${contact.email} ${contact.status}`.toLowerCase().includes(search.toLowerCase())
  ), [contacts, search]);
  const matchingUsers = useMemo(() => users.filter((user) =>
    `${user.name} ${user.email} ${user.role}`.toLowerCase().includes(search.toLowerCase())
  ), [users, search]);
  const matchingOrders = useMemo(() => orders.filter((order) =>
    `${order.id} ${order.customer} ${order.email} ${order.brand} ${order.product} ${order.status} ${order.paymentStatus}`.toLowerCase().includes(search.toLowerCase())
  ), [orders, search]);
  const paidOrders = orders.filter((order) => order.paymentStatus === "Оплачен");
  const paidRevenue = paidOrders.reduce((sum, order) => sum + order.total, 0);
  const awaitingPayment = orders.filter((order) => order.paymentStatus === "Ожидает").reduce((sum, order) => sum + order.total, 0);
  const monthlySales = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 6 }, (_, index) => {
      const month = new Date(now.getFullYear(), now.getMonth() - 5 + index, 1);
      const total = orders
        .filter((order) => {
          const date = new Date(order.createdAt);
          return order.paymentStatus === "Оплачен" && date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth();
        })
        .reduce((sum, order) => sum + order.total, 0);
      return { label: month.toLocaleDateString("ru-RU", { month: "short" }), total };
    });
  }, [orders]);
  const brandSales = useMemo(() => {
    const totals = orders.filter((order) => order.paymentStatus === "Оплачен").reduce((result, order) => {
      result[order.brand] = (result[order.brand] || 0) + order.total;
      return result;
    }, {});
    return Object.entries(totals).sort((a, b) => b[1] - a[1]);
  }, [orders]);
  if (!authenticated) return <AuthScreen onEnter={(name, email) => {
    setProfile(name);
    setUsers((items) => items.map((user, index) => index === 0 ? {
      ...user,
      name,
      email,
      initials: name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase(),
    } : user));
    setAuthenticated(true);
  }} />;

  const currentLabel = navigation.find((item) => item.id === section)?.label || "Обзор";
  const shownContacts = section === "deals" ? matches.filter((contact) => contact.status !== "Клиент") : matches;
  const pipeline = contacts.filter((contact) => contact.status !== "Клиент").reduce((sum, contact) => sum + contact.value, 0);
  const averageOrder = paidOrders.length ? Math.round(paidRevenue / paidOrders.length) : 0;
  const maxMonthlySales = Math.max(1, ...monthlySales.map((item) => item.total));
  const maxBrandSales = Math.max(1, ...brandSales.map(([, total]) => total));

  function notify(text) {
    setNotice(text);
    window.setTimeout(() => setNotice(""), 3200);
  }

  function addContact(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim();
    if (!name || !email) return;
    setContacts((items) => [{
      id: Date.now(), name, email,
      company: String(values.get("company") || "").trim() || "Без компании",
      value: Number(values.get("value")) || 0,
      status: String(values.get("status") || "Новый"),
      initials: name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase(),
      color: "yellow",
    }, ...items]);
    setModal("");
    notify("Контакт добавлен в демонстрационный список.");
  }

  function addUser(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") || "").trim();
    const email = String(values.get("email") || "").trim();
    if (!name || !email) return;
    setUsers((items) => [...items, {
      id: Date.now(), name, email, role: String(values.get("role") || "Менеджер"),
      status: "Демо",
      initials: name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase(),
    }]);
    setModal("");
    notify("Участник добавлен в демо-список. Письмо не отправлялось.");
  }

  function addOrder(event) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const customer = String(values.get("customer") || "").trim();
    const email = String(values.get("email") || "").trim();
    const productId = String(values.get("product") || "");
    const quantity = Number(values.get("quantity"));
    const product = orderProducts.find((item) => item.id === productId);
    if (!customer || !email || !product || !Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
      notify("Проверьте покупателя, товар и количество от 1 до 50.");
      return;
    }

    const createdAt = new Date().toISOString();
    setOrders((items) => [{
      id: `N-${Date.now()}`,
      customer,
      email,
      brand: product.brand,
      product: product.name,
      quantity,
      total: product.price * quantity,
      status: "Новый",
      paymentStatus: "Ожидает",
      createdAt,
    }, ...items]);
    setSearch("");
    setSection("orders");
    setModal("");
    notify("Тестовый заказ создан. Реальное списание не выполнялось.");
  }

  return (
    <main className="crm-shell">
      <aside className="crm-sidebar">
        <a className="crm-brand" href="/todo-next-player/crm/"><span className="crm-brand-mark">n</span>north<span className="crm-brand-dot">.</span></a>
        <div className="crm-workspace"><span className="crm-workspace-icon">N</span><span><b>NORTH Store</b><small>Магазин · демо</small></span><i>⌄</i></div>
        <span className="crm-nav-label">РАБОЧЕЕ ПРОСТРАНСТВО</span>
        <nav className="crm-nav" aria-label="Основная навигация">{navigation.map((item) => <button key={item.id} className={section === item.id ? "active" : ""} onClick={() => setSection(item.id)}><span className="crm-nav-icon">{item.icon}</span>{item.label}{item.id === "deals" && <small>12</small>}{item.id === "orders" && <small>{orders.length}</small>}</button>)}</nav>
        <div className="crm-sidebar-bottom">
          <div className="crm-security"><span>◇</span><b>Демо-режим</b><p>Не добавляйте реальные данные клиентов.</p><button onClick={() => notify("Прототип не имеет сервера, базы данных или настоящей авторизации.")}>О защите данных <i>→</i></button></div>
          <button className="crm-user-profile" onClick={() => setAuthenticated(false)}><Avatar initials={profile.split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase()} /><span><b>{profile}</b><small>Администратор · демо</small></span><span className="crm-logout" title="Выйти">↪</span></button>
        </div>
      </aside>

      <section className="crm-main">
        <header className="crm-topbar">
          <div className="crm-breadcrumb"><span>Пространство</span><i>/</i><b>{currentLabel}</b><a className="crm-store-link" href="/todo-next-player/">← В магазин</a></div>
          <div className="crm-top-actions"><label className="crm-search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Поиск по CRM..." aria-label="Поиск по CRM" /><kbd>⌘ K</kbd></label><button className="crm-bell" onClick={() => notify("Новых уведомлений пока нет.")} aria-label="Уведомления">♧<i /></button><Avatar initials="АП" /></div>
        </header>

        <div className="crm-content">
          {section === "overview" && <>
            <div className="crm-heading"><div><span className="crm-eyebrow"><i /> СРЕДА, 2 ДЕКАБРЯ 2026</span><h1>Доброе утро, {profile.split(" ")[0]} <span>✦</span></h1><p>Вот что происходит в вашем пространстве сегодня.</p></div><button className="crm-button crm-button--yellow" onClick={() => setModal("contact")}><b>＋</b> Новый контакт</button></div>
            <div className="crm-metrics">
              <article className="crm-metric"><div><span>АКТИВНЫЕ СДЕЛКИ</span><i className="crm-metric-icon">▱</i></div><strong>{contacts.filter((item) => item.status !== "Клиент").length.toString().padStart(2, "0")}</strong><p><b>↗ 12.8%</b> к прошлому месяцу</p><div className="crm-spark"><i /><i /><i /><i /><i /><i /><i /><i /></div></article>
              <article className="crm-metric"><div><span>СУММА ВОРОНКИ</span><i className="crm-metric-icon crm-purple">₽</i></div><strong className="crm-currency">₽ {pipeline.toLocaleString("ru-RU")}</strong><p><b>↗ 8.2%</b> за последние 30 дней</p><div className="crm-progress"><i /></div></article>
              <article className="crm-metric"><div><span>КОНВЕРСИЯ</span><i className="crm-metric-icon crm-green">↗</i></div><strong>24.8<span className="crm-percent">%</span></strong><p><b>↗ 3.1%</b> к прошлому месяцу</p><div className="crm-spark crm-spark--green"><i /><i /><i /><i /><i /><i /><i /><i /></div></article>
              <article className="crm-metric"><div><span>КЛИЕНТЫ</span><i className="crm-metric-icon crm-blue">♧</i></div><strong>{contacts.filter((item) => item.status === "Клиент").length.toString().padStart(2, "0")}</strong><p><b>↗ 4 новых</b> за эту неделю</p><div className="crm-mini-avatars"><Avatar initials="ЕМ" color="peach" /><Avatar initials="МС" color="blue" /><Avatar initials="АС" color="lilac" /><span>+2</span></div></article>
            </div>
            <div className="crm-grid">
              <section className="crm-panel crm-deals"><div className="crm-panel-head"><div><h2>Последние сделки</h2><p>Текущие возможности вашей команды</p></div><button className="crm-text-button" onClick={() => setSection("deals")}>Все сделки <span>→</span></button></div><ContactTable contacts={matches.slice(0, 4)} onStatusChange={(id, status) => setContacts((items) => items.map((item) => item.id === id ? { ...item, status } : item))} /></section>
              <section className="crm-panel crm-activity"><div className="crm-panel-head"><div><h2>Активность</h2><p>Последние события команды</p></div><button className="crm-more" aria-label="Дополнительные действия">···</button></div><div className="crm-activity-list"><Activity initials="МС" color="blue" name="Мария Соколова" text="обновила сделку" extra="Lumen Space" time="12 мин назад" /><Activity initials="АП" name="Вы" text="добавили контакт" extra="Марк Волков" time="48 мин назад" /><Activity initials="ИН" color="mint" name="Илья Новиков" text="оставил заметку для" extra="Northstar Studio" time="2 ч назад" /><Activity initials="ЕМ" color="peach" name="Елена Морозова" text="стала новым клиентом" time="Вчера" /></div><button className="crm-activity-link" onClick={() => notify("Вы просмотрели последние события демо-пространства.")}>Вся активность <span>→</span></button></section>
            </div>
            <div className="crm-grid crm-grid-bottom">
              <section className="crm-panel crm-pipeline-panel"><div className="crm-panel-head"><div><h2>Воронка продаж</h2><p>Распределение сделок по этапам</p></div><button className="crm-period">Этот месяц <span>⌄</span></button></div><div className="crm-chart"><div className="crm-chart-y"><span>₽ 520k</span><span>₽ 390k</span><span>₽ 260k</span><span>₽ 130k</span><span>₽ 0</span></div><div className="crm-chart-main"><div className="crm-chart-lines"><i /><i /><i /><i /><i /></div><div className="crm-chart-bars">{[39, 60, 48, 77, 66, 91].map((height, index) => <div key={index}><i style={{ height: `${height}%` }} /><span>{["Новые", "Контакт", "Встреча", "Предложение", "Переговоры", "Закрытые"][index]}</span></div>)}</div></div></div></section>
              <section className="crm-panel crm-goal"><div className="crm-panel-head"><div><h2>Цель месяца</h2><p>Декабрь 2026</p></div><span className="crm-goal-star">✳</span></div><div className="crm-goal-total"><b>₽ 840 000</b><span>из ₽ 1 200 000</span></div><div className="crm-goal-track"><i /></div><div className="crm-goal-caption"><span>Выполнено на 70%</span><b>Осталось ₽ 360 000</b></div><div className="crm-goal-note">✦ Отличный темп! Вы опережаете план на 8%.</div></section>
            </div>
          </>}

          {section === "sales" && <>
            <div className="crm-heading"><div><span className="crm-eyebrow"><i /> ДЕМО-ДАННЫЕ · 2026</span><h1>Продажи <small>{orders.length}</small></h1><p>Выручка и заказы по продажам магазина.</p></div><button className="crm-button crm-button--yellow" onClick={() => setModal("order")}><b>＋</b> Тестовый заказ</button></div>
            <div className="crm-metrics crm-sales-metrics">
              <article className="crm-metric"><div><span>ОПЛАЧЕННАЯ ВЫРУЧКА</span><i className="crm-metric-icon crm-purple">₽</i></div><strong className="crm-currency">{formatMoney(paidRevenue)}</strong><p>По демо-заказам</p></article>
              <article className="crm-metric"><div><span>ЗАКАЗЫ</span><i className="crm-metric-icon">▣</i></div><strong>{orders.length}</strong><p>Всего в демо-списке</p></article>
              <article className="crm-metric"><div><span>СРЕДНИЙ ЧЕК</span><i className="crm-metric-icon crm-green">↗</i></div><strong className="crm-currency">{formatMoney(averageOrder)}</strong><p>Среди оплаченных заказов</p></article>
              <article className="crm-metric"><div><span>ОЖИДАЕТ ОПЛАТЫ</span><i className="crm-metric-icon crm-blue">◷</i></div><strong className="crm-currency">{formatMoney(awaitingPayment)}</strong><p>Реальных списаний нет</p></article>
            </div>
            <div className="crm-grid crm-sales-grid">
              <section className="crm-panel">
                <div className="crm-panel-head"><div><h2>Выручка по месяцам</h2><p>Только оплаченные тестовые заказы</p></div><span className="crm-demo-chip">6 МЕСЯЦЕВ</span></div>
                <div className="crm-sales-chart" role="img" aria-label="Диаграмма выручки по месяцам">
                  {monthlySales.map((item) => <div className="crm-sales-bar" key={item.label} title={`${item.label}: ${formatMoney(item.total)}`}><span className="crm-sales-bar-value">{item.total ? formatMoney(item.total) : "—"}</span><i style={{ height: `${Math.max(4, item.total / maxMonthlySales * 100)}%` }} /><small>{item.label}</small></div>)}
                </div>
              </section>
              <section className="crm-panel">
                <div className="crm-panel-head"><div><h2>Продажи по брендам</h2><p>Оплаченная сумма</p></div></div>
                {brandSales.length ? <div className="crm-brand-sales">{brandSales.map(([brand, total]) => <div key={brand}><span><b>{brand}</b><strong>{formatMoney(total)}</strong></span><i><em style={{ width: `${Math.max(4, total / maxBrandSales * 100)}%` }} /></i></div>)}</div> : <div className="crm-empty"><b>Пока нет оплаченных заказов</b><p>Создайте тестовый заказ и отметьте его оплаченным.</p></div>}
              </section>
            </div>
          </>}

          {section === "orders" && <>
            <div className="crm-heading"><div><span className="crm-eyebrow">МАГАЗИН · ДЕМО</span><h1>Заказы <small>{matchingOrders.length}</small></h1><p>Создавайте тестовые заказы и меняйте их статусы.</p></div><button className="crm-button crm-button--yellow" onClick={() => setModal("order")}><b>＋</b> Создать тестовый заказ</button></div>
            <section className="crm-panel crm-list-panel"><div className="crm-panel-head"><div><h2>Все заказы</h2><p>Найдено {matchingOrders.length} записей · оплата тестовая</p></div><span className="crm-demo-chip">ДЕМО-ДАННЫЕ</span></div><OrdersTable orders={matchingOrders} onOrderStatusChange={(id, status) => setOrders((items) => items.map((item) => item.id === id ? { ...item, status } : item))} onPaymentStatusChange={(id, paymentStatus) => setOrders((items) => items.map((item) => item.id === id ? { ...item, paymentStatus } : item))} /></section>
          </>}

          {section === "billing" && <>
            <div className="crm-heading"><div><span className="crm-eyebrow"><i /> ДЕМО-БИЛЛИНГ</span><h1>Billing system</h1><p>Счета и статусы оплаты для тестовых заказов.</p></div><button className="crm-button crm-button--yellow" onClick={() => setModal("order")}><b>＋</b> Новый тестовый счет</button></div>
            <div className="crm-metrics crm-billing-metrics">
              <article className="crm-metric"><div><span>ВЫСТАВЛЕНО</span><i className="crm-metric-icon">▤</i></div><strong className="crm-currency">{formatMoney(orders.reduce((sum, order) => sum + order.total, 0))}</strong><p>{orders.length} тестовых счетов</p></article>
              <article className="crm-metric"><div><span>ПОЛУЧЕНО</span><i className="crm-metric-icon crm-green">✓</i></div><strong className="crm-currency">{formatMoney(paidRevenue)}</strong><p>Отмечено как оплачено</p></article>
              <article className="crm-metric"><div><span>ОЖИДАЕТ</span><i className="crm-metric-icon crm-purple">◷</i></div><strong className="crm-currency">{formatMoney(awaitingPayment)}</strong><p>Ожидающие оплаты</p></article>
            </div>
            <section className="crm-panel crm-list-panel"><div className="crm-panel-head"><div><h2>Счета</h2><p>Счет создается вместе с тестовым заказом</p></div><span className="crm-demo-chip">БЕЗ СПИСАНИЙ</span></div><BillingTable orders={matchingOrders} onPaymentStatusChange={(id, paymentStatus) => setOrders((items) => items.map((item) => item.id === id ? { ...item, paymentStatus } : item))} /></section>
            <div className="crm-notice crm-notice--wide"><span>◇</span><p><b>Демонстрационный биллинг</b><br />Счета и статусы хранятся только в состоянии страницы. Реальные платежи, карты и списания отключены.</p></div>
          </>}

          {(section === "deals" || section === "contacts") && <><div className="crm-heading"><div><span className="crm-eyebrow">РАБОЧЕЕ ПРОСТРАНСТВО</span><h1>{section === "deals" ? "Сделки" : "Контакты"} <small>{shownContacts.length}</small></h1><p>{section === "deals" ? "Отслеживайте возможности от первого контакта до закрытия." : "Единый список клиентов и потенциальных покупателей."}</p></div><button className="crm-button crm-button--yellow" onClick={() => setModal("contact")}><b>＋</b> Новый контакт</button></div><section className="crm-panel crm-list-panel"><div className="crm-panel-head"><div><h2>{section === "deals" ? "Все сделки" : "Все контакты"}</h2><p>Найдено {shownContacts.length} записей</p></div><span className="crm-demo-chip">ДЕМО-ДАННЫЕ</span></div><ContactTable contacts={shownContacts} onStatusChange={(id, status) => setContacts((items) => items.map((item) => item.id === id ? { ...item, status } : item))} /></section></>}

          {section === "team" && <><div className="crm-heading"><div><span className="crm-eyebrow">РАБОЧЕЕ ПРОСТРАНСТВО</span><h1>Ваша команда <small>{users.length}</small></h1><p>Добавляйте участников и управляйте их ролями в демо.</p></div><button className="crm-button crm-button--yellow" onClick={() => setModal("user")}><b>＋</b> Добавить участника</button></div><section className="crm-panel crm-team-panel"><div className="crm-panel-head"><div><h2>Участники</h2><p>Роль можно изменить прямо в списке</p></div><span className="crm-demo-chip">ДЕМО-ДАННЫЕ</span></div><div className="crm-team-table"><div className="crm-team-row crm-team-row--head"><span>УЧАСТНИК</span><span>РОЛЬ</span><span>СТАТУС</span><span /></div>{matchingUsers.map((user) => <div className="crm-team-row" key={user.id}><div className="crm-team-person"><Avatar initials={user.initials} /><span><b>{user.name}</b><small>{user.email}</small></span></div><select disabled={user.id === 1} aria-label={`Роль для ${user.name}`} value={user.role} onChange={(event) => setUsers((items) => items.map((item) => item.id === user.id ? { ...item, role: event.target.value } : item))}><option>Администратор</option><option>Менеджер</option><option>Наблюдатель</option></select><span className={`crm-status${user.status === "Демо" ? " crm-status--demo" : ""}`}><i /> {user.status || "Активен"}</span><button className="crm-remove" disabled={user.id === 1} onClick={() => setUsers((items) => items.filter((item) => item.id !== user.id))}>Удалить</button></div>)}</div><div className="crm-team-foot">◇ Роли демонстрационные и не ограничивают доступ к данным в этом прототипе.</div></section><div className="crm-notice crm-notice--wide"><span>◇</span><p><b>Важно о защите данных</b><br />Это статический прототип: пароли, пользователи и CRM-записи не отправляются на сервер и не сохраняются после перезагрузки. Для реальной команды потребуется серверная авторизация, база данных и проверка прав доступа.</p></div></>}
        </div>
      </section>

      {notice && <div className="crm-toast" role="status">{notice}<button onClick={() => setNotice("")} aria-label="Закрыть">×</button></div>}
      {modal && <div className="crm-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(""); }}>
        <section className="crm-modal" role="dialog" aria-modal="true" aria-labelledby="crm-modal-title">
          <button className="crm-modal-x" onClick={() => setModal("")} aria-label="Закрыть">×</button>
          <span className="crm-eyebrow">{modal === "contact" ? "КОНТАКТЫ" : modal === "user" ? "КОМАНДА" : "ЗАКАЗЫ"} · ДЕМО</span>
          <h2 id="crm-modal-title">{modal === "contact" ? "Новый контакт" : modal === "user" ? "Добавить участника" : "Создать тестовый заказ"}</h2>
          <p>{modal === "contact" ? "Запись появится только в этом сеансе." : modal === "user" ? "Приглашение не отправляется, запись будет временной." : "Заказ и счет будут демонстрационными. Списание средств отключено."}</p>
          <form className="crm-form" onSubmit={modal === "contact" ? addContact : modal === "user" ? addUser : addOrder}>
            {modal === "order" ? <>
              <label>Покупатель<input name="customer" placeholder="Имя и фамилия" required autoFocus /></label>
              <label>Email<input name="email" type="email" placeholder="name@example.com" required /></label>
              <label>Товар<select name="product" defaultValue={orderProducts[0].id}>{orderProducts.map((product) => <option key={product.id} value={product.id}>{product.brand} · {product.name} — {formatMoney(product.price)}</option>)}</select></label>
              <label>Количество<input name="quantity" type="number" min="1" max="50" defaultValue="1" required /></label>
              <div className="crm-billing-demo-note">Оплата: ожидает · Тестовый счет создастся автоматически.</div>
            </> : modal === "contact" ? <>
              <label>Имя<input name="name" placeholder="Имя и фамилия" required autoFocus /></label>
              <label>Компания<input name="company" placeholder="Название компании" /></label>
              <label>Email<input name="email" type="email" placeholder="name@example.com" required /></label>
              <div className="crm-form-pair"><label>Сумма сделки, ₽<input name="value" type="number" min="0" placeholder="0" /></label><label>Этап<select name="status" defaultValue="Новый"><option>Новый</option><option>В работе</option><option>Переговоры</option><option>Клиент</option></select></label></div>
            </> : <>
              <label>Имя<input name="name" placeholder="Имя и фамилия" required autoFocus /></label>
              <label>Рабочий email<input name="email" type="email" placeholder="name@company.com" required /></label>
              <label>Роль<select name="role" defaultValue="Менеджер"><option>Менеджер</option><option>Наблюдатель</option><option>Администратор</option></select></label>
            </>}
            <div className="crm-modal-actions"><button type="button" className="crm-button crm-button--quiet" onClick={() => setModal("")}>Отмена</button><button type="submit" className="crm-button crm-button--yellow">{modal === "contact" ? "Добавить контакт" : modal === "user" ? "Добавить участника" : "Создать заказ"}</button></div>
          </form>
        </section>
      </div>}
    </main>
  );
}

function ContactTable({ contacts, onStatusChange }) {
  if (!contacts.length) return <div className="crm-empty"><b>Ничего не найдено</b><p>Попробуйте изменить поисковый запрос.</p></div>;
  return <div className="crm-contact-table"><div className="crm-contact-row crm-contact-row--head"><span>КОНТАКТ</span><span>ЭТАП</span><span>СУММА СДЕЛКИ</span><span>ПОСЛЕДНИЙ КОНТАКТ</span><span /></div>{contacts.map((contact, index) => <div className="crm-contact-row" key={contact.id}><div className="crm-contact-person"><Avatar initials={contact.initials} color={contact.color} /><span><b>{contact.name}</b><small>{contact.company}</small></span></div><select className={`crm-status-select crm-status--${contact.status === "Клиент" ? "green" : contact.status === "Переговоры" ? "purple" : contact.status === "В работе" ? "blue" : "yellow"}`} value={contact.status} onChange={(event) => onStatusChange(contact.id, event.target.value)} aria-label={`Этап сделки ${contact.name}`}><option>Новый</option><option>В работе</option><option>Переговоры</option><option>Клиент</option></select><strong className="crm-deal-value">₽ {contact.value.toLocaleString("ru-RU")}</strong><span className="crm-last-seen">{["Сегодня, 10:42", "Сегодня, 09:18", "Вчера, 16:30", "Вчера, 14:05", "12 окт., 11:20"][index % 5]}</span><button className="crm-row-more" aria-label={`Действия для ${contact.name}`}>···</button></div>)}</div>;
}

function OrdersTable({ orders, onOrderStatusChange, onPaymentStatusChange }) {
  if (!orders.length) return <div className="crm-empty"><b>Заказы не найдены</b><p>Создайте тестовый заказ или измените поиск.</p></div>;
  return <div className="crm-orders-table">
    <div className="crm-order-row crm-order-row--head"><span>ЗАКАЗ</span><span>ПОКУПАТЕЛЬ</span><span>ТОВАР</span><span>СУММА</span><span>СТАТУС</span><span>ОПЛАТА</span></div>
    {orders.map((order) => <div className="crm-order-row" key={order.id}>
      <span><b>{order.id}</b><small>{new Date(order.createdAt).toLocaleDateString("ru-RU")}</small></span>
      <span><b>{order.customer}</b><small>{order.email}</small></span>
      <span><b>{order.brand} · {order.product}</b><small>Количество: {order.quantity}</small></span>
      <strong>{formatMoney(order.total)}</strong>
      <select value={order.status} onChange={(event) => onOrderStatusChange(order.id, event.target.value)} aria-label={`Статус заказа ${order.id}`}><option>Новый</option><option>Собирается</option><option>Отправлен</option><option>Доставлен</option><option>Отменен</option></select>
      <select value={order.paymentStatus} onChange={(event) => onPaymentStatusChange(order.id, event.target.value)} aria-label={`Оплата заказа ${order.id}`}><option>Ожидает</option><option>Оплачен</option><option>Возврат</option></select>
    </div>)}
  </div>;
}

function BillingTable({ orders, onPaymentStatusChange }) {
  if (!orders.length) return <div className="crm-empty"><b>Счетов не найдено</b><p>Создайте тестовый заказ, чтобы добавить счет.</p></div>;
  return <div className="crm-billing-table">
    <div className="crm-billing-row crm-billing-row--head"><span>СЧЕТ</span><span>КЛИЕНТ</span><span>ЗАКАЗ</span><span>СУММА</span><span>СТАТУС ОПЛАТЫ</span></div>
    {orders.map((order) => <div className="crm-billing-row" key={order.id}>
      <span><b>INV-{order.id}</b><small>Демо-счет</small></span>
      <span><b>{order.customer}</b><small>{order.email}</small></span>
      <span><b>{order.brand} · {order.product}</b><small>Заказ {order.id}</small></span>
      <strong>{formatMoney(order.total)}</strong>
      <select value={order.paymentStatus} onChange={(event) => onPaymentStatusChange(order.id, event.target.value)} aria-label={`Статус счета INV-${order.id}`}><option>Ожидает</option><option>Оплачен</option><option>Возврат</option></select>
    </div>)}
  </div>;
}

function Activity({ initials, color, name, text, extra, time }) {
  return <div className="crm-activity-item"><Avatar initials={initials} color={color} /><p><b>{name}</b> {text} {extra && <strong>{extra}</strong>}<small>{time}</small></p><i /></div>;
}