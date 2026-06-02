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

const seoPages = {
  ru: {
    locale: "ru_RU",
    pages: {
      home: {
        path: "/",
        section: "top",
        h1: "Недвижимость и инвестиции в Австрии",
        title: "IMMO ALL IN - Недвижимость и инвестиции в Австрии",
        description:
          "Покупка, продажа и инвестиции в недвижимость в Австрии. Персональное сопровождение, аналитика и доступ к off-market возможностям.",
        ogTitle: "IMMO ALL IN - Private Real Estate Advisory",
        ogDescription: "Недвижимость и инвестиции в Австрии с персональным сопровождением.",
      },
      purchase: {
        path: "/purchase",
        section: "buying",
        h1: "Покупка недвижимости в Австрии",
        title: "Покупка недвижимости в Австрии | IMMO ALL IN",
        description:
          "Персональное сопровождение покупки недвижимости в Австрии. Аналитика, стратегия, проверка объекта и координация сделки.",
        ogTitle: "Покупка недвижимости в Австрии",
        ogDescription: "Private advisory при покупке недвижимости в Австрии.",
      },
      expenses: {
        path: "/expenses",
        section: "calculator",
        h1: "Расходы при покупке недвижимости",
        title: "Расходы при покупке недвижимости в Австрии | IMMO ALL IN",
        description:
          "Налоги, регистрационные сборы, нотариальные и сопутствующие расходы при покупке недвижимости в Австрии.",
        ogTitle: "Расходы при покупке недвижимости",
        ogDescription: "Структура расходов и сопровождение сделки в Австрии.",
      },
      owners: {
        path: "/owners",
        section: "owners",
        h1: "Сопровождение собственников недвижимости",
        title: "Сопровождение собственников недвижимости | IMMO ALL IN",
        description:
          "Поддержка собственников недвижимости в Австрии: продажа, аренда, сопровождение и координация процессов.",
        ogTitle: "Сопровождение собственников",
        ogDescription: "Персональный подход к управлению и сопровождению недвижимости.",
      },
      investments: {
        path: "/investments",
        section: "invest",
        h1: "Инвестиционная недвижимость в Австрии",
        title: "Инвестиционная недвижимость в Австрии | IMMO ALL IN",
        description:
          "Инвестиционная недвижимость в Австрии с фокусом на стратегию, доходность и долгосрочную ценность актива.",
        ogTitle: "Инвестиции в недвижимость Австрии",
        ogDescription: "Private advisory для инвесторов в недвижимость Австрии.",
      },
      about: {
        path: "/about",
        section: "about",
        h1: "Подход IMMO ALL IN",
        title: "О компании IMMO ALL IN | Вена, Австрия",
        description:
          "Команда IMMO ALL IN сопровождает сделки с недвижимостью в Австрии, объединяя стратегию, аналитику и индивидуальный подход.",
        ogTitle: "IMMO ALL IN - О нас",
        ogDescription: "Люди, экспертиза, стратегия и результат.",
      },
      contacts: {
        path: "/contacts",
        section: "contacts",
        h1: "Контакты",
        title: "Контакты IMMO ALL IN | Вена, Австрия",
        description:
          "Свяжитесь с командой IMMO ALL IN для обсуждения покупки, продажи или инвестиционной недвижимости в Австрии.",
        ogTitle: "Контакты IMMO ALL IN",
        ogDescription: "Персональная консультация и сопровождение в Австрии.",
      },
    },
  },
  en: {
    locale: "en_US",
    pages: {
      home: {
        path: "/",
        section: "top",
        h1: "Real Estate and Investments in Austria",
        title: "IMMO ALL IN - Real Estate and Investments in Austria",
        description:
          "Buying, selling and investing in real estate in Austria. Personal advisory, market analysis and access to discreet opportunities.",
        ogTitle: "IMMO ALL IN - Private Real Estate Advisory",
        ogDescription: "Real estate and investments in Austria with personal advisory support.",
      },
      purchase: {
        path: "/purchase",
        section: "buying",
        h1: "Buying Property in Austria",
        title: "Buying Property in Austria | IMMO ALL IN",
        description:
          "Personal advisory for buying property in Austria. Analysis, strategy, property review and transaction coordination.",
        ogTitle: "Buying Property in Austria",
        ogDescription: "Private advisory for buying property in Austria.",
      },
      expenses: {
        path: "/expenses",
        section: "calculator",
        h1: "Costs When Buying Property",
        title: "Costs When Buying Property in Austria | IMMO ALL IN",
        description:
          "Taxes, registration fees, notarial costs and related expenses when buying property in Austria.",
        ogTitle: "Costs When Buying Property",
        ogDescription: "Cost structure and transaction advisory in Austria.",
      },
      owners: {
        path: "/owners",
        section: "owners",
        h1: "Advisory for Property Owners",
        title: "Advisory for Property Owners | IMMO ALL IN",
        description:
          "Support for property owners in Austria: sale, rental, advisory and process coordination.",
        ogTitle: "Advisory for Property Owners",
        ogDescription: "A personal approach to property management, sale and owner advisory.",
      },
      investments: {
        path: "/investments",
        section: "invest",
        h1: "Investment Property in Austria",
        title: "Investment Property in Austria | IMMO ALL IN",
        description:
          "Investment property in Austria with a focus on strategy, yield and long-term asset value.",
        ogTitle: "Real Estate Investment in Austria",
        ogDescription: "Private advisory for real estate investors in Austria.",
      },
      about: {
        path: "/about",
        section: "about",
        h1: "The IMMO ALL IN Approach",
        title: "About IMMO ALL IN | Vienna, Austria",
        description:
          "The IMMO ALL IN team advises on real estate transactions in Austria with strategy, analysis and a personal approach.",
        ogTitle: "IMMO ALL IN - About Us",
        ogDescription: "People, expertise, strategy and result.",
      },
      contacts: {
        path: "/contacts",
        section: "contacts",
        h1: "Contacts",
        title: "Contacts IMMO ALL IN | Vienna, Austria",
        description:
          "Contact the IMMO ALL IN team to discuss buying, selling or investing in real estate in Austria.",
        ogTitle: "Contacts IMMO ALL IN",
        ogDescription: "Personal consultation and real estate advisory in Austria.",
      },
    },
  },
  de: {
    locale: "de_AT",
    pages: {
      home: {
        path: "/",
        section: "top",
        h1: "Immobilien und Kapitalanlagen in Österreich",
        title: "IMMO ALL IN - Immobilien und Kapitalanlagen in Österreich",
        description:
          "Kauf, Verkauf und Investitionen in Immobilien in Österreich. Persönliche Beratung, Analyse und Zugang zu diskreten Möglichkeiten.",
        ogTitle: "IMMO ALL IN - Private Immobilienberatung",
        ogDescription: "Immobilien und Kapitalanlagen in Österreich mit persönlicher Beratung.",
      },
      purchase: {
        path: "/purchase",
        section: "buying",
        h1: "Immobilienkauf in Österreich",
        title: "Immobilienkauf in Österreich | IMMO ALL IN",
        description:
          "Persönliche Begleitung beim Immobilienkauf in Österreich. Analyse, Strategie, Objektprüfung und Koordination der Transaktion.",
        ogTitle: "Immobilienkauf in Österreich",
        ogDescription: "Private Beratung beim Immobilienkauf in Österreich.",
      },
      expenses: {
        path: "/expenses",
        section: "calculator",
        h1: "Kosten beim Immobilienkauf",
        title: "Kosten beim Immobilienkauf in Österreich | IMMO ALL IN",
        description:
          "Steuern, Grundbuchgebühren, notarielle Kosten und weitere Nebenkosten beim Immobilienkauf in Österreich.",
        ogTitle: "Kosten beim Immobilienkauf",
        ogDescription: "Kostenstruktur und Begleitung der Transaktion in Österreich.",
      },
      owners: {
        path: "/owners",
        section: "owners",
        h1: "Begleitung für Immobilieneigentümer",
        title: "Begleitung für Immobilieneigentümer | IMMO ALL IN",
        description:
          "Unterstützung für Immobilieneigentümer in Österreich: Verkauf, Vermietung, Beratung und Prozesskoordination.",
        ogTitle: "Begleitung für Eigentümer",
        ogDescription: "Persönlicher Ansatz für Verwaltung, Verkauf und Begleitung von Immobilien.",
      },
      investments: {
        path: "/investments",
        section: "invest",
        h1: "Anlageimmobilien in Österreich",
        title: "Anlageimmobilien in Österreich | IMMO ALL IN",
        description:
          "Anlageimmobilien in Österreich mit Fokus auf Strategie, Rendite und langfristigen Vermögenswert.",
        ogTitle: "Immobilieninvestitionen in Österreich",
        ogDescription: "Private Beratung für Immobilieninvestoren in Österreich.",
      },
      about: {
        path: "/about",
        section: "about",
        h1: "Der Ansatz von IMMO ALL IN",
        title: "Über IMMO ALL IN | Wien, Österreich",
        description:
          "Das Team von IMMO ALL IN begleitet Immobilientransaktionen in Österreich mit Strategie, Analyse und persönlicher Beratung.",
        ogTitle: "IMMO ALL IN - Über uns",
        ogDescription: "Menschen, Expertise, Strategie und Ergebnis.",
      },
      contacts: {
        path: "/contacts",
        section: "contacts",
        h1: "Kontakt",
        title: "Kontakt IMMO ALL IN | Wien, Österreich",
        description:
          "Kontaktieren Sie das Team von IMMO ALL IN, um Kauf, Verkauf oder Kapitalanlage in Immobilien in Österreich zu besprechen.",
        ogTitle: "Kontakt IMMO ALL IN",
        ogDescription: "Persönliche Beratung und Immobilienbegleitung in Österreich.",
      },
    },
  },
};

const seoSectionMap = {
  top: "home",
  properties: "home",
  buying: "purchase",
  private: "purchase",
  calculator: "expenses",
  buyers: "expenses",
  owners: "owners",
  invest: "investments",
  about: "about",
  contacts: "contacts",
  request: "home",
};

