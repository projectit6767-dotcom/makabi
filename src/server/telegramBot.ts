import crypto from 'crypto';
import {
  getLocalizedDestination,
  getLocalizedExperience,
  getLocalizedHotel,
  getLocalizedRestaurant,
} from '../data/localizedCatalog.ts';
import type { SupportedLanguage } from '../types/velliona.ts';
import {
  loadVellionaBotCatalog,
  submitTelegramSupportInquiry,
  type CatalogDataSource,
  type VellionaBotCatalog,
} from './firebaseCatalog.ts';

export const BOT_DISPLAY_NAME = 'VELLIONA Travel Assistant';

export const START_MENU_LABELS = {
  destinations: 'Explore Destinations',
  hotels: 'Hotels',
  restaurants: 'Restaurants',
  experiences: 'Travel Experiences',
  support: 'Contact Support',
} as const;

const VALID_BOT_LANGUAGES = new Set<SupportedLanguage>([
  'en',
  'ru',
  'uz',
  'es',
  'fr',
  'ar',
  'zh',
]);

export interface TelegramInlineButton {
  text: string;
  callback_data?: string;
  url?: string;
}

export interface TelegramReplyMarkup {
  inline_keyboard: TelegramInlineButton[][];
}

export interface TelegramUser {
  id: number;
  is_bot?: boolean;
  first_name?: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export interface TelegramChat {
  id: number;
  type: string;
  title?: string;
  username?: string;
  first_name?: string;
}

export interface TelegramMessage {
  message_id: number;
  from?: TelegramUser;
  chat: TelegramChat;
  date?: number;
  text?: string;
}

export interface TelegramCallbackQuery {
  id: string;
  from: TelegramUser;
  message?: TelegramMessage;
  data?: string;
}

export interface TelegramUpdate {
  update_id: number;
  message?: TelegramMessage;
  callback_query?: TelegramCallbackQuery;
}

export type TelegramApiMethod =
  | 'sendMessage'
  | 'editMessageText'
  | 'answerCallbackQuery'
  | 'setWebhook'
  | 'getWebhookInfo'
  | 'getMe';

export interface OutboundTelegramCall {
  method: TelegramApiMethod;
  payload: Record<string, unknown>;
}

export type TelegramApiSender = (
  method: TelegramApiMethod,
  payload: Record<string, unknown>
) => Promise<{ ok: boolean; result?: unknown; description?: string }>;

interface BotCopyBundle {
  sourceFirebase: string;
  sourceUnavailable: string;
  statusFirebase: string;
  statusUnavailable: string;
  welcomeLine: (name: string) => string;
  welcomeIntro: string;
  chooseSection: string;
  menu: {
    destinations: string;
    hotels: string;
    restaurants: string;
    experiences: string;
    support: string;
    website: string;
    backToMenu: string;
  };
  destinations: {
    header: string;
    empty: string;
    viewAll: string;
    openGuide: string;
    allBtn: string;
    bestSeason: string;
    highlights: string;
  };
  hotels: {
    header: string;
    empty: string;
    viewAll: string;
    requestBtn: string;
    allBtn: string;
    ratesRooms: string;
    amenities: string;
    perNight: string;
  };
  restaurants: {
    header: string;
    empty: string;
    viewAll: string;
    requestBtn: string;
    allBtn: string;
    atmosphere: string;
    hours: string;
    avgExp: string;
    perGuest: string;
    seating: string;
  };
  experiences: {
    header: string;
    empty: string;
    viewAll: string;
    requestBtn: string;
    allBtn: string;
    fromPrice: string;
    startingEstimate: string;
    highlights: string;
  };
  support: {
    header: string;
    supportDesk: string;
    conciergeDesk: string;
    prompt: string;
    openContact: string;
    persisted: string;
    unavailableSaved: string;
    receivedTitle: string;
    referenceLabel: string;
    visitContact: string;
  };
}

const BOT_COPY: Record<SupportedLanguage, BotCopyBundle> = {
  en: {
    sourceFirebase: 'Source: Live VELLIONA Firebase database',
    sourceUnavailable: 'VELLIONA database is temporarily unavailable. Please try again shortly.',
    statusFirebase: 'Connected to live VELLIONA Firebase database.',
    statusUnavailable: 'VELLIONA database is temporarily unavailable. Please try again shortly.',
    welcomeLine: (name) => `Welcome, ${name}.`,
    welcomeIntro:
      'Explore international destinations, curated hotels, distinguished restaurants, bespoke travel experiences, or reach VELLIONA concierge support.',
    chooseSection: 'Select an option below:',
    menu: {
      destinations: START_MENU_LABELS.destinations,
      hotels: START_MENU_LABELS.hotels,
      restaurants: START_MENU_LABELS.restaurants,
      experiences: START_MENU_LABELS.experiences,
      support: START_MENU_LABELS.support,
      website: 'Open VELLIONA Website',
      backToMenu: '← Back to Menu',
    },
    destinations: {
      header: '<b>Explore Destinations</b>',
      empty: 'No published destinations are currently in the database.',
      viewAll: 'View All Destinations on Web',
      openGuide: 'Open Destination Guide',
      allBtn: '← All Destinations',
      bestSeason: 'Best Season',
      highlights: 'Highlights',
    },
    hotels: {
      header: '<b>Curated Hotels</b>',
      empty: 'No published hotels are currently in the database.',
      viewAll: 'Browse Hotels on Web',
      requestBtn: 'Request Stay on VELLIONA Web',
      allBtn: '← All Hotels',
      ratesRooms: 'Rates & Rooms:',
      amenities: 'Amenities:',
      perNight: 'night',
    },
    restaurants: {
      header: '<b>Distinguished Restaurants</b>',
      empty: 'No published restaurants are currently in the database.',
      viewAll: 'Browse Restaurants on Web',
      requestBtn: 'Request Table on VELLIONA Web',
      allBtn: '← All Restaurants',
      atmosphere: 'Atmosphere:',
      hours: 'Hours:',
      avgExp: 'Average Experience:',
      perGuest: 'per guest',
      seating: 'Seating Options:',
    },
    experiences: {
      header: '<b>Travel Experiences & Concierge Services</b>',
      empty: 'No published experiences are currently in the database.',
      viewAll: 'Explore All Experiences on Web',
      requestBtn: 'Request Experience on Web',
      allBtn: '← All Experiences',
      fromPrice: 'From',
      startingEstimate: 'Starting Estimate:',
      highlights: 'Included Highlights:',
    },
    support: {
      header: '<b>VELLIONA Contact Support</b>',
      supportDesk: 'Support Desk:',
      conciergeDesk: 'Concierge Desk:',
      prompt:
        'Reply with your travel question or booking request now (or send <code>/support Your message</code>) and we will log a support reference for you.',
      openContact: 'Open Contact Page on Web',
      persisted: 'Saved to VELLIONA Firebase support queue.',
      unavailableSaved:
        'Database temporarily unreachable—your request was not saved automatically. Please contact us via email or the website Contact page.',
      receivedTitle: 'Support Inquiry Received',
      referenceLabel: 'Reference:',
      visitContact: 'Visit Contact Page',
    },
  },
  ru: {
    sourceFirebase: 'Источник: база данных VELLIONA (Firebase)',
    sourceUnavailable: 'База данных VELLIONA временно недоступна. Пожалуйста, попробуйте позже.',
    statusFirebase: 'Подключено к живой базе данных VELLIONA (Firebase).',
    statusUnavailable: 'База данных VELLIONA временно недоступна. Пожалуйста, попробуйте позже.',
    welcomeLine: (name) => `Добро пожаловать, ${name}.`,
    welcomeIntro:
      'Я помогу вам изучить избранные направления, отели, рестораны, персональные сервисы путешествий и связаться с поддержкой VELLIONA.',
    chooseSection: 'Выберите раздел ниже:',
    menu: {
      destinations: 'Направления · Destinations',
      hotels: 'Отели · Hotels',
      restaurants: 'Рестораны · Restaurants',
      experiences: 'Впечатления · Experiences',
      support: 'Поддержка · Support',
      website: 'Открыть сайт VELLIONA',
      backToMenu: '← Главное меню',
    },
    destinations: {
      header: '<b>Направления VELLIONA</b>',
      empty: 'В базе данных пока нет опубликованных направлений.',
      viewAll: 'Все направления на сайте',
      openGuide: 'Открыть гид на сайте',
      allBtn: '← Все направления',
      bestSeason: 'Лучший сезон',
      highlights: 'Ключевые акценты',
    },
    hotels: {
      header: '<b>Избранные отели VELLIONA</b>',
      empty: 'В базе данных пока нет опубликованных отелей.',
      viewAll: 'Все отели на сайте',
      requestBtn: 'Запросить бронирование на сайте',
      allBtn: '← Все отели',
      ratesRooms: 'Номера и тарифы:',
      amenities: 'Удобства:',
      perNight: 'ночь',
    },
    restaurants: {
      header: '<b>Рестораны VELLIONA</b>',
      empty: 'В базе данных пока нет опубликованных ресторанов.',
      viewAll: 'Все рестораны на сайте',
      requestBtn: 'Запросить столик на сайте',
      allBtn: '← Все рестораны',
      atmosphere: 'Атмосфера:',
      hours: 'Часы работы:',
      avgExp: 'Средний счёт:',
      perGuest: 'на гостя',
      seating: 'Варианты посадки:',
    },
    experiences: {
      header: '<b>Сервисы и впечатления VELLIONA</b>',
      empty: 'В базе данных пока нет опубликованных услуг и впечатлений.',
      viewAll: 'Все услуги на сайте',
      requestBtn: 'Запросить сервис на сайте',
      allBtn: '← Все впечатления',
      fromPrice: 'От',
      startingEstimate: 'Ориентировочно от:',
      highlights: 'Что включено:',
    },
    support: {
      header: '<b>Поддержка и консьерж VELLIONA</b>',
      supportDesk: 'Поддержка:',
      conciergeDesk: 'Консьерж:',
      prompt:
        'Отправьте сообщение прямо сейчас (или используйте команду <code>/support Ваш вопрос</code>), и мы зарегистрируем обращение для команды VELLIONA.',
      openContact: 'Форма контактов на сайте',
      persisted: 'Обращение сохранено в базе данных VELLIONA Firebase.',
      unavailableSaved:
        'База данных временно недоступна — не удалось сохранить обращение автоматически. Пожалуйста, напишите нам на почту или через страницу контактов на сайте.',
      receivedTitle: 'Запрос принят',
      referenceLabel: 'Номер обращения:',
      visitContact: 'Открыть контакты на сайте',
    },
  },
  uz: {
    sourceFirebase: 'Manba: VELLIONA ma’lumotlar bazasi (Firebase)',
    sourceUnavailable: 'VELLIONA ma’lumotlar bazasi vaqtincha mavjud emas. Birozdan so‘ng qayta urinib ko‘ring.',
    statusFirebase: 'Jonli VELLIONA Firebase ma’lumotlar bazasiga ulangan.',
    statusUnavailable: 'VELLIONA ma’lumotlar bazasi vaqtincha mavjud emas. Birozdan so‘ng qayta urinib ko‘ring.',
    welcomeLine: (name) => `Xush kelibsiz, ${name}.`,
    welcomeIntro:
      'Men sizga VELLIONA’ning saralangan yo‘nalishlari, mehmonxonalari, restoranlari, sayohat xizmatlari va qo‘llab-quvvatlash xizmatini ko‘rishda yordam beraman.',
    chooseSection: 'Quyidagi bo‘limlardan birini tanlang:',
    menu: {
      destinations: 'Yo‘nalishlar · Destinations',
      hotels: 'Mehmonxonalar · Hotels',
      restaurants: 'Restoranlar · Restaurants',
      experiences: 'Tajribalar · Experiences',
      support: 'Yordam · Support',
      website: 'VELLIONA saytini ochish',
      backToMenu: '← Bosh menyu',
    },
    destinations: {
      header: '<b>VELLIONA yo‘nalishlari</b>',
      empty: 'Ma’lumotlar bazasida hozircha e’lon qilingan yo‘nalishlar yo‘q.',
      viewAll: 'Saytda barcha yo‘nalishlar',
      openGuide: 'Saytda yo‘riqnomani ochish',
      allBtn: '← Barcha yo‘nalishlar',
      bestSeason: 'Eng qulay mavsum',
      highlights: 'Asosiy jihatlar',
    },
    hotels: {
      header: '<b>VELLIONA saralangan mehmonxonalari</b>',
      empty: 'Ma’lumotlar bazasida hozircha e’lon qilingan mehmonxonalar yo‘q.',
      viewAll: 'Saytda barcha mehmonxonalar',
      requestBtn: 'Saytda band qilish so‘rovi',
      allBtn: '← Barcha mehmonxonalar',
      ratesRooms: 'Xonalar va narxlar:',
      amenities: 'Qulayliklar:',
      perNight: 'kecha',
    },
    restaurants: {
      header: '<b>VELLIONA restoranlari</b>',
      empty: 'Ma’lumotlar bazasida hozircha e’lon qilingan restoranlar yo‘q.',
      viewAll: 'Saytda barcha restoranlar',
      requestBtn: 'Saytda stol band qilish',
      allBtn: '← Barcha restoranlar',
      atmosphere: 'Muhit:',
      hours: 'Ish vaqti:',
      avgExp: 'O‘rtacha hisob:',
      perGuest: 'har bir mehmon uchun',
      seating: 'Joy variantlari:',
    },
    experiences: {
      header: '<b>VELLIONA sayohat xizmatlari va tajribalari</b>',
      empty: 'Ma’lumotlar bazasida hozircha e’lon qilingan xizmatlar yo‘q.',
      viewAll: 'Saytda barcha xizmatlar',
      requestBtn: 'Saytda xizmat so‘rash',
      allBtn: '← Barcha tajribalar',
      fromPrice: 'Dan',
      startingEstimate: 'Boshlang‘ich baho:',
      highlights: 'Dastur tarkibi:',
    },
    support: {
      header: '<b>VELLIONA qo‘llab-quvvatlash va konsyerj xizmati</b>',
      supportDesk: 'Qo‘llab-quvvatlash:',
      conciergeDesk: 'Konsyerj:',
      prompt:
        'Hozir xabar yozib yuboring (yoki <code>/support Savolingiz</code> buyrug‘idan foydalaning) — murojaatingiz VELLIONA jamoasiga yo‘naltiriladi.',
      openContact: 'Saytdagi aloqa shakli',
      persisted: 'Murojaat VELLIONA Firebase bazasida saqlandi.',
      unavailableSaved:
        'Ma’lumotlar bazasiga vaqtincha ulanib bo‘lmadi — murojaat avtomatik saqlanmadi. Iltimos, pochta yoki saytdagi aloqa sahifasi orqali bog‘laning.',
      receivedTitle: 'Murojaatingiz qabul qilindi',
      referenceLabel: 'Murojaat raqami:',
      visitContact: 'Saytda aloqa sahifasi',
    },
  },
  es: {
    sourceFirebase: 'Fuente: Base de datos en vivo de VELLIONA en Firebase',
    sourceUnavailable: 'La base de datos de VELLIONA no está disponible temporalmente. Inténtelo de nuevo en breve.',
    statusFirebase: 'Conectado a la base de datos en vivo de VELLIONA Firebase.',
    statusUnavailable: 'La base de datos de VELLIONA no está disponible temporalmente.',
    welcomeLine: (name) => `Bienvenido, ${name}.`,
    welcomeIntro:
      'Explore destinos internacionales, hoteles selectos, restaurantes distinguidos, experiencias de viaje a medida o contacte con el concierge de VELLIONA.',
    chooseSection: 'Seleccione una opción:',
    menu: {
      destinations: 'Destinos · Destinations',
      hotels: 'Hoteles · Hotels',
      restaurants: 'Restaurantes · Restaurants',
      experiences: 'Experiencias · Experiences',
      support: 'Soporte · Support',
      website: 'Abrir sitio web VELLIONA',
      backToMenu: '← Menú principal',
    },
    destinations: {
      header: '<b>Explorar Destinos</b>',
      empty: 'Aún no hay destinos publicados en la base de datos.',
      viewAll: 'Ver todos los destinos en la web',
      openGuide: 'Abrir guía del destino',
      allBtn: '← Todos los destinos',
      bestSeason: 'Mejor temporada',
      highlights: 'Aspectos destacados',
    },
    hotels: {
      header: '<b>Hoteles Selectos</b>',
      empty: 'Aún no hay hoteles publicados en la base de datos.',
      viewAll: 'Ver hoteles en la web',
      requestBtn: 'Solicitar estancia en VELLIONA',
      allBtn: '← Todos los hoteles',
      ratesRooms: 'Tarifas y habitaciones:',
      amenities: 'Servicios:',
      perNight: 'noche',
    },
    restaurants: {
      header: '<b>Restaurantes Distinguidos</b>',
      empty: 'Aún no hay restaurantes publicados en la base de datos.',
      viewAll: 'Ver restaurantes en la web',
      requestBtn: 'Solicitar mesa en VELLIONA',
      allBtn: '← Todos los restaurantes',
      atmosphere: 'Ambiente:',
      hours: 'Horario:',
      avgExp: 'Experiencia media:',
      perGuest: 'por comensal',
      seating: 'Opciones de mesa:',
    },
    experiences: {
      header: '<b>Experiencias de Viaje y Concierge</b>',
      empty: 'Aún no hay experiencias publicadas en la base de datos.',
      viewAll: 'Explorar experiencias en la web',
      requestBtn: 'Solicitar servicio en la web',
      allBtn: '← Todas las experiencias',
      fromPrice: 'Desde',
      startingEstimate: 'Estimación inicial:',
      highlights: 'Incluye:',
    },
    support: {
      header: '<b>Soporte y Concierge VELLIONA</b>',
      supportDesk: 'Soporte:',
      conciergeDesk: 'Concierge:',
      prompt:
        'Escriba ahora su consulta de viaje (o envíe <code>/support Su mensaje</code>) y registraremos una referencia para el equipo de VELLIONA.',
      openContact: 'Abrir página de contacto',
      persisted: 'Guardado en la cola de soporte Firebase de VELLIONA.',
      unavailableSaved:
        'Base de datos temporalmente inaccesible; su solicitud no pudo guardarse automáticamente. Escríbanos por correo o mediante la página de Contacto.',
      receivedTitle: 'Consulta recibida',
      referenceLabel: 'Referencia:',
      visitContact: 'Ir a Contacto',
    },
  },
  fr: {
    sourceFirebase: 'Source : Base de données Firebase VELLIONA en direct',
    sourceUnavailable: 'La base de données VELLIONA est temporairement indisponible. Veuillez réessayer plus tard.',
    statusFirebase: 'Connecté à la base de données Firebase VELLIONA en direct.',
    statusUnavailable: 'La base de données VELLIONA est temporairement indisponible.',
    welcomeLine: (name) => `Bienvenue, ${name}.`,
    welcomeIntro:
      'Découvrez nos destinations internationales, hôtels d’exception, tables réputées, expériences sur mesure ou contactez la conciergerie VELLIONA.',
    chooseSection: 'Choisissez une rubrique ci-dessous :',
    menu: {
      destinations: 'Destinations',
      hotels: 'Hôtels',
      restaurants: 'Restaurants',
      experiences: 'Expériences',
      support: 'Assistance',
      website: 'Ouvrir le site VELLIONA',
      backToMenu: '← Menu principal',
    },
    destinations: {
      header: '<b>Explorer les Destinations</b>',
      empty: 'Aucune destination publiée n’est actuellement disponible dans la base de données.',
      viewAll: 'Voir toutes les destinations sur le site',
      openGuide: 'Ouvrir le guide de destination',
      allBtn: '← Toutes les destinations',
      bestSeason: 'Meilleure saison',
      highlights: 'Points forts',
    },
    hotels: {
      header: '<b>Hôtels Sélectionnés</b>',
      empty: 'Aucun hôtel publié n’est actuellement disponible dans la base de données.',
      viewAll: 'Parcourir les hôtels sur le site',
      requestBtn: 'Demander un séjour sur VELLIONA',
      allBtn: '← Tous les hôtels',
      ratesRooms: 'Chambres et tarifs :',
      amenities: 'Prestations :',
      perNight: 'nuit',
    },
    restaurants: {
      header: '<b>Tables d’Exception</b>',
      empty: 'Aucun restaurant publié n’est actuellement disponible dans la base de données.',
      viewAll: 'Parcourir les restaurants sur le site',
      requestBtn: 'Demander une table sur VELLIONA',
      allBtn: '← Tous les restaurants',
      atmosphere: 'Atmosphère :',
      hours: 'Horaires :',
      avgExp: 'Budget moyen :',
      perGuest: 'par convive',
      seating: 'Espaces disponibles :',
    },
    experiences: {
      header: '<b>Expériences & Conciergerie</b>',
      empty: 'Aucune expérience publiée n’est actuellement disponible dans la base de données.',
      viewAll: 'Voir toutes les expériences sur le site',
      requestBtn: 'Demander ce service sur le site',
      allBtn: '← Toutes les expériences',
      fromPrice: 'À partir de',
      startingEstimate: 'Estimation dès :',
      highlights: 'Points inclus :',
    },
    support: {
      header: '<b>Assistance & Conciergerie VELLIONA</b>',
      supportDesk: 'Assistance :',
      conciergeDesk: 'Conciergerie :',
      prompt:
        'Répondez directement avec votre question (ou envoyez <code>/support Votre message</code>) pour enregistrer une demande auprès de l’équipe VELLIONA.',
      openContact: 'Ouvrir la page Contact',
      persisted: 'Enregistré dans la file d’assistance Firebase VELLIONA.',
      unavailableSaved:
        'Base de données temporairement inaccessible : votre demande n’a pas pu être enregistrée automatiquement. Contactez-nous par e-mail ou via la page Contact.',
      receivedTitle: 'Demande reçue',
      referenceLabel: 'Référence :',
      visitContact: 'Visiter la page Contact',
    },
  },
  ar: {
    sourceFirebase: 'المصدر: قاعدة بيانات VELLIONA Firebase المباشرة',
    sourceUnavailable: 'قاعدة بيانات VELLIONA غير متاحة مؤقتاً. يرجى المحاولة بعد قليل.',
    statusFirebase: 'متصل بقاعدة بيانات VELLIONA Firebase المباشرة.',
    statusUnavailable: 'قاعدة بيانات VELLIONA غير متاحة مؤقتاً.',
    welcomeLine: (name) => `مرحباً بك، ${name}.`,
    welcomeIntro:
      'استكشف الوجهات الدولية والفنادق المختارة والمطاعم الراقية وتجارب السفر المخصصة، أو تواصل مع خدمة كونسيرج VELLIONA.',
    chooseSection: 'اختر قسماً أدناه:',
    menu: {
      destinations: 'الوجهات · Destinations',
      hotels: 'الفنادق · Hotels',
      restaurants: 'المطاعم · Restaurants',
      experiences: 'التجارب · Experiences',
      support: 'الدعم · Support',
      website: 'فتح موقع VELLIONA',
      backToMenu: '← القائمة الرئيسية',
    },
    destinations: {
      header: '<b>استكشاف الوجهات</b>',
      empty: 'لا توجد وجهات منشورة في قاعدة البيانات حالياً.',
      viewAll: 'عرض جميع الوجهات على الموقع',
      openGuide: 'فتح دليل الوجهة',
      allBtn: '← جميع الوجهات',
      bestSeason: 'أفضل موسم',
      highlights: 'أبرز المزايا',
    },
    hotels: {
      header: '<b>فنادق مختارة</b>',
      empty: 'لا توجد فنادق منشورة في قاعدة البيانات حالياً.',
      viewAll: 'تصفح الفنادق على الموقع',
      requestBtn: 'طلب إقامة عبر موقع VELLIONA',
      allBtn: '← جميع الفنادق',
      ratesRooms: 'الغرف والأسعار:',
      amenities: 'المرافق:',
      perNight: 'ليلة',
    },
    restaurants: {
      header: '<b>مطاعم متميزة</b>',
      empty: 'لا توجد مطاعم منشورة في قاعدة البيانات حالياً.',
      viewAll: 'تصفح المطاعم على الموقع',
      requestBtn: 'طلب طاولة عبر موقع VELLIONA',
      allBtn: '← جميع المطاعم',
      atmosphere: 'الأجواء:',
      hours: 'ساعات العمل:',
      avgExp: 'متوسط التجربة:',
      perGuest: 'للضيف الواحد',
      seating: 'خيارات الجلوس:',
    },
    experiences: {
      header: '<b>تجارب السفر وخدمات الكونسيرج</b>',
      empty: 'لا توجد تجارب منشورة في قاعدة البيانات حالياً.',
      viewAll: 'استكشاف جميع التجارب على الموقع',
      requestBtn: 'طلب الخدمة عبر الموقع',
      allBtn: '← جميع التجارب',
      fromPrice: 'ابتداءً من',
      startingEstimate: 'التقدير المبدئي:',
      highlights: 'المشمول في الخدمة:',
    },
    support: {
      header: '<b>دعم وكونسيرج VELLIONA</b>',
      supportDesk: 'مكتب الدعم:',
      conciergeDesk: 'مكتب الكونسيرج:',
      prompt:
        'أرسل سؤالك أو طلب السفر الآن (أو أرسل <code>/support رسالتك</code>) وسنقوم بتسجيل مرجع لطلبك.',
      openContact: 'فتح صفحة التواصل على الموقع',
      persisted: 'تم الحفظ في قائمة دعم VELLIONA Firebase.',
      unavailableSaved:
        'تعذر الوصول إلى قاعدة البيانات مؤقتاً ولم يتم حفظ الطلب تلقائياً. يرجى مراسلتنا عبر البريد الإلكتروني أو صفحة التواصل.',
      receivedTitle: 'تم استلام طلب الدعم',
      referenceLabel: 'المرجع:',
      visitContact: 'زيارة صفحة التواصل',
    },
  },
  zh: {
    sourceFirebase: '数据来源：VELLIONA Firebase 实时数据库',
    sourceUnavailable: 'VELLIONA 数据库暂时不可用，请稍后重试。',
    statusFirebase: '已连接至 VELLIONA Firebase 实时数据库。',
    statusUnavailable: 'VELLIONA 数据库暂时不可用，请稍后重试。',
    welcomeLine: (name) => `欢迎您，${name}。`,
    welcomeIntro:
      '为您探索全球精选目的地、奢华酒店、名厨餐厅与高定旅行服务，或随时联系 VELLIONA 礼宾支持团队。',
    chooseSection: '请选择以下服务板块：',
    menu: {
      destinations: '探索目的地 · Destinations',
      hotels: '精选酒店 · Hotels',
      restaurants: '臻选餐厅 · Restaurants',
      experiences: '定制体验 · Experiences',
      support: '联系客服 · Support',
      website: '打开 VELLIONA 官网',
      backToMenu: '← 返回主菜单',
    },
    destinations: {
      header: '<b>探索全球目的地</b>',
      empty: '数据库中暂无已发布的目的地。',
      viewAll: '在官网查看全部目的地',
      openGuide: '打开目的地指南',
      allBtn: '← 返回全部目的地',
      bestSeason: '最佳出行季节',
      highlights: '核心亮点',
    },
    hotels: {
      header: '<b>VELLIONA 精选酒店</b>',
      empty: '数据库中暂无已发布的酒店。',
      viewAll: '在官网浏览全部酒店',
      requestBtn: '在官网提交入住申请',
      allBtn: '← 返回全部酒店',
      ratesRooms: '房型与参考房价：',
      amenities: '酒店礼遇与设施：',
      perNight: '晚',
    },
    restaurants: {
      header: '<b>VELLIONA 臻选餐厅</b>',
      empty: '数据库中暂无已发布的餐厅。',
      viewAll: '在官网浏览全部餐厅',
      requestBtn: '在官网提交订座申请',
      allBtn: '← 返回全部餐厅',
      atmosphere: '餐厅氛围：',
      hours: '营业时间：',
      avgExp: '人均参考：',
      perGuest: '每位宾客',
      seating: '可选座席区域：',
    },
    experiences: {
      header: '<b>定制旅行体验与礼宾服务</b>',
      empty: '数据库中暂无已发布的旅行体验。',
      viewAll: '在官网浏览全部体验',
      requestBtn: '在官网提交服务申请',
      allBtn: '← 返回全部体验',
      fromPrice: '起价',
      startingEstimate: '起步参考估算：',
      highlights: '服务包含亮点：',
    },
    support: {
      header: '<b>VELLIONA 客服与礼宾支持</b>',
      supportDesk: '客服支持邮箱：',
      conciergeDesk: '礼宾顾问邮箱：',
      prompt:
        '请直接回复您的出行问题或预订需求（或发送 <code>/support 您的留言</code>），我们将为您登记专属咨询编号。',
      openContact: '打开官网联系页面',
      persisted: '已保存至 VELLIONA Firebase 支持队列。',
      unavailableSaved:
        '数据库暂时无法连接，未能自动保存您的咨询。请通过电子邮件或官网联系页面提交请求。',
      receivedTitle: '已收到您的咨询',
      referenceLabel: '咨询编号：',
      visitContact: '访问官网联系页',
    },
  },
};

// In-memory per-chat state (language preference and awaiting-support-reply state)
const chatLanguageMap = new Map<number, SupportedLanguage>();
const awaitingSupportChats = new Set<number>();

export function resetTelegramBotMemoryState(): void {
  chatLanguageMap.clear();
  awaitingSupportChats.clear();
}

export function escapeTelegramHtml(input: unknown): string {
  const str = typeof input === 'string' ? input : String(input ?? '');
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function verifyTelegramWebhookSecret(
  providedHeader: string | undefined,
  expectedSecret: string | undefined
): boolean {
  const expected = expectedSecret?.trim() || '';
  if (!expected) return true; // Optional when not configured
  const provided = providedHeader?.trim() || '';
  if (!provided) return false;

  const expectedDigest = crypto.createHash('sha256').update(expected, 'utf8').digest();
  const providedDigest = crypto.createHash('sha256').update(provided, 'utf8').digest();
  return crypto.timingSafeEqual(expectedDigest, providedDigest);
}

export function isValidTelegramUpdate(body: unknown): body is TelegramUpdate {
  if (!body || typeof body !== 'object') return false;
  const candidate = body as Record<string, unknown>;
  if (typeof candidate.update_id !== 'number' || !Number.isFinite(candidate.update_id)) {
    return false;
  }

  if (candidate.message !== undefined) {
    if (!candidate.message || typeof candidate.message !== 'object') return false;
    const msg = candidate.message as Record<string, unknown>;
    if (!msg.chat || typeof msg.chat !== 'object') return false;
    const chat = msg.chat as Record<string, unknown>;
    if (typeof chat.id !== 'number' || !Number.isFinite(chat.id)) return false;
  }

  if (candidate.callback_query !== undefined) {
    if (!candidate.callback_query || typeof candidate.callback_query !== 'object') return false;
    const cq = candidate.callback_query as Record<string, unknown>;
    if (typeof cq.id !== 'string' || !cq.id) return false;
  }

  return Boolean(candidate.message || candidate.callback_query);
}

export function createTelegramApiSender(
  botToken: string,
  fetchImpl: typeof fetch = fetch
): TelegramApiSender {
  const cleanToken = botToken.trim();
  const allowedMethods = new Set<TelegramApiMethod>([
    'sendMessage',
    'editMessageText',
    'answerCallbackQuery',
    'setWebhook',
    'getWebhookInfo',
    'getMe',
  ]);

  return async (method, payload) => {
    if (!allowedMethods.has(method)) {
      throw new Error(`Disallowed Telegram API method: ${method}`);
    }
    if (!cleanToken) {
      return { ok: false, description: 'TELEGRAM_BOT_TOKEN is not configured.' };
    }

    const url = `https://api.telegram.org/bot${encodeURIComponent(cleanToken)}/${method}`;
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });

    const data = (await res.json().catch(() => ({ ok: false }))) as {
      ok?: boolean;
      result?: unknown;
      description?: string;
    };

    if (!data.ok) {
      console.error(`[Telegram API] ${method} error:`, data.description || `HTTP ${res.status}`);
    }

    return {
      ok: Boolean(data.ok),
      result: data.result,
      description: data.description,
    };
  };
}

