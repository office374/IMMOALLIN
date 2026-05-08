const defaultVideoPoster = "assets/instagram/video-poster.svg";

const activityVideos = [
  { src: "assets/instagram/activity/18111637684621853.mp4", month: "12.2025" },
  { src: "assets/instagram/activity/17878871265449182.mp4", month: "12.2025" },
  { src: "assets/instagram/activity/18090416791799805.mp4", month: "12.2025" },
  { src: "assets/instagram/activity/18093273070760678.mp4", month: "01.2026" },
  { src: "assets/instagram/activity/17983434686782211.mp4", month: "01.2026" },
  { src: "assets/instagram/activity/18114064690611171.mp4", month: "01.2026" },
  { src: "assets/instagram/activity/18519609340066921.mp4", month: "01.2026" },
  { src: "assets/instagram/activity/18052612253407484.mp4", month: "01.2026" },
  { src: "assets/instagram/activity/18070169669575559.mp4", month: "01.2026" },
  { src: "assets/instagram/activity/18078929672583115.mp4", month: "01.2026" },
  { src: "assets/instagram/activity/18324345811218574.mp4", month: "01.2026" },
  { src: "assets/instagram/activity/17883921948333631.mp4", month: "01.2026" },
  { src: "assets/instagram/activity/18555390160065324.mp4", month: "01.2026" },
  { src: "assets/instagram/activity/18390014206145066.mp4", month: "01.2026" },
  { src: "assets/instagram/activity/18109167064692173.mp4", month: "03.2026" },
  { src: "assets/instagram/activity/18076500218134031.mp4", month: "03.2026" },
  { src: "assets/instagram/activity/17992230878937126.mp4", month: "03.2026" },
  { src: "assets/instagram/activity/17957203983078403.mp4", month: "03.2026" },
  { src: "assets/instagram/activity/18123016387593251.mp4", month: "03.2026" },
  { src: "assets/instagram/activity/18348561001239078.mp4", month: "03.2026" },
  { src: "assets/instagram/activity/18541203754068262.mp4", month: "03.2026" },
  { src: "assets/instagram/activity/18078084437527873.mp4", month: "03.2026" },
  { src: "assets/instagram/activity/18136696771505464.mp4", month: "03.2026" },
  { src: "assets/instagram/activity/17947648586993030.mp4", month: "03.2026" },
  { src: "assets/instagram/activity/18101977069783106.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/17963636511076643.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/18089429921351625.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/18098137988114525.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/18082633103615454.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/17938066410207755.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/18095685206329665.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/18099218558048202.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/18120432064733562.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/17886680721473346.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/17857005606690473.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/17925148812292822.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/18095028397937856.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/18163262524428285.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/18011600117693322.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/18120059827654332.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/17971631145045102.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/17998331738940112.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/18149563090462740.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/17915701884164506.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/18579451675049053.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/17889481473352067.mp4", month: "04.2026" },
  { src: "assets/instagram/activity/17881053630554969.mp4", month: "04.2026" },
];

const aboutVideos = [
  "assets/instagram/activity/18519609340066921.mp4",
  "assets/instagram/activity/17878871265449182.mp4",
  "assets/instagram/activity/18090416791799805.mp4",
  "assets/instagram/activity/18052612253407484.mp4",
  "assets/instagram/activity/18070169669575559.mp4",
  "assets/instagram/activity/18078929672583115.mp4",
  "assets/instagram/activity/18555390160065324.mp4",
];

