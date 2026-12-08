# Виджеты Amigo для сайтов

Ежедневные награды и отзывы из настроек Amigo можно встроить в обычную HTML-страницу. Виджеты загружаются с digitalamigo.pro. Примеры работают без сборки.

[Открыть галерею с работающими примерами](https://steev193.github.io/amigo-widgets/)

## Ежедневные награды

Посетитель видит награды на семь дней, забирает доступную и получает таймер до следующей. Попробуйте кнопку в общей песочнице. Значения ниже предназначены для публичного демо.

[Попробовать песочницу](https://steev193.github.io/amigo-widgets/examples/daily-rewards.html) · [Полный HTML](examples/daily-rewards.html)

<img src="assets/daily-rewards.png" width="420" alt="Виджет Daily Rewards до получения первой тестовой награды">

```html
<script src="https://digitalamigo.pro/widgets/daily-rewards-widget.js" defer></script>
<amigo-daily-rewards
  data-site-id="demo-daily-rewards"
  data-public-key="amigo_daily_rewards_demo_key"
  data-locale="ru"
  data-industry="gaming"
  data-api-base="https://digitalamigo.pro"
></amigo-daily-rewards>
```

Для своей установки войдите в Amigo по email или через Telegram. Откройте «Установка», создайте виджет и укажите адрес сайта в разрешённых источниках. Скопируйте выданный HTML или замените в примере `data-site-id` и `data-public-key`. Вставьте элемент туда, где должна появиться карточка. [Настроить ежедневные награды](https://digitalamigo.pro/app/#setup)

## Отзывы

Виджет показывает одобренные отзывы выбранного сайта, оценки и даты. В интерактивном примере работает официальный компонент Amigo. Его данные вымышлены и находятся в [файле демо](demo/review-fixture.js).

[Открыть демонстрацию](https://steev193.github.io/amigo-widgets/demo/reviews.html) · [Полный HTML для клиента](examples/reviews.html)

<img src="assets/reviews.png" width="540" alt="Оценка продукта и две карточки из демонстрационного списка отзывов">

```html
<script src="https://digitalamigo.pro/widgets/reviews-widget.js" defer></script>
<amigo-reviews-widget
  data-site-id="YOUR_REVIEW_SITE_ID"
  data-public-key="YOUR_REVIEW_PUBLIC_KEY"
  data-locale="ru"
  data-product-name="Мой продукт"
  data-api-base="https://digitalamigo.pro"
></amigo-reviews-widget>
```

В настройках Amigo откройте «Виджет отзывов (встраивание)», создайте ключи и вставьте выданные **Site ID** и **публичный ключ** в HTML. Для английского интерфейса укажите `data-locale="en"`. После публикации откройте страницу на разрешённом домене. [Настроить виджет отзывов](https://digitalamigo.pro/app/#settings)

## Локальный просмотр

Из каталога репозитория запустите статический сервер и откройте http://127.0.0.1:8000/. Для загрузки компонентов требуется интернет.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Голосовой ввод с Grok

У Amigo также есть отдельный микрофон для сайтов. Он передаёт запись серверу сайта, распознаёт её с помощью xAI и возвращает текст в черновик. Доступны видео и пример для запуска со своим серверным ключом. [Демо Grok Voice](https://digitalamigo.pro/grok/#embed) · [Скачать пример с сервером](https://digitalamigo.pro/grok/amigo-voice-widget.zip)
