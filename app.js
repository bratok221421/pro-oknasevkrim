'use strict';

const icons = {
  pin: '<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  phone: '<path d="M5 3h4l2 5-3 2c1 3 3 5 6 6l2-3 5 2v4c0 1-1 2-2 2C10 21 3 14 3 5c0-1 1-2 2-2Z"/>',
  vk: '<path d="M2 7h3c.4 4 2.4 7 4.3 7.5V7h3v4c2.4-.2 4.1-2.6 4.7-4h3c-.5 2-2 4.3-3.8 5.5 2.1 1 3.8 3.1 4.8 4.5h-3.2c-.9-1.6-2.9-3-5.5-3v3h-1C6 17 2.6 13 2 7Z"/>',
  send: '<path d="m3 11 18-7-4 16-5-5-3 3v-6l8-5-8 7Z"/>',
  whatsapp: '<path d="M4.6 17.5 3 21l4-1.2A9 9 0 1 0 4.6 17.5Z"/><path d="M9 8c0 4 3 7 7 7l1-2-3-1-1 1-2-2 1-1-1-3Z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-12 5h2m3 0h2"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  calculator: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8m-8 4h1m6 0h1m-8 3h1m6 0h1m-8 3h1m6 0h1"/>',
  window: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="M12 3v18M3 12h18"/>',
  percent: '<circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/><path d="M6 18 18 6"/>',
  shield: '<path d="M12 22c5-2 8-5.5 8-10V5l-8-3-8 3v7c0 4.5 3 8 8 10Z"/><path d="m8 12 3 3 5-6"/>',
  ruler: '<path d="m3 16 13-13 5 5L8 21Zm9-8 2 2m-5 1 2 2m-5 1 2 2"/>',
  door: '<path d="M5 21h14M7 21V4h10v17m-3-8h.1"/>',
  house: '<path d="m3 11 9-8 9 8m-3-2v12H6V9m4 12v-6h4v6"/>',
  layers: '<path d="m3 8 9-5 9 5-9 5-9-5Zm0 4 9 5 9-5M3 16l9 5 9-5"/>',
  truck: '<path d="M2 5h12v12H2Zm12 5h4l4 4v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',
  chat: '<path d="M5 17 3 21l5-1h9a4 4 0 0 0 4-4V7a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v7c0 1 .8 2.5 2 3Z"/><path d="M8 10h8m-8 4h5"/>',
  x: '<path d="m6 6 12 12M18 6 6 18"/>'
};

function addIcons(container = document) {
  container.querySelectorAll('[data-icon]:empty').forEach(element => {
    element.setAttribute('aria-hidden', 'true');
    element.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + icons[element.dataset.icon] + '</svg>';
  });
}

const categories = [
  ['Пластиковые окна REHAU', 'от 9 900 ₽', 'pvc', 'Подберём профиль REHAU 60, 70 или 80 мм, стеклопакет и фурнитуру для ваших проёмов.'],
  ['Алюминиевые окна и порталы', 'от 14 500 ₽', 'aluminium', 'Алюминиевые окна и раздвижные порталы для больших проёмов и выхода на террасу.'],
  ['Входные двери', 'от 18 000 ₽', 'entry', 'Входные двери в квартиру и модели с терморазрывом для частных домов.'],
  ['Межкомнатные двери', 'от 7 500 ₽', 'interior', 'Подберём полотно, коробку, наличники и фурнитуру под ваш интерьер.'],
  ['Остекление коттеджей и террас', 'Расчёт по проекту', 'house', 'Проектируем и устанавливаем панорамное остекление с учётом размеров проёмов.'],
  ['Балконы и лоджии под ключ', 'Расчёт по размерам', 'balcony', 'Подберём тёплое ПВХ или холодное алюминиевое остекление для балкона или лоджии.'],
  ['Комплектующие и фурнитура', 'По запросу', '', 'Подоконники, отливы, москитные сетки, ручки и другие комплектующие под размеры ваших окон.']
];