const content = {
  ru: {
    title: "Immo ALL IN | Недвижимость в Австрии с сопровождением полного цикла",
    brandLocation: "Вена · Австрия",
    brandLocationComma: "Вена, Австрия",
    heroImageAlt: "Панорама Вены",
    processImageAlt: "Основательница Immo ALL IN",
    ownersImageAlt: "Квартира в Вене",
    founderImageAlt: "Основательница Immo ALL IN",
    contactImageAlt: "Материал из профиля Immo ALL IN",
    navAria: "Главная навигация",
    languageSwitchAria: "Выбор языка",
    instagramAria: "Написать Immo ALL IN в Instagram",
    goalAria: "Цель",
    footerLegalAria: "Юридические ссылки",
    honeypotLabel: "Факс",
    navProperties: "Объекты",
    navBuying: "Покупка",
    navCalculator: "Расходы",
    navOwners: "Собственникам",
    heroEyebrow: "Закрытый список покупателей · Вена · Австрия",
    heroTitle: "Покупка недвижимости в Австрии без хаоса и непонятных шагов",
    heroSubtitle:
      "Immo ALL IN помогает пройти путь от идеи и подбора объекта до просмотра, расчета расходов, проверки следующих шагов и сопровождения сделки в Австрии.",
    heroPrimary: "Получить ранний доступ к объектам",
    heroSecondary: "Смотреть актуальные объекты",
    heroFormLabel: "Закрытый список покупателей Immo ALL IN",
    heroFormTitle: "Ранний доступ и расчет расходов",
    heroMicrocopy: "Зарегистрированные клиенты получают новые объекты и закрытые предложения раньше широкой публикации.",
    profileBioLabel: "Профиль Immo ALL IN",
    profileBio: "Недвижимость в Австрии: покупка, аренда, инвестиции, продажа и сопровождение полного цикла.",
    profileCta: "Написать в профиль",
    fieldFirstName: "Имя",
    fieldLastName: "Фамилия",
    fieldEmail: "Электронная почта",
    fieldPhone: "Телефон",
    fieldBudget: "Бюджет",
    fieldLanguage: "Язык",
    fieldLookingFor: "Что ищете",
    budgetOption1: "250 000-400 000 €",
    budgetOption2: "400 000-650 000 €",
    budgetOption3: "650 000-1 000 000 €",
    budgetOption4: "от 1 000 000 €",
    goalBuy: "Купить",
    goalInvest: "Инвестировать",
    goalRent: "Арендовать",
    goalSell: "Продать",
    consentProcessing: "Согласен на обработку заявки.",
    consentNewsletter: "Хочу получать подборки объектов и уведомления о закрытых предложениях.",
    formSubmit: "Получить ранний доступ",
    scenarioKicker: "Быстрый выбор",
    scenarioTitle: "Что вы хотите сделать?",
    privateKicker: "Закрытый список покупателей",
    privateTitle: "Сильные объекты часто уходят до широкой публикации",
    privateCopy:
      "Зарегистрируйтесь, чтобы раньше получать подходящие предложения, понимать полную стоимость покупки и быстрее принимать спокойное решение.",
    activityKicker: "Активность команды",
    activityTitle: "Жизнь и работа Immo ALL IN",
    activityCopy:
      "Видео из Instagram-архива показывают встречи, объекты, события, поездки и рабочие моменты команды. Листайте вправо и запускайте ролики прямо на странице.",
    activityCardLabel: "Видео",
    aboutVideoLabel: "Видео",
    aboutVideoCaption: "Из архива Immo ALL IN",
    benefitsKicker: "Сопровождение полного цикла",
    benefitsTitle: "Одна команда для поиска, сделки и следующих шагов",
    propertiesKicker: "Объекты и направления",
    propertiesTitle: "Актуальные предложения из материалов Immo ALL IN",
    propertiesCta: "Запросить подборку",
    processKicker: "Покупка в Австрии простыми словами",
    processTitle: "Как проходит покупка недвижимости в Австрии",
    processNote:
      "Информация носит общий характер и не заменяет консультацию нотариуса, юриста, налогового консультанта или банка.",
    calculatorKicker: "Калькулятор расходов",
    calculatorTitle: "Сколько реально стоит покупка объекта?",
    calculatorCopy:
      "Быстрый ориентир по бюджету покупки: цена объекта плюс типичные налоги, сборы и расходы на сделку.",
    calcPrice: "Цена объекта",
    calcObjectType: "Тип объекта",
    calcBroker: "Есть посредническая комиссия",
    calcMortgage: "Нужна ипотека",
    calcLoan: "Сумма ипотеки",
    calcLanguage: "Язык консультации",
    typeApartment: "Квартира",
    typeHouse: "Дом",
    typeCommercial: "Коммерческий объект",
    typeInvestment: "Инвестиционный объект",
    buyersKicker: "Для иностранных покупателей",
    buyersTitle: "Покупаете недвижимость как иностранный покупатель?",
    buyersCopy:
      "Покупка недвижимости в Австрии может зависеть от гражданства, статуса проживания и федеральной земли. Это лучше проверить до предложения о покупке.",
    investmentKicker: "Инвестиционный взгляд",
    investmentTitle: "Недвижимость должна быть не только красивой, но и понятной как актив",
    investmentCopy:
      "Команда помогает смотреть на объект через цену входа, возможную аренду, ликвидность района, расходы, риски ремонта и сценарий удержания.",
    ownersKicker: "Для собственников",
    ownersTitle: "Хотите продать или сдать объект?",
    ownersCopy:
      "Immo ALL IN помогает представить объект нужной аудитории: покупателям, арендаторам, инвесторам, иностранным клиентам и местному рынку.",
    ownerPropertyType: "Тип объекта",
    ownerDistrict: "Адрес или район",
    ownerArea: "Площадь",
    ownerGoal: "Цель",
    ownerSell: "Продать",
    ownerRentOut: "Сдать",
    ownerValuation: "Оценить",
    ownerPhotos: "Фотографии",
    ownerComment: "Комментарий",
    ownerSubmit: "Получить первичную оценку объекта",
    socialKicker: "Материалы из профиля",
    socialTitle: "Как Immo ALL IN объясняет рынок и показывает работу команды",
    aboutKicker: "Об Immo ALL IN",
    aboutTitle: "Клиент не остается один",
    aboutCopy:
      "Immo ALL IN вырос из личного опыта: когда человек покупает, продает или инвестирует, ему нужен не список вариантов, а команда, которая объясняет, координирует и доводит процесс до результата. Цель, бюджет, риски, документы, переговоры и следующий шаг собираются в понятный план.",
    contactTitle: "Контакты Immo ALL IN",
    contactIntro: "Основной канал связи — профиль Immo ALL IN и телефон из профиля.",
    contactInstagramLabel: "Профиль",
    contactFounderLabel: "Основательница",
    contactPhoneLabel: "Телефон",
    contactAvailability: "Встречи, консультации и просмотры по предварительной договоренности.",
    faqKicker: "Ответы на вопросы",
    faqTitle: "Q&A Immo ALL IN",
    leadKicker: "Следующий шаг",
    leadTitle: "Получите подборку объектов под ваш запрос",
    leadCopy: "Первый шаг короткий. После отправки появятся 5 уточняющих вопросов, чтобы подборка была точнее.",
    extendedTitle: "Отлично. Ответьте еще на 5 коротких вопросов.",
    extendedDistricts: "Районы Вены",
    extendedRooms: "Количество комнат",
    extendedTimeline: "Срок покупки",
    extendedStatus: "Гражданство или статус покупателя",
    extendedMortgage: "Нужна ипотека",
    extendedFunds: "Собственные средства",
    extendedContact: "Предпочтительный способ связи",
    extendedSubmit: "Сохранить ответы",
    languageRussian: "Русский",
    languageEnglish: "Английский",
    languageGerman: "Немецкий",
    timelineShort: "0-3 месяца",
    timelineMedium: "3-6 месяцев",
    timelineLong: "6-12 месяцев",
    statusEuEea: "ЕС / ЕЭЗ",
    statusThirdCountry: "Третья страна",
    statusAustrian: "Австрия",
    statusUnknown: "Пока не знаю",
    answerYes: "Да",
    answerNo: "Нет",
    answerUnsure: "Пока не знаю",
    contactEmail: "Электронная почта",
    contactPhone: "Телефон",
    budgetPlaceholder: "400 000 €",
    fundsPlaceholder: "120 000 €",
    footerLegalNotice: "Реквизиты сайта",
    footerPrivacy: "Политика конфиденциальности",
    footerTerms: "Условия использования",
    footerUnsubscribe: "Отписка от рассылки",
    sourceNote:
      "Визуальные материалы и тексты адаптированы из Instagram-архива Immo ALL IN. Юридические и стоимостные ориентиры являются общими и требуют проверки перед запуском.",
    footerCopy:
      "Недвижимость в Австрии с понятным сопровождением для покупки, инвестиций, аренды и собственников.",
    stickyCta: "Получить ранний доступ",
    thanksLead: "Готово. Заявка сохранена в прототипе, следующий шаг — уточнить параметры подбора.",
    thanksOwner: "Спасибо. Объект сохранен в прототипе, команда свяжется со следующим шагом.",
    thanksExtended: "Отлично, дополнительные ответы сохранены.",
    deliveryError: "Данные сохранены в браузере, но отправка во внешнюю систему не прошла. Проверьте подключение формы.",
    requestDetails: "Запросить детали",
    bookViewing: "Записаться на просмотр",
    locked: "Точный адрес, документы, дополнительные фотографии и инвестиционные детали доступны после регистрации.",
    costLabels: {
      purchase: "Цена покупки",
      transfer: "Налог на приобретение недвижимости · 3,5%",
      land: "Сбор за регистрацию права собственности · 1,1%",
      broker: "Ориентировочная посредническая комиссия · 3% + 20% НДС",
      notary: "Ориентировочные расходы на нотариуса, юриста и доверительное хранение средств · 2%",
      mortgage: "Сбор за регистрацию ипотечного залога · 1,2%",
      total: "Ориентировочный общий бюджет",
      note:
        "Ориентир. Возможны исключения, временные освобождения от регистрационных сборов и индивидуальные банковские расходы.",
    },
    trust: ["Вена и Австрия", "Русский · английский · немецкий", "Покупка · аренда · инвестиции", "Закрытый доступ"],
    scenarios: [
      ["Покупка", "Хочу купить", "Для покупки квартиры, дома или семейного жилья в Вене и Австрии."],
      ["Инвестиции", "Хочу инвестировать", "Для объектов с доходностью, ликвидностью района и долгосрочной логикой."],
      ["Аренда", "Хочу арендовать", "Для аренды квартиры или дома с понятным поиском и быстрым контактом."],
      ["Собственникам", "Хочу продать или сдать", "Для собственников, которым нужна оценка, подготовка объекта и правильная аудитория."],
    ],
    privateBenefits: [
      "раньше узнаете о новых объектах",
      "получаете персональный подбор",
      "видите предварительный расчет всех расходов",
      "понимаете процесс покупки в Австрии",
      "получаете разбор первого шага",
      "получаете уведомления о закрытых предложениях",
    ],
    benefits: [
      ["01", "Стратегическая консультация", "Сначала уточняются цель, бюджет, сроки, статус покупателя и реальный сценарий сделки."],
      ["02", "Поиск и отбор объектов", "Покупка, аренда, инвестиции, жилая и коммерческая недвижимость, земельные участки."],
      ["03", "Структура сделки", "Команда помогает не потеряться в документах, переговорах, сроках, расходах и следующем шаге."],
      ["04", "Юридическое сопровождение", "При необходимости подключаются нотариус, юрист и профильные специалисты."],
      ["05", "Финансы и страхование", "Можно обсудить ипотеку, банковские вопросы, финансовую модель и страховые решения."],
      ["06", "Конфиденциальность и результат", "Работа строится вокруг доверия, ответственности и понятного движения к сделке."],
    ],
    properties: [
      {
        title: "2-комнатная квартира в Вене, 21-й район",
        price: "280 000 €",
        meta: ["66,51 м²", "2 комнаты", "1-й этаж с лифтом"],
        status: "Продажа",
        logic: "Район Brünner Straße, рядом U6, трамваи 30 и 31, торговый центр, больница, школы и повседневная инфраструктура.",
        image: "assets/instagram/property-bruenner.jpg",
        imagePosition: "92% 34%",
        imageSize: "260% auto",
      },
      {
        title: "Закрытый подбор объектов в Австрии",
        price: "по запросу",
        meta: ["покупка", "аренда", "инвестиции"],
        status: "Закрытый подбор",
        logic: "Подбор под цель клиента: проживание, аренда, сохранение капитала, доходность или переезд семьи.",
        image: "assets/instagram/founder.jpg",
        imagePosition: "center 24%",
      },
      {
        title: "Международные инвестиционные проекты",
        price: "от 300 000 €",
        meta: ["девелоперы", "доходность", "долгий горизонт"],
        status: "Инвестиционное направление",
        logic: "Дополнительное направление из материалов Immo ALL IN: проекты за пределами Австрии проверяются через входной бюджет, правила, риски и стратегию владения.",
        image: "assets/instagram/team-event.jpg",
        imagePosition: "center 18%",
      },
    ],
    process: [
      ["Определяем цель", "Жить, инвестировать, сдавать, переезжать семьей или сохранить капитал."],
      ["Проверяем статус покупателя", "Граждане ЕС и ЕЭЗ обычно имеют права, близкие к местным покупателям; покупателям из третьих стран может потребоваться разрешение, а правила зависят от федеральной земли."],
      ["Подбираем объекты", "Район, бюджет, состояние дома, ликвидность, ежемесячные расходы и реальная пригодность объекта."],
      ["Организуем просмотр", "Смотрим не только фотографии: важны здание, планировка, окружение, ремонт и расходы."],
      ["Считаем полную стоимость", "Учитываем налог, регистрацию, возможную комиссию, нотариуса или юриста, доверительное хранение средств и финансирование."],
      ["Проходим следующий этап", "Предложение о покупке, договор, доверительное хранение средств и регистрация в земельной книге требуют аккуратной координации."],
    ],
    buyers: [
      ["Покупатели из ЕС и ЕЭЗ", "Обычно ближе к статусу местного покупателя."],
      ["Покупатели из третьих стран", "Может потребоваться разрешение компетентного органа."],
      ["Переезд в Австрию", "Фокус на семье, школе, районе, транспорте и повседневной жизни."],
      ["Инвесторы", "Фокус на доходности, ликвидности, аренде и долгосрочном владении."],
    ],
    investmentMetrics: ["Возможная аренда", "Валовая доходность", "Риск простоя", "Ликвидность района", "Риск ремонта", "Перепродажа", "Долгосрочный спрос", "Уровень риска"],
    proof: [
      {
        label: "Публикация",
        title: "3 мифа о недвижимости",
        copy: "Материал объясняет, почему один только красивый объект не гарантирует хорошую сделку: важны документы, структура, налоги, сроки и стратегия.",
        media: "assets/instagram/myths-cover.jpg",
      },
      {
        label: "Материал",
        title: "Инвестиции за границей",
        copy: "Материал задает правильный первый вопрос: страна, бюджет, правила владения, налоги, ликвидность и стратегия выхода важнее эмоции.",
        media: "assets/instagram/invest-abroad-question.jpg",
        mediaPosition: "center",
        visualTitle: "Вы бы инвестировали в недвижимость за границей?",
        visualCopy: "Решение должно опираться на правила страны, цифры, риски и понятный сценарий владения.",
      },
      {
        label: "Материал",
        title: "Покупка, аренда, инвестиции",
        copy: "Immo ALL IN работает с разными сценариями и особенно ценит закрытые предложения, которых нет в открытом доступе.",
        media: "assets/instagram/immo-team-offmarket.jpg",
        mediaPosition: "center",
        visualTitle: "В Immo-команде мы работаем с покупкой, арендой и инвестициями",
        visualCopy: "В основном с эксклюзивными и закрытыми объектами, которых нет в открытом доступе.",
      },
      {
        label: "Материал",
        title: "Кипр как инвестиционное направление",
        copy: "Один из примеров международной логики: страна, налоги, динамика рынка и понятный входной сценарий для инвестора.",
        media: "assets/instagram/cyprus-investor-country.jpg",
        mediaPosition: "center",
        visualTitle: "Кипр привлекает инвесторов",
        visualCopy: "Членство в ЕС, привлекательные налоги и растущий рынок недвижимости.",
      },
    ],
    faq: [
      {
        number: "01",
        question: "Что реально помогает двигаться вперёд?",
        answer:
          "Спокойствие. Когда рядом человек и команда, которые уже проходили этот путь десятки раз и держат фокус не на эмоциях, а на результате.",
      },
      {
        number: "02",
        question: "Что если выберу не тот объект?",
        answer:
          "Страх нормальный. Но правда в том, что ошибка чаще не в объекте, а в отсутствии стратегии. Когда есть профессиональный взгляд и сопровождение, хаос превращается в систему.",
      },
      {
        number: "03",
        question: "А если сейчас не лучшее время?",
        answer:
          "Этот вопрос задают все. Спойлер: идеального момента не бывает. Бывает понятный план, цифры и сценарий, при котором решение перестаёт пугать и начинает ощущаться логичным.",
      },
    ],
  },
  en: {
    title: "Immo ALL IN | Real Estate in Austria with Full-Cycle Support",
    brandLocation: "Vienna · Austria",
    brandLocationComma: "Vienna, Austria",
    heroImageAlt: "Vienna skyline",
    processImageAlt: "Founder of Immo ALL IN",
    ownersImageAlt: "Vienna apartment",
    founderImageAlt: "Founder of Immo ALL IN",
    contactImageAlt: "Material from the Immo ALL IN profile",
    navAria: "Main navigation",
    languageSwitchAria: "Language selection",
    instagramAria: "Message Immo ALL IN on Instagram",
    goalAria: "Goal",
    footerLegalAria: "Legal links",
    honeypotLabel: "Fax",
    navProperties: "Properties",
    navBuying: "Buying",
    navCalculator: "Costs",
    navOwners: "Owners",
    heroEyebrow: "Private Buyer List · Vienna · Austria",
    heroTitle: "Buy Property in Austria with Clarity and Local Support",
    heroSubtitle:
      "Immo ALL IN helps you move from idea and property search to viewing, cost planning, next-step coordination and transaction support in Austria.",
    heroPrimary: "Get Early Access to Properties",
    heroSecondary: "View Current Properties",
    heroFormLabel: "Immo ALL IN Private Buyer List",
    heroFormTitle: "Early access and cost estimate",
    heroMicrocopy: "Registered clients receive new properties and private offers before broad publication.",
    profileBioLabel: "Immo ALL IN profile",
    profileBio: "Real estate in Austria: buying, renting, investing, selling and full-cycle support.",
    profileCta: "Message the profile",
    fieldFirstName: "First name",
    fieldLastName: "Last name",
    fieldEmail: "Email",
    fieldPhone: "Phone",
    fieldBudget: "Budget",
    fieldLanguage: "Language",
    fieldLookingFor: "Looking for",
    budgetOption1: "EUR 250,000-400,000",
    budgetOption2: "EUR 400,000-650,000",
    budgetOption3: "EUR 650,000-1,000,000",
    budgetOption4: "from EUR 1,000,000",
    goalBuy: "Buy",
    goalInvest: "Invest",
    goalRent: "Rent",
    goalSell: "Sell",
    consentProcessing: "I agree to the processing of my inquiry.",
    consentNewsletter: "I want to receive property selections and private alerts.",
    formSubmit: "Get Early Access",
    scenarioKicker: "Quick scenario",
    scenarioTitle: "What do you want to do?",
    privateKicker: "Private Buyer List",
    privateTitle: "Strong properties often move before broad publication",
    privateCopy: "Register to receive suitable opportunities earlier, understand the full purchase budget and make calmer decisions faster.",
    activityKicker: "Team activity",
    activityTitle: "Life and Work at Immo ALL IN",
    activityCopy:
      "Instagram archive videos show meetings, properties, events, trips and daily team moments. Scroll right and play the videos directly on the page.",
    activityCardLabel: "Video",
    aboutVideoLabel: "Video",
    aboutVideoCaption: "From the Immo ALL IN archive",
    benefitsKicker: "Full-cycle support",
    benefitsTitle: "One team for search, transaction and next steps",
    propertiesKicker: "Properties and directions",
    propertiesTitle: "Current opportunities from Immo ALL IN materials",
    propertiesCta: "Request selection",
    processKicker: "Buying in Austria explained",
    processTitle: "How buying property in Austria works",
    processNote: "General information only. It does not replace advice from a notary, lawyer, tax advisor or bank.",
    calculatorKicker: "Cost Calculator",
    calculatorTitle: "What is the real budget for a purchase?",
    calculatorCopy: "A fast orientation: purchase price plus typical taxes, registration fees and transaction costs.",
    calcPrice: "Purchase price",
    calcObjectType: "Property type",
    calcBroker: "Agent commission applies",
    calcMortgage: "Mortgage needed",
    calcLoan: "Loan amount",
    calcLanguage: "Consultation language",
    typeApartment: "Apartment",
    typeHouse: "House",
    typeCommercial: "Commercial property",
    typeInvestment: "Investment property",
    buyersKicker: "International Buyers",
    buyersTitle: "Buying as an international buyer?",
    buyersCopy: "Buying property in Austria can depend on citizenship, residence status and the federal province. This should be checked before making an offer.",
    investmentKicker: "Investment View",
    investmentTitle: "A property should be beautiful and also make sense as an asset",
    investmentCopy:
      "The team reviews entry price, possible rent, district liquidity, costs, renovation risk and the long-term holding scenario.",
    ownersKicker: "For Owners",
    ownersTitle: "Want to sell or rent out your property?",
    ownersCopy: "Immo ALL IN helps present your property to the right audience: buyers, tenants, investors, international clients and the local market.",
    ownerPropertyType: "Property type",
    ownerDistrict: "Address or district",
    ownerArea: "Area",
    ownerGoal: "Goal",
    ownerSell: "Sell",
    ownerRentOut: "Rent out",
    ownerValuation: "Valuation",
    ownerPhotos: "Photos",
    ownerComment: "Comment",
    ownerSubmit: "Get an initial property valuation",
    socialKicker: "Profile materials",
    socialTitle: "How Immo ALL IN explains the market and shows the team at work",
    aboutKicker: "Meet Immo ALL IN",
    aboutTitle: "The client is not left alone",
    aboutCopy:
      "Immo ALL IN grew from lived experience: when someone buys, sells or invests, they need more than a list of options. They need a team that explains, coordinates and moves the process to a result. Goal, budget, risks, documents, negotiations and next steps are turned into a clear plan.",
    contactTitle: "Immo ALL IN contacts",
    contactIntro: "The main contact channels are the Immo ALL IN profile and the phone number listed in the profile data.",
    contactInstagramLabel: "Profile",
    contactFounderLabel: "Founder",
    contactPhoneLabel: "Phone",
    contactAvailability: "Meetings, consultations and viewings by prior arrangement.",
    faqKicker: "Questions & Answers",
    faqTitle: "Q&A Immo ALL IN",
    leadKicker: "Next Step",
    leadTitle: "Get a property selection matched to your request",
    leadCopy: "The first step is short. After submission, 5 follow-up questions make the selection more accurate.",
    extendedTitle: "Great. Answer 5 quick questions.",
    extendedDistricts: "Vienna districts",
    extendedRooms: "Rooms",
    extendedTimeline: "Buying timeline",
    extendedStatus: "Citizenship or buyer status",
    extendedMortgage: "Mortgage needed",
    extendedFunds: "Own funds",
    extendedContact: "Preferred contact",
    extendedSubmit: "Save answers",
    languageRussian: "Russian",
    languageEnglish: "English",
    languageGerman: "German",
    timelineShort: "0-3 months",
    timelineMedium: "3-6 months",
    timelineLong: "6-12 months",
    statusEuEea: "EU / EEA",
    statusThirdCountry: "Third country",
    statusAustrian: "Austria",
    statusUnknown: "Not sure yet",
    answerYes: "Yes",
    answerNo: "No",
    answerUnsure: "Not sure yet",
    contactEmail: "Email",
    contactPhone: "Phone",
    budgetPlaceholder: "EUR 400,000",
    fundsPlaceholder: "EUR 120,000",
    footerLegalNotice: "Legal Notice",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms of Use",
    footerUnsubscribe: "Newsletter unsubscribe",
    sourceNote:
      "Visual materials and messaging were adapted from the Immo ALL IN Instagram archive. Legal and cost guidance is general and must be checked before launch.",
    footerCopy: "Real estate in Austria with clear support for buying, investing, renting and owners.",
    stickyCta: "Get Early Access",
    thanksLead: "Done. Your request was saved in this prototype; next step is to refine the matching criteria.",
    thanksOwner: "Thank you. The property was saved in this prototype and the team will contact you with the next step.",
    thanksExtended: "Great, the additional answers were saved.",
    deliveryError: "The data was saved in the browser, but delivery to the external system failed. Please check the form connection.",
    requestDetails: "Request details",
    bookViewing: "Book viewing",
    locked: "Full address, documents, extended photos and investment details are available after registration.",
    costLabels: {
      purchase: "Purchase price",
      transfer: "Real estate transfer tax · 3.5%",
      land: "Land register ownership fee · 1.1%",
      broker: "Estimated agent commission · 3% + 20% VAT",
      notary: "Estimated notary, lawyer and escrow cost · 2%",
      mortgage: "Mortgage registration fee · 1.2%",
      total: "Estimated total budget",
      note: "Estimate only. Exceptions, temporary registration-fee exemptions and individual bank costs may apply.",
    },
    trust: ["Vienna and Austria", "Russian · English · German", "Buy · rent · invest", "Private access"],
    scenarios: [
      ["Buy", "I want to buy", "For apartments, houses or a family home in Vienna and Austria."],
      ["Invest", "I want to invest", "For yield, district liquidity and long-term investment logic."],
      ["Rent", "I want to rent", "For apartment or house rentals with clear search and fast contact."],
      ["Owner", "I want to sell or rent out", "For owners who need valuation, preparation and the right audience."],
    ],
    privateBenefits: [
      "early notice of new properties",
      "personal selection",
      "preliminary full-cost estimate",
      "clear explanation of buying in Austria",
      "first-step consultation",
      "alerts about private opportunities",
    ],
    benefits: [
      ["01", "Strategic consultation", "Goal, budget, timeline, buyer status and the realistic transaction scenario come first."],
      ["02", "Property search and selection", "Buying, renting, investing, residential and commercial property, and land plots."],
      ["03", "Transaction structure", "The team helps coordinate documents, negotiations, timing, costs and the next step."],
      ["04", "Legal coordination", "A notary, lawyer and relevant specialists can be involved when needed."],
      ["05", "Finance and insurance", "Mortgage options, banking questions, financial modelling and insurance can be discussed."],
      ["06", "Confidentiality and result", "The work is built around trust, responsibility and clear movement toward the transaction."],
    ],
    properties: [
      {
        title: "2-room apartment in Vienna, 21st district",
        price: "EUR 280,000",
        meta: ["66.51 m²", "2 rooms", "1st floor with lift"],
        status: "For sale",
        logic: "Brunner Strasse area, near U6, tram lines 30 and 31, shopping centre, hospital, schools and daily infrastructure.",
        image: "assets/instagram/property-bruenner.jpg",
        imagePosition: "92% 34%",
        imageSize: "260% auto",
      },
      {
        title: "Private property search in Austria",
        price: "on request",
        meta: ["buying", "renting", "investing"],
        status: "Private search",
        logic: "Selection around the client goal: own use, rental income, capital preservation, yield or family relocation.",
        image: "assets/instagram/founder.jpg",
        imagePosition: "center 24%",
      },
      {
        title: "International investment projects",
        price: "from EUR 300,000",
        meta: ["developers", "yield", "long horizon"],
        status: "Investment direction",
        logic: "An additional direction from Immo ALL IN materials: projects outside Austria are reviewed through entry budget, rules, risks and holding strategy.",
        image: "assets/instagram/team-event.jpg",
        imagePosition: "center 18%",
      },
    ],
    process: [
      ["Define the goal", "Own use, investment, rental income, family relocation or capital preservation."],
      ["Check buyer status", "EU/EEA buyers are usually closer to local buyers; third-country buyers may need approval depending on the federal province."],
      ["Select properties", "District, budget, building condition, liquidity, monthly costs and the real suitability of the property."],
      ["Organize viewing", "Look beyond photos: building condition, layout, surroundings, renovation and running costs."],
      ["Calculate full cost", "Tax, registration, possible commission, notary or lawyer, escrow and financing costs."],
      ["Move through the next stage", "Offer, contract, escrow and land register entry require careful coordination."],
    ],
    buyers: [
      ["EU / EEA buyers", "Usually closer to local buyer status."],
      ["Third-country buyers", "Approval from the competent authority may be required."],
      ["Relocation to Austria", "Focus on family, school, district, transport and daily life."],
      ["Investors", "Focus on yield, liquidity, rent and long-term holding."],
    ],
    investmentMetrics: ["Possible rent", "Gross yield", "Vacancy risk", "District liquidity", "Renovation risk", "Resale", "Long-term demand", "Risk level"],
    proof: [
      {
        label: "Post",
        title: "3 myths about real estate",
        copy: "The material explains why a beautiful property alone does not guarantee a good transaction: documents, structure, taxes, timing and strategy matter.",
        media: "assets/instagram/myths-cover.jpg",
        mediaPosition: "center",
        visualTitle: "3 Real Estate Myths That Get in the Way of Good Decisions",
        visualCopy: "And what actually matters in a transaction.",
      },
      {
        label: "Material",
        title: "Investing abroad",
        copy: "The material starts with the right question: country, budget, ownership rules, taxes, liquidity and exit strategy matter more than emotion.",
        media: "assets/instagram/invest-abroad-question.jpg",
        mediaPosition: "center",
        visualTitle: "Would you invest in property abroad?",
        visualCopy: "The decision should be based on local rules, numbers, risks and a clear ownership scenario.",
      },
      {
        label: "Material",
        title: "Buying, renting and investing",
        copy: "Immo ALL IN works with different client scenarios and places special value on private opportunities that are not publicly available.",
        media: "assets/instagram/immo-team-offmarket.jpg",
        mediaPosition: "center",
        visualTitle: "Our Immo team works with buying, renting and investments",
        visualCopy: "Especially with exclusive and off-market properties that are not publicly available.",
      },
      {
        label: "Material",
        title: "Cyprus as an investment direction",
        copy: "One example of the international investment view: country, taxes, market dynamics and a clear entry scenario for investors.",
        media: "assets/instagram/cyprus-investor-country.jpg",
        mediaPosition: "center",
        visualTitle: "Cyprus is attracting investors",
        visualCopy: "EU membership, attractive taxes and a growing real estate market.",
      },
    ],
    faq: [
      {
        number: "01",
        question: "What really helps you move forward?",
        answer:
          "Calm confidence. When you have a person and a team beside you who have walked this path many times and keep the focus not on emotions, but on the result.",
      },
      {
        number: "02",
        question: "What if I choose the wrong property?",
        answer:
          "The fear is normal. In reality, the mistake is often not the property itself, but the lack of a strategy. With professional perspective and support, chaos becomes a system.",
      },
      {
        number: "03",
        question: "What if now is not the best time?",
        answer:
          "Everyone asks this. There is no perfect moment. There is a clear plan, numbers and a scenario in which the decision stops feeling frightening and starts feeling logical.",
      },
    ],
  },
  de: {
    title: "Immo ALL IN | Immobilien in Österreich mit umfassender Begleitung",
    brandLocation: "Wien · Österreich",
    brandLocationComma: "Wien, Österreich",
    heroImageAlt: "Wiener Skyline",
    processImageAlt: "Gründerin von Immo ALL IN",
    ownersImageAlt: "Wohnung in Wien",
    founderImageAlt: "Gründerin von Immo ALL IN",
    contactImageAlt: "Material aus dem Profil von Immo ALL IN",
    navAria: "Hauptnavigation",
    languageSwitchAria: "Sprachauswahl",
    instagramAria: "Immo ALL IN auf Instagram anschreiben",
    goalAria: "Ziel",
    footerLegalAria: "Rechtliche Links",
    honeypotLabel: "Fax",
    navProperties: "Objekte",
    navBuying: "Kaufprozess",
    navCalculator: "Kosten",
    navOwners: "Eigentümer",
    heroEyebrow: "Vormerkliste für Kaufinteressenten · Wien · Österreich",
    heroTitle: "Immobilien in Österreich klar, transparent und begleitet kaufen",
    heroSubtitle:
      "Immo ALL IN begleitet von der Idee und Objektsuche bis zu Besichtigung, Kostenplanung, Abstimmung der nächsten Schritte und Unterstützung im Kaufprozess.",
    heroPrimary: "Frühzeitigen Zugang erhalten",
    heroSecondary: "Aktuelle Objekte ansehen",
    heroFormLabel: "Vormerkliste für Kaufinteressenten",
    heroFormTitle: "Frühzugang und Kostenübersicht",
    heroMicrocopy: "Registrierte Kundinnen und Kunden erhalten neue Objekte und Vorabangebote vor der breiten Veröffentlichung.",
    profileBioLabel: "Profil von Immo ALL IN",
    profileBio: "Immobilien in Österreich: kaufen, mieten, investieren, verkaufen und umfassend begleiten lassen.",
    profileCta: "Profil anschreiben",
    fieldFirstName: "Vorname",
    fieldLastName: "Nachname",
    fieldEmail: "E-Mail",
    fieldPhone: "Telefon",
    fieldBudget: "Preisrahmen",
    fieldLanguage: "Sprache",
    fieldLookingFor: "Suche",
    budgetOption1: "250.000-400.000 €",
    budgetOption2: "400.000-650.000 €",
    budgetOption3: "650.000-1.000.000 €",
    budgetOption4: "ab 1.000.000 €",
    goalBuy: "Kaufen",
    goalInvest: "Investieren",
    goalRent: "Mieten",
    goalSell: "Verkaufen",
    consentProcessing: "Ich stimme der Verarbeitung meiner Anfrage zu.",
    consentNewsletter: "Ich möchte Objektvorschläge und Hinweise zu Vorabangeboten erhalten.",
    formSubmit: "Frühzugang erhalten",
    scenarioKicker: "Schnellauswahl",
    scenarioTitle: "Was möchten Sie tun?",
    privateKicker: "Vormerkliste für Kaufinteressenten",
    privateTitle: "Starke Objekte sind oft vor der breiten Veröffentlichung vergeben",
    privateCopy: "Registrieren Sie sich, um passende Angebote früher zu erhalten, das vollständige Kaufbudget zu verstehen und schneller ruhig zu entscheiden.",
    activityKicker: "Teamaktivität",
    activityTitle: "Leben und Arbeit bei Immo ALL IN",
    activityCopy:
      "Videos aus dem Instagram-Archiv zeigen Termine, Objekte, Veranstaltungen, Reisen und Arbeitsmomente des Teams. Scrollen Sie nach rechts und starten Sie die Videos direkt auf der Seite.",
    activityCardLabel: "Video",
    aboutVideoLabel: "Video",
    aboutVideoCaption: "Aus dem Archiv von Immo ALL IN",
    benefitsKicker: "Umfassende Begleitung",
    benefitsTitle: "Ein Team für Suche, Transaktion und nächste Schritte",
    propertiesKicker: "Objekte und Schwerpunkte",
    propertiesTitle: "Aktuelle Möglichkeiten aus den Materialien von Immo ALL IN",
    propertiesCta: "Auswahl anfragen",
    processKicker: "Immobilienkauf in Österreich verständlich erklärt",
    processTitle: "So läuft der Immobilienkauf in Österreich ab",
    processNote: "Allgemeine Information. Sie ersetzt keine Beratung durch Notar, Rechtsanwalt, Steuerberater oder Bank.",
    calculatorKicker: "Kostenrechner",
    calculatorTitle: "Wie viel kostet der Kauf wirklich?",
    calculatorCopy: "Eine schnelle Orientierung: Kaufpreis plus typische Steuern, Gebühren und Transaktionskosten.",
    calcPrice: "Kaufpreis",
    calcObjectType: "Objekttyp",
    calcBroker: "Maklerprovision fällt an",
    calcMortgage: "Finanzierung benötigt",
    calcLoan: "Darlehensbetrag",
    calcLanguage: "Beratungssprache",
    typeApartment: "Wohnung",
    typeHouse: "Haus",
    typeCommercial: "Gewerbeobjekt",
    typeInvestment: "Anlageobjekt",
    buyersKicker: "Internationale Käufer",
    buyersTitle: "Kauf als internationale Käuferin oder internationaler Käufer",
    buyersCopy: "Der Erwerb in Österreich kann von Staatsbürgerschaft, Aufenthaltsstatus und Bundesland abhängen. Das sollte vor einem Kaufanbot geprüft werden.",
    investmentKicker: "Anlageperspektive",
    investmentTitle: "Eine Immobilie sollte schön sein und zugleich als Vermögenswert Sinn ergeben",
    investmentCopy:
      "Das Team prüft Einstiegspreis, mögliche Miete, Lage-Liquidität, Kosten, Sanierungsrisiko und das langfristige Halteszenario.",
    ownersKicker: "Für Eigentümer",
    ownersTitle: "Möchten Sie verkaufen oder vermieten?",
    ownersCopy: "Immo ALL IN präsentiert Ihr Objekt der passenden Zielgruppe: Käufern, Mietern, Kapitalanlegern, internationaler Kundschaft und dem lokalen Markt.",
    ownerPropertyType: "Objekttyp",
    ownerDistrict: "Adresse oder Bezirk",
    ownerArea: "Fläche",
    ownerGoal: "Ziel",
    ownerSell: "Verkaufen",
    ownerRentOut: "Vermieten",
    ownerValuation: "Bewerten",
    ownerPhotos: "Fotos",
    ownerComment: "Kommentar",
    ownerSubmit: "Erste Objekteinschätzung erhalten",
    socialKicker: "Materialien aus dem Profil",
    socialTitle: "Wie Immo ALL IN den Markt erklärt und Teamarbeit zeigt",
    aboutKicker: "Über Immo ALL IN",
    aboutTitle: "Der Kunde bleibt nicht allein",
    aboutCopy:
      "Immo ALL IN entstand aus praktischer Erfahrung: Wer kauft, verkauft oder investiert, braucht mehr als eine Liste von Optionen. Er braucht ein Team, das erklärt, koordiniert und den Prozess zum Ergebnis führt. Ziel, Budget, Risiken, Unterlagen, Verhandlungen und nächste Schritte werden zu einem klaren Plan.",
    contactTitle: "Kontakte von Immo ALL IN",
    contactIntro: "Die wichtigsten Kontaktwege sind das Profil von Immo ALL IN und die in den Profildaten angeführte Telefonnummer.",
    contactInstagramLabel: "Profil",
    contactFounderLabel: "Gründerin",
    contactPhoneLabel: "Telefon",
    contactAvailability: "Termine, Beratungen und Besichtigungen nach vorheriger Vereinbarung.",
    faqKicker: "Antworten auf Fragen",
    faqTitle: "Q&A Immo ALL IN",
    leadKicker: "Nächster Schritt",
    leadTitle: "Erhalten Sie passende Objektvorschläge",
    leadCopy: "Der erste Schritt ist kurz. Nach dem Absenden folgen 5 Fragen, damit die Auswahl genauer wird.",
    extendedTitle: "Sehr gut. Beantworten Sie 5 kurze Fragen.",
    extendedDistricts: "Wiener Bezirke",
    extendedRooms: "Zimmer",
    extendedTimeline: "Kaufzeitraum",
    extendedStatus: "Staatsbürgerschaft oder Rechtsstellung",
    extendedMortgage: "Finanzierung benötigt",
    extendedFunds: "Eigenmittel",
    extendedContact: "Bevorzugter Kontaktweg",
    extendedSubmit: "Antworten speichern",
    languageRussian: "Russisch",
    languageEnglish: "Englisch",
    languageGerman: "Deutsch",
    timelineShort: "0-3 Monate",
    timelineMedium: "3-6 Monate",
    timelineLong: "6-12 Monate",
    statusEuEea: "EU / EWR",
    statusThirdCountry: "Drittstaat",
    statusAustrian: "Österreich",
    statusUnknown: "Noch unklar",
    answerYes: "Ja",
    answerNo: "Nein",
    answerUnsure: "Noch unklar",
    contactEmail: "E-Mail",
    contactPhone: "Telefon",
    budgetPlaceholder: "400.000 €",
    fundsPlaceholder: "120.000 €",
    footerLegalNotice: "Impressum",
    footerPrivacy: "Datenschutzerklärung",
    footerTerms: "Nutzungsbedingungen",
    footerUnsubscribe: "Abmeldung vom E-Mail-Verteiler",
    sourceNote:
      "Bildmaterial und Botschaften wurden aus dem Instagram-Archiv von Immo ALL IN adaptiert. Rechtliche Hinweise und Kostenangaben sind allgemein und vor Veröffentlichung zu prüfen.",
    footerCopy: "Immobilien in Österreich mit klarer Begleitung für Kauf, Kapitalanlage, Miete sowie Eigentümerinnen und Eigentümer.",
    stickyCta: "Frühzugang erhalten",
    thanksLead: "Erledigt. Die Anfrage wurde in diesem Prototyp gespeichert; als Nächstes werden die Suchkriterien präzisiert.",
    thanksOwner: "Danke. Das Objekt wurde in diesem Prototyp gespeichert und das Team meldet sich mit dem nächsten Schritt.",
    thanksExtended: "Sehr gut, die zusätzlichen Antworten wurden gespeichert.",
    deliveryError: "Die Daten wurden im Browser gespeichert, aber die Übertragung an das externe System ist fehlgeschlagen. Bitte prüfen Sie die Formularanbindung.",
    requestDetails: "Einzelheiten anfragen",
    bookViewing: "Besichtigung buchen",
    locked: "Vollständige Adresse, Dokumente, weitere Fotos und Anlagedetails sind nach Registrierung verfügbar.",
    costLabels: {
      purchase: "Kaufpreis",
      transfer: "Grunderwerbsteuer · 3,5%",
      land: "Grundbuch Eigentumsrecht · 1,1%",
      broker: "Geschätzte Maklerprovision · 3% + 20% USt",
      notary: "Notar, Rechtsanwalt und Treuhand · 2%",
      mortgage: "Pfandrechtseintragung · 1,2%",
      total: "Geschätztes Gesamtbudget",
      note: "Nur Orientierung. Ausnahmen, temporäre Gebührenbefreiungen und individuelle Bankkosten sind möglich.",
    },
    trust: ["Wien und Österreich", "Russisch · Englisch · Deutsch", "Kauf · Miete · Kapitalanlage", "Vorabzugang"],
    scenarios: [
      ["Kauf", "Ich möchte kaufen", "Für Wohnungen, Häuser oder Familienwohnsitz in Wien und Österreich."],
      ["Kapitalanlage", "Ich möchte investieren", "Für Rendite, Lage-Liquidität und langfristige Anlagestrategie."],
      ["Miete", "Ich möchte mieten", "Für Wohnungs- oder Haussuche mit klarer Struktur und schnellem Kontakt."],
      ["Eigentümer", "Ich möchte verkaufen oder vermieten", "Für Eigentümer, die Bewertung, Vorbereitung und die richtige Zielgruppe benötigen."],
    ],
    privateBenefits: [
      "frühe Hinweise auf neue Objekte",
      "persönliche Auswahl",
      "vorläufige Gesamtkostenübersicht",
      "klare Erklärung des Kaufs in Österreich",
      "Beratung zum ersten Schritt",
      "Hinweise zu Vorabangeboten",
    ],
    benefits: [
      ["01", "Strategische Beratung", "Ziel, Preisrahmen, Zeitplan, Käuferstatus und realistisches Transaktionsszenario stehen am Anfang."],
      ["02", "Objektsuche und Auswahl", "Kauf, Miete, Kapitalanlage, Wohn- und Gewerbeimmobilien sowie Grundstücke."],
      ["03", "Transaktionsstruktur", "Das Team koordiniert Unterlagen, Verhandlungen, Zeitplan, Kosten und den nächsten Schritt."],
      ["04", "Rechtliche Koordination", "Bei Bedarf werden Notar, Rechtsanwalt und passende Fachleute eingebunden."],
      ["05", "Finanzierung und Versicherung", "Finanzierung, Bankfragen, wirtschaftliche Planung und Versicherungslösungen können besprochen werden."],
      ["06", "Vertraulichkeit und Ergebnis", "Die Arbeit basiert auf Vertrauen, Verantwortung und klarer Bewegung zur Transaktion."],
    ],
    properties: [
      {
        title: "2-Zimmer-Wohnung in Wien, 21. Bezirk",
        price: "280.000 €",
        meta: ["66,51 m²", "2 Zimmer", "1. Stock mit Lift"],
        status: "Zum Verkauf",
        logic: "Bereich Brünner Straße, nahe U6, Straßenbahn 30 und 31, Einkaufszentrum, Krankenhaus, Schulen und Infrastruktur des täglichen Bedarfs.",
        image: "assets/instagram/property-bruenner.jpg",
        imagePosition: "92% 34%",
        imageSize: "260% auto",
      },
      {
        title: "Vorgemerkte Objektsuche in Österreich",
        price: "auf Anfrage",
        meta: ["Kauf", "Miete", "Kapitalanlage"],
        status: "Vorgemerkte Suche",
        logic: "Auswahl nach Kundenziel: Eigennutzung, Vermietung, Kapitalerhalt, Rendite oder Familienübersiedlung.",
        image: "assets/instagram/founder.jpg",
        imagePosition: "center 24%",
      },
      {
        title: "Internationale Anlageprojekte",
        price: "ab 300.000 €",
        meta: ["Bauträger", "Rendite", "langer Horizont"],
        status: "Anlageschwerpunkt",
        logic: "Ein zusätzlicher Schwerpunkt aus den Materialien von Immo ALL IN: Projekte außerhalb Österreichs werden nach Einstiegspreis, Regeln, Risiken und Haltestrategie geprüft.",
        image: "assets/instagram/team-event.jpg",
        imagePosition: "center 18%",
      },
    ],
    process: [
      ["Ziel definieren", "Eigennutzung, Kapitalanlage, Vermietung, Familienübersiedlung oder Kapitalerhalt."],
      ["Rechtsstellung des Käufers prüfen", "EU/EWR-Käufer sind meist Inländern gleichgestellt; Drittstaatsangehörige benötigen je nach Bundesland eventuell eine Genehmigung."],
      ["Objekte auswählen", "Bezirk, Preisrahmen, Gebäudezustand, Liquidität, monatliche Kosten und tatsächliche Eignung des Objekts."],
      ["Besichtigung organisieren", "Mehr als Fotos: Gebäudezustand, Grundriss, Umfeld, Sanierung und laufende Kosten."],
      ["Gesamtkosten berechnen", "Steuer, Grundbuch, mögliche Provision, Notar oder Rechtsanwalt, Treuhand und Finanzierungskosten."],
      ["Nächste Phase begleiten", "Kaufanbot, Vertrag, Treuhand und Grundbucheintragung brauchen sorgfältige Koordination."],
    ],
    buyers: [
      ["Käufer aus EU und EWR", "Meist näher an der Rechtsstellung lokaler Käufer."],
      ["Käufer aus Drittstaaten", "Eine Genehmigung der zuständigen Behörde kann erforderlich sein."],
      ["Übersiedlung nach Österreich", "Fokus auf Familie, Schule, Bezirk, Verkehr und Alltag."],
      ["Kapitalanleger", "Fokus auf Rendite, Liquidität, Miete und langfristiges Halten."],
    ],
    investmentMetrics: ["Mögliche Miete", "Bruttorendite", "Leerstandsrisiko", "Lage-Liquidität", "Sanierungsrisiko", "Wiederverkauf", "Langfristige Nachfrage", "Risikostufe"],
    proof: [
      {
        label: "Beitrag",
        title: "3 Mythen über Immobilien",
        copy: "Der Beitrag erklärt, warum ein schönes Objekt allein keine gute Transaktion garantiert: Unterlagen, Struktur, Steuern, Zeitplan und Strategie zählen.",
        media: "assets/instagram/myths-cover.jpg",
        mediaPosition: "center",
        visualTitle: "3 Immobilienmythen, die gute Entscheidungen erschweren",
        visualCopy: "Und worauf es bei einer Transaktion wirklich ankommt.",
      },
      {
        label: "Material",
        title: "Auslandsinvestitionen",
        copy: "Der Beitrag stellt die richtige Einstiegsfrage: Land, Budget, Eigentumsregeln, Steuern, Liquidität und Exit-Strategie sind wichtiger als Emotion.",
        media: "assets/instagram/invest-abroad-question.jpg",
        mediaPosition: "center",
        visualTitle: "Würden Sie in Immobilien im Ausland investieren?",
        visualCopy: "Die Entscheidung sollte auf Regeln, Zahlen, Risiken und einem klaren Halteszenario beruhen.",
      },
      {
        label: "Material",
        title: "Kauf, Miete und Kapitalanlage",
        copy: "Immo ALL IN arbeitet mit verschiedenen Kundenszenarien und legt besonderen Wert auf private Angebote, die nicht öffentlich verfügbar sind.",
        media: "assets/instagram/immo-team-offmarket.jpg",
        mediaPosition: "center",
        visualTitle: "Unser Immo-Team begleitet Kauf, Miete und Kapitalanlage",
        visualCopy: "Vor allem mit exklusiven Off-Market-Objekten, die nicht öffentlich verfügbar sind.",
      },
      {
        label: "Material",
        title: "Zypern als Investitionsrichtung",
        copy: "Ein Beispiel für den internationalen Anlageblick: Land, Steuern, Marktdynamik und ein klarer Einstieg für Investoren.",
        media: "assets/instagram/cyprus-investor-country.jpg",
        mediaPosition: "center",
        visualTitle: "Zypern zieht Investoren an",
        visualCopy: "EU-Mitgliedschaft, attraktive Steuern und ein wachsender Immobilienmarkt.",
      },
    ],
    faq: [
      {
        number: "01",
        question: "Was hilft wirklich, den nächsten Schritt zu gehen?",
        answer:
          "Ruhe und Klarheit. Wenn eine Person und ein Team an Ihrer Seite sind, die diesen Weg schon viele Male gegangen sind und den Fokus nicht auf Emotionen, sondern auf das Ergebnis halten.",
      },
      {
        number: "02",
        question: "Was, wenn ich das falsche Objekt auswähle?",
        answer:
          "Diese Sorge ist normal. Der Fehler liegt oft nicht am Objekt selbst, sondern an fehlender Strategie. Mit professionellem Blick und Begleitung wird Chaos zu einem System.",
      },
      {
        number: "03",
        question: "Und wenn jetzt nicht der beste Zeitpunkt ist?",
        answer:
          "Diese Frage stellen sich alle. Den perfekten Moment gibt es nicht. Es gibt einen klaren Plan, Zahlen und ein Szenario, bei dem die Entscheidung weniger Angst macht und logisch wird.",
      },
    ],
  },
};