const seoPathMap = {
  "/": "home",
  "/index.html": "home",
  "/purchase": "purchase",
  "/purchase/": "purchase",
  "/expenses": "expenses",
  "/expenses/": "expenses",
  "/owners": "owners",
  "/owners/": "owners",
  "/investments": "investments",
  "/investments/": "investments",
  "/about": "about",
  "/about/": "about",
  "/contacts": "contacts",
  "/contacts/": "contacts",
};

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
    navAbout: "О нас",
    navContacts: "Контакты",
    heroEyebrow: "Закрытый список покупателей · Вена · Австрия",
    heroTitle: "Покупка недвижимости в Австрии без хаоса и непонятных шагов",
    heroSubtitle:
      "Immo ALL IN помогает пройти путь от идеи и подбора объекта до просмотра, расчета расходов, проверки следующих шагов и сопровождения сделки в Австрии.",
    heroSubtitleNote: "Индивидуальный подход. Конфиденциальность. Надежность на каждом этапе.",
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
    contactIntro: "Основной канал связи – профиль Immo ALL IN и телефон из профиля.",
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
    thanksLead: "Готово. Заявка сохранена в прототипе, следующий шаг – уточнить параметры подбора.",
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
    navAbout: "About",
    navContacts: "Contacts",
    heroEyebrow: "Private Buyer List · Vienna · Austria",
    heroTitle: "Buy Property in Austria with Clarity and Local Support",
    heroSubtitle:
      "Immo ALL IN helps you move from idea and property search to viewing, cost planning, next-step coordination and transaction support in Austria.",
    heroSubtitleNote: "Individual approach. Confidentiality. Reliability at every stage.",
    heroPrimary: "Get Early Access to Properties",
    heroSecondary: "View Current Properties",
    heroFormLabel: "Immo ALL IN Private Buyer List",
    heroFormTitle: "Early access and cost estimate",
    heroMicrocopy: "Registered clients receive new properties and private opportunities before wider publication.",
    profileBioLabel: "Immo ALL IN profile",
    profileBio: "Real estate in Austria: buying, renting, investing, selling and full-cycle support.",
    profileCta: "Message us on Instagram",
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
    activityTitle: "Inside IMMO ALL IN",
    activityCopy:
      "Videos from the Instagram archive show meetings, properties, events and everyday work behind the scenes. Scroll right and play the clips directly on the page.",
    activityCardLabel: "Video",
    aboutVideoLabel: "Video",
    aboutVideoCaption: "From the IMMO ALL IN archive",
    benefitsKicker: "Full-cycle support",
    benefitsTitle: "One team for search, transaction and next steps",
    propertiesKicker: "Properties and advisory areas",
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
    socialTitle: "How IMMO ALL IN explains the market and shows the team at work",
    aboutKicker: "Meet Immo ALL IN",
    aboutTitle: "The client is not left alone",
    aboutCopy:
      "IMMO ALL IN was shaped by practical experience: buyers, owners and investors need more than a list of options. They need a team that explains the steps, coordinates the details and turns goals, budget, risks, documents and negotiations into a clear plan.",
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
    footerCopy: "Real estate in Austria with clear guidance for buyers, investors, tenants and owners.",
    stickyCta: "Get Early Access",
    thanksLead: "Thank you. Your enquiry has been saved; the next step is to refine the search criteria.",
    thanksOwner: "Thank you. The property details have been saved and the team will contact you about the next step.",
    thanksExtended: "Thank you. The additional details have been saved.",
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
        status: "Investment focus",
        logic: "An additional investment focus from IMMO ALL IN materials: projects outside Austria are reviewed by entry budget, rules, risks and holding strategy.",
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
    investmentMetrics: ["Possible rent", "Gross yield", "Vacancy risk", "Location liquidity", "Renovation risk", "Resale", "Long-term demand", "Risk level"],
    proof: [
      {
        label: "Post",
        title: "3 myths about real estate",
        copy: "The material explains why a beautiful property alone does not guarantee a good transaction: documents, structure, taxes, timing and strategy matter.",
        media: "assets/instagram/myths-cover.jpg",
        mediaPosition: "center",
        visualTitle: "3 Real Estate Myths That Get in the Way of Better Decisions",
        visualCopy: "And what actually matters in a transaction.",
      },
      {
        label: "Material",
        title: "Investing abroad",
        copy: "It starts with the right questions: country, budget, ownership rules, taxes, liquidity and exit strategy matter more than emotion.",
        media: "assets/instagram/invest-abroad-question.jpg",
        mediaPosition: "center",
        visualTitle: "Would you invest in property abroad?",
        visualCopy: "The decision should be based on local rules, numbers, risks and a clear ownership scenario.",
      },
      {
        label: "Material",
        title: "Buying, renting and investing",
        copy: "IMMO ALL IN works with different client scenarios and places special value on private opportunities that are not publicly available.",
        media: "assets/instagram/immo-team-offmarket.jpg",
        mediaPosition: "center",
        visualTitle: "The IMMO team works across buying, renting and investment",
        visualCopy: "Especially with exclusive and off-market properties that are not publicly available.",
      },
      {
        label: "Material",
        title: "Cyprus as an investment location",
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
    navAbout: "Über uns",
    navContacts: "Kontakt",
    heroEyebrow: "Vormerkliste für Kaufinteressenten · Wien · Österreich",
    heroTitle: "Immobilien in Österreich klar, transparent und begleitet kaufen",
    heroSubtitle:
      "Immo ALL IN begleitet von der Idee und Objektsuche bis zu Besichtigung, Kostenplanung, Abstimmung der nächsten Schritte und Unterstützung im Kaufprozess.",
    heroSubtitleNote: "Persönlich. Vertraulich. Verlässlich in jeder Phase.",
    heroPrimary: "Frühzeitigen Zugang erhalten",
    heroSecondary: "Aktuelle Objekte ansehen",
    heroFormLabel: "Vormerkliste für Kaufinteressenten",
    heroFormTitle: "Frühzugang und Kostenübersicht",
    heroMicrocopy: "Registrierte Kundinnen und Kunden erhalten neue Objekte und Vorabangebote vor der breiten Veröffentlichung.",
    profileBioLabel: "Profil von Immo ALL IN",
    profileBio: "Immobilien in Österreich: kaufen, mieten, investieren, verkaufen und umfassend begleiten lassen.",
    profileCta: "Auf Instagram schreiben",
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
    privateCopy: "Registrieren Sie sich, um passende Angebote früher zu erhalten, das Kaufbudget besser einzuschätzen und Entscheidungen mit mehr Ruhe zu treffen.",
    activityKicker: "Teamaktivität",
    activityTitle: "Einblicke in IMMO ALL IN",
    activityCopy:
      "Videos aus dem Instagram-Archiv zeigen Termine, Objekte, Veranstaltungen und Arbeitsmomente des Teams. Scrollen Sie nach rechts und starten Sie die Clips direkt auf der Seite.",
    activityCardLabel: "Video",
    aboutVideoLabel: "Video",
    aboutVideoCaption: "Aus dem Archiv von IMMO ALL IN",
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
      "Das Team prüft Einstiegspreis, mögliche Miete, Liquidität der Lage, Kosten, Sanierungsrisiko und das langfristige Halteszenario.",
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
    socialTitle: "Wie IMMO ALL IN den Markt erklärt und Einblicke in die Arbeit gibt",
    aboutKicker: "Über Immo ALL IN",
    aboutTitle: "Der Kunde bleibt nicht allein",
    aboutCopy:
      "IMMO ALL IN entstand aus praktischer Erfahrung: Wer kauft, verkauft oder investiert, braucht mehr als eine Liste von Optionen. Entscheidend ist ein Team, das Schritte erklärt, Details koordiniert und Ziele, Budget, Risiken, Unterlagen und Verhandlungen in einen klaren Plan übersetzt.",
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
      "Bildmaterial und Texte wurden aus dem Instagram-Archiv von IMMO ALL IN adaptiert. Rechtliche Hinweise und Kostenangaben sind allgemein und vor Veröffentlichung zu prüfen.",
    footerCopy: "Immobilien in Österreich mit klarer Beratung für Käufer, Kapitalanleger, Mieter und Eigentümer.",
    stickyCta: "Frühzugang erhalten",
    thanksLead: "Vielen Dank. Ihre Anfrage wurde gespeichert; im nächsten Schritt werden die Suchkriterien präzisiert.",
    thanksOwner: "Vielen Dank. Die Objektdaten wurden gespeichert und das Team meldet sich zum nächsten Schritt.",
    thanksExtended: "Vielen Dank. Die zusätzlichen Angaben wurden gespeichert.",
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
      ["Kapitalanlage", "Ich möchte investieren", "Für Rendite, Liquidität der Lage und langfristige Anlagestrategie."],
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
    investmentMetrics: ["Mögliche Miete", "Bruttorendite", "Leerstandsrisiko", "Liquidität der Lage", "Sanierungsrisiko", "Wiederverkauf", "Langfristige Nachfrage", "Risikostufe"],
    proof: [
      {
        label: "Beitrag",
        title: "3 Mythen über Immobilien",
        copy: "Der Beitrag erklärt, warum ein schönes Objekt allein keine gute Transaktion garantiert: Unterlagen, Struktur, Steuern, Zeitplan und Strategie zählen.",
        media: "assets/instagram/myths-cover.jpg",
        mediaPosition: "center",
        visualTitle: "3 Immobilienmythen, die bessere Entscheidungen erschweren",
        visualCopy: "Und worauf es bei einer Transaktion wirklich ankommt.",
      },
      {
        label: "Material",
        title: "Auslandsinvestitionen",
        copy: "Der Beitrag stellt die richtigen Einstiegsfragen: Land, Budget, Eigentumsregeln, Steuern, Liquidität und Verkaufsstrategie zählen mehr als Emotion.",
        media: "assets/instagram/invest-abroad-question.jpg",
        mediaPosition: "center",
        visualTitle: "Würden Sie in Immobilien im Ausland investieren?",
        visualCopy: "Die Entscheidung sollte auf Regeln, Zahlen, Risiken und einem klaren Halteszenario beruhen.",
      },
      {
        label: "Material",
        title: "Kauf, Miete und Kapitalanlage",
        copy: "IMMO ALL IN arbeitet mit unterschiedlichen Kundenszenarien und legt besonderen Wert auf private Angebote, die nicht öffentlich verfügbar sind.",
        media: "assets/instagram/immo-team-offmarket.jpg",
        mediaPosition: "center",
        visualTitle: "Das IMMO Team begleitet Kauf, Miete und Kapitalanlage",
        visualCopy: "Vor allem mit diskreten Objekten, die nicht öffentlich verfügbar sind.",
      },
      {
        label: "Material",
        title: "Zypern als Anlagestandort",
        copy: "Ein Beispiel für den internationalen Anlageblick: Land, Steuern, Marktdynamik und ein klarer Einstieg für Kapitalanleger.",
        media: "assets/instagram/cyprus-investor-country.jpg",
        mediaPosition: "center",
        visualTitle: "Zypern zieht Kapitalanleger an",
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
          "Diese Frage stellen sich viele. Den perfekten Moment gibt es selten. Entscheidend sind ein klarer Plan, belastbare Zahlen und ein Szenario, in dem die Entscheidung nachvollziehbar wird.",
      },
    ],
  },
};

