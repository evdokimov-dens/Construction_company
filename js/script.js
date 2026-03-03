// Инициализация Fancybox
Fancybox.bind("[data-fancybox]", {});

// Каталог изображений (пути к фото в папке img)
const images = {
  // Готовые дома (массивы фото)
  house1: Array.from({ length: 42 - 37 + 1 }, (_, i) => `img/${37 + i}.jpg`), // 37-42
  house2: Array.from({ length: 49 - 43 + 1 }, (_, i) => `img/${43 + i}.jpg`), // 43-49
  house3: Array.from({ length: 53 - 50 + 1 }, (_, i) => `img/${50 + i}.jpg`), // 50-53
  house4: Array.from({ length: 69 - 54 + 1 }, (_, i) => `img/${54 + i}.jpg`), // 54-69
  house5: Array.from({ length: 76 - 70 + 1 }, (_, i) => `img/${70 + i}.jpg`), // 70-76
  house6: Array.from({ length: 85 - 77 + 1 }, (_, i) => `img/${77 + i}.jpg`), // 77-85
  house7: Array.from({ length: 89 - 86 + 1 }, (_, i) => `img/${86 + i}.jpg`), // 86-89
  house8: Array.from({ length: 96 - 90 + 1 }, (_, i) => `img/${90 + i}.jpg`), // 90-96
  // Другие работы
  brickwork: Array.from({ length: 11 - 1 + 1 }, (_, i) => `img/${1 + i}.jpg`), // 1-11
  metal: Array.from({ length: 16 - 12 + 1 }, (_, i) => `img/${12 + i}.jpg`), // 12-16
  church: Array.from({ length: 25 - 17 + 1 }, (_, i) => `img/${17 + i}.jpg`), // 17-25
  retaining: Array.from({ length: 36 - 26 + 1 }, (_, i) => `img/${26 + i}.jpg`), // 26-36
};

// Функция для открытия галереи Fancybox с массивом изображений
function openGallery(imagesArray) {
  const slides = imagesArray.map((src) => ({ src, type: "image" }));
  Fancybox.show(slides);
}

// Создание карточек готовых домов
const housesGrid = document.getElementById("housesGrid");
if (housesGrid) {
  const houseNames = [
    "Дом в лесном массиве, 150 м²",
    "Коттедж с террасой, 200 м²",
    "Современный дом из газобетона, 180 м²",
    "Дом в скандинавском стиле, 220 м²",
    "Кирпичный особняк, 300 м²",
    "Дом с мансардой, 160 м²",
    "Уютный дом для семьи, 140 м²",
    "Дом с панорамными окнами, 190 м²",
  ];
  for (let i = 1; i <= 8; i++) {
    const houseKey = `house${i}`;
    const firstImage = images[houseKey][0]; // первое фото
    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
            <img src="${firstImage}" alt="Дом ${i}" class="project-card__image" loading="lazy">
            <div class="project-card__content">
                <h3 class="project-card__title">${houseNames[i - 1]}</h3>
                <button class="project-card__btn" data-category="${houseKey}">Смотреть фото →</button>
            </div>
        `;
    housesGrid.appendChild(card);
  }
}

// Создание карточек других работ
const servicesGrid = document.getElementById("servicesGrid");
if (servicesGrid) {
  const services = [
    {
      key: "brickwork",
      title: "Кирпичная кладка",
      desc: "Качественная кладка любой сложности",
      icon: "fa-trowel-bricks",
    },
    { key: "metal", title: "Металлоконструкции", desc: "Сварочные работы, навесы, фермы", icon: "fa-wrench" },
    { key: "church", title: "Реконструкция храма", desc: "Восстановление и реставрация", icon: "fa-church" },
    { key: "retaining", title: "Подпорные стены", desc: "Укрепление грунта, дренаж", icon: "fa-mountain" },
  ];
  services.forEach((service) => {
    const firstImage = images[service.key][0];
    const card = document.createElement("div");
    card.className = "service-card";
    card.innerHTML = `
            <div class="service-card__icon"><i class="fas ${service.icon}"></i></div>
            <h3 class="service-card__title">${service.title}</h3>
            <p class="service-card__desc">${service.desc}</p>
            <button class="service-card__btn" data-category="${service.key}">Показать фото</button>
        `;
    servicesGrid.appendChild(card);
  });
}

// Обработчик кликов на кнопки "Смотреть фото" и "Показать фото"
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-category]");
  if (!btn) return;
  const category = btn.dataset.category;
  const imageArray = images[category];
  if (imageArray && imageArray.length) {
    openGallery(imageArray);
  }
});

// Обработка формы обратной связи (имитация отправки)
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    // Здесь можно собрать данные и отправить через fetch
    // Пока просто покажем уведомление
    alert("Спасибо! Мы свяжемся с вами в ближайшее время.");
    contactForm.reset();
  });
}

// Кнопка "Заказать звонок" в шапке (прокрутка к форме)
document.getElementById("callbackBtn")?.addEventListener("click", () => {
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
});