let currentLanguage = "ru";

const selectors = {
  header: document.querySelector("[data-header]"),
  languageButtons: document.querySelectorAll("[data-lang]"),
  trustList: document.querySelector("[data-trust-list]"),
  scenarioGrid: document.querySelector("[data-scenario-grid]"),
  privateList: document.querySelector("[data-private-list]"),
  activityRail: document.querySelector("[data-activity-rail]"),
  aboutVideoRail: document.querySelector("[data-about-video-rail]"),
  benefitGrid: document.querySelector("[data-benefit-grid]"),
  propertyRail: document.querySelector("[data-property-rail]"),
  processList: document.querySelector("[data-process-list]"),
  buyerGrid: document.querySelector("[data-buyer-grid]"),
  investmentGrid: document.querySelector("[data-investment-grid]"),
  proofGrid: document.querySelector("[data-proof-grid]"),
  faqList: document.querySelector("[data-faq-list]"),
  calculatorForm: document.querySelector("[data-calculator-form]"),
  costOutput: document.querySelector("[data-cost-output]"),
  mortgageToggle: document.querySelector("[data-mortgage-toggle]"),
  loanField: document.querySelector("[data-loan-field]"),
  leadForms: document.querySelectorAll("[data-lead-form], [data-final-form]"),
  extendedForm: document.querySelector("[data-extended-form]"),
  ownerForm: document.querySelector("[data-owner-form]"),
};