function getSourceNotice(source: CatalogDataSource, lang: SupportedLanguage): string {
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  return source === 'firebase' ? copy.sourceFirebase : copy.sourceUnavailable;
}

function buildMainMenuMarkup(baseUrl: string, lang: SupportedLanguage): TelegramReplyMarkup {
  const copy = BOT_COPY[lang] || BOT_COPY.en;

  return {
    inline_keyboard: [
      [{ text: copy.menu.destinations, callback_data: 'menu:destinations' }],
      [
        { text: copy.menu.hotels, callback_data: 'menu:hotels' },
        { text: copy.menu.restaurants, callback_data: 'menu:restaurants' },
      ],
      [{ text: copy.menu.experiences, callback_data: 'menu:experiences' }],
      [{ text: copy.menu.support, callback_data: 'menu:support' }],
      [
        { text: 'EN', callback_data: 'lang:en' },
        { text: 'RU', callback_data: 'lang:ru' },
        { text: 'UZ', callback_data: 'lang:uz' },
        { text: 'ES', callback_data: 'lang:es' },
      ],
      [
        { text: 'FR', callback_data: 'lang:fr' },
        { text: 'AR', callback_data: 'lang:ar' },
        { text: 'ZH', callback_data: 'lang:zh' },
      ],
      [{ text: copy.menu.website, url: baseUrl }],
    ],
  };
}