const works = [
  ['Остекление частного дома', 'Феодосия', 'house', 'Окна REHAU Grazio 70 мм и остекление террасы. Ориентир для подобного проекта — 12–18 рабочих дней.'],
  ['Панорамные окна в гостиной', 'Севастополь', 'hero', 'Панорамное остекление с алюминиевым профилем. Ориентир для подобного проекта — 15–22 рабочих дня.'],
  ['Входная дверь с терморазрывом', 'Крым', 'entry', 'Стальная дверь с терморазрывом. Ориентир для установки готового изделия — 1 рабочий день.']
];

const models = [
  { title: 'REHAU Blitz', type: 'windows', image: 'pvc', specs: '60 мм · 3 камеры · 0,70 м²·°C/Вт', tag: 'Хит', price: 9900, old: 11500 },
  { title: 'REHAU Grazio', type: 'windows', image: 'pvc', specs: '70 мм · 5 камер · 0,85 м²·°C/Вт', tag: 'Акция', price: 12900, old: 14900 },
  { title: 'REHAU Delight', type: 'windows', image: 'pvc', specs: '70 мм · 5 камер · 0,80 м²·°C/Вт', tag: 'В наличии', price: 14900, old: 16900 },
  { title: 'REHAU Intelio', type: 'windows', image: 'pvc', specs: '80 мм · 6 камер · 0,98 м²·°C/Вт', tag: 'Хит', price: 18900, old: 21500 },
  { title: 'Дверь с терморазрывом', type: 'doors', image: 'entry', specs: 'Сталь · терморазрыв · для частного дома', tag: 'Акция', price: 18000, old: 20900 },
  { title: 'Межкомнатная дверь', type: 'doors', image: 'interior', specs: 'Отделка под дерево · фурнитура на выбор', tag: 'В наличии', price: 7500, old: 8900 }
];

const cities = ['Севастополь', 'Симферополь', 'Ялта', 'Феодосия', 'Керчь', 'Евпатория', 'Алушта', 'Бахчисарай', 'Другой населённый пункт'];
const channels = {
  vk: { name: 'ВКонтакте', url: 'https://vk.me/okna.reh.crimea' },
  telegram: { name: 'Telegram', url: 'https://t.me/+79787889450' },
  whatsapp: { name: 'WhatsApp', url: 'https://wa.me/79787889450' },
  phone: { name: 'Звонок', url: 'https://wa.me/79787889450' }
};

const byId = id => document.getElementById(id);
const rubles = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 });
const formatPrice = price => rubles.format(price);
const cityOptions = cities.map(city => '<option>' + city + '</option>').join('');
document.querySelectorAll('.cities').forEach(select => { select.innerHTML = cityOptions; });

function tile(item, index, isWork = false) {
  const [title, subtitle, image] = item;
  const attribute = isWork ? 'data-work' : 'data-category';
  return '<button class="category-card" type="button" ' + attribute + '="' + index + '">' +
    '<img src="assets/' + image + '.webp" alt="" width="500" height="500" loading="lazy">' +
    '<span class="category-body"><span><b>' + title + '</b><small>' + subtitle + '</small></span><i data-icon="arrow"></i></span></button>';
}

byId('categories').innerHTML = categories.slice(0, 6).map((item, index) => tile(item, index)).join('');
byId('work-grid').innerHTML = works.map((item, index) => tile(item, index, true)).join('');
byId('year').textContent = new Date().getFullYear();

const tabs = [...document.querySelectorAll('[role=tab]')];
const modelGrid = byId('model-grid');

function showModels(tab) {
  tabs.forEach(button => {
    const active = button === tab;
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });
  modelGrid.setAttribute('aria-labelledby', tab.id);
  modelGrid.innerHTML = models.map((model, index) => {
    if (tab.dataset.filter !== 'all' && tab.dataset.filter !== model.type) return '';
    const badgeClass = model.tag === 'В наличии' ? 'badge stock' : 'badge';
    return '<article class="model-card">' +
      '<div class="model-media"><img src="assets/' + model.image + '.webp" alt="" width="500" height="500" loading="lazy">' +
      '<span class="' + badgeClass + '">' + model.tag + '</span></div>' +
      '<div class="model-body"><h3>' + model.title + '</h3><p>' + model.specs + '</p>' +
      '<div class="model-price"><b>от ' + formatPrice(model.price) + '</b><del>' + formatPrice(model.old) + '</del></div>' +
      '<button class="text-btn" type="button" data-model="' + index + '">Подробнее <i data-icon="arrow"></i></button></div></article>';
  }).join('');
  addIcons(modelGrid);
}

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => showModels(tab));
  tab.addEventListener('keydown', event => {
    const positions = { ArrowRight: (index + 1) % tabs.length, ArrowLeft: (index + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 };
    if (!(event.key in positions)) return;
    event.preventDefault();
    const next = tabs[positions[event.key]];
    showModels(next);
    next.focus();
  });
});
showModels(tabs[0]);