const formatters = {
  ru: new Intl.NumberFormat("ru-RU", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }),
  en: new Intl.NumberFormat("en-US", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }),
  de: new Intl.NumberFormat("de-AT", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }),
};

function money(value) {
  return formatters[currentLanguage].format(Math.round(value || 0)).replace(/\s/g, " ");
}

function getCopy() {
  return content[currentLanguage] || content.ru;
}

function setText(key, value) {
  document.querySelectorAll(`[data-i18n="${key}"]`).forEach((node) => {
    node.textContent = value;
  });
}

function setAttributes(copy) {
  document.querySelectorAll("[data-placeholder-i18n]").forEach((node) => {
    const value = copy[node.dataset.placeholderI18n];
    if (typeof value === "string") node.setAttribute("placeholder", value);
  });

  document.querySelectorAll("[data-alt-i18n]").forEach((node) => {
    const value = copy[node.dataset.altI18n];
    if (typeof value === "string") node.setAttribute("alt", value);
  });

  document.querySelectorAll("[data-aria-i18n]").forEach((node) => {
    const value = copy[node.dataset.ariaI18n];
    if (typeof value === "string") node.setAttribute("aria-label", value);
  });
}

function renderTrust(items) {
  selectors.trustList.innerHTML = items.map((item) => `<span class="trust-pill">${item}</span>`).join("");
}

