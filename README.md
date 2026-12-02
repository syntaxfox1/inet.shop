# NORTH

Интернет-магазин одежды и аксессуаров с демонстрационной CRM для продаж, тестовых заказов, счетов, контактов и команды.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000/todo-next-player/](http://localhost:3000/todo-next-player/) in your browser.

## Магазин и CRM

Магазин открывается на главной странице. CRM доступна по адресу `/todo-next-player/crm/` и связана с магазином через ссылки в интерфейсе.

В CRM доступны диаграммы продаж, создание тестовых заказов и демо-биллинг со счетами и статусами оплаты. Никаких платежей или списаний система не выполняет.

Это статический прототип: корзина, оформление заказа, регистрация и изменения в CRM не сохраняются и не отправляются на сервер. Не вводите реальные пароли или данные клиентов. Для настоящей авторизации, обработки заказов, биллинга и защиты данных необходимы сервер, база данных и платёжный провайдер.

## Фотографии товаров

Фотографии загружаются с Wikimedia Commons; ссылки на источники и авторство указаны на карточках товаров. Лицензии:

- Nike Air Force 1 — Xanor, CC0: [источник](https://commons.wikimedia.org/wiki/File:Air_Force_1.JPG).
- adidas Samba — Pangalau, CC BY-SA 4.0: [источник](https://commons.wikimedia.org/wiki/File:Adidas_Samba.jpg).
- Balenciaga hoodie photo — YoussefTahoun, CC0: [источник](https://commons.wikimedia.org/wiki/File:Hoodie_m7agar.jpg).
- New Balance 2002R — LeDroider, CC0: [источник](https://commons.wikimedia.org/wiki/File:New_Balance_2002R.jpg).
- Gucci Bamboo Bag — Sailko, CC BY 3.0: [источник](https://commons.wikimedia.org/wiki/File:Gucci,_bamboo_bag,_1960-65_ca._(firenze,_archivio_storico_gucci).jpg).
- Louis Vuitton bag — Sandra Cohen-Rose и Colin Rose, CC BY-SA 2.0: [источник](https://commons.wikimedia.org/wiki/File:Louis_Vuitton_Bag_(2523153428).jpg).
- Chanel bag — Sandra Cohen-Rose и Colin Rose, CC BY 2.0: [источник](https://commons.wikimedia.org/wiki/File:Chanel_Bag_(1099059431).jpg).

## Deployment

Исходный код опубликован в [syntaxfox1/inet.shop](https://github.com/syntaxfox1/inet.shop)
Демо-сайт продолжает работать по адресу [syntaxfox1.github.io/todo-next-player](https://syntaxfox1.github.io/todo-next-player/); автоматический GitHub Pages для `inet.shop` не настроен
