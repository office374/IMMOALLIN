const legalShared = {
  ru: {
    brandLocation: "Вена · Австрия",
    brandLocationComma: "Вена, Австрия",
    navAria: "Юридическая навигация",
    languageAria: "Выбор языка",
    navHome: "На сайт",
    navTerms: "Условия использования",
    navPrivacy: "Политика конфиденциальности",
    cardLabel: "Раздел",
  },
  en: {
    brandLocation: "Vienna · Austria",
    brandLocationComma: "Vienna, Austria",
    navAria: "Legal navigation",
    languageAria: "Language selection",
    navHome: "Back to Website",
    navTerms: "Terms of Use",
    navPrivacy: "Privacy Policy",
    cardLabel: "Topic",
  },
  de: {
    brandLocation: "Wien · Österreich",
    brandLocationComma: "Wien, Österreich",
    navAria: "Rechtliche Navigation",
    languageAria: "Sprachauswahl",
    navHome: "Zur Website",
    navTerms: "Nutzungsbedingungen",
    navPrivacy: "Datenschutzerklärung",
    cardLabel: "Abschnitt",
  },
};

const legalPages = {
  terms: {
    ru: {
      metaTitle: "Условия использования | IMMO ALL IN",
      kicker: "Юридическая информация",
      title: "Условия использования",
      intro:
        "Информация на сайте носит общий характер и помогает ориентироваться в процессе покупки, продажи, аренды и инвестиций в недвижимость в Австрии.",
      contentKicker: "Важные условия",
      contentTitle: "Перед использованием сайта",
      summary: [
        ["01", "Информация на сайте не заменяет юридическую, налоговую, финансовую или банковскую консультацию."],
        ["02", "Перед сделкой параметры объекта, стоимость, комиссия и документы должны быть проверены индивидуально."],
        ["03", "Калькулятор расходов является предварительным ориентиром, а не финальным расчетом сделки."],
      ],
      cards: [
        {
          title: "Общий характер информации",
          text:
            "Материалы сайта подготовлены для ознакомления с подходом IMMO ALL IN, процессом сопровождения и возможными этапами сделки. Они не являются публичной офертой, юридической консультацией, налоговой консультацией, финансовой рекомендацией или банковским заключением.",
        },
        {
          title: "Проверка перед сделкой",
          text:
            "Перед покупкой, продажей, арендой или инвестицией клиенту рекомендуется получить независимую консультацию у нотариуса, юриста, налогового консультанта, банка или другого профильного специалиста. Решение о сделке принимается только после проверки документов и индивидуальных условий.",
        },
        {
          title: "Объекты и предложения",
          text:
            "Фотографии, описания, площади, цены, статусы, сроки доступности и инвестиционные комментарии могут меняться. Перед передачей информации клиенту или заключением сделки актуальность каждого объекта должна быть подтверждена отдельно.",
        },
        {
          title: "Расчет расходов",
          text:
            "Калькулятор на сайте показывает предварительную структуру бюджета. Фактические расходы зависят от объекта, договора, способа финансирования, комиссии, нотариального или юридического сопровождения, банковских условий и применимых правил.",
        },
        {
          title: "Комиссии и условия работы",
          text:
            "Размер комиссии, порядок оплаты и точные условия сопровождения должны быть согласованы с клиентом до начала соответствующего этапа работы. Финальные условия фиксируются в отдельной договоренности или документах сделки.",
        },
        {
          title: "Иностранные покупатели",
          text:
            "Возможность приобретения недвижимости в Австрии может зависеть от гражданства, статуса проживания, цели покупки и федеральной земли. Эти вопросы необходимо проверять до внесения предложения или подписания документов.",
        },
      ],
    },
    en: {
      metaTitle: "Terms of Use | IMMO ALL IN",
      kicker: "Legal Information",
      title: "Terms of Use",
      intro:
        "This website provides general orientation on buying, selling, renting and investing in real estate in Austria.",
      contentKicker: "Important Notes",
      contentTitle: "Before Using This Site",
      summary: [
        ["01", "Website content does not replace independent legal, tax, financial or banking advice."],
        ["02", "Property details, costs, commission terms and documents should be checked individually before any transaction."],
        ["03", "The cost calculator is a preliminary guide, not a final transaction budget."],
      ],
      cards: [
        {
          title: "Nature of the Information",
          text:
            "The content on this site introduces the IMMO ALL IN advisory approach, the possible stages of a transaction and selected market topics. It is not a binding offer, legal advice, tax advice, financial recommendation or banking advice.",
        },
        {
          title: "Review Before a Transaction",
          text:
            "Before buying, selling, renting or investing, clients should obtain independent advice from a notary, lawyer, tax advisor, bank or another qualified professional. A decision should be made only after the documents and individual conditions have been reviewed.",
        },
        {
          title: "Properties and Offers",
          text:
            "Photos, descriptions, areas, prices, availability, status and investment comments may change. The current status of each property must be confirmed separately before final information is shared or any transaction is entered into.",
        },
        {
          title: "Cost Estimate",
          text:
            "The calculator provides a preliminary view of the budget structure. Actual costs depend on the property, contract, financing, brokerage terms, notarial or legal handling, bank terms and the applicable rules.",
        },
        {
          title: "Commission and Service Terms",
          text:
            "Commission, payment arrangements and the exact scope of advisory work should be agreed with the client before the relevant stage begins. Final terms are recorded in a separate agreement or in the transaction documents.",
        },
        {
          title: "International Buyers",
          text:
            "The ability to acquire real estate in Austria may depend on citizenship, residence status, purchase purpose and the federal province. These points should be checked before an offer is submitted or documents are signed.",
        },
      ],
    },
    de: {
      metaTitle: "Nutzungsbedingungen | IMMO ALL IN",
      kicker: "Rechtliche Hinweise",
      title: "Nutzungsbedingungen",
      intro:
        "Diese Website bietet eine allgemeine Orientierung zum Kauf, Verkauf, zur Vermietung und zu Investitionen in Immobilien in Österreich.",
      contentKicker: "Wichtige Hinweise",
      contentTitle: "Vor der Nutzung der Website",
      summary: [
        ["01", "Die Inhalte der Website ersetzen keine unabhängige rechtliche, steuerliche, finanzielle oder bankbezogene Beratung."],
        ["02", "Objektdaten, Kosten, Provisionen und Unterlagen sollten vor jeder Transaktion individuell geprüft werden."],
        ["03", "Der Kostenrechner bietet eine erste Orientierung, aber keine endgültige Transaktionskalkulation."],
      ],
      cards: [
        {
          title: "Charakter der Informationen",
          text:
            "Die Inhalte dieser Website stellen den Beratungsansatz von IMMO ALL IN, mögliche Schritte einer Transaktion und ausgewählte Marktthemen vor. Sie sind kein verbindliches Angebot, keine Rechtsberatung, Steuerberatung, Finanzempfehlung oder Bankberatung.",
        },
        {
          title: "Prüfung vor einer Transaktion",
          text:
            "Vor Kauf, Verkauf, Vermietung oder Kapitalanlage sollten Kundinnen und Kunden unabhängige Beratung durch Notar, Rechtsanwalt, Steuerberater, Bank oder andere qualifizierte Fachpersonen einholen. Eine Entscheidung sollte erst nach Prüfung der Unterlagen und individuellen Bedingungen getroffen werden.",
        },
        {
          title: "Objekte und Angebote",
          text:
            "Fotos, Beschreibungen, Flächen, Preise, Verfügbarkeit, Status und Anlagehinweise können sich ändern. Der aktuelle Stand jedes Objekts muss vor der Weitergabe verbindlicher Informationen oder vor einer Transaktion separat bestätigt werden.",
        },
        {
          title: "Kostenschätzung",
          text:
            "Der Rechner auf der Website zeigt eine vorläufige Budgetstruktur. Tatsächliche Kosten hängen vom Objekt, Vertrag, der Finanzierung, Provision, notariellen oder rechtlichen Abwicklung, Bankkonditionen und den anwendbaren Regeln ab.",
        },
        {
          title: "Provision und Leistungsumfang",
          text:
            "Provision, Zahlungsmodalitäten und genauer Umfang der Beratung sollten vor Beginn des jeweiligen Arbeitsschritts mit dem Kunden abgestimmt werden. Endgültige Bedingungen werden in einer gesonderten Vereinbarung oder in Transaktionsunterlagen festgehalten.",
        },
        {
          title: "Internationale Käufer",
          text:
            "Die Möglichkeit, Immobilien in Österreich zu erwerben, kann von Staatsbürgerschaft, Aufenthaltsstatus, Kaufzweck und Bundesland abhängen. Diese Fragen sollten vor Abgabe eines Angebots oder vor Unterzeichnung von Dokumenten geprüft werden.",
        },
      ],
    },
  },
  privacy: {
    ru: {
      metaTitle: "Политика конфиденциальности | IMMO ALL IN",
      kicker: "Защита данных",
      title: "Политика конфиденциальности",
      intro:
        "Эта страница объясняет, какие данные могут обрабатываться при отправке заявки, расчете бюджета и обращении собственника по своему объекту.",
      contentKicker: "Конфиденциальность",
      contentTitle: "Как обрабатываются данные",
      summary: [
        ["01", "Мы обрабатываем данные, которые пользователь сам передает через формы сайта."],
        ["02", "Цель обработки: ответ на запрос, консультация, подбор объектов и сопровождение следующего шага."],
        ["03", "Маркетинговые сообщения должны отправляться только при наличии отдельного согласия."],
      ],
      cards: [
        {
          title: "Какие данные собираются",
          text:
            "Формы сайта могут собирать имя, фамилию, телефон, адрес электронной почты, язык общения, направление запроса, параметры бюджета, данные расчета расходов, информацию об объекте, который собственник хочет продать или сдать, и комментарии пользователя.",
        },
        {
          title: "Цель обработки",
          text:
            "Данные используются для обработки заявки, связи с клиентом, подготовки консультации, подбора объектов, предварительной оценки бюджета, организации просмотра и сопровождения дальнейших шагов.",
        },
        {
          title: "Передача и хранение",
          text:
            "После подключения внешней системы заявки могут передаваться в выбранный канал приема заявок, например электронную почту, таблицу, CRM или базу данных. Доступ к данным должен быть ограничен только уполномоченными лицами.",
        },
        {
          title: "Согласия и рассылки",
          text:
            "Согласие на обработку заявки и согласие на получение рассылки должны учитываться отдельно. Информационные и маркетинговые сообщения должны содержать понятный способ отказаться от дальнейших уведомлений.",
        },
        {
          title: "Файлы cookie, карты и аналитика",
          text:
            "Сайт может использовать встроенные карты, медиаматериалы, защиту форм и аналитику. Перед запуском необходимо настроить уведомление о cookie и подключить только те инструменты, которые соответствуют выбранной политике конфиденциальности.",
        },
        {
          title: "Права пользователя",
          text:
            "Пользователь может запросить информацию о своих данных, исправление, удаление или отзыв согласия. Для обращения можно использовать электронную почту office@immoallin.com или телефон, указанный на сайте.",
        },
      ],
    },
    en: {
      metaTitle: "Privacy Policy | IMMO ALL IN",
      kicker: "Data Protection",
      title: "Privacy Policy",
      intro:
        "This page explains how data may be processed when a user submits an enquiry, uses the budget calculator or shares property details as an owner.",
      contentKicker: "Privacy",
      contentTitle: "How Data Is Processed",
      summary: [
        ["01", "We process information that users actively submit through the website forms."],
        ["02", "The purpose is to respond to enquiries, prepare consultations, select properties and coordinate the next step."],
        ["03", "Marketing communication should be sent only where separate consent has been given."],
      ],
      cards: [
        {
          title: "Data Collected",
          text:
            "Website forms may collect first name, last name, phone number, email address, preferred language, enquiry type, budget details, cost-calculation data, property details submitted by owners and user comments.",
        },
        {
          title: "Purpose of Processing",
          text:
            "Data is used to process enquiries, contact clients, prepare consultations, shortlist properties, provide a preliminary budget estimate, arrange viewings and coordinate further steps.",
        },
        {
          title: "Transfer and Storage",
          text:
            "Once an external intake system is connected, enquiries may be transferred to the selected service, such as e-mail, a spreadsheet, a CRM or a database. Access should be limited to authorised persons only.",
        },
        {
          title: "Consents and Newsletters",
          text:
            "Consent for handling an enquiry and consent for newsletters should be tracked separately. Informational and marketing messages should include a clear way to unsubscribe from further notifications.",
        },
        {
          title: "Cookies, Maps and Analytics",
          text:
            "The website may use embedded maps, media, form protection and analytics. Before launch, cookie notice settings should be configured and only tools that match the adopted privacy setup should be connected.",
        },
        {
          title: "User Rights",
          text:
            "Users may request information about their data, correction, deletion or withdrawal of consent. Requests can be sent to office@immoallin.com or made by phone using the number listed on the website.",
        },
      ],
    },
    de: {
      metaTitle: "Datenschutzerklärung | IMMO ALL IN",
      kicker: "Datenschutz",
      title: "Datenschutzerklärung",
      intro:
        "Diese Seite erläutert, wie Daten verarbeitet werden können, wenn eine Anfrage gesendet, der Budgetrechner genutzt oder Angaben von Eigentümerinnen und Eigentümern zu einem Objekt übermittelt werden.",
      contentKicker: "Datenschutz",
      contentTitle: "Wie Daten verarbeitet werden",
      summary: [
        ["01", "Wir verarbeiten Informationen, die Nutzerinnen und Nutzer aktiv über die Formulare der Website übermitteln."],
        ["02", "Zweck ist die Beantwortung von Anfragen, Vorbereitung von Beratungen, Objektauswahl und Koordination des nächsten Schritts."],
        ["03", "Marketingkommunikation sollte nur mit gesonderter Einwilligung erfolgen."],
      ],
      cards: [
        {
          title: "Erhobene Daten",
          text:
            "Formulare der Website können Vorname, Nachname, Telefonnummer, E-Mail-Adresse, bevorzugte Sprache, Art der Anfrage, Budgetangaben, Daten aus der Kostenberechnung, Objektangaben von Eigentümerinnen und Eigentümern sowie Kommentare erfassen.",
        },
        {
          title: "Zweck der Verarbeitung",
          text:
            "Daten werden verwendet, um Anfragen zu bearbeiten, Kundinnen und Kunden zu kontaktieren, Beratungen vorzubereiten, Objekte auszuwählen, eine vorläufige Budgeteinschätzung zu erstellen, Besichtigungen zu organisieren und weitere Schritte zu koordinieren.",
        },
        {
          title: "Übermittlung und Speicherung",
          text:
            "Nach Anbindung eines externen Systems können Anfragen an den gewählten Eingangskanal übermittelt werden, etwa E-Mail, Tabelle, CRM oder Datenbank. Zugriff auf Daten sollte nur autorisierten Personen gewährt werden.",
        },
        {
          title: "Einwilligungen und Newsletter",
          text:
            "Einwilligungen zur Bearbeitung einer Anfrage und zum Erhalt eines Newsletters sollten getrennt erfasst werden. Informations- und Marketingnachrichten sollten eine klare Möglichkeit zur Abmeldung enthalten.",
        },
        {
          title: "Cookies, Karten und Analyse",
          text:
            "Die Website kann eingebettete Karten, Medien, Formularschutz und Analysewerkzeuge verwenden. Vor dem Produktivstart sollten Cookie-Hinweise konfiguriert und nur solche Werkzeuge angebunden werden, die zum gewählten Datenschutz-Setup passen.",
        },
        {
          title: "Rechte der Nutzer",
          text:
            "Nutzerinnen und Nutzer können Auskunft über ihre Daten, Berichtigung, Löschung oder Widerruf einer Einwilligung verlangen. Anfragen können an office@immoallin.com oder telefonisch über die auf der Website angegebene Nummer gestellt werden.",
        },
      ],
    },
  },
};