const finishes = [
  ['Белый классический', '#f5f5ee'], ['Антрацит', '#383e43'], ['Золотой дуб', '#aa7841'],
  ['Тёмный дуб', '#69503e'], ['Шоколад', '#51362e']
];
const wallColors = [
  ['Тёплый бежевый', '#e9dfd0'], ['Молочный', '#f1eee8'], ['Светло-серый', '#c4cbd0'],
  ['Шалфей', '#a8b5a2'], ['Пыльно-голубой', '#aebfce']
];
const scene = byId('scene');
const shape = byId('shape');
const config = { profile: finishes[0][0], wall: wallColors[0][0] };

function updateScene() {
  const shapeName = shape.selectedOptions[0].textContent;
  scene.dataset.shape = shape.value;
  byId('scene-label').textContent = shapeName;
  scene.setAttribute('aria-label', shapeName + ', профиль «' + config.profile + '», стены «' + config.wall + '»');
}

function makeSwatches(id, scale, property, key, labelId) {
  const group = byId(id);
  scale.forEach(([name, value], index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'swatch';
    button.style.setProperty('--swatch', value);
    button.title = name;
    button.setAttribute('aria-label', name);
    button.setAttribute('aria-pressed', String(index === 0));
    button.addEventListener('click', () => {
      group.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
      scene.style.setProperty(property, value);
      config[key] = name;
      byId(labelId).textContent = name;
      updateScene();
    });
    group.append(button);
  });
  byId(labelId).textContent = scale[0][0];
}

makeSwatches('profiles', finishes, '--frame', 'profile', 'profile-name');
makeSwatches('walls', wallColors, '--wall', 'wall', 'wall-name');
shape.addEventListener('change', updateScene);
updateScene();

const products = [
  { label: 'Окно', base: 9900, areaRate: 5400, width: [60, 240, 140], height: [60, 240, 140] },
  { label: 'Дверь', base: 18000, areaRate: 9600, width: [75, 160, 90], height: [180, 260, 205] },
  { label: 'Балкон', base: 14500, areaRate: 6400, width: [120, 650, 300], height: [90, 260, 150] }
];
const calcForm = byId('calc-form');
const width = byId('width');
const height = byId('height');
const calcProfile = byId('calc-profile');
const calcCity = byId('calc-city');
let product = products[0];

function setupRange(input, limits) {
  const [min, max, initial] = limits;
  input.min = min;
  input.max = max;
  input.value = initial;
  byId(input.id + '-scale').innerHTML = '<span>' + min + ' см</span><span>' + max + ' см</span>';
}

function updateEstimate() {
  const area = (Number(width.value) * Number(height.value)) / 10000;
  const profileMultiplier = [1, 1.24, 1.48][calcProfile.selectedIndex];
  const basePrice = Math.max(product.base, product.areaRate * area) * profileMultiplier;
  const low = Math.round(basePrice / 100) * 100;
  const high = Math.round(basePrice * 1.17 / 100) * 100;
  byId('width-value').textContent = width.value + ' см';
  byId('height-value').textContent = height.value + ' см';
  byId('estimate').textContent = formatPrice(low) + ' – ' + formatPrice(high);
}

function chooseProduct() {
  product = products[Number(calcForm.elements.product.value)];
  setupRange(width, product.width);
  setupRange(height, product.height);
  updateEstimate();
}

byId('calc-types').addEventListener('change', chooseProduct);
[width, height, calcProfile].forEach(input => input.addEventListener('input', updateEstimate));
chooseProduct();