function buildBackButtonRow(lang: SupportedLanguage): TelegramInlineButton[] {
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  return [{ text: copy.menu.backToMenu, callback_data: 'menu:home' }];
}

function renderWelcomeView(
  userName: string,
  catalog: VellionaBotCatalog,
  lang: SupportedLanguage,
  baseUrl: string
): { text: string; reply_markup: TelegramReplyMarkup } {
  const safeName = escapeTelegramHtml(userName || 'Traveler');
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  const hasLiveFirebase =
    catalog.sources.hotels === 'firebase' ||
    catalog.sources.destinations === 'firebase' ||
    catalog.sources.restaurants === 'firebase' ||
    catalog.sources.experiences === 'firebase';

  const statusLine = hasLiveFirebase ? copy.statusFirebase : copy.statusUnavailable;

  const text = [
    `<b>${BOT_DISPLAY_NAME}</b>`,
    `<i>"A World, Beautifully Yours."</i>`,
    '',
    copy.welcomeLine(safeName),
    copy.welcomeIntro,
    '',
    `<i>${escapeTelegramHtml(statusLine)}</i>`,
    '',
    copy.chooseSection,
  ].join('\n');

  return {
    text,
    reply_markup: buildMainMenuMarkup(baseUrl, lang),
  };
}

function renderDestinationsList(
  catalog: VellionaBotCatalog,
  lang: SupportedLanguage,
  baseUrl: string
): { text: string; reply_markup: TelegramReplyMarkup } {
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  const footerNotice = escapeTelegramHtml(getSourceNotice(catalog.sources.destinations, lang));

  if (catalog.destinations.length === 0) {
    return {
      text: `${copy.destinations.header}\n\n${escapeTelegramHtml(copy.destinations.empty)}\n\n<i>${footerNotice}</i>`,
      reply_markup: {
        inline_keyboard: [
          [{ text: copy.destinations.viewAll, url: `${baseUrl}/destinations` }],
          buildBackButtonRow(lang),
        ],
      },
    };
  }

  const lines = catalog.destinations.slice(0, 8).map((dest, idx) => {
    const loc = getLocalizedDestination(dest, lang);
    return `${idx + 1}. <b>${escapeTelegramHtml(loc.displayName)}</b> (${escapeTelegramHtml(loc.countryLabel)})\n   <i>${escapeTelegramHtml(loc.tagline)}</i>`;
  });

  const buttons: TelegramInlineButton[][] = catalog.destinations.slice(0, 8).map((dest) => {
    const loc = getLocalizedDestination(dest, lang);
    return [
      {
        text: `${loc.displayName} · ${loc.countryLabel}`,
        callback_data: `dest:${dest.slug}`.slice(0, 64),
      },
    ];
  });

  buttons.push([
    {
      text: copy.destinations.viewAll,
      url: `${baseUrl}/destinations`,
    },
  ]);
  buttons.push(buildBackButtonRow(lang));

  return {
    text: `${copy.destinations.header}\n\n${lines.join('\n\n')}\n\n<i>${footerNotice}</i>`,
    reply_markup: { inline_keyboard: buttons },
  };
}