const contentOverrides = {
  ru: {
    title: "IMMO ALL IN - Недвижимость и инвестиции в Австрии",
    heroImageAlt: "Недвижимость и инвестиции в Австрии",
    processImageAlt: "Основательница IMMO ALL IN в офисе",
    ownersImageAlt: "Сопровождение собственников недвижимости",
    contactImageAlt: "Подход IMMO ALL IN",
    navProperties: "Объекты",
    navBuying: "Покупка",
    navCalculator: "Расходы",
    navOwners: "Собственникам",
    heroEyebrow: "Недвижимость и инвестиции в Австрии",
    heroTitle: "IMMO ALL IN",
    heroSubtitle: "Недвижимость и инвестиции в Австрии с профессиональным сопровождением.",
    heroSubtitleNote: "Индивидуальный подход. Конфиденциальность. Надежность на каждом этапе.",
    heroPrimary: "Написать в WhatsApp",
    heroSecondary: "Задать вопрос",
    heroFormLabel: "Ваш запрос",
    heroFormTitle: "Персональная консультация по недвижимости и инвестициям в Австрии.",
    heroMicrocopy: "Ваш запрос будет обработан конфиденциально и индивидуально.",
    heroConsentText: "Отправляя форму, вы соглашаетесь на обработку персональных данных.",
    profileBioLabel: "Профиль IMMO ALL IN",
    profileBio: "Недвижимость в Австрии: покупка, аренда, инвестиции, продажа и сопровождение полного цикла.",
    profileCta: "Написать в профиль",
    fieldPhone: "Телефон / WhatsApp",
    fieldEmail: "Электронная почта",
    goalAria: "Направление",
    goalBuy: "Покупка",
    goalRent: "Аренда",
    goalInvest: "Инвестиции",
    goalSell: "Продажа",
    goalOffMarket: "Закрытые объекты",
    consentProcessing: "Согласие на обработку персональных данных.",
    formSubmit: "Отправить запрос",
    scenarioKicker: "Направления сопровождения",
    scenarioTitle: "Как мы можем быть полезны",
    privateKicker: "Процесс сопровождения",
    privateTitle: "Как проходит покупка недвижимости",
    privateTitleHighlight: "покупка",
    privateCopy:
      "IMMO ALL IN сопровождает клиента на каждом этапе сделки — от первого запроса до завершения покупки и передачи объекта.",
    privateCta: "Назначить консультацию",
    privateTrust: "Каждый запрос рассматривается конфиденциально.",
    benefitsKicker: "Как проходит сопровождение",
    benefitsTitle: "Спокойная структура вместо хаоса",
    propertiesKicker: "Объекты",
    propertiesTitle: "IMMO ALL IN предложения",
    propertiesCta: "Оставить запрос",
    processKicker: "IMMO ALL IN · Покупка недвижимости в Австрии",
    processTitle: "Покупка недвижимости в Австрии",
    processSubtitle: "с профессиональным сопровождением",
    processStageTitle: "Этапы сопровождения",
    processNote: "Информация носит общий характер и предоставляется в рамках консультационного сопровождения.",
    calculatorKicker: "IMMO ALL IN · Покупка недвижимости в Австрии",
    calculatorTitle: "Предварительная оценка бюджета покупки",
    calculatorCopy: "Оценка структуры расходов при покупке недвижимости в Австрии.",
    calculatorTrustSecure: "Конфиденциально и безопасно",
    calculatorTrustPersonal: "Индивидуальный подход и личное сопровождение",
    calcFormTitle: "Предварительный расчет",
    calcFormSubtitle: "Введите основные параметры объекта",
    calcPrice: "Цена объекта",
    calcObjectType: "Тип недвижимости",
    calcFinancing: "Финансирование",
    calcBroker: "Посредническая комиссия",
    calcLanguage: "Язык консультации",
    calcCta: "Получить персональную консультацию",
    calculatorTrust: "Команда IMMO ALL IN свяжется с вами для индивидуального сопровождения сделки.",
    financingNone: "Без финансирования",
    financingMortgage: "Ипотечное сопровождение",
    typeApartment: "Квартира",
    typeHouse: "Дом",
    typeVilla: "Вилла / Дом",
    typeCommercial: "Коммерческая недвижимость",
    buyersKicker: "Для иностранных покупателей",
    buyersTitle: "Покупка недвижимости в Австрии уверенно и без лишних сложностей",
    buyersCopy: "Правила покупки зависят от гражданства, статуса проживания и федеральной земли.",
    buyersCta: "Получить консультацию",
    investmentKicker: "Для инвесторов",
    investmentTitle: "Недвижимость как стратегия капитала",
    investmentCopy:
      "Инвестиционное решение должно быть взвешенным и обоснованным. Мы анализируем не только объект, но и его потенциал в долгосрочной перспективе.",
    investmentStrategyTitle: "Нужна персональная стратегия инвестирования?",
    investmentStrategyCopy: "Мы поможем оценить объект, рассчитать доходность и сопроводим сделку на каждом этапе.",
    investmentCta: "Получить консультацию",
    ownersKicker: "IMMO ALL IN · Для собственников",
    ownersTitle: "Продажа и аренда недвижимости с профессиональным сопровождением",
    ownersCopy:
      "Сопровождение продажи и аренды недвижимости в Австрии для частных собственников и инвесторов.",
    ownerFormTitle: "Персональный запрос",
    ownerFormCopy:
      "Оставьте информацию об объекте, и команда IMMO ALL IN свяжется с вами для дальнейшего сопровождения.",
    ownerFirstNamePlaceholder: "Ваше имя",
    ownerLastNamePlaceholder: "Ваша фамилия",
    ownerEmailPlaceholder: "Ваша электронная почта",
    ownerPhonePlaceholder: "Ваш номер телефона",
    ownerPropertyTypePlaceholder: "Выберите тип объекта",
    ownerDistrictPlaceholder: "Локация или район",
    ownerAreaPlaceholder: "Площадь объекта",
    ownerGoalPlaceholder: "Выберите цель",
    ownerCommentPlaceholder: "Дополнительная информация об объекте",
    ownerPhotoUploadText: "Загрузить фотографии объекта",
    ownerPhotoUploadHint: "Перетащите файлы сюда или выберите на устройстве",
    ownerDistrict: "Локация объекта",
    ownerArea: "Площадь, м²",
    ownerSubmit: "Отправить запрос",
    ownerMicrocopy: "Каждый запрос рассматривается индивидуально.",
    aboutKicker: "Подход IMMO ALL IN",
    aboutTitle: "Люди. Экспертиза. Стратегия. Результат.",
    aboutCopy:
      "IMMO ALL IN сопровождает сделки с недвижимостью в Австрии, объединяя стратегию, аналитику и индивидуальный подход. Мы работаем в интересах клиента, обеспечивая качество, прозрачность и долгосрочный результат.",
    aboutCopyLead:
      "IMMO ALL IN сопровождает сделки с недвижимостью в Австрии, объединяя стратегию, аналитику и индивидуальный подход.",
    aboutCopyTail: "Мы работаем в интересах клиента, обеспечивая качество, прозрачность и долгосрочный результат.",
    aboutPrinciplesKicker: "Наши ключевые принципы",
    aboutCtaTitle: "Персональная консультация",
    aboutCtaText: "Обсудим ваши цели и подберем оптимальную стратегию инвестирования.",
    aboutCtaButton: "Назначить встречу",
    contactsKicker: "Подход IMMO ALL IN",
    contactsTitle: "Контакты",
    contactsCopy:
      "Свяжитесь с командой IMMO ALL IN для обсуждения покупки, продажи и инвестиционной недвижимости в Австрии.",
    contactAccent: "Персональный подход.\nКонфиденциальность.\nРезультат.",
    contactTitle: "Свяжитесь с нами",
    contactIntro: "Свяжитесь с командой IMMO ALL IN для обсуждения недвижимости в Австрии.",
    contactEmailLabel: "Электронная почта",
    contactAddressLabel: "Адрес",
    contactParkingLabel: "Парковка",
    contactParkingText: "Общественная парковка расположена рядом с офисом вдоль дороги. Оплатить можно с помощью приложения HANDYPARKEN.",
    contactBookButton: "Назначить встречу",
    contactMapPoint: "Erzherzog-Karl-Straße 25 / Top 1, 1220 Wien, Austria",
    contactMapButton: "Открыть локацию",
    contactMeetingTitle: "Встречи проводятся:",
    contactMeetingItem1: "по предварительной записи",
    contactMeetingItem2: "онлайн",
    contactMeetingItem3: "в офисе в Вене",
    contactMeetingCopy: "Мы ценим ваше время и обеспечиваем максимальную конфиденциальность.",
    leadKicker: "Персональный запрос",
    leadTitle: "Задайте вопрос команде IMMO ALL IN",
    leadCopy: "Оставьте контактные данные, и мы свяжемся с вами для персональной консультации.",
    footerCopy: "Вена, Австрия · +43 660 7793151 · office@immoallin.com",
    sourceNote: "Юридическая информация, политика конфиденциальности и условия использования доступны в подвале сайта.",
    stickyCta: "Отправить запрос",
    thanksLead: "Благодарим за обращение. Команда IMMO ALL IN свяжется с вами в ближайшее время.",
    thanksOwner: "Благодарим за обращение. Команда IMMO ALL IN свяжется с вами в ближайшее время.",
    thanksExtended: "Спасибо. Дополнительная информация сохранена.",
    requestDetails: "Оставить запрос",
    bookViewing: "Назначить встречу",
    locked: "Фотографии, документы и детали объекта будут добавлены после подготовки объектной витрины.",
    costLabels: {
      purchase: "Стоимость объекта",
      transfer: "Налог на приобретение · 3,5%",
      land: "Регистрация права собственности · 1,1%",
      broker: "Посредническая комиссия · 3% + 20% НДС",
      notary: "Ориентировочные расходы на сопровождение сделки",
      mortgage: "Ипотечное сопровождение",
      total: "Ориентировочный общий бюджет",
      note: "Расчет предварительный и не является юридической, налоговой или финансовой консультацией.",
    },
    scenarios: [
      ["01", "Покупка недвижимости", "Подбор объектов, юридическая проверка, сопровождение сделки и координация всех этапов покупки в Австрии."],
      ["02", "Инвестиционная недвижимость", "Объекты с фокусом на доходность, стратегию, ликвидность и долгосрочную ценность актива."],
      ["03", "Аренда недвижимости", "Подбор объектов для проживания с учетом ваших требований и полное сопровождение процесса аренды."],
      ["04", "Продажа и сопровождение собственников", "Подготовка объекта к продаже, стратегия реализации, работа с покупателями и сопровождение сделки."],
    ],
    privateBenefits: [
      ["01", "Персональная консультация", "Определяем ваши цели, бюджет и стратегию покупки."],
      ["02", "Подбор объектов", "Формируем индивидуальную подборку недвижимости с учетом ваших приоритетов."],
      ["03", "Аналитика и проверка", "Проверяем объект, документацию, юридические аспекты и инвестиционную логику."],
      ["04", "Координация сделки", "Сопровождаем переговоры, нотариальный процесс, финансирование и взаимодействие сторон."],
      ["05", "Завершение покупки", "Подписываем документы, передаем объект и продолжаем сопровождение после сделки."],
    ],
    benefits: [
      ["01", "Консультация", "Фиксируем цель, бюджет, сроки и ключевые ограничения."],
      ["02", "Стратегия", "Определяем лучший сценарий покупки, аренды, продажи или инвестирования."],
      ["03", "Подбор", "Отбираем объекты и возможности под реальные цели клиента."],
      ["04", "Сопровождение", "Координируем процесс, документы, просмотры и коммуникацию."],
    ],
    properties: [
      {
        title: "Объект 01",
        price: "в подготовке",
        meta: ["покупка", "Вена", "по запросу"],
        status: "Скоро",
        logic: "Здесь будет размещен первый объект после подготовки фотографий, описания и статуса доступности.",
        image: "assets/Фон 3. Как проходит покупка.png",
        imagePosition: "center",
      },
      {
        title: "Объект 02",
        price: "в подготовке",
        meta: ["инвестиции", "Австрия", "по запросу"],
        status: "Скоро",
        logic: "Место для инвестиционного объекта с краткой логикой, параметрами и возможностью запросить детали.",
        image: "assets/Фон 7. Инвесторам.png",
        imagePosition: "center",
      },
      {
        title: "Объект 03",
        price: "в подготовке",
        meta: ["аренда", "продажа", "по запросу"],
        status: "Скоро",
        logic: "Место для третьего объекта. Фото, параметры и описание будут добавлены после готовности материалов.",
        image: "assets/Фон 8. Собственникам.png",
        imagePosition: "center",
      },
    ],
    process: [
      ["Определение задачи", "Подбор стратегии покупки с учетом целей и бюджета."],
      ["Проверка статуса покупателя", "Анализ юридических и организационных условий сделки в Австрии."],
      ["Подбор объектов", "Подбор объектов под запрос и инвестиционные цели."],
      ["Организация просмотров", "Сопровождение на просмотрах и профессиональная оценка объекта."],
      ["Расчет полной стоимости", "Налоги, регистрация, сопровождение сделки и сопутствующие расходы."],
      ["Координация сделки", "Сопровождение процесса до завершения покупки и регистрации объекта."],
    ],
    buyers: [
      ["Граждане ЕС/ЕЭЗ и Швейцарии", "Покупка недвижимости обычно осуществляется на тех же условиях, что и для местных резидентов."],
      ["Покупатели из других стран", "В отдельных случаях требуется разрешение компетентного органа. Мы сопровождаем процесс получения."],
      ["Переезд в Австрию", "Учитываем инфраструктуру, школу, транспорт и повседневный комфорт для вас и вашей семьи."],
      ["Инвестиционный подход", "Анализируем ликвидность, доходность, арендный потенциал и структуру расходов."],
    ],
    investmentMetrics: [
      ["Доходность", "Оценка текущей и прогнозной доходности с учетом ключевых факторов."],
      ["Ликвидность района", "Анализ спроса, ограничений предложения и потенциала роста стоимости."],
      ["Риск простоя", "Вероятность периода простоя при аренде и способы минимизации."],
      ["Потенциал роста", "Перспективы увеличения стоимости объекта в средне- и долгосрочной перспективе."],
      ["Расходы", "Структура затрат, налоги, сборы и возможные дополнительные расходы."],
      ["Возможная аренда", "Потенциал и востребованность объекта на рынке аренды, уровень арендных ставок."],
      ["Перепродажа", "Легкость выхода из актива и прогнозируемый спрос при продаже."],
      ["Уровень риска", "Оценка рыночных, правовых и экономических рисков, влияющих на инвестицию."],
    ],
    principles: [
      ["01", "Интересы клиента", "Каждое решение принимается исходя из ваших целей и интересов."],
      ["02", "Прозрачность", "Честность и открытость на каждом этапе сотрудничества."],
      ["03", "Экспертиза", "Глубокое понимание рынка, аналитика и доступ к закрытым возможностям."],
      ["04", "Результат", "Мы отвечаем за качество сопровождения и финансовый результат."],
    ],
  },
  en: {
    title: "IMMO ALL IN - Real Estate Advisory in Austria",
    heroImageAlt: "Real estate and investments in Austria",
    processImageAlt: "Buying property in Austria",
    ownersImageAlt: "Support for property owners in Austria",
    contactImageAlt: "The IMMO ALL IN approach",
    navProperties: "Properties",
    navBuying: "Buying",
    navCalculator: "Costs",
    navOwners: "Owners",
    navAbout: "About",
    navContacts: "Contacts",
    heroEyebrow: "Real Estate and Investments in Austria",
    heroTitle: "IMMO ALL IN",
    heroSubtitle: "Property and investment advisory in Austria with discreet, professional guidance.",
    heroSubtitleNote: "Personal approach. Confidential handling. Reliable guidance at every stage.",
    heroPrimary: "Message on WhatsApp",
    heroSecondary: "Ask a Question",
    heroFormLabel: "Your Request",
    heroFormTitle: "A personal consultation on property and investment opportunities in Austria.",
    heroMicrocopy: "Your enquiry will be reviewed confidentially and with individual attention.",
    heroConsentText: "By submitting the form, you consent to the processing of your personal data.",
    profileBioLabel: "IMMO ALL IN Profile",
    profileBio: "Real estate in Austria: buying, renting, investing, selling and end-to-end transaction guidance.",
    profileCta: "Message us on Instagram",
    fieldPhone: "Phone / WhatsApp",
    goalAria: "Interest area",
    goalBuy: "Buying",
    goalRent: "Renting",
    goalInvest: "Investment",
    goalSell: "Selling",
    goalOffMarket: "Off-market",
    consentProcessing: "I consent to the processing of my request.",
    formSubmit: "Send Request",
    scenarioKicker: "Advisory Areas",
    scenarioTitle: "How We Can Help",
    privateKicker: "Advisory Process",
    privateTitle: "How the Purchase Process Works",
    privateTitleHighlight: "Purchase",
    privateCopy:
      "IMMO ALL IN guides clients through each stage of the transaction, from the first enquiry to purchase completion and handover.",
    privateCta: "Request a Consultation",
    privateTrust: "Every enquiry is treated confidentially.",
    benefitsKicker: "How the Advisory Works",
    benefitsTitle: "Clear Structure Instead of Uncertainty",
    propertiesKicker: "Properties",
    propertiesTitle: "IMMO ALL IN Opportunities",
    propertiesCta: "Send an Enquiry",
    processImageAlt: "Founder of IMMO ALL IN in the office",
    processKicker: "IMMO ALL IN · Buying Property in Austria",
    processTitle: "Buying Property in Austria",
    processSubtitle: "with Professional Support",
    processStageTitle: "Support Stages",
    processNote: "General information provided as part of advisory support. It does not replace independent legal, tax, financing or notarial advice.",
    calculatorKicker: "IMMO ALL IN · Buying Property in Austria",
    calculatorTitle: "Preliminary Purchase Budget",
    calculatorCopy: "An initial overview of the cost structure involved in buying property in Austria.",
    calculatorTrustSecure: "Confidential and secure",
    calculatorTrustPersonal: "Personal guidance tailored to the enquiry",
    calcFormTitle: "Preliminary Estimate",
    calcFormSubtitle: "Enter the key property details",
    calcPrice: "Property price",
    calcObjectType: "Property type",
    calcFinancing: "Financing",
    calcBroker: "Brokerage commission",
    calcLanguage: "Consultation language",
    calcCta: "Request a Personal Consultation",
    calculatorTrust: "The IMMO ALL IN team will contact you to discuss the next steps personally.",
    financingNone: "No financing",
    financingMortgage: "Mortgage advisory",
    typeApartment: "Apartment",
    typeHouse: "House",
    typeVilla: "Villa / House",
    typeCommercial: "Commercial property",
    buyersKicker: "For International Buyers",
    buyersTitle: "Buying Property in Austria with Clarity and Confidence",
    buyersCopy: "Purchase requirements may depend on citizenship, residence status and the federal province.",
    buyersCta: "Request a Consultation",
    investmentKicker: "For Investors",
    investmentTitle: "Real Estate as a Capital Strategy",
    investmentCopy:
      "A real estate investment should be carefully assessed. We look beyond the property itself and evaluate its long-term potential.",
    investmentStrategyTitle: "Looking for a Personal Investment Strategy?",
    investmentStrategyCopy: "We help assess the property, estimate potential yield and coordinate the transaction step by step.",
    investmentCta: "Request a Consultation",
    ownersKicker: "IMMO ALL IN · For Owners",
    ownersTitle: "Selling or Renting Out Property with Professional Guidance",
    ownersCopy: "Advisory for private owners and investors who want to sell or rent out property in Austria.",
    ownerFormTitle: "Personal Request",
    ownerFormCopy:
      "Share the property details and the IMMO ALL IN team will contact you about the next steps.",
    ownerFirstNamePlaceholder: "Your first name",
    ownerLastNamePlaceholder: "Your last name",
    ownerEmailPlaceholder: "Your email",
    ownerPhonePlaceholder: "Your phone number",
    ownerPropertyTypePlaceholder: "Select property type",
    ownerDistrictPlaceholder: "Location or district",
    ownerAreaPlaceholder: "Property size",
    ownerGoalPlaceholder: "Select goal",
    ownerCommentPlaceholder: "Additional information about the property",
    ownerPhotoUploadText: "Upload property photos",
    ownerPhotoUploadHint: "Drag files here or choose them on your device",
    ownerDistrict: "Property location",
    ownerArea: "Area, m²",
    ownerSubmit: "Send Request",
    ownerMicrocopy: "Every enquiry is reviewed personally.",
    aboutKicker: "The IMMO ALL IN Approach",
    aboutTitle: "People. Expertise. Strategy. Result.",
    aboutCopy:
      "IMMO ALL IN advises on real estate transactions in Austria with strategy, market analysis and a personal approach. We act in the client's best interests, with a focus on quality, transparency and a sustainable outcome.",
    aboutCopyLead:
      "IMMO ALL IN advises on real estate transactions in Austria with strategy, market analysis and a personal approach.",
    aboutCopyTail: "We act in the client's best interests, with a focus on quality, transparency and a sustainable outcome.",
    aboutPrinciplesKicker: "Our Key Principles",
    aboutCtaTitle: "Personal Consultation",
    aboutCtaText: "We will discuss your goals and outline a suitable investment strategy.",
    aboutCtaButton: "Arrange a Meeting",
    contactsKicker: "The IMMO ALL IN Approach",
    contactsTitle: "Contacts",
    contactsCopy:
      "Contact the IMMO ALL IN team to discuss buying, selling or investing in property in Austria.",
    contactAccent: "Personal approach.\nConfidentiality.\nResult.",
    contactTitle: "Get in Touch",
    contactIntro: "Contact the IMMO ALL IN team to discuss property in Austria.",
    contactEmailLabel: "Email",
    contactAddressLabel: "Address",
    contactParkingLabel: "Parking",
    contactParkingText: "Public parking is available along the street near the office. Payment can be made via the HANDYPARKEN app.",
    contactBookButton: "Arrange a Meeting",
    contactMapPoint: "Erzherzog-Karl-Strasse 25 / Top 1, 1220 Vienna",
    contactMapButton: "Open Location",
    contactMeetingTitle: "Meetings are available:",
    contactMeetingItem1: "by prior appointment",
    contactMeetingItem2: "online",
    contactMeetingItem3: "at the office in Vienna",
    contactMeetingCopy: "We respect your time and treat every conversation confidentially.",
    leadKicker: "Personal Request",
    leadTitle: "Ask the IMMO ALL IN Team",
    leadCopy: "Leave your contact details and we will get back to you for a personal consultation.",
    footerCopy: "Vienna, Austria · +43 660 7793151 · office@immoallin.com",
    sourceNote: "Legal information, privacy policy and terms of use are available in the footer.",
    stickyCta: "Send an Enquiry",
    thanksLead: "Thank you for your enquiry. The IMMO ALL IN team will be in touch shortly.",
    thanksOwner: "Thank you for your enquiry. The IMMO ALL IN team will be in touch shortly.",
    thanksExtended: "Thank you. The additional information has been saved.",
    requestDetails: "Send an Enquiry",
    bookViewing: "Arrange a Meeting",
    locked: "Photos, documents and property details will be added once the presentation materials are ready.",
    costLabels: {
      purchase: "Property price",
      transfer: "Real estate transfer tax · 3.5%",
      land: "Land register ownership entry · 1.1%",
      broker: "Brokerage commission · 3% + 20% VAT",
      notary: "Estimated costs for contract handling and escrow",
      mortgage: "Mortgage advisory",
      total: "Estimated total budget",
      note: "This is a preliminary estimate and does not constitute legal, tax or financial advice.",
    },
    scenarios: [
      ["01", "Buying Property", "Property search, document review, transaction coordination and guidance through the key purchase stages in Austria."],
      ["02", "Investment Property", "Properties assessed for yield, strategy, liquidity and long-term asset value."],
      ["03", "Renting Property", "Residential search based on your requirements, with guidance through the rental process."],
      ["04", "Selling and Owner Advisory", "Property preparation, sales strategy, buyer communication and transaction coordination."],
    ],
    privateBenefits: [
      ["01", "Personal Consultation", "We clarify your goals, budget and purchase strategy."],
      ["02", "Property Shortlist", "We prepare a tailored shortlist based on your priorities."],
      ["03", "Analysis and Review", "We review the property, documents, legal points and investment logic."],
      ["04", "Transaction Coordination", "We coordinate negotiations, the notarial process, financing and communication between parties."],
      ["05", "Purchase Completion", "We coordinate signing, handover and any follow-up after the transaction."],
    ],
    benefits: [
      ["01", "Consultation", "We clarify the goal, budget, timeline and key constraints."],
      ["02", "Strategy", "We outline the most suitable route for buying, renting, selling or investing."],
      ["03", "Shortlist", "We select properties and opportunities aligned with the client's actual goals."],
      ["04", "Coordination", "We coordinate the process, documents, viewings and communication."],
    ],
    properties: [
      {
        title: "Opportunity 01",
        price: "being prepared",
        meta: ["buying", "Vienna", "on request"],
        status: "Coming soon",
        logic: "The first property will appear here once photos, description and availability have been prepared.",
        image: "assets/Фон 3. Как проходит покупка.png",
        imagePosition: "center",
      },
      {
        title: "Opportunity 02",
        price: "being prepared",
        meta: ["investment", "Austria", "on request"],
        status: "Coming soon",
        logic: "Reserved for an investment property with key parameters, a brief rationale and a clear next step for enquiries.",
        image: "assets/Фон 7. Инвесторам.png",
        imagePosition: "center",
      },
      {
        title: "Opportunity 03",
        price: "being prepared",
        meta: ["rental", "sale", "on request"],
        status: "Coming soon",
        logic: "Reserved for a third property. Photos, parameters and description will be added once ready.",
        image: "assets/Фон 8. Собственникам.png",
        imagePosition: "center",
      },
    ],
    process: [
      ["Clarifying the Objective", "We define the purchase strategy around your goals and budget."],
      ["Checking Buyer Status", "We review the legal and organisational requirements for the transaction in Austria."],
      ["Preparing the Shortlist", "We search for properties that match the request and investment goals."],
      ["Organising Viewings", "We accompany viewings and assess the property professionally."],
      ["Calculating Total Costs", "Taxes, registration, transaction handling and related expenses are reviewed upfront."],
      ["Coordinating the Transaction", "We guide the process through purchase completion and property registration."],
    ],
    buyers: [
      ["EU/EEA and Swiss citizens", "Property purchases are usually handled under conditions similar to those for local residents."],
      ["Third-country buyers", "In certain cases, approval from the competent authority may be required. We assist with the process."],
      ["Relocation to Austria", "We consider infrastructure, school, transport and daily comfort for you and your family."],
      ["Investment approach", "We analyse liquidity, yield, rental potential and the cost structure."],
    ],
    investmentMetrics: [
      ["Yield", "Assessment of current and projected yield based on the relevant factors."],
      ["Location liquidity", "Analysis of demand, supply constraints and potential value growth."],
      ["Vacancy risk", "Probability of rental vacancy periods and ways to reduce them."],
      ["Growth potential", "Prospects for value growth in the medium and long term."],
      ["Costs", "Cost structure, taxes, fees and possible additional expenses."],
      ["Potential rent", "Rental-market potential, demand for the property and rent level."],
      ["Resale", "Ease of exiting the asset and expected buyer demand on resale."],
      ["Risk level", "Assessment of market, legal and economic risks affecting the investment."],
    ],
    principles: [
      ["01", "Client Interests", "Every recommendation is shaped around your goals and priorities."],
      ["02", "Transparency", "Clear communication at every stage of the cooperation."],
      ["03", "Expertise", "Market knowledge, analysis and access to discreet opportunities."],
      ["04", "Outcome", "We focus on the quality of the advisory and the financial result."],
    ],
  },
  de: {
    title: "IMMO ALL IN - Immobilienberatung in Österreich",
    heroImageAlt: "Immobilien und Kapitalanlagen in Österreich",
    processImageAlt: "Immobilienkauf in Österreich",
    ownersImageAlt: "Begleitung für Immobilieneigentümer in Österreich",
    contactImageAlt: "Der Ansatz von IMMO ALL IN",
    navProperties: "Objekte",
    navBuying: "Kauf",
    navCalculator: "Kosten",
    navOwners: "Eigentümer",
    navAbout: "Über uns",
    navContacts: "Kontakt",
    heroEyebrow: "Immobilien und Kapitalanlagen in Österreich",
    heroTitle: "IMMO ALL IN",
    heroSubtitle: "Immobilien und Kapitalanlagen in Österreich mit diskreter, professioneller Begleitung.",
    heroSubtitleNote: "Persönlich. Vertraulich. Verlässlich in jeder Phase.",
    heroPrimary: "WhatsApp schreiben",
    heroSecondary: "Frage stellen",
    heroFormLabel: "Ihre Anfrage",
    heroFormTitle: "Persönliche Beratung zu Immobilien- und Anlagemöglichkeiten in Österreich.",
    heroMicrocopy: "Ihre Anfrage wird vertraulich und mit persönlicher Sorgfalt bearbeitet.",
    heroConsentText: "Mit dem Absenden stimmen Sie der Verarbeitung Ihrer personenbezogenen Daten zu.",
    profileBioLabel: "Profil von IMMO ALL IN",
    profileBio: "Immobilien in Österreich: Kauf, Miete, Kapitalanlage, Verkauf und Begleitung bis zum Abschluss.",
    profileCta: "Auf Instagram schreiben",
    fieldPhone: "Telefon / WhatsApp",
    goalAria: "Bereich",
    goalBuy: "Kauf",
    goalRent: "Miete",
    goalInvest: "Kapitalanlage",
    goalSell: "Verkauf",
    goalOffMarket: "Diskrete Angebote",
    consentProcessing: "Ich stimme der Verarbeitung meiner Anfrage zu.",
    formSubmit: "Anfrage senden",
    scenarioKicker: "Leistungsbereiche",
    scenarioTitle: "Wie wir helfen können",
    privateKicker: "Beratungsprozess",
    privateTitle: "So läuft der Kaufprozess ab",
    privateTitleHighlight: "Immobilienkauf",
    privateCopy:
      "IMMO ALL IN begleitet Kundinnen und Kunden durch jede Phase der Transaktion, von der ersten Anfrage bis zum Kaufabschluss und zur Übergabe.",
    privateCta: "Beratung anfragen",
    privateTrust: "Jede Anfrage wird vertraulich behandelt.",
    benefitsKicker: "Ablauf der Begleitung",
    benefitsTitle: "Klare Struktur statt Unsicherheit",
    propertiesKicker: "Objekte",
    propertiesTitle: "IMMO ALL IN Immobilienangebote",
    propertiesCta: "Anfrage senden",
    processImageAlt: "Gründerin von IMMO ALL IN im Büro",
    processKicker: "IMMO ALL IN · Immobilienkauf in Österreich",
    processTitle: "Immobilienkauf in Österreich",
    processSubtitle: "mit professioneller Begleitung",
    processStageTitle: "Begleitungsphasen",
    processNote: "Allgemeine Information im Rahmen der Beratung. Sie ersetzt keine unabhängige rechtliche, steuerliche, notarielle oder finanzielle Beratung.",
    calculatorKicker: "IMMO ALL IN · Immobilienkauf in Österreich",
    calculatorTitle: "Vorläufige Einschätzung des Kaufbudgets",
    calculatorCopy: "Ein erster Überblick über die Kostenstruktur beim Immobilienkauf in Österreich.",
    calculatorTrustSecure: "Vertraulich und sicher",
    calculatorTrustPersonal: "Persönliche Beratung passend zu Ihrer Anfrage",
    calcFormTitle: "Vorläufige Berechnung",
    calcFormSubtitle: "Geben Sie die wichtigsten Eckdaten des Objekts ein",
    calcPrice: "Objektpreis",
    calcObjectType: "Immobilientyp",
    calcFinancing: "Finanzierung",
    calcBroker: "Maklerprovision",
    calcLanguage: "Beratungssprache",
    calcCta: "Persönliche Beratung anfragen",
    calculatorTrust: "Das Team von IMMO ALL IN meldet sich, um die nächsten Schritte persönlich zu besprechen.",
    financingNone: "Ohne Finanzierung",
    financingMortgage: "Finanzierungsberatung",
    typeApartment: "Wohnung",
    typeHouse: "Haus",
    typeVilla: "Villa / Haus",
    typeCommercial: "Gewerbeimmobilie",
    buyersKicker: "Für internationale Käufer",
    buyersTitle: "Immobilien in Österreich klar und sicher kaufen",
    buyersCopy: "Die Kaufvoraussetzungen können je nach Staatsbürgerschaft, Aufenthaltsstatus und Bundesland variieren.",
    buyersCta: "Beratung anfragen",
    investmentKicker: "Für Kapitalanleger",
    investmentTitle: "Immobilien als Kapitalstrategie",
    investmentCopy:
      "Eine Immobilieninvestition sollte sorgfältig geprüft werden. Wir betrachten nicht nur das Objekt selbst, sondern auch sein langfristiges Potenzial.",
    investmentStrategyTitle: "Benötigen Sie eine persönliche Anlagestrategie?",
    investmentStrategyCopy: "Wir unterstützen bei Objektbewertung, Renditeeinschätzung und Koordination der Transaktion.",
    investmentCta: "Beratung anfragen",
    ownersKicker: "IMMO ALL IN · Für Eigentümer",
    ownersTitle: "Immobilien verkaufen oder vermieten mit professioneller Begleitung",
    ownersCopy: "Beratung für private Eigentümer und Kapitalanleger, die Immobilien in Österreich verkaufen oder vermieten möchten.",
    ownerFormTitle: "Persönliche Anfrage",
    ownerFormCopy:
      "Übermitteln Sie uns die Eckdaten Ihres Objekts. Das Team von IMMO ALL IN meldet sich anschließend zu den nächsten Schritten.",
    ownerFirstNamePlaceholder: "Ihr Vorname",
    ownerLastNamePlaceholder: "Ihr Nachname",
    ownerEmailPlaceholder: "Ihre E-Mail-Adresse",
    ownerPhonePlaceholder: "Ihre Telefonnummer",
    ownerPropertyTypePlaceholder: "Objekttyp auswählen",
    ownerDistrictPlaceholder: "Lage oder Bezirk",
    ownerAreaPlaceholder: "Fläche des Objekts",
    ownerGoalPlaceholder: "Ziel auswählen",
    ownerCommentPlaceholder: "Zusätzliche Informationen zum Objekt",
    ownerPhotoUploadText: "Objektfotos hochladen",
    ownerPhotoUploadHint: "Dateien hierher ziehen oder auf dem Gerät auswählen",
    ownerDistrict: "Objektlage",
    ownerArea: "Fläche, m²",
    ownerSubmit: "Anfrage senden",
    ownerMicrocopy: "Jede Anfrage wird persönlich geprüft.",
    aboutKicker: "Der Ansatz von IMMO ALL IN",
    aboutTitle: "Menschen. Expertise. Strategie. Ergebnis.",
    aboutCopy:
      "IMMO ALL IN begleitet Immobilientransaktionen in Österreich mit Strategie, Marktanalyse und persönlicher Beratung. Wir handeln im Interesse unserer Kundinnen und Kunden und achten auf Qualität, Transparenz und ein tragfähiges Ergebnis.",
    aboutCopyLead:
      "IMMO ALL IN begleitet Immobilientransaktionen in Österreich mit Strategie, Marktanalyse und persönlicher Beratung.",
    aboutCopyTail: "Wir handeln im Interesse unserer Kundinnen und Kunden und achten auf Qualität, Transparenz und ein tragfähiges Ergebnis.",
    aboutPrinciplesKicker: "Unsere wichtigsten Prinzipien",
    aboutCtaTitle: "Persönliche Beratung",
    aboutCtaText: "Wir besprechen Ihre Ziele und skizzieren eine passende Anlagestrategie.",
    aboutCtaButton: "Termin vereinbaren",
    contactsKicker: "Der Ansatz von IMMO ALL IN",
    contactsTitle: "Kontakt",
    contactsCopy:
      "Kontaktieren Sie das Team von IMMO ALL IN, um Immobilienkauf, Verkauf oder Kapitalanlage in Österreich zu besprechen.",
    contactAccent: "Persönlicher Ansatz.\nVertraulichkeit.\nErgebnis.",
    contactTitle: "Nehmen Sie Kontakt auf",
    contactIntro: "Kontaktieren Sie das Team von IMMO ALL IN, um Immobilien in Österreich zu besprechen.",
    contactEmailLabel: "E-Mail",
    contactAddressLabel: "Adresse",
    contactParkingLabel: "Parken",
    contactParkingText: "Öffentliche Parkplätze befinden sich entlang der Straße in der Nähe des Büros. Die Bezahlung ist über HANDYPARKEN möglich.",
    contactBookButton: "Termin vereinbaren",
    contactMapPoint: "Erzherzog-Karl-Straße 25 / Top 1, 1220 Wien",
    contactMapButton: "Standort öffnen",
    contactMeetingTitle: "Termine finden statt:",
    contactMeetingItem1: "nach vorheriger Vereinbarung",
    contactMeetingItem2: "online",
    contactMeetingItem3: "im Büro in Wien",
    contactMeetingCopy: "Wir respektieren Ihre Zeit und behandeln jedes Gespräch vertraulich.",
    leadKicker: "Persönliche Anfrage",
    leadTitle: "Stellen Sie dem Team von IMMO ALL IN Ihre Frage",
    leadCopy: "Hinterlassen Sie Ihre Kontaktdaten. Wir melden uns für eine persönliche Beratung.",
    footerCopy: "Wien, Österreich · +43 660 7793151 · office@immoallin.com",
    sourceNote: "Impressum, Datenschutzerklärung und Nutzungsbedingungen finden Sie im Fußbereich der Website.",
    stickyCta: "Anfrage senden",
    thanksLead: "Vielen Dank für Ihre Anfrage. Das Team von IMMO ALL IN meldet sich zeitnah bei Ihnen.",
    thanksOwner: "Vielen Dank für Ihre Anfrage. Das Team von IMMO ALL IN meldet sich zeitnah bei Ihnen.",
    thanksExtended: "Danke. Die zusätzlichen Informationen wurden gespeichert.",
    requestDetails: "Anfrage senden",
    bookViewing: "Termin vereinbaren",
    locked: "Fotos, Unterlagen und Objektdetails werden ergänzt, sobald die Objektpräsentation vorbereitet ist.",
    costLabels: {
      purchase: "Objektpreis",
      transfer: "Grunderwerbsteuer · 3,5%",
      land: "Eintragung des Eigentumsrechts · 1,1%",
      broker: "Maklerprovision · 3% + 20% USt",
      notary: "Geschätzte Kosten für Vertrags- und Treuhandabwicklung",
      mortgage: "Finanzierungsberatung",
      total: "Geschätztes Gesamtbudget",
      note: "Dies ist eine vorläufige Einschätzung und keine Rechts-, Steuer- oder Finanzberatung.",
    },
    scenarios: [
      ["01", "Immobilien kaufen", "Objektsuche, Unterlagenprüfung, Transaktionskoordination und Begleitung durch die wichtigsten Kaufphasen in Österreich."],
      ["02", "Immobilien als Kapitalanlage", "Objekte, die nach Rendite, Strategie, Liquidität und langfristigem Vermögenswert geprüft werden."],
      ["03", "Immobilien mieten", "Wohnungssuche nach Ihren Anforderungen, mit Begleitung durch den Mietprozess."],
      ["04", "Verkauf und Eigentümerberatung", "Objektvorbereitung, Verkaufsstrategie, Käuferkommunikation und Koordination der Transaktion."],
    ],
    privateBenefits: [
      ["01", "Persönliche Beratung", "Wir klären Ihre Ziele, Ihr Budget und die Kaufstrategie."],
      ["02", "Objektauswahl", "Wir erstellen eine passende Vorauswahl nach Ihren Prioritäten."],
      ["03", "Analyse und Prüfung", "Wir prüfen Objekt, Unterlagen, rechtliche Punkte und Anlagelogik."],
      ["04", "Koordination der Transaktion", "Wir koordinieren Verhandlungen, Notariatsprozess, Finanzierung und Abstimmung der Parteien."],
      ["05", "Kaufabschluss", "Wir koordinieren Unterzeichnung, Übergabe und weitere Schritte nach der Transaktion."],
    ],
    benefits: [
      ["01", "Beratung", "Wir klären Ziel, Budget, Zeitplan und zentrale Rahmenbedingungen."],
      ["02", "Strategie", "Wir skizzieren den passenden Weg für Kauf, Miete, Verkauf oder Kapitalanlage."],
      ["03", "Auswahl", "Wir wählen Objekte und Möglichkeiten nach den tatsächlichen Zielen des Kunden aus."],
      ["04", "Koordination", "Wir koordinieren Prozess, Unterlagen, Besichtigungen und Kommunikation."],
    ],
    properties: [
      {
        title: "Objekt 01",
        price: "in Vorbereitung",
        meta: ["Kauf", "Wien", "auf Anfrage"],
        status: "Demnächst",
        logic: "Das erste Objekt erscheint hier, sobald Fotos, Beschreibung und Verfügbarkeit vorbereitet sind.",
        image: "assets/Фон 3. Как проходит покупка.png",
        imagePosition: "center",
      },
      {
        title: "Objekt 02",
        price: "in Vorbereitung",
        meta: ["Kapitalanlage", "Österreich", "auf Anfrage"],
        status: "Demnächst",
        logic: "Reserviert für ein Anlageobjekt mit zentralen Parametern, kurzer Begründung und klarer Anfrageoption.",
        image: "assets/Фон 7. Инвесторам.png",
        imagePosition: "center",
      },
      {
        title: "Objekt 03",
        price: "in Vorbereitung",
        meta: ["Miete", "Verkauf", "auf Anfrage"],
        status: "Demnächst",
        logic: "Reserviert für ein drittes Objekt. Fotos, Parameter und Beschreibung werden ergänzt, sobald sie bereitstehen.",
        image: "assets/Фон 8. Собственникам.png",
        imagePosition: "center",
      },
    ],
    process: [
      ["Ziel klären", "Wir richten die Kaufstrategie an Ihren Zielen und Ihrem Budget aus."],
      ["Käuferstatus prüfen", "Wir prüfen die rechtlichen und organisatorischen Voraussetzungen der Transaktion in Österreich."],
      ["Objektauswahl vorbereiten", "Wir suchen Objekte, die zur Anfrage und zu den Anlagezielen passen."],
      ["Besichtigungen organisieren", "Wir begleiten Besichtigungen und schätzen das Objekt professionell ein."],
      ["Gesamtkosten berechnen", "Steuern, Eintragung, Abwicklungskosten und weitere Nebenkosten werden vorab geprüft."],
      ["Transaktion koordinieren", "Wir begleiten den Prozess bis zum Kaufabschluss und zur Eintragung des Eigentumsrechts."],
    ],
    buyers: [
      ["EU-/EWR-Bürgerinnen und -Bürger sowie Schweizer Staatsangehörige", "Der Immobilienkauf erfolgt in der Regel zu ähnlichen Bedingungen wie für lokale Käufer."],
      ["Käufer aus Drittstaaten", "In bestimmten Fällen kann eine Genehmigung der zuständigen Behörde erforderlich sein. Wir begleiten den Prozess."],
      ["Übersiedlung nach Österreich", "Wir berücksichtigen Infrastruktur, Schule, Verkehr und Alltagskomfort für Sie und Ihre Familie."],
      ["Anlageansatz", "Wir analysieren Liquidität, Rendite, Mietpotenzial und Kostenstruktur."],
    ],
    investmentMetrics: [
      ["Rendite", "Einschätzung der aktuellen und prognostizierten Rendite anhand relevanter Faktoren."],
      ["Liquidität der Lage", "Analyse von Nachfrage, Angebotsbegrenzungen und Wertsteigerungspotenzial."],
      ["Leerstandsrisiko", "Wahrscheinlichkeit von Leerstandsphasen bei Vermietung und Möglichkeiten der Reduktion."],
      ["Wachstumspotenzial", "Perspektiven der Wertsteigerung mittel- und langfristig."],
      ["Kosten", "Kostenstruktur, Steuern, Gebühren und mögliche zusätzliche Aufwendungen."],
      ["Mögliche Miete", "Mietpotenzial, Nachfrage am Mietmarkt und erzielbares Mietniveau."],
      ["Wiederverkauf", "Einschätzung der Ausstiegsmöglichkeiten und der erwarteten Nachfrage beim Verkauf."],
      ["Risikostufe", "Bewertung marktbezogener, rechtlicher und wirtschaftlicher Risiken der Investition."],
    ],
    principles: [
      ["01", "Kundeninteressen", "Jede Empfehlung richtet sich nach Ihren Zielen und Prioritäten."],
      ["02", "Transparenz", "Klare Kommunikation in jeder Phase der Zusammenarbeit."],
      ["03", "Expertise", "Marktkenntnis, Analyse und Zugang zu nicht öffentlich verfügbaren Möglichkeiten."],
      ["04", "Ergebnis", "Wir achten auf die Qualität der Begleitung und das finanzielle Ergebnis."],
    ],
  },
};