const detail = byId('detail-dialog');
const lead = byId('lead-dialog');
const leadForm = byId('lead-form');
const detailContent = byId('detail-content');
const leadResult = byId('lead-result');
const requestText = byId('request-text');
const sendRequest = byId('send-request');
let leadContext = '';
let booking = false;
let detailTopic = '';
let detailOpener = null;
let leadOpener = null;

function openDetail(title, subtitle, image, description) {
  detailTopic = title;
  const active = document.activeElement;
  detailOpener = nav.contains(active) ? (menu.getClientRects().length ? menu : catalogMenu.querySelector('summary')) : active;
  detailContent.innerHTML = '<h2 id="detail-title">' + title + '</h2>' +
    (image ? '<img src="assets/' + image + '.webp" alt="">' : '') +
    '<b>' + subtitle + '</b><p>' + description + '</p>' +
    '<button class="btn red" type="button" data-detail-request>Заказать расчёт <i data-icon="arrow"></i></button>';
  addIcons(detailContent);
  detail.showModal();
}

function localDate(date = new Date()) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return date.getFullYear() + '-' + month + '-' + day;
}

function openLead(options = {}) {
  const { context = '', appointment = false, city = cities[0], opener = document.activeElement } = options;
  booking = appointment;
  leadContext = context;
  leadOpener = opener;
  leadForm.reset();
  leadForm.hidden = false;
  leadResult.hidden = true;
  byId('copy-status').textContent = '';
  byId('booking-fields').hidden = !booking;
  leadForm.elements.date.disabled = leadForm.elements.time.disabled = leadForm.elements.city.disabled = !booking;
  leadForm.elements.date.min = localDate();
  leadForm.elements.city.value = city;
  leadForm.elements.phone.setCustomValidity('');
  byId('lead-title').textContent = booking ? 'Запись на бесплатный замер' : 'Заявка на расчёт';
  byId('lead-desc').textContent = booking
    ? 'Укажите удобные дату и время. Менеджер подтвердит время выезда.'
    : 'Оставьте контакт и передайте параметры менеджеру в мессенджере.';
  const contextElement = byId('lead-context');
  contextElement.hidden = !context;
  contextElement.textContent = context;
  lead.showModal();
}

leadForm.elements.phone.addEventListener('input', event => event.currentTarget.setCustomValidity(''));
leadForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(leadForm);
  const phone = data.get('phone').trim();
  if (!/^\+?[\d\s()-]+$/.test(phone) || !/^(?:[78]\d{10}|\d{10})$/.test(phone.replace(/\D/g, ''))) {
    leadForm.elements.phone.setCustomValidity('Введите российский номер из 10 или 11 цифр.');
    leadForm.elements.phone.reportValidity();
    return;
  }
  const channel = data.get('channel');
  const info = booking ? 'Город: ' + data.get('city') + '\nЖелаемый выезд: ' + data.get('date').split('-').reverse().join('.') + ', ' + data.get('time') : '';
  const message = [
    booking ? 'Здравствуйте! Хочу записаться на бесплатный замер.' : 'Здравствуйте! Хочу заказать расчёт.',
    leadContext,
    info,
    'Телефон: ' + phone,
    'Предпочтительный способ связи: ' + channels[channel].name
  ].filter(Boolean).join('\n');
  requestText.value = message;
  const supportsPrefill = channel === 'phone' || channel === 'whatsapp' || channel === 'telegram';
  sendRequest.href = channels[channel].url + (supportsPrefill ? '?text=' + encodeURIComponent(message) : '');
  sendRequest.textContent = channel === 'phone' ? 'Запросить звонок в WhatsApp' : 'Открыть ' + channels[channel].name;
  byId('copy-status').textContent = supportsPrefill
    ? 'Проверьте текст и отправьте его в чате с менеджером.'
    : 'Скопируйте текст и вставьте его в чат с менеджером.';
  leadForm.hidden = true;
  leadResult.hidden = false;
  sendRequest.focus();
});