function getLegalPage() {
  return document.body.dataset.legalPage === "privacy" ? "privacy" : "terms";
}

function getInitialLegalLanguage() {
  const params = new URLSearchParams(window.location.search);
  const explicit = params.get("lang");
  if (legalShared[explicit]) return explicit;

  try {
    const saved = localStorage.getItem("immo-all-in-language");
    if (legalShared[saved]) return saved;
  } catch (error) {
    return "ru";
  }

  const browserLanguage = navigator.language.toLowerCase();
  if (browserLanguage.startsWith("de")) return "de";
  if (browserLanguage.startsWith("ru") || browserLanguage.startsWith("uk")) return "ru";
  return "en";
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderLegalCards(page, copy, shared) {
  const grid = document.querySelector("[data-legal-grid]");
  if (!grid) return;

  grid.innerHTML = copy.cards
    .map(
      (card, index) => `
        <article class="legal-policy-card"${card.id ? ` id="${escapeHtml(card.id)}"` : ""}>
          <span class="legal-card-number">${String(index + 1).padStart(2, "0")}</span>
          <div>
            <small>${escapeHtml(shared.cardLabel)}</small>
            <h3>${escapeHtml(card.title)}</h3>
            <p>${escapeHtml(card.text)}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderLegalSummary(copy) {
  const summary = document.querySelector("[data-legal-summary]");
  if (!summary) return;

  summary.innerHTML = copy.summary
    .map(
      ([number, text]) => `
        <div class="legal-summary-row">
          <span>${escapeHtml(number)}</span>
          <p>${escapeHtml(text)}</p>
        </div>
      `
    )
    .join("");
}

function updateLegalLinks(language) {
  document.querySelectorAll("[data-legal-link='terms']").forEach((link) => {
    link.setAttribute("href", `terms.html?lang=${language}`);
  });
  document.querySelectorAll("[data-legal-link='privacy']").forEach((link) => {
    link.setAttribute("href", `privacy.html?lang=${language}`);
  });
  document.querySelectorAll("[data-legal-main-link], [data-legal-home]").forEach((link) => {
    link.setAttribute("href", `index.html?lang=${language}#top`);
  });
}