Object.entries(contentOverrides).forEach(([language, overrides]) => {
  Object.assign(content[language], overrides);
});

let currentLanguage = "ru";

const selectors = {
  header: document.querySelector("[data-header]"),
  languageButtons: document.querySelectorAll("[data-lang]"),
  navLinks: document.querySelectorAll(".desktop-nav a[href^='#']"),
  trustList: document.querySelector("[data-trust-list]"),
  scenarioGrid: document.querySelector("[data-scenario-grid]"),
  privateList: document.querySelector("[data-private-list]"),
  activityRail: document.querySelector("[data-activity-rail]"),
  aboutVideoRail: document.querySelector("[data-about-video-rail]"),
  principleGrid: document.querySelector("[data-principle-grid]"),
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

let pendingLeadContext = null;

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

function getSeoBaseUrl() {
  const configured = window.IMMO_ALL_IN_CONFIG && window.IMMO_ALL_IN_CONFIG.siteUrl;
  if (configured) return configured.replace(/\/$/, "");
  return `${window.location.origin}${window.location.pathname.replace(/\/(?:index\.html)?$/, "")}`.replace(/\/$/, "");
}

function getNormalizedSeoPath() {
  let path = window.location.pathname || "/";
  try {
    const configuredPath = new URL(getSeoBaseUrl()).pathname.replace(/\/$/, "");
    if (configuredPath && configuredPath !== "/" && path.startsWith(configuredPath)) {
      path = path.slice(configuredPath.length) || "/";
    }
  } catch (error) {
    // Keep the browser path if the configured site URL is not parseable.
  }
  return path || "/";
}

function getCurrentSeoPageKey() {
  const sectionId = (window.location.hash || "").replace("#", "");
  if (seoSectionMap[sectionId]) return seoSectionMap[sectionId];

  const pathKey = seoPathMap[getNormalizedSeoPath()];
  if (pathKey) return pathKey;

  return "home";
}

function getSeoPage(pageKey = getCurrentSeoPageKey()) {
  const languageSeo = seoPages[currentLanguage] || seoPages.ru;
  return languageSeo.pages[pageKey] || languageSeo.pages.home;
}

function getSeoUrl(pageKey, language = currentLanguage) {
  const languageSeo = seoPages[language] || seoPages.ru;
  const page = languageSeo.pages[pageKey] || languageSeo.pages.home;
  const base = getSeoBaseUrl();
  const path = page.path === "/" ? "/" : page.path;
  return `${base}${path}?lang=${language}`;
}

function getSeoAssetUrl(assetPath) {
  return new URL(assetPath, `${getSeoBaseUrl()}/`).href;
}

function setSeoMeta(name, value) {
  if (!value) return;
  const attribute = name.startsWith("og:") ? "property" : "name";
  let node = document.querySelector(`meta[data-seo-meta="${name}"]`) || document.querySelector(`meta[${attribute}="${name}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attribute, name);
    node.dataset.seoMeta = name;
    document.head.appendChild(node);
  }
  node.setAttribute("content", value);
}

function updateSeoMeta(pageKey = getCurrentSeoPageKey()) {
  const languageSeo = seoPages[currentLanguage] || seoPages.ru;
  const page = getSeoPage(pageKey);
  const url = getSeoUrl(pageKey, currentLanguage);
  const image = getSeoAssetUrl("assets/Фон 1. Стартовая страница.png");
  const keywords = {
    ru: "недвижимость в Австрии, купить недвижимость в Австрии, недвижимость Вена, инвестиции в недвижимость Австрия, расходы при покупке недвижимости Австрия, собственники недвижимости Австрия, IMMO ALL IN",
    en: "real estate Austria, buy property in Austria, Vienna real estate, real estate investment Austria, property purchase costs Austria, property owners Austria, IMMO ALL IN",
    de: "Immobilien Österreich, Immobilien kaufen Österreich, Immobilien Wien, Anlageimmobilien Österreich, Kosten Immobilienkauf Österreich, Immobilieneigentümer Österreich, IMMO ALL IN",
  };

  document.title = page.title;
  setSeoMeta("description", page.description);
  setSeoMeta("keywords", keywords[currentLanguage] || keywords.ru);
  setSeoMeta("og:title", page.ogTitle);
  setSeoMeta("og:description", page.ogDescription);
  setSeoMeta("og:url", url);
  setSeoMeta("og:locale", languageSeo.locale);
  setSeoMeta("og:image", image);
  setSeoMeta("og:image:alt", page.h1);
  setSeoMeta("twitter:title", page.ogTitle);
  setSeoMeta("twitter:description", page.ogDescription);
  setSeoMeta("twitter:image", image);

  const canonical = document.querySelector("[data-seo-canonical]") || document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute("href", url);

  Object.keys(seoPages).forEach((language) => {
    const alternate = document.querySelector(`[data-seo-alternate="${language}"]`);
    if (alternate) alternate.setAttribute("href", getSeoUrl(pageKey, language));
  });
  const defaultAlternate = document.querySelector('[data-seo-alternate="x-default"]');
  if (defaultAlternate) defaultAlternate.setAttribute("href", getSeoUrl(pageKey, "ru"));

  const structuredData = document.querySelector('[data-seo-json="business"]');
  if (structuredData) {
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      name: "IMMO ALL IN",
      url,
      image,
      description: page.description,
      telephone: "+43 660 7793151",
      email: "office@immoallin.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Erzherzog-Karl-Straße 25 / Top 1",
        postalCode: "1220",
        addressLocality: "Wien",
        addressCountry: "AT",
      },
      areaServed: ["Wien", "Österreich"],
      availableLanguage: ["Russian", "English", "German"],
      sameAs: ["https://www.instagram.com/immo_all_in/"],
    });
  }
}

function renderTrust(items) {
  selectors.trustList.innerHTML = items.map((item) => `<span class="trust-pill">${item}</span>`).join("");
}

function renderPrivateTitle(copy) {
  const node = document.querySelector('[data-i18n="privateTitle"]');
  const title = copy.privateTitle || "";
  const highlight = copy.privateTitleHighlight || "";
  if (!node || !title || !highlight) return;

  const index = title.toLocaleLowerCase().indexOf(highlight.toLocaleLowerCase());
  if (index < 0) return;

  node.textContent = "";
  node.append(document.createTextNode(title.slice(0, index)));

  const accentNode = document.createElement("span");
  accentNode.className = "title-accent";
  accentNode.textContent = title.slice(index, index + highlight.length);
  node.append(accentNode, document.createTextNode(title.slice(index + highlight.length)));
}

function renderScenarios(items) {
  const links = ["#buying", "#invest", "#request", "#owners"];
  selectors.scenarioGrid.innerHTML = items
    .map(
      ([label, title, copy], index) => `
        <a class="scenario-card" href="${links[index] || "#request"}" data-scenario="${index}">
          <span>${label}</span>
          <h3>${title}</h3>
          <p>${copy}</p>
          <span class="scenario-arrow" aria-hidden="true">→</span>
        </a>
      `
    )
    .join("");
}

function renderPrivateList(items) {
  selectors.privateList.innerHTML = items
    .map((item, index) => {
      if (Array.isArray(item)) {
        const [number, title, copy] = item;
        return `
          <article class="private-process-step">
            <span class="private-process-number">${number || String(index + 1).padStart(2, "0")}</span>
            <div class="private-process-copy">
              <h3>${title}</h3>
              <p>${copy}</p>
            </div>
          </article>
        `;
      }

      return `<span>${item}</span>`;
    })
    .join("");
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
  if (!selectors.activityRail) return;
  const section = selectors.activityRail.closest(".activity-section");
  if (section && getComputedStyle(section).display === "none") return;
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
  if (!selectors.aboutVideoRail) return;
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

function renderPrinciples(items) {
  if (!selectors.principleGrid) return;
  selectors.principleGrid.innerHTML = items
    .map(
      ([number, title, copy]) => `
        <article class="principle-card">
          <span>${number}</span>
          <h3>${title}</h3>
          <p>${copy}</p>
        </article>
      `
    )
    .join("");
}

function renderBenefits(items) {
  if (!selectors.benefitGrid) return;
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
      (item, index) => {
        const [title, copy = ""] = Array.isArray(item) ? item : [item, ""];
        return `
        <article class="metric-card">
          <span>${String(index + 1).padStart(2, "0")}</span>
          <h3>${title}</h3>
          ${copy ? `<p>${copy}</p>` : ""}
        </article>
      `;
      }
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
  const section = selectors.proofGrid && selectors.proofGrid.closest(".social-proof");
  if (!selectors.proofGrid || (section && getComputedStyle(section).display === "none")) return;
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
  const section = selectors.faqList && selectors.faqList.closest(".faq");
  if (!selectors.faqList || (section && getComputedStyle(section).display === "none")) return;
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
  updateLegalPageLinks();

  Object.entries(copy).forEach(([key, value]) => {
    if (typeof value === "string") {
      setText(key, value);
    }
  });
  setAttributes(copy);
  renderPrivateTitle(copy);

  renderTrust(copy.trust);
  renderScenarios(copy.scenarios);
  renderPrivateList(copy.privateBenefits);
  renderActivityVideos(activityVideos, copy);
  renderAboutVideos(aboutVideos, copy);
  renderPrinciples(copy.principles || []);
  renderBenefits(copy.benefits);
  renderProperties(copy.properties);
  renderProcess(copy.process);
  renderBuyerGrid(copy.buyers);
  renderInvestment(copy.investmentMetrics);
  renderProof(copy.proof);
  renderFaq(copy.faq);
  calculateCosts();
  updateSeoMeta();
}

function updateLegalPageLinks() {
  document.querySelectorAll('a[href^="terms.html"], a[href^="privacy.html"]').forEach((link) => {
    const href = link.getAttribute("href");
    const [beforeHash, hash = ""] = href.split("#");
    const path = beforeHash.split("?")[0];
    if (path !== "terms.html" && path !== "privacy.html") return;
    link.setAttribute("href", `${path}?lang=${currentLanguage}${hash ? `#${hash}` : ""}`);
  });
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

function getSelectedText(select) {
  const selected = select && select.selectedOptions ? select.selectedOptions[0] : null;
  return selected ? selected.textContent.trim() : "";
}

function getCheckedOption(form, name) {
  const input = form.querySelector(`input[name="${name}"]:checked`);
  const label = input ? input.closest("label") : null;
  return {
    value: input ? input.value : "",
    label: label ? label.textContent.trim() : "",
  };
}

function getCalculatorSnapshot() {
  if (!selectors.calculatorForm) return;
  const copy = getCopy();
  const form = selectors.calculatorForm;
  const priceField = form.elements.price;
  const objectTypeField = form.elements.object_type;
  const financing = getCheckedOption(form, "financing");
  const broker = getCheckedOption(form, "has_broker");
  const price = Number(priceField ? priceField.value : 0) || 0;
  const hasBroker = broker.value !== "no";

  const costs = [
    { key: "purchase_price", label: copy.costLabels.purchase, amount: price, formatted: money(price) },
    { key: "transfer_tax", label: copy.costLabels.transfer, amount: price * 0.035, formatted: money(price * 0.035) },
    { key: "land_register", label: copy.costLabels.land, amount: price * 0.011, formatted: money(price * 0.011) },
  ];

  const notaryCost = price * 0.0126666667;
  costs.push({ key: "transaction_support", label: copy.costLabels.notary, amount: notaryCost, formatted: money(notaryCost) });

  if (hasBroker) {
    const brokerCost = price * 0.036;
    costs.push({ key: "broker_commission", label: copy.costLabels.broker, amount: brokerCost, formatted: money(brokerCost) });
  }

  const total = costs.reduce((sum, item) => sum + item.amount, 0);

  return {
    price,
    price_formatted: money(price),
    object_type: objectTypeField ? objectTypeField.value : "",
    object_type_label: getSelectedText(objectTypeField),
    financing: financing.value,
    financing_label: financing.label,
    has_broker: hasBroker,
    broker_label: broker.label,
    costs,
    estimated_total: total,
    estimated_total_formatted: money(total),
  };
}

function calculateCosts() {
  if (!selectors.calculatorForm) return;
  const snapshot = getCalculatorSnapshot();
  if (!snapshot || !selectors.costOutput) return;

  selectors.costOutput.innerHTML = `
    <div class="cost-lines">
      ${snapshot.costs.map((item) => `<div class="cost-line"><span>${item.label}</span><strong>${item.formatted}</strong></div>`).join("")}
    </div>
    <div class="cost-total">
      <span>${getCopy().costLabels.total}</span>
      <strong>${snapshot.estimated_total_formatted}</strong>
    </div>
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

function captureCalculatorLeadContext() {
  const calculator = getCalculatorSnapshot();
  if (!calculator) return null;

  pendingLeadContext = {
    source: "budget_calculator",
    calculator,
    captured_at: new Date().toISOString(),
  };

  sessionStorage.setItem("immo-all-in-pending-lead-context", JSON.stringify(pendingLeadContext));
  return pendingLeadContext;
}

function getPendingLeadContext() {
  if (pendingLeadContext) return pendingLeadContext;

  try {
    const stored = sessionStorage.getItem("immo-all-in-pending-lead-context");
    pendingLeadContext = stored ? JSON.parse(stored) : null;
  } catch (error) {
    pendingLeadContext = null;
  }

  return pendingLeadContext;
}

function clearPendingLeadContext() {
  pendingLeadContext = null;
  sessionStorage.removeItem("immo-all-in-pending-lead-context");
}

function withLeadContext(data) {
  const context = getPendingLeadContext();
  if (!context || context.source !== "budget_calculator" || !context.calculator) return data;

  return {
    ...data,
    lead_context: context.source,
    calculator_price: context.calculator.price,
    calculator_price_formatted: context.calculator.price_formatted,
    calculator_object_type: context.calculator.object_type,
    calculator_object_type_label: context.calculator.object_type_label,
    calculator_financing: context.calculator.financing,
    calculator_financing_label: context.calculator.financing_label,
    calculator_has_broker: context.calculator.has_broker,
    calculator_estimated_total: context.calculator.estimated_total,
    calculator_estimated_total_formatted: context.calculator.estimated_total_formatted,
    calculator_breakdown: context.calculator.costs,
    calculator_captured_at: context.captured_at,
  };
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

function smoothScrollToElement(target) {
  if (!target) return;
  const headerHeight = selectors.header ? selectors.header.offsetHeight : 0;
  const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerHeight + 1);
  window.scrollTo({ top, behavior: "smooth" });
}

function revealExtendedForm() {
  if (!selectors.extendedForm) return;
  selectors.extendedForm.hidden = false;
  smoothScrollToElement(selectors.extendedForm);
}

async function handleLeadSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const honeypot = form.querySelector('[name="company_fax"]');
  if (honeypot && honeypot.value) return;
  const { delivery } = await persistSubmission("client-leads", withLeadContext(formToObject(form)));
  const status = form.querySelector("[data-form-status], [data-final-status]");
  setStatus(status, getCopy().thanksLead, delivery);
  clearPendingLeadContext();
  revealExtendedForm();
}

function handleCalculatorSubmit(event) {
  event.preventDefault();
  captureCalculatorLeadContext();
  smoothScrollToElement(document.querySelector("#request"));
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

function updateActiveNavigation() {
  const navLinks = Array.from(selectors.navLinks);
  if (!navLinks.length) return;

  const activationPoint = window.scrollY + Math.min(window.innerHeight * 0.38, 360);
  let activeLink = null;

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    const id = href ? href.slice(1) : "";
    const section = id ? document.getElementById(id) : null;
    if (!section) return;

    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    if (activationPoint >= top && activationPoint < bottom) {
      activeLink = link;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("is-active", link === activeLink);
  });
}

function updateHeaderState() {
  selectors.header.classList.toggle("is-scrolled", window.scrollY > 24);
  updateActiveNavigation();
}

function bindEvents() {
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  selectors.languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });

  selectors.calculatorForm.addEventListener("input", calculateCosts);
  selectors.calculatorForm.addEventListener("change", calculateCosts);
  selectors.calculatorForm.addEventListener("submit", handleCalculatorSubmit);

  selectors.leadForms.forEach((form) => {
    form.addEventListener("submit", handleLeadSubmit);
  });

  selectors.ownerForm.addEventListener("submit", handleOwnerSubmit);
  if (selectors.extendedForm) {
    selectors.extendedForm.addEventListener("submit", handleExtendedSubmit);
  }

  document.addEventListener("click", (event) => {
    const calculatorCta = event.target.closest(".calc-consult-button");
    if (calculatorCta) {
      captureCalculatorLeadContext();
    }

    const anchor = event.target.closest('a[href^="#"]');
    if (anchor) {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        event.preventDefault();
        history.pushState(null, "", anchor.getAttribute("href"));
        updateSeoMeta();
        smoothScrollToElement(target);
        window.setTimeout(updateActiveNavigation, 360);
        return;
      }
    }

    const action = event.target.closest("[data-property-action]");
    if (!action) return;
    smoothScrollToElement(document.querySelector("#request"));
  });
}

bindEvents();
setLanguage(inferLanguage());
updateHeaderState();
window.addEventListener("hashchange", () => updateSeoMeta());