byId('copy-request').addEventListener('click', async () => {
  const status = byId('copy-status');
  try {
    await navigator.clipboard.writeText(requestText.value);
    status.textContent = 'Текст скопирован.';
  } catch {
    requestText.focus();
    requestText.select();
    const copied = document.execCommand('copy');
    status.textContent = copied ? 'Текст скопирован.' : 'Текст выделен. Скопируйте его с клавиатуры.';
  }
});

byId('edit-request').addEventListener('click', () => {
  leadResult.hidden = true;
  leadForm.hidden = false;
  leadForm.elements.phone.focus();
});

byId('send-config').addEventListener('click', () => {
  openLead({ context: shape.selectedOptions[0].textContent + '\nПрофиль: ' + config.profile + '\nСтены: ' + config.wall });
});

byId('calc-book').addEventListener('click', () => {
  const params = product.label + ', ' + width.value + ' × ' + height.value + ' см\n' +
    calcProfile.value + '\nПредварительно: ' + byId('estimate').textContent;
  openLead({ appointment: true, context: params, city: calcCity.value });
});

const nav = byId('primary-nav');
const menu = document.querySelector('.menu-button');
const catalogMenu = document.querySelector('.catalog-menu');

function closeNav() {
  catalogMenu.open = false;
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Открыть меню');
}

menu.addEventListener('click', () => {
  if (nav.classList.contains('open')) {
    closeNav();
    return;
  }
  nav.classList.add('open');
  menu.setAttribute('aria-expanded', 'true');
  menu.setAttribute('aria-label', 'Закрыть меню');
});

const chat = byId('chat');
const chatPanel = byId('chat-panel');
const chatToggle = chat.querySelector('button');
function toggleChat(open) {
  chatPanel.hidden = !open;
  chatToggle.setAttribute('aria-expanded', String(open));
  chatToggle.setAttribute('aria-label', open ? 'Закрыть онлайн-консультант' : 'Открыть онлайн-консультант');
  chatToggle.querySelector('[data-icon]').replaceChildren();
  chatToggle.querySelector('[data-icon]').dataset.icon = open ? 'x' : 'chat';
  addIcons(chat);
}
chatToggle.addEventListener('click', () => toggleChat(chatPanel.hidden));

document.addEventListener('click', event => {
  const trigger = event.target.closest('button, a');
  if (trigger?.matches('[data-category]')) openDetail(...categories[Number(trigger.dataset.category)]);
  if (trigger?.matches('[data-work]')) openDetail(...works[Number(trigger.dataset.work)]);
  if (trigger?.matches('[data-model]')) {
    const model = models[Number(trigger.dataset.model)];
    const description = model.type === 'windows'
      ? model.specs + '. Теплоизоляция указана для профиля. Комплектацию и итоговую стоимость уточнит менеджер.'
      : model.specs + '. Размер и комплектацию подберём под ваш проём.';
    openDetail(model.title, 'от ' + formatPrice(model.price) + ' · ориентир', model.image, description);
  }
  if (trigger?.matches('[data-detail-request]')) {
    detail.close();
    openLead({ context: detailTopic, opener: detailOpener });
  }
  if (trigger?.matches('[data-book]')) openLead({ appointment: true });
  if (trigger?.matches('[data-request]')) openLead({ context: trigger.dataset.request });
  if (trigger?.matches('[data-close]')) trigger.closest('dialog').close();
  if (nav.contains(trigger) || (!nav.contains(event.target) && !menu.contains(event.target))) closeNav();
  if (!event.composedPath().includes(chat) && !chatPanel.hidden) toggleChat(false);
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || detail.open || lead.open) return;
  if (!chatPanel.hidden) {
    toggleChat(false);
    chatToggle.focus();
  } else if (catalogMenu.open || nav.classList.contains('open')) {
    const target = nav.classList.contains('open') ? menu : catalogMenu.querySelector('summary');
    closeNav();
    target.focus();
  }
});

[detail, lead].forEach(dialog => dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
}));

lead.addEventListener('close', () => {
  if (leadOpener?.getClientRects().length) leadOpener.focus();
});
detail.addEventListener('close', () => {
  if (!lead.open && detailOpener?.getClientRects().length) detailOpener.focus();
});

addIcons();