function renderDestinationDetail(
  slug: string,
  catalog: VellionaBotCatalog,
  lang: SupportedLanguage,
  baseUrl: string
): { text: string; reply_markup: TelegramReplyMarkup } {
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  const dest = catalog.destinations.find((d) => d.slug === slug);
  if (!dest) {
    return renderDestinationsList(catalog, lang, baseUrl);
  }
  const loc = getLocalizedDestination(dest, lang);

  const highlights = loc.highlights
    .slice(0, 4)
    .map((h) => `• ${escapeTelegramHtml(h)}`)
    .join('\n');

  const text = [
    `<b>${escapeTelegramHtml(loc.displayName)}</b> — ${escapeTelegramHtml(loc.countryLabel)}`,
    `<i>${escapeTelegramHtml(loc.tagline)}</i>`,
    '',
    escapeTelegramHtml(loc.summary),
    '',
    `<b>${copy.destinations.bestSeason}:</b> ${escapeTelegramHtml(loc.bestSeason)}`,
    '',
    highlights ? `<b>${copy.destinations.highlights}:</b>\n${highlights}` : '',
    '',
    `<i>${escapeTelegramHtml(getSourceNotice(catalog.sources.destinations, lang))}</i>`,
  ]
    .filter((line) => line !== undefined)
    .join('\n');

  return {
    text,
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: copy.destinations.openGuide,
            url: `${baseUrl}/destinations/${encodeURIComponent(dest.slug)}`,
          },
        ],
        [
          {
            text: copy.destinations.allBtn,
            callback_data: 'menu:destinations',
          },
        ],
        buildBackButtonRow(lang),
      ],
    },
  };
}