function renderScenarios(items) {
  selectors.scenarioGrid.innerHTML = items
    .map(
      ([label, title, copy], index) => `
        <a class="scenario-card" href="${index === 3 ? "#owners" : "#lead"}" data-scenario="${index}">
          <span>${label}</span>
          <h3>${title}</h3>
          <p>${copy}</p>
        </a>
      `
    )
    .join("");
}

function renderPrivateList(items) {
  selectors.privateList.innerHTML = items.map((item) => `<span>${item}</span>`).join("");
}

function getActivitySortValue(item) {
  const [month, year] = item.month.split(".").map(Number);
  return year * 12 + month;
}

function getVideoPoster(src) {
  if (!src) return defaultVideoPoster;
  return src.replace("assets/instagram/activity/", "assets/instagram/activity-posters/") + ".png";
}

function renderActivityVideos(items, copy) {
  const sortedItems = [...items].sort((a, b) => getActivitySortValue(b) - getActivitySortValue(a));

  selectors.activityRail.innerHTML = sortedItems
    .map((item, index) => {
      const number = String(index + 1).padStart(2, "0");
      const preload = index < 3 ? "metadata" : "none";
      const poster = item.poster || getVideoPoster(item.src);
      return `
        <article class="activity-card">
          <video class="activity-video" controls playsinline preload="${preload}" poster="${poster}">
            <source src="${item.src}" type="video/mp4" />
          </video>
          <div class="activity-card-body">
            <span>${copy.activityCardLabel} ${number}</span>
            <strong>Instagram · ${item.month}</strong>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderAboutVideos(items, copy) {
  selectors.aboutVideoRail.innerHTML = items
    .map((src, index) => {
      const number = String(index + 1).padStart(2, "0");
      const preload = index === 0 ? "metadata" : "none";
      const poster = getVideoPoster(src);
      return `
        <article class="about-video-card">
          <video class="about-video" controls playsinline preload="${preload}" poster="${poster}">
            <source src="${src}" type="video/mp4" />
          </video>
          <div class="about-video-card-body">
            <span>${copy.aboutVideoLabel} ${number}</span>
            <strong>${copy.aboutVideoCaption}</strong>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderBenefits(items) {
  selectors.benefitGrid.innerHTML = items
    .map(
      ([number, title, copy]) => `
        <article class="benefit-card">
          <span>${number}</span>
          <h3>${title}</h3>
          <p>${copy}</p>
        </article>
      `
    )
    .join("");
}

function renderProperties(items) {
  const copy = getCopy();
  selectors.propertyRail.innerHTML = items
    .map(
      (property) => {
        const imagePosition = property.imagePosition || "center";
        const imageSize = property.imageSize || "cover";
        return `
        <article class="property-card">
          <div class="property-visual" style="--property-image: url('${property.image}'); --property-position: ${imagePosition}; --property-size: ${imageSize}">
            <span class="property-status">${property.status}</span>
          </div>
          <div class="property-body">
            <h3>${property.title}</h3>
            <strong>${property.price}</strong>
            <div class="property-meta">${property.meta.map((item) => `<span>${item}</span>`).join("")}</div>
            <p>${property.logic}</p>
            <div class="locked-details">${copy.locked}</div>
            <div class="property-actions">
              <button class="button button-dark" type="button" data-property-action="details">${copy.requestDetails}</button>
              <button class="button button-outline" type="button" data-property-action="viewing">${copy.bookViewing}</button>
            </div>
          </div>
        </article>
      `;
      }
    )
    .join("");
}

function renderProcess(items) {
  selectors.processList.innerHTML = items
    .map(
      ([title, copy], index) => `
        <article class="process-step">
          <strong>${String(index + 1).padStart(2, "0")}</strong>
          <div>
            <h3>${title}</h3>
            <p>${copy}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderBuyerGrid(items) {
  selectors.buyerGrid.innerHTML = items
    .map(
      ([title, copy], index) => `
        <article class="buyer-card">
          <span>0${index + 1}</span>
          <h3>${title}</h3>
          <p>${copy}</p>
        </article>
      `
    )
    .join("");
}

function renderInvestment(items) {
  selectors.investmentGrid.innerHTML = items
    .map(
      (title, index) => `
        <article class="metric-card">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <h3>${title}</h3>
        </article>
      `
    )
    .join("");
}

function renderProofMedia(item) {
  if (item.visualTitle) {
    return `
      <div class="proof-media proof-visual-card" style="--proof-bg: url('${item.media}'); --proof-position: ${item.mediaPosition || "center"}">
        <div class="proof-visual-brand">IMMO ALL IN</div>
        <div class="proof-visual-text">
          <strong>${item.visualTitle}</strong>
          <p>${item.visualCopy}</p>
        </div>
      </div>
    `;
  }

  if (item.media.endsWith(".mp4")) {
    return `
      <video class="proof-media" muted loop playsinline controls preload="metadata" style="object-position: ${item.mediaPosition || "center"}">
        <source src="${item.media}" type="video/mp4" />
      </video>
    `;
  }
  return `<img class="proof-media" src="${item.media}" alt="${item.title}" style="object-position: ${item.mediaPosition || "center"}" />`;
}

function renderProof(items) {
  selectors.proofGrid.innerHTML = items
    .map(
      (item) => `
        <article class="proof-card proof-card-rich">
          ${renderProofMedia(item)}
          <div class="proof-card-body">
            <span>${item.label}</span>
            <h3>${item.title}</h3>
            <p>${item.copy}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderFaq(items) {
  selectors.faqList.innerHTML = items
    .map(
      (item) => `
        <article class="qa-slide" aria-label="${item.number}">
          <div class="qa-brand">IMMO ALL IN</div>
          <div class="qa-tab">Q & A</div>
          <div class="qa-panel">
            <div class="qa-row qa-question">
              <strong>Q</strong>
              <p>${item.question}</p>
            </div>
            <div class="qa-row qa-answer">
              <strong>A</strong>
              <p>${item.answer}</p>
            </div>
          </div>
          <span class="qa-count">${item.number} / 03</span>
        </article>
      `
    )
    .join("");
}

function renderAll() {
  const copy = getCopy();
  document.documentElement.lang = currentLanguage;
  document.title = copy.title;

  Object.entries(copy).forEach(([key, value]) => {
    if (typeof value === "string") {
      setText(key, value);
    }
  });
  setAttributes(copy);

  renderTrust(copy.trust);
  renderScenarios(copy.scenarios);
  renderPrivateList(copy.privateBenefits);
  renderActivityVideos(activityVideos, copy);
  renderAboutVideos(aboutVideos, copy);
  renderBenefits(copy.benefits);
  renderProperties(copy.properties);
  renderProcess(copy.process);
  renderBuyerGrid(copy.buyers);
  renderInvestment(copy.investmentMetrics);
  renderProof(copy.proof);
  renderFaq(copy.faq);
  calculateCosts();
}

function setLanguage(language) {
  currentLanguage = content[language] ? language : "ru";
  localStorage.setItem("immo-all-in-language", currentLanguage);
  selectors.languageButtons.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === currentLanguage);
  });
  renderAll();
}

function inferLanguage() {
  const params = new URLSearchParams(window.location.search);
  const explicit = params.get("lang");
  if (content[explicit]) return explicit;
  const source = `${params.get("utm_source") || ""} ${document.referrer || ""}`.toLowerCase();
  if (source.includes("instagram")) return "ru";
  const saved = localStorage.getItem("immo-all-in-language");
  if (content[saved]) return saved;
  const browserLanguage = navigator.language.toLowerCase();
  if (browserLanguage.startsWith("de")) return "de";
  if (browserLanguage.startsWith("ru") || browserLanguage.startsWith("uk")) return "ru";
  return "en";
}

function calculateCosts() {
  if (!selectors.calculatorForm) return;
  const copy = getCopy();
  const form = selectors.calculatorForm;
  const price = Number(form.price.value) || 0;
  const hasBroker = form.has_broker.checked;
  const hasMortgage = form.has_mortgage.checked;
  const loanAmount = Number(form.loan_amount.value) || 0;

  selectors.loanField.hidden = !hasMortgage;

  const costs = [
    [copy.costLabels.purchase, price],
    [copy.costLabels.transfer, price * 0.035],
    [copy.costLabels.land, price * 0.011],
  ];

  if (hasBroker) costs.push([copy.costLabels.broker, price * 0.036]);
  costs.push([copy.costLabels.notary, price * 0.02]);
  if (hasMortgage) costs.push([copy.costLabels.mortgage, loanAmount * 0.012]);

  const total = costs.reduce((sum, [, value]) => sum + value, 0);
  selectors.costOutput.innerHTML = `
    ${costs.map(([label, value]) => `<div class="cost-line"><span>${label}</span><strong>${money(value)}</strong></div>`).join("")}
    <div class="cost-line cost-total"><span>${copy.costLabels.total}</span><strong>${money(total)}</strong></div>
    <p class="legal-note">${copy.costLabels.note}</p>
  `;
}

function formToObject(form) {
  const data = {};
  const formData = new FormData(form);
  formData.forEach((value, key) => {
    if (value instanceof File) {
      data[key] = value.name || "";
    } else {
      data[key] = value;
    }
  });
  form.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    data[input.name] = input.checked;
  });
  return data;
}