function getLegalSeoBaseUrl() {
  const configured = window.IMMO_ALL_IN_CONFIG && window.IMMO_ALL_IN_CONFIG.siteUrl;
  if (configured) return configured.replace(/\/$/, "");
  return `${window.location.origin}${window.location.pathname.replace(/\/[^/]*$/, "")}`.replace(/\/$/, "");
}

function getLegalSeoUrl(page, language) {
  return `${getLegalSeoBaseUrl()}/${page}.html?lang=${language}`;
}

function setLegalSeoMeta(name, value) {
  if (!value) return;
  const attribute = name.startsWith("og:") ? "property" : "name";
  let node = document.querySelector(`meta[data-legal-seo-meta="${name}"]`) || document.querySelector(`meta[${attribute}="${name}"]`);
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute(attribute, name);
    node.dataset.legalSeoMeta = name;
    document.head.appendChild(node);
  }
  node.setAttribute("content", value);
}

function updateLegalSeo(page, language, copy, shared) {
  const url = getLegalSeoUrl(page, language);
  const image = new URL("assets/Фон10. Контакты.png", `${getLegalSeoBaseUrl()}/`).href;
  const locale = { ru: "ru_RU", en: "en_US", de: "de_AT" }[language] || "ru_RU";
  const keywords = {
    ru: "IMMO ALL IN, недвижимость Австрия, юридическая информация, политика конфиденциальности, условия использования",
    en: "IMMO ALL IN, real estate Austria, legal information, privacy policy, terms of use",
    de: "IMMO ALL IN, Immobilien Österreich, rechtliche Hinweise, Datenschutzerklärung, Nutzungsbedingungen",
  };

  setLegalSeoMeta("description", copy.intro);
  setLegalSeoMeta("keywords", keywords[language] || keywords.ru);
  setLegalSeoMeta("og:title", copy.metaTitle);
  setLegalSeoMeta("og:description", copy.intro);
  setLegalSeoMeta("og:url", url);
  setLegalSeoMeta("og:locale", locale);
  setLegalSeoMeta("og:image", image);
  setLegalSeoMeta("twitter:title", copy.metaTitle);
  setLegalSeoMeta("twitter:description", copy.intro);
  setLegalSeoMeta("twitter:image", image);

  const canonical = document.querySelector("[data-legal-canonical]") || document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute("href", url);

  Object.keys(legalShared).forEach((alternateLanguage) => {
    const alternate = document.querySelector(`[data-legal-alternate="${alternateLanguage}"]`);
    if (alternate) alternate.setAttribute("href", getLegalSeoUrl(page, alternateLanguage));
  });
  const defaultAlternate = document.querySelector('[data-legal-alternate="x-default"]');
  if (defaultAlternate) defaultAlternate.setAttribute("href", getLegalSeoUrl(page, "ru"));

  const structuredData = document.querySelector('[data-legal-json="business"]');
  if (structuredData) {
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      name: "IMMO ALL IN",
      url,
      image,
      description: copy.intro,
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

function renderLegalPage(language) {
  const safeLanguage = legalShared[language] ? language : "ru";
  const page = getLegalPage();
  const shared = legalShared[safeLanguage];
  const copy = legalPages[page][safeLanguage];

  document.documentElement.lang = safeLanguage;
  document.title = copy.metaTitle;

  document.querySelectorAll("[data-legal-text]").forEach((node) => {
    const key = node.dataset.legalText;
    const value = copy[key] || shared[key];
    if (typeof value === "string") node.textContent = value;
  });

  document.querySelectorAll("[data-legal-aria]").forEach((node) => {
    const key = node.dataset.legalAria;
    const value = shared[key];
    if (value) node.setAttribute("aria-label", value);
  });

  document.querySelectorAll("[data-legal-lang]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.legalLang === safeLanguage);
  });

  document.querySelectorAll("[data-legal-link]").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.legalLink === page);
  });

  renderLegalSummary(copy);
  renderLegalCards(page, copy, shared);
  updateLegalLinks(safeLanguage);
  updateLegalSeo(page, safeLanguage, copy, shared);

  try {
    localStorage.setItem("immo-all-in-language", safeLanguage);
  } catch (error) {
    // Storage may be unavailable in some browser privacy modes.
  }

  const nextUrl = `${window.location.pathname}?lang=${safeLanguage}${window.location.hash || ""}`;
  window.history.replaceState(null, "", nextUrl);
}

let currentLegalLanguage = getInitialLegalLanguage();

document.querySelectorAll("[data-legal-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    currentLegalLanguage = button.dataset.legalLang;
    renderLegalPage(currentLegalLanguage);
  });
});

renderLegalPage(currentLegalLanguage);