function renderHotelsList(
  catalog: VellionaBotCatalog,
  lang: SupportedLanguage,
  baseUrl: string
): { text: string; reply_markup: TelegramReplyMarkup } {
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  const footerNotice = escapeTelegramHtml(getSourceNotice(catalog.sources.hotels, lang));

  if (catalog.hotels.length === 0) {
    return {
      text: `${copy.hotels.header}\n\n${escapeTelegramHtml(copy.hotels.empty)}\n\n<i>${footerNotice}</i>`,
      reply_markup: {
        inline_keyboard: [
          [{ text: copy.hotels.viewAll, url: `${baseUrl}/hotels` }],
          buildBackButtonRow(lang),
        ],
      },
    };
  }

  const lines = catalog.hotels.slice(0, 8).map((hotel, idx) => {
    const loc = getLocalizedHotel(hotel, lang);
    return `${idx + 1}. <b>${escapeTelegramHtml(hotel.name)}</b> (${escapeTelegramHtml(loc.cityLabel)}, ${escapeTelegramHtml(loc.countryLabel)})\n   USD $${hotel.basePriceUsd}/${copy.hotels.perNight} · ★ ${hotel.rating.toFixed(1)}\n   <i>${escapeTelegramHtml(loc.shortDescription)}</i>`;
  });

  const buttons: TelegramInlineButton[][] = catalog.hotels.slice(0, 8).map((hotel) => [
    {
      text: `${hotel.name} · $${hotel.basePriceUsd}`,
      callback_data: `hotel:${hotel.slug}`.slice(0, 64),
    },
  ]);

  buttons.push([
    {
      text: copy.hotels.viewAll,
      url: `${baseUrl}/hotels`,
    },
  ]);
  buttons.push(buildBackButtonRow(lang));

  return {
    text: `${copy.hotels.header}\n\n${lines.join('\n\n')}\n\n<i>${footerNotice}</i>`,
    reply_markup: { inline_keyboard: buttons },
  };
}