function createRecord(collection, data) {
  const id = window.crypto && window.crypto.randomUUID ? window.crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
  const config = window.IMMO_ALL_IN_CONFIG || {};
  return {
    id,
    record_type: collection,
    ...data,
    preferred_language: currentLanguage,
    notification_email: config.notificationEmail || "",
    page_url: window.location.href,
    user_agent: navigator.userAgent,
    created_at: new Date().toISOString(),
  };
}

function storeRecord(collection, record) {
  const key = `immo-all-in-${collection}`;
  const previous = JSON.parse(localStorage.getItem(key) || "[]");
  previous.push(record);
  localStorage.setItem(key, JSON.stringify(previous));
}

async function sendRecordToEndpoint(record) {
  const config = window.IMMO_ALL_IN_CONFIG || {};
  const endpoint = (config.formEndpoint || "").trim();
  if (!endpoint) return { enabled: false, ok: true };
  const contentType = config.formEndpointContentType || "application/json";
  const body = contentType === "application/json" ? JSON.stringify(record) : JSON.stringify(record);

  const response = await fetch(endpoint, {
    method: config.formEndpointMethod || "POST",
    mode: config.formEndpointMode || "cors",
    headers: { "Content-Type": contentType },
    body,
  });

  return { enabled: true, ok: response.ok || response.type === "opaque" };
}

