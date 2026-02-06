import { createContext, useContext, useState } from 'react'

const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      tours: 'Tours',
      gallery: 'Gallery',
      contact: 'Contact',
      bookNow: 'Book Now'
    },
    hero: {
      title: 'MIRISSA IN SNORKELING ACTIVITIES',
      subtitle: 'Discover the incredible underwater world with the best Mirissa Diving team',
      cta: 'BOOK A TOUR'
    },
    about: {
      title: 'About Us',
      subtitle: 'Your Gateway to Sri Lanka\'s Marine Paradise',
      description: 'Welcome to Mirissa in Snorkeling Activities, where adventure meets the crystal-clear waters of the Indian Ocean. Located in the picturesque coastal town of Mirissa, Sri Lanka, we offer unforgettable Mirissa Diving and snorkeling experiences that bring you face-to-face with magnificent sea turtles, vibrant coral reefs, playful dolphins, and an incredible array of marine life.',
      mission: 'Our mission is to share the beauty of Sri Lanka\'s underwater world while promoting sustainable tourism and marine conservation. With our experienced local guides and top-quality equipment, we ensure every guest has a safe, memorable, and magical experience beneath the waves.'
    },
    tours: {
      title: 'Our Tours',
      subtitle: 'Choose your perfect underwater adventure',
      bookNow: 'Book Now',
      perPerson: 'per person'
    },
    gallery: {
      title: 'Gallery',
      subtitle: 'Glimpses of underwater magic'
    },
    reviews: {
      title: 'What Our Guests Say',
      subtitle: 'Real experiences from happy travelers'
    },
    whyUs: {
      title: 'Why Choose Us',
      subtitle: 'The best Mirissa in Snorkeling Activities in Sri Lanka',
      safety: '100% Safety Guaranteed',
      safetyDesc: 'Your safety is our top priority with certified guides and quality equipment',
      guides: 'Experienced Local Guides',
      guidesDesc: 'Our guides know every hidden gem of Mirissa\'s underwater world',
      spots: 'Best Snorkeling Spots',
      spotsDesc: 'Access to exclusive locations with the richest marine life',
      eco: 'Eco-Friendly Operation',
      ecoDesc: 'We practice sustainable tourism to protect our ocean ecosystem'
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Get in touch for bookings and inquiries',
      name: 'Your Name',
      email: 'Your Email',
      message: 'Your Message',
      send: 'Send Message',
      whatsapp: 'Chat on WhatsApp',
      phone: 'Phone',
      emailLabel: 'Email',
      address: 'Address'
    },
    faq: {
      title: 'Frequently Asked Questions',
      q1: 'What should I bring for snorkeling?',
      a1: 'We provide all snorkeling equipment. Just bring sunscreen, a towel, swimwear, and your sense of adventure!',
      q2: 'Do I need to know how to swim?',
      a2: 'Basic swimming ability is recommended, but we provide life jackets and our guides offer extra support for beginners.',
      q3: 'What is the best time for snorkeling in Mirissa?',
      a3: 'The best season is from November to April when the sea is calm and visibility is excellent.',
      q4: 'Are the tours suitable for children?',
      a4: 'Yes! We offer family-friendly tours with experienced guides who specialize in making kids comfortable in the water.',
      q5: 'How long are the snorkeling tours?',
      a5: 'Our standard tours are 2 hours, but we also offer half-day and full-day adventures.'
    },
    destinations: {
      title: 'Top Destinations in Sri Lanka',
      subtitle: 'Explore more amazing places'
    },
    footer: {
      quickLinks: 'Quick Links',
      contact: 'Contact Info',
      followUs: 'Follow Us',
      newsletter: 'Newsletter',
      subscribe: 'Subscribe',
      copyright: '© 2024 Mirissa in Snorkeling Activities. All rights reserved.',
      emailPlaceholder: 'Enter your email'
    }
  },
  de: {
    nav: {
      home: 'Startseite',
      about: 'Über Uns',
      tours: 'Touren',
      gallery: 'Galerie',
      contact: 'Kontakt',
      bookNow: 'Jetzt Buchen'
    },
    hero: {
      title: 'MIRISSA IN SNORKELING ACTIVITIES',
      subtitle: 'Entdecken Sie die unglaubliche Unterwasserwelt Sri Lankas',
      cta: 'TOUR BUCHEN'
    },
    about: {
      title: 'Über Uns',
      subtitle: 'Ihr Tor zum Meeresparadies Sri Lankas',
      description: 'Willkommen bei Mirissa in Snorkeling Activities, wo Abenteuer auf das kristallklare Wasser des Indischen Ozeans trifft. Gelegen in der malerischen Küstenstadt Mirissa, Sri Lanka, bieten wir unvergessliche Schnorchelerlebnisse, die Sie mit majestätischen Meeresschildkröten, lebhaften Korallenriffen, verspielten Delfinen und einer unglaublichen Vielfalt an Meereslebewesen zusammenbringen.',
      mission: 'Unsere Mission ist es, die Schönheit der Unterwasserwelt Sri Lankas zu teilen und gleichzeitig nachhaltigen Tourismus und Meeresschutz zu fördern.'
    },
    tours: {
      title: 'Unsere Touren',
      subtitle: 'Wählen Sie Ihr perfektes Unterwasserabenteuer',
      bookNow: 'Jetzt Buchen',
      perPerson: 'pro Person'
    },
    gallery: {
      title: 'Galerie',
      subtitle: 'Einblicke in die Unterwassermagie'
    },
    reviews: {
      title: 'Was Unsere Gäste Sagen',
      subtitle: 'Echte Erfahrungen von zufriedenen Reisenden'
    },
    whyUs: {
      title: 'Warum Uns Wählen',
      subtitle: 'Das beste Schnorchelerlebnis in Sri Lanka',
      safety: '100% Sicherheit Garantiert',
      safetyDesc: 'Ihre Sicherheit ist unsere oberste Priorität mit zertifizierten Guides und Qualitätsausrüstung',
      guides: 'Erfahrene Lokale Guides',
      guidesDesc: 'Unsere Guides kennen jeden versteckten Schatz der Unterwasserwelt von Mirissa',
      spots: 'Beste Schnorchelplätze',
      spotsDesc: 'Zugang zu exklusiven Orten mit dem reichsten Meeresleben',
      eco: 'Umweltfreundlicher Betrieb',
      ecoDesc: 'Wir praktizieren nachhaltigen Tourismus zum Schutz unseres Ozean-Ökosystems'
    },
    contact: {
      title: 'Kontaktieren Sie Uns',
      subtitle: 'Kontaktieren Sie uns für Buchungen und Anfragen',
      name: 'Ihr Name',
      email: 'Ihre E-Mail',
      message: 'Ihre Nachricht',
      send: 'Nachricht Senden',
      whatsapp: 'Chat auf WhatsApp',
      phone: 'Telefon',
      emailLabel: 'E-Mail',
      address: 'Adresse'
    },
    faq: {
      title: 'Häufig Gestellte Fragen',
      q1: 'Was sollte ich zum Schnorcheln mitbringen?',
      a1: 'Wir stellen die gesamte Schnorchelausrüstung zur Verfügung. Bringen Sie nur Sonnencreme, ein Handtuch, Badebekleidung und Ihren Abenteuergeist mit!',
      q2: 'Muss ich schwimmen können?',
      a2: 'Grundlegende Schwimmfähigkeiten werden empfohlen, aber wir stellen Schwimmwesten zur Verfügung und unsere Guides bieten zusätzliche Unterstützung für Anfänger.',
      q3: 'Wann ist die beste Zeit zum Schnorcheln in Mirissa?',
      a3: 'Die beste Saison ist von November bis April, wenn das Meer ruhig ist und die Sicht ausgezeichnet ist.',
      q4: 'Sind die Touren für Kinder geeignet?',
      a4: 'Ja! Wir bieten familienfreundliche Touren mit erfahrenen Guides, die sich darauf spezialisiert haben, Kindern im Wasser Sicherheit zu geben.',
      q5: 'Wie lange dauern die Schnorcheltouren?',
      a5: 'Unsere Standardtouren dauern 2-3 Stunden, aber wir bieten auch Halbtages- und Ganztagesabenteuer an.'
    },
    destinations: {
      title: 'Top-Reiseziele in Sri Lanka',
      subtitle: 'Entdecken Sie weitere fantastische Orte'
    },
    footer: {
      quickLinks: 'Schnelllinks',
      contact: 'Kontaktinfo',
      followUs: 'Folgen Sie Uns',
      newsletter: 'Newsletter',
      subscribe: 'Abonnieren',
      copyright: '© 2024 Mirissa in Snorkeling Activities. Alle Rechte vorbehalten.',
      emailPlaceholder: 'E-Mail eingeben'
    }
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À Propos',
      tours: 'Tours',
      gallery: 'Galerie',
      contact: 'Contact',
      bookNow: 'Réserver'
    },
    hero: {
      title: 'MIRISSA IN SNORKELING ACTIVITIES',
      subtitle: 'Découvrez l\'incroyable monde sous-marin du Sri Lanka',
      cta: 'RÉSERVER UN TOUR'
    },
    about: {
      title: 'À Propos de Nous',
      subtitle: 'Votre Porte vers le Paradis Marin du Sri Lanka',
      description: 'Bienvenue chez Mirissa in Snorkeling Activities, où l\'aventure rencontre les eaux cristallines de l\'océan Indien. Situés dans la pittoresque ville côtière de Mirissa, au Sri Lanka, nous offrons des expériences de plongée inoubliables qui vous rapprochent des majestueuses tortues de mer, des récifs coralliens vibrants, des dauphins joueurs et d\'une incroyable variété de vie marine.',
      mission: 'Notre mission est de partager la beauté du monde sous-marin du Sri Lanka tout en promouvant le tourisme durable et la conservation marine.'
    },
    tours: {
      title: 'Nos Tours',
      subtitle: 'Choisissez votre aventure sous-marine parfaite',
      bookNow: 'Réserver',
      perPerson: 'par personne'
    },
    gallery: {
      title: 'Galerie',
      subtitle: 'Aperçus de la magie sous-marine'
    },
    reviews: {
      title: 'Ce Que Disent Nos Clients',
      subtitle: 'Expériences réelles de voyageurs heureux'
    },
    whyUs: {
      title: 'Pourquoi Nous Choisir',
      subtitle: 'La meilleure expérience de plongée au Sri Lanka',
      safety: 'Sécurité 100% Garantie',
      safetyDesc: 'Votre sécurité est notre priorité avec des guides certifiés et un équipement de qualité',
      guides: 'Guides Locaux Expérimentés',
      guidesDesc: 'Nos guides connaissent chaque joyau caché du monde sous-marin de Mirissa',
      spots: 'Meilleurs Spots de Plongée',
      spotsDesc: 'Accès à des endroits exclusifs avec la vie marine la plus riche',
      eco: 'Opération Écologique',
      ecoDesc: 'Nous pratiquons le tourisme durable pour protéger notre écosystème océanique'
    },
    contact: {
      title: 'Contactez-Nous',
      subtitle: 'Contactez-nous pour les réservations et demandes',
      name: 'Votre Nom',
      email: 'Votre Email',
      message: 'Votre Message',
      send: 'Envoyer le Message',
      whatsapp: 'Chat sur WhatsApp',
      phone: 'Téléphone',
      emailLabel: 'Email',
      address: 'Adresse'
    },
    faq: {
      title: 'Questions Fréquentes',
      q1: 'Que dois-je apporter pour la plongée?',
      a1: 'Nous fournissons tout l\'équipement de plongée. Apportez juste de la crème solaire, une serviette, un maillot de bain et votre sens de l\'aventure!',
      q2: 'Dois-je savoir nager?',
      a2: 'Une capacité de base en natation est recommandée, mais nous fournissons des gilets de sauvetage et nos guides offrent un soutien supplémentaire pour les débutants.',
      q3: 'Quelle est la meilleure période pour la plongée à Mirissa?',
      a3: 'La meilleure saison est de novembre à avril quand la mer est calme et la visibilité excellente.',
      q4: 'Les tours sont-ils adaptés aux enfants?',
      a4: 'Oui! Nous offrons des tours familiaux avec des guides expérimentés spécialisés pour mettre les enfants à l\'aise dans l\'eau.',
      q5: 'Combien de temps durent les tours de plongée?',
      a5: 'Nos tours standards durent 2-3 heures, mais nous offrons aussi des aventures d\'une demi-journée et d\'une journée complète.'
    },
    destinations: {
      title: 'Meilleures Destinations au Sri Lanka',
      subtitle: 'Explorez plus d\'endroits incroyables'
    },
    footer: {
      quickLinks: 'Liens Rapides',
      contact: 'Contact',
      followUs: 'Suivez-Nous',
      newsletter: 'Newsletter',
      subscribe: 'S\'abonner',
      copyright: '© 2024 Mirissa in Snorkeling Activities. Tous droits réservés.',
      emailPlaceholder: 'Entrez votre email'
    }
  },
  ru: {
    nav: {
      home: 'Главная',
      about: 'О Нас',
      tours: 'Туры',
      gallery: 'Галерея',
      contact: 'Контакты',
      bookNow: 'Забронировать'
    },
    hero: {
      title: 'MIRISSA IN SNORKELING ACTIVITIES',
      subtitle: 'Откройте невероятный подводный мир Шри-Ланки',
      cta: 'ЗАБРОНИРОВАТЬ ТУР'
    },
    about: {
      title: 'О Нас',
      subtitle: 'Ваш путь к морскому раю Шри-Ланки',
      description: 'Добро пожаловать в Mirissa in Snorkeling Activities, где приключения встречаются с кристально чистыми водами Индийского океана. Расположенные в живописном прибрежном городе Мирисса, Шри-Ланка, мы предлагаем незабываемые впечатления от снорклинга, которые сближают вас с величественными морскими черепахами, яркими коралловыми рифами, игривыми дельфинами и невероятным разнообразием морской жизни.',
      mission: 'Наша миссия - делиться красотой подводного мира Шри-Ланки, продвигая устойчивый туризм и охрану морской среды.'
    },
    tours: {
      title: 'Наши Туры',
      subtitle: 'Выберите своё идеальное подводное приключение',
      bookNow: 'Забронировать',
      perPerson: 'с человека'
    },
    gallery: {
      title: 'Галерея',
      subtitle: 'Взгляд на подводную магию'
    },
    reviews: {
      title: 'Отзывы Наших Гостей',
      subtitle: 'Реальный опыт счастливых путешественников'
    },
    whyUs: {
      title: 'Почему Выбирают Нас',
      subtitle: 'Лучший опыт сноркелинга в Шри-Ланке',
      safety: '100% Гарантия Безопасности',
      safetyDesc: 'Ваша безопасность - наш приоритет с сертифицированными гидами и качественным оборудованием',
      guides: 'Опытные Местные Гиды',
      guidesDesc: 'Наши гиды знают каждый скрытый уголок подводного мира Мириссы',
      spots: 'Лучшие Места для Сноркелинга',
      spotsDesc: 'Доступ к эксклюзивным местам с богатейшей морской жизнью',
      eco: 'Экологичная Работа',
      ecoDesc: 'Мы практикуем устойчивый туризм для защиты океанской экосистемы'
    },
    contact: {
      title: 'Свяжитесь с Нами',
      subtitle: 'Свяжитесь с нами для бронирования и вопросов',
      name: 'Ваше Имя',
      email: 'Ваш Email',
      message: 'Ваше Сообщение',
      send: 'Отправить',
      whatsapp: 'Чат в WhatsApp',
      phone: 'Телефон',
      emailLabel: 'Email',
      address: 'Адрес'
    },
    faq: {
      title: 'Часто Задаваемые Вопросы',
      q1: 'Что нужно взять с собой для сноркелинга?',
      a1: 'Мы предоставляем всё снаряжение для сноркелинга. Просто возьмите солнцезащитный крем, полотенце, купальник и жажду приключений!',
      q2: 'Нужно ли уметь плавать?',
      a2: 'Рекомендуются базовые навыки плавания, но мы предоставляем спасательные жилеты, а наши гиды оказывают дополнительную поддержку новичкам.',
      q3: 'Когда лучшее время для сноркелинга в Мириссе?',
      a3: 'Лучший сезон с ноября по апрель, когда море спокойное и видимость отличная.',
      q4: 'Подходят ли туры для детей?',
      a4: 'Да! Мы предлагаем семейные туры с опытными гидами, которые специализируются на комфорте детей в воде.',
      q5: 'Сколько длятся туры сноркелинга?',
      a5: 'Наши стандартные туры длятся 2-3 часа, но мы также предлагаем полудневные и полнодневные приключения.'
    },
    destinations: {
      title: 'Лучшие Направления Шри-Ланки',
      subtitle: 'Исследуйте больше удивительных мест'
    },
    footer: {
      quickLinks: 'Быстрые Ссылки',
      contact: 'Контакты',
      followUs: 'Мы в Соцсетях',
      newsletter: 'Рассылка',
      subscribe: 'Подписаться',
      copyright: '© 2024 Mirissa in Snorkeling Activities. Все права защищены.',
      emailPlaceholder: 'Введите email'
    }
  }
}

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('en')

  const t = (key) => {
    const keys = key.split('.')
    let value = translations[language]
    for (const k of keys) {
      value = value?.[k]
    }
    return value || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