function renderHotelDetail(
  slug: string,
  catalog: VellionaBotCatalog,
  lang: SupportedLanguage,
  baseUrl: string
): { text: string; reply_markup: TelegramReplyMarkup } {
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  const hotel = catalog.hotels.find((h) => h.slug === slug);
  if (!hotel) {
    return renderHotelsList(catalog, lang, baseUrl);
  }
  const loc = getLocalizedHotel(hotel, lang);

  const roomsText = loc.roomTypesLocalized
    .slice(0, 3)
    .map(
      (room) =>
        `• ${escapeTelegramHtml(room.displayName)} (${room.sizeSqm} m², ${escapeTelegramHtml(room.displayBedding)}) — USD $${room.nightlyRateUsd}`
    )
    .join('\n');

  const amenitiesText = loc.amenitiesLocalized.slice(0, 4).map(escapeTelegramHtml).join(' · ');

  const text = [
    `<b>${escapeTelegramHtml(hotel.name)}</b>`,
    `${escapeTelegramHtml(loc.cityLabel)}, ${escapeTelegramHtml(loc.countryLabel)} · ${escapeTelegramHtml(loc.categoryLabel)} · ★ ${hotel.rating.toFixed(1)}`,
    '',
    escapeTelegramHtml(loc.description),
    '',
    roomsText ? `<b>${copy.hotels.ratesRooms}</b>\n${roomsText}\n` : '',
    amenitiesText ? `<b>${copy.hotels.amenities}</b> ${amenitiesText}\n` : '',
    `<i>${escapeTelegramHtml(getSourceNotice(catalog.sources.hotels, lang))}</i>`,
  ]
    .filter((line) => line !== undefined)
    .join('\n');

  return {
    text,
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: copy.hotels.requestBtn,
            url: `${baseUrl}/hotels/${encodeURIComponent(hotel.slug)}`,
          },
        ],
        [
          {
            text: copy.hotels.allBtn,
            callback_data: 'menu:hotels',
          },
        ],
        buildBackButtonRow(lang),
      ],
    },
  };
}

function renderRestaurantsList(
  catalog: VellionaBotCatalog,
  lang: SupportedLanguage,
  baseUrl: string
): { text: string; reply_markup: TelegramReplyMarkup } {
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  const footerNotice = escapeTelegramHtml(getSourceNotice(catalog.sources.restaurants, lang));

  if (catalog.restaurants.length === 0) {
    return {
      text: `${copy.restaurants.header}\n\n${escapeTelegramHtml(copy.restaurants.empty)}\n\n<i>${footerNotice}</i>`,
      reply_markup: {
        inline_keyboard: [
          [{ text: copy.restaurants.viewAll, url: `${baseUrl}/restaurants` }],
          buildBackButtonRow(lang),
        ],
      },
    };
  }

  const lines = catalog.restaurants.slice(0, 8).map((rest, idx) => {
    const loc = getLocalizedRestaurant(rest, lang);
    return `${idx + 1}. <b>${escapeTelegramHtml(rest.name)}</b> (${escapeTelegramHtml(loc.cityLabel)}, ${escapeTelegramHtml(loc.countryLabel)})\n   ${escapeTelegramHtml(loc.cuisineLabel)} · ~USD $${rest.averagePriceUsd} · ★ ${rest.rating.toFixed(1)}\n   <i>${escapeTelegramHtml(loc.shortDescription)}</i>`;
  });

  const buttons: TelegramInlineButton[][] = catalog.restaurants.slice(0, 8).map((rest) => {
    const loc = getLocalizedRestaurant(rest, lang);
    return [
      {
        text: `${rest.name} · ${loc.cityLabel}`,
        callback_data: `rest:${rest.slug}`.slice(0, 64),
      },
    ];
  });

  buttons.push([
    {
      text: copy.restaurants.viewAll,
      url: `${baseUrl}/restaurants`,
    },
  ]);
  buttons.push(buildBackButtonRow(lang));

  return {
    text: `${copy.restaurants.header}\n\n${lines.join('\n\n')}\n\n<i>${footerNotice}</i>`,
    reply_markup: { inline_keyboard: buttons },
  };
}