async function persistSubmission(collection, data) {
  const record = createRecord(collection, data);
  storeRecord(collection, record);

  try {
    const delivery = await sendRecordToEndpoint(record);
    return { record, delivery };
  } catch (error) {
    return { record, delivery: { enabled: true, ok: false, error } };
  }
}

function setStatus(node, message, delivery) {
  if (!node) return;
  node.textContent = delivery && delivery.enabled && !delivery.ok ? `${message} ${getCopy().deliveryError}` : message;
}

function revealExtendedForm() {
  selectors.extendedForm.hidden = false;
  selectors.extendedForm.scrollIntoView({ behavior: "smooth", block: "center" });
}

async function handleLeadSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const honeypot = form.querySelector('[name="company_fax"]');
  if (honeypot && honeypot.value) return;
  const { delivery } = await persistSubmission("client-leads", formToObject(form));
  const status = form.querySelector("[data-form-status], [data-final-status]");
  setStatus(status, getCopy().thanksLead, delivery);
  revealExtendedForm();
}

async function handleOwnerSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const { delivery } = await persistSubmission("owner-leads", formToObject(form));
  const status = form.querySelector("[data-owner-status]");
  setStatus(status, getCopy().thanksOwner, delivery);
}

async function handleExtendedSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const { delivery } = await persistSubmission("client-preferences", formToObject(form));
  const status = form.querySelector("[data-extended-status]");
  setStatus(status, getCopy().thanksExtended, delivery);
}

function bindEvents() {
  window.addEventListener("scroll", () => {
    selectors.header.classList.toggle("is-scrolled", window.scrollY > 24);
  });

  selectors.languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });

  selectors.calculatorForm.addEventListener("input", calculateCosts);
  selectors.calculatorForm.addEventListener("change", calculateCosts);

  selectors.leadForms.forEach((form) => {
    form.addEventListener("submit", handleLeadSubmit);
  });

  selectors.ownerForm.addEventListener("submit", handleOwnerSubmit);
  selectors.extendedForm.addEventListener("submit", handleExtendedSubmit);

  document.addEventListener("click", (event) => {
    const action = event.target.closest("[data-property-action]");
    if (!action) return;
    document.querySelector("#lead").scrollIntoView({ behavior: "smooth" });
  });
}

bindEvents();
setLanguage(inferLanguage());
