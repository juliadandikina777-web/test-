// Перед запуском замените данные мастера, подарки и chat.url.
// Для другой акции задайте новый campaignId, чтобы начать новую выдачу.
window.giftSettings = {
  demo: true, // После утверждения подарков поставьте false.
  campaignId: 'yulia-tula-gifts-v2',
  masterName: 'Юлия Дандыкина',
  city: 'Тула',
  service: 'Перманентный макияж',
  title: 'Твой подарок от Юлии',
  intro: 'Покрути колесо и узнай, какой подарок тебя ждёт',
  colors: {
    milk: '#FBF8F3',
    wine: '#4A1F24',
    powder: '#E8C9C8',
    rose: '#D6A9AB',
    gold: '#B88B54',
    wheelLight: '#F6E5DD',
    wheelWine: '#71363E',
  },
  chat: {
    url: 'https://max.ru/u/f9LHodD0cOLJwHmR_cozvjZLi6VDEMG_4ws6fKE7RKZwVWhfLREmXUvzzl8', // Вставьте полную HTTPS-ссылку на ваш чат.
    messageParam: '', // Например, 'text', если ваша ссылка поддерживает этот параметр.
    message: 'Юля, привет! Мне выпал подарок “[подарок]”. Как его забрать и записаться?',
  },
  sectors: [
    { id: 'brows', label: 'Брови', icon: 'brows', title: 'Перманентный макияж бровей со скидкой 20%', terms: 'Скидка 20% при записи на перманентный макияж бровей.' },
    { id: 'lips', label: 'Губы', icon: 'lips', title: 'Перманентный макияж губ со скидкой 20%', terms: 'Скидка 20% при записи на перманентный макияж губ.' },
    { id: 'eyelids', label: 'Веки', icon: 'brows', title: 'Перманентный макияж век со скидкой 20%', terms: 'Скидка 20% при записи на перманентный макияж век.' },
    { id: 'carbon-peel', label: 'Пилинг', icon: 'spark', title: 'Карбоновый пилинг', terms: 'В подарок к основной процедуре.' },
    { id: 'microneedling', label: 'Микронидлинг', icon: 'care', title: 'Микронидлинг', terms: 'В подарок к основной процедуре.' },
    { id: 'facial-cleansing', label: 'Чистка лица', icon: 'care', title: 'Ультразвуковая чистка лица', terms: 'В подарок к основной процедуре.' },
    { id: 'surprise', label: 'Сюрприз', icon: 'spark', title: 'Секретный подарок', terms: 'К визиту. Условия уточняются.' },
  ],
};