function renderRestaurantDetail(
  slug: string,
  catalog: VellionaBotCatalog,
  lang: SupportedLanguage,
  baseUrl: string
): { text: string; reply_markup: TelegramReplyMarkup } {
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  const rest = catalog.restaurants.find((r) => r.slug === slug);
  if (!rest) {
    return renderRestaurantsList(catalog, lang, baseUrl);
  }
  const loc = getLocalizedRestaurant(rest, lang);

  const seatingText = loc.seatingOptionsLocalized
    .slice(0, 4)
    .map((s) => `• ${escapeTelegramHtml(s.label)}`)
    .join('\n');

  const text = [
    `<b>${escapeTelegramHtml(rest.name)}</b>`,
    `${escapeTelegramHtml(loc.cityLabel)}, ${escapeTelegramHtml(loc.countryLabel)} · ${escapeTelegramHtml(loc.cuisineLabel)} · ${rest.priceCategory} · ★ ${rest.rating.toFixed(1)}`,
    '',
    escapeTelegramHtml(loc.description),
    '',
    `<b>${copy.restaurants.atmosphere}</b> ${escapeTelegramHtml(loc.atmosphere)}`,
    `<b>${copy.restaurants.hours}</b> ${escapeTelegramHtml(loc.openingHours)}`,
    `<b>${copy.restaurants.avgExp}</b> ~USD $${rest.averagePriceUsd} ${copy.restaurants.perGuest}`,
    '',
    seatingText ? `<b>${copy.restaurants.seating}</b>\n${seatingText}\n` : '',
    `<i>${escapeTelegramHtml(getSourceNotice(catalog.sources.restaurants, lang))}</i>`,
  ].join('\n');

  return {
    text,
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: copy.restaurants.requestBtn,
            url: `${baseUrl}/restaurants/${encodeURIComponent(rest.slug)}`,
          },
        ],
        [
          {
            text: copy.restaurants.allBtn,
            callback_data: 'menu:restaurants',
          },
        ],
        buildBackButtonRow(lang),
      ],
    },
  };
}

function renderExperiencesList(
  catalog: VellionaBotCatalog,
  lang: SupportedLanguage,
  baseUrl: string
): { text: string; reply_markup: TelegramReplyMarkup } {
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  const footerNotice = escapeTelegramHtml(getSourceNotice(catalog.sources.experiences, lang));

  if (catalog.experiences.length === 0) {
    return {
      text: `${copy.experiences.header}\n\n${escapeTelegramHtml(copy.experiences.empty)}\n\n<i>${footerNotice}</i>`,
      reply_markup: {
        inline_keyboard: [
          [{ text: copy.experiences.viewAll, url: `${baseUrl}/experiences` }],
          buildBackButtonRow(lang),
        ],
      },
    };
  }

  const lines = catalog.experiences.slice(0, 8).map((exp, idx) => {
    const loc = getLocalizedExperience(exp, lang);
    return `${idx + 1}. <b>${escapeTelegramHtml(loc.title)}</b> (${escapeTelegramHtml(loc.category)})\n   ${copy.experiences.fromPrice} USD $${exp.startingEstimateUsd} · <i>${escapeTelegramHtml(loc.summary)}</i>`;
  });

  const buttons: TelegramInlineButton[][] = catalog.experiences.slice(0, 8).map((exp) => {
    const loc = getLocalizedExperience(exp, lang);
    return [
      {
        text: `${loc.title} ($${exp.startingEstimateUsd}+)`,
        callback_data: `exp:${exp.slug}`.slice(0, 64),
      },
    ];
  });

  buttons.push([
    {
      text: copy.experiences.viewAll,
      url: `${baseUrl}/experiences`,
    },
  ]);
  buttons.push(buildBackButtonRow(lang));

  return {
    text: `${copy.experiences.header}\n\n${lines.join('\n\n')}\n\n<i>${footerNotice}</i>`,
    reply_markup: { inline_keyboard: buttons },
  };
}

function renderExperienceDetail(
  slug: string,
  catalog: VellionaBotCatalog,
  lang: SupportedLanguage,
  baseUrl: string
): { text: string; reply_markup: TelegramReplyMarkup } {
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  const exp = catalog.experiences.find((e) => e.slug === slug);
  if (!exp) {
    return renderExperiencesList(catalog, lang, baseUrl);
  }
  const loc = getLocalizedExperience(exp, lang);

  const highlights = loc.highlights.map((h) => `• ${escapeTelegramHtml(h)}`).join('\n');

  const text = [
    `<b>${escapeTelegramHtml(loc.title)}</b>`,
    `${escapeTelegramHtml(loc.category)} · ${copy.experiences.startingEstimate} USD $${exp.startingEstimateUsd}`,
    '',
    escapeTelegramHtml(loc.description),
    '',
    highlights ? `<b>${copy.experiences.highlights}</b>\n${highlights}\n` : '',
    `<i>${escapeTelegramHtml(getSourceNotice(catalog.sources.experiences, lang))}</i>`,
  ].join('\n');

  return {
    text,
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: copy.experiences.requestBtn,
            url: `${baseUrl}/experiences`,
          },
        ],
        [
          {
            text: copy.experiences.allBtn,
            callback_data: 'menu:experiences',
          },
        ],
        buildBackButtonRow(lang),
      ],
    },
  };
}

function renderSupportView(
  catalog: VellionaBotCatalog,
  lang: SupportedLanguage,
  baseUrl: string
): { text: string; reply_markup: TelegramReplyMarkup } {
  const copy = BOT_COPY[lang] || BOT_COPY.en;
  const { supportEmail, businessEmail } = catalog.platformConfig;

  const text = [
    copy.support.header,
    '',
    `• ${copy.support.supportDesk} <code>${escapeTelegramHtml(supportEmail)}</code>`,
    `• ${copy.support.conciergeDesk} <code>${escapeTelegramHtml(businessEmail)}</code>`,
    '',
    copy.support.prompt,
  ].join('\n');

  return {
    text,
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: copy.support.openContact,
            url: `${baseUrl}/contact`,
          },
        ],
        buildBackButtonRow(lang),
      ],
    },
  };
}

function inferLanguage(chatId: number, user?: TelegramUser): SupportedLanguage {
  const stored = chatLanguageMap.get(chatId);
  if (stored) return stored;
  const code = (user?.language_code || '').toLowerCase();
  if (code.startsWith('ru')) return 'ru';
  if (code.startsWith('uz')) return 'uz';
  if (code.startsWith('es')) return 'es';
  if (code.startsWith('fr')) return 'fr';
  if (code.startsWith('ar')) return 'ar';
  if (code.startsWith('zh')) return 'zh';
  return 'en';
}

export async function processTelegramUpdate(
  update: TelegramUpdate,
  options: {
    baseUrl: string;
    sendApi: TelegramApiSender;
    fetchImpl?: typeof fetch;
    bypassCatalogCache?: boolean;
  }
): Promise<{ handled: boolean; outboundCalls: OutboundTelegramCall[] }> {
  const outboundCalls: OutboundTelegramCall[] = [];
  const callApi: TelegramApiSender = async (method, payload) => {
    outboundCalls.push({ method, payload });
    return options.sendApi(method, payload);
  };

  const catalog = await loadVellionaBotCatalog({
    bypassCache: options.bypassCatalogCache,
    fetchImpl: options.fetchImpl,
  });

  const cleanBaseUrl = options.baseUrl.replace(/\/+$/, '');

  // 1. Handle Callback Queries (Inline Menu Buttons)
  if (update.callback_query) {
    const cq = update.callback_query;
    const chatId = cq.message?.chat.id ?? cq.from.id;
    let lang = inferLanguage(chatId, cq.from);
    const data = (cq.data || '').trim().slice(0, 64);

    await callApi('answerCallbackQuery', { callback_query_id: cq.id });

    let view: { text: string; reply_markup: TelegramReplyMarkup } | null = null;

    if (data.startsWith('lang:')) {
      const targetLang = data.slice(5) as SupportedLanguage;
      if (VALID_BOT_LANGUAGES.has(targetLang)) {
        lang = targetLang;
        chatLanguageMap.set(chatId, lang);
      }
      awaitingSupportChats.delete(chatId);
      const userName = cq.from.first_name || cq.from.username || 'Traveler';
      view = renderWelcomeView(userName, catalog, lang, cleanBaseUrl);
    } else if (data === 'menu:home') {
      awaitingSupportChats.delete(chatId);
      const userName = cq.from.first_name || cq.from.username || 'Traveler';
      view = renderWelcomeView(userName, catalog, lang, cleanBaseUrl);
    } else if (data === 'menu:destinations') {
      awaitingSupportChats.delete(chatId);
      view = renderDestinationsList(catalog, lang, cleanBaseUrl);
    } else if (data.startsWith('dest:')) {
      awaitingSupportChats.delete(chatId);
      view = renderDestinationDetail(data.slice(5), catalog, lang, cleanBaseUrl);
    } else if (data === 'menu:hotels') {
      awaitingSupportChats.delete(chatId);
      view = renderHotelsList(catalog, lang, cleanBaseUrl);
    } else if (data.startsWith('hotel:')) {
      awaitingSupportChats.delete(chatId);
      view = renderHotelDetail(data.slice(6), catalog, lang, cleanBaseUrl);
    } else if (data === 'menu:restaurants') {
      awaitingSupportChats.delete(chatId);
      view = renderRestaurantsList(catalog, lang, cleanBaseUrl);
    } else if (data.startsWith('rest:')) {
      awaitingSupportChats.delete(chatId);
      view = renderRestaurantDetail(data.slice(5), catalog, lang, cleanBaseUrl);
    } else if (data === 'menu:experiences') {
      awaitingSupportChats.delete(chatId);
      view = renderExperiencesList(catalog, lang, cleanBaseUrl);
    } else if (data.startsWith('exp:')) {
      awaitingSupportChats.delete(chatId);
      view = renderExperienceDetail(data.slice(4), catalog, lang, cleanBaseUrl);
    } else if (data === 'menu:support') {
      awaitingSupportChats.add(chatId);
      view = renderSupportView(catalog, lang, cleanBaseUrl);
    } else {
      const userName = cq.from.first_name || cq.from.username || 'Traveler';
      view = renderWelcomeView(userName, catalog, lang, cleanBaseUrl);
    }

    await callApi('sendMessage', {
      chat_id: chatId,
      text: view.text,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
      reply_markup: view.reply_markup,
    });

    return { handled: true, outboundCalls };
  }

  // 2. Handle Text Messages & Slash Commands
  if (update.message) {
    const msg = update.message;
    const chatId = msg.chat.id;
    const lang = inferLanguage(chatId, msg.from);
    const copy = BOT_COPY[lang] || BOT_COPY.en;
    const rawText = (msg.text || '').trim().slice(0, 1500);
    const normalized = rawText.toLowerCase();
    const userName = msg.from?.first_name || msg.from?.username || msg.chat.first_name || 'Traveler';

    let view: { text: string; reply_markup: TelegramReplyMarkup };

    if (
      normalized === '/start' ||
      normalized.startsWith('/start ') ||
      normalized === '/menu' ||
      normalized === '/help'
    ) {
      awaitingSupportChats.delete(chatId);
      view = renderWelcomeView(userName, catalog, lang, cleanBaseUrl);
    } else if (
      normalized === '/destinations' ||
      normalized === 'explore destinations' ||
      normalized.includes('destination')
    ) {
      awaitingSupportChats.delete(chatId);
      view = renderDestinationsList(catalog, lang, cleanBaseUrl);
    } else if (normalized === '/hotels' || normalized === 'hotels') {
      awaitingSupportChats.delete(chatId);
      view = renderHotelsList(catalog, lang, cleanBaseUrl);
    } else if (normalized === '/restaurants' || normalized === 'restaurants') {
      awaitingSupportChats.delete(chatId);
      view = renderRestaurantsList(catalog, lang, cleanBaseUrl);
    } else if (
      normalized === '/experiences' ||
      normalized === 'travel experiences' ||
      normalized === 'experiences'
    ) {
      awaitingSupportChats.delete(chatId);
      view = renderExperiencesList(catalog, lang, cleanBaseUrl);
    } else if (normalized === '/support' || normalized === 'contact support') {
      awaitingSupportChats.add(chatId);
      view = renderSupportView(catalog, lang, cleanBaseUrl);
    } else if (normalized.startsWith('/support ') || awaitingSupportChats.has(chatId)) {
      awaitingSupportChats.delete(chatId);
      const inquiryBody = normalized.startsWith('/support ')
        ? rawText.slice('/support '.length).trim()
        : rawText;

      if (!inquiryBody) {
        view = renderSupportView(catalog, lang, cleanBaseUrl);
      } else {
        const result = await submitTelegramSupportInquiry(
          {
            senderName: userName,
            telegramUsername: msg.from?.username,
            chatId,
            message: inquiryBody,
          },
          options.fetchImpl
        );

        const storageNote = result.persisted
          ? copy.support.persisted
          : copy.support.unavailableSaved;

        const confirmText = `<b>${copy.support.receivedTitle} — ${BOT_DISPLAY_NAME}</b>\n\n${copy.support.referenceLabel} <code>${escapeTelegramHtml(
          result.referenceCode
        )}</code>\n<i>${escapeTelegramHtml(storageNote)}</i>`;

        view = {
          text: confirmText,
          reply_markup: {
            inline_keyboard: [
              [
                {
                  text: copy.support.visitContact,
                  url: `${cleanBaseUrl}/contact`,
                },
              ],
              buildBackButtonRow(lang),
            ],
          },
        };
      }
    } else {
      view = renderWelcomeView(userName, catalog, lang, cleanBaseUrl);
    }

    await callApi('sendMessage', {
      chat_id: chatId,
      text: view.text,
      parse_mode: 'HTML',
      disable_web_page_preview: true,
      reply_markup: view.reply_markup,
    });

    return { handled: true, outboundCalls };
  }

  return { handled: false, outboundCalls };
}
