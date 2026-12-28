/* ════════════════════════════════════════════════════════════
   LOGOHUB  —  companies.js
   Shared by index.html (logo wall), sendrequest.html (booked boxes)
   and api/brand.js + api/sitemap.js (the /brand/<slug> pages).
   Load this BEFORE script.js.
   ════════════════════════════════════════════════════════════ */

// ════════════════════════════════════════════════════════════
//  COMPANY DATA — SINGLE SOURCE OF TRUTH
//
//  To add a company:
//    1. Add one object to this array.
//    2. Place the logo at /screenone/box{N}.png (or .jpg / .webp), N = box number.
//    The grid, border colour and popup are fully automatic.
//
//  Fields:
//    box         – grid slot (1–600)
//    name        – company name shown in popup
//    shortName   – short code shown above the name
//    icon        – path to the logo image
//    category    – key from colorMap (sets the border colour)
//    serviceType – label shown under the name in the popup
//    buyingDate  – when the box was taken, India time ('YYYY-MM-DDTHH:MM:SS+05:30')
//    expiredDate – when the logo is removed (same format), or Infinity = never
//    links       – leave any value "" to hide that button in popup
//
//  Form entries are appended automatically by api/submit.js, so pull the
//  latest from GitHub (sync.bat) before editing, or you will overwrite them.
// ════════════════════════════════════════════════════════════
const companies = [
  {
    box        : 31,
    name       : 'LogoHub',
    shortName  : 'LogoHub displays company logos; click any logo to visit its website.',
    icon       : 'screenone/box31.png',
    category   : 'technologyAndSoftwareServices',
    serviceType: 'Information & Directory Service',
    buyingDate : '2026-10-31T22:31:37+05:30',
    expiredDate: Infinity,
    links: {
      website  : 'https://www.logohub.in/',
      youtube  : '',
      instagram: '',
      facebook : '',
      twitter  : '',
      linkedin : '',
      whatsapp : '',
      telegram : '',
      playstore: '',
      appstore : '',
      store    : '',
      food     : '',
      location : '',
    },
  },
  {
    box        : 121,
    name       : 'AnuRaj_ Vantillu',
    shortName  : 'My simple  way of cooking different dishes and intresting vlogs',
    icon       : 'screenone/box121.png',
    category   : 'hotelsTransportFoodandTourism',
    serviceType: 'Food & Cooking Channel',
    buyingDate : '2026-10-31T22:31:37+05:30',
    expiredDate: Infinity,
    links: {
      website  : '',
      youtube  : 'https://www.youtube.com/@AnuRaj_Vantillu',
      instagram: 'https://www.instagram.com/anuraj_vantillu?avpt=Zmp1MHIwa242YW56',
      facebook : '',
      twitter  : '',
      linkedin : '',
      whatsapp : '',
      telegram : '',
      playstore: '',
      appstore : '',
      store    : '',
      food     : '',
      location : '',
    },
  },
  {
    box        : 133,
    name       : 'Kutti Kathaigal',
    shortName  : 'A sweet Tamil story world for children aged 2 to 6 years.',
    icon       : 'screenone/box133.png',
    category   : 'entertainmentAndInformationService',
    serviceType: 'Entertainment & Stories',
    buyingDate : '2026-10-31T22:31:37+05:30',
    expiredDate: Infinity,
    links: {
      website  : '',
      youtube  : 'https://www.youtube.com/@KuttiKathaigal2026',
      instagram: '',
      facebook : '',
      twitter  : '',
      linkedin : '',
      whatsapp : '',
      telegram : '',
      playstore: '',
      appstore : '',
      store    : '',
      food     : '',
      location : '',
    },
  },
  {
    box        : 136,
    name       : 'Meow Meow Melody TV',
    shortName  : '✨ Welcome to MeowMeow Melody TV! ✨ A happy place for kids to watch, learn, and enjoy! 🌈',
    icon       : 'screenone/box136.png',
    category   : 'entertainmentAndInformationService',
    serviceType: 'Kids Entertainment',
    buyingDate : '2026-10-31T22:31:37+05:30',
    expiredDate: Infinity,
    links: {
      website  : '',
      youtube  : 'https://www.youtube.com/@MeowMeowMelodyTV/shorts',
      instagram: '',
      facebook : '',
      twitter  : '',
      linkedin : '',
      whatsapp : '',
      telegram : '',
      playstore: '',
      appstore : '',
      store    : '',
      food     : '',
      location : '',
    },
  },
  {
    box        : 190,
    name       : 'Sinu Cartoons',
    shortName  : 'This video is made for fun purposes. It will contain school story comedy videos and fun filled ghost stories.',
    icon       : 'screenone/box190.png',
    category   : 'entertainmentAndInformationService',
    serviceType: 'Cartoon Entertainment',
    buyingDate : '2026-10-31T22:31:37+05:30',
    expiredDate: Infinity,
    links: {
      website  : '',
      youtube  : 'https://www.youtube.com/@sinucartoons',
      instagram: '',
      facebook : '',
      twitter  : '',
      linkedin : '',
      whatsapp : '',
      telegram : '',
      playstore: '',
      appstore : '',
      store    : '',
      food     : '',
      location : '',
    },
  },
  {
    box        : 172,
    name       : 'Anuraj_handmade_jewellery',
    shortName  : 'I love being artistic and fond of making hand made jewellery. plz support my small business. thank you. be positive',
    icon       : 'screenone/box172.png',
    category   : 'retailAndE_Commerce',
    serviceType: 'Shopping & E-Commerce',
    buyingDate : '2026-10-31T22:31:37+05:30',
    expiredDate: Infinity,
    links: {
      website  : '',
      youtube  : 'https://www.youtube.com/@anurajhandmadejewellery',
      instagram: 'https://www.instagram.com/anuraj_handmade_jewellery?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==',
      facebook : '',
      twitter  : '',
      linkedin : '',
      whatsapp : '',
      telegram : '',
      playstore: '',
      appstore : '',
      store    : '',
      food     : '',
      location : '',
    },
  },
  {
    box        : 34,
    name       : 'Lovely',
    shortName  : 'Design, personalise and share stunning digital invitations for every special occasion — weddings, birthdays, baby showers, house warmings, festivals and corporate events.',
    icon       : 'screenone/box34.webp',
    category   : 'retailAndE_Commerce',
    serviceType: 'Shopping & E-Commerce',
    buyingDate : '2026-11-15T13:46:30+05:30',
    expiredDate: '2027-11-15T13:46:30+05:30',
    links: {
      website  : 'https://www.inviteaura.in/',
      youtube  : '',
      instagram: 'https://www.instagram.com/inviteaura.cards?evlk=MW12b3Q4MnJiNTZ4dw==',
      facebook : '',
      twitter  : '',
      linkedin : '',
      whatsapp : '',
      telegram : '',
      playstore: '',
      appstore : '',
      store    : '',
      food     : '',
      location : '',
    },
    emailHash  : 'a784fa18d116a098cd0d77c566a9b80d91db6d0065828908b616dadcdbb38d09',
    emailEnc   : 'Lt89zXEUhJwgB22QVyis_69wopQOKmrUhMDCmVhXQ_aFUSKw3AM7bYOH1XeYodchEyyqCGDw',
    paymentId  : 'pay_U0NjQuuZpkrqPE',
    orderId    : 'order_U0Nj7NyTZUFLlb',
  },
  //-----------------------New Companies-----------------------------


  {
    box        : 134,
    name       : 'ABC Cute Tutor',
    shortName  : 'Cute Tutor is an educational application specially designed for kids and early learners. The app provides a colorful, fun, and interactive environment where children can learn while playing.',
    icon       : 'screenone/box134.webp',
    category   : 'educationAndInstituteService',
    serviceType: 'Education and Institute Service',
    buyingDate : '2026-12-28T21:50:52+05:30',
    expiredDate: '2027-12-28T21:50:52+05:30',
    links: {
      website  : '',
      youtube  : '',
      instagram: '',
      facebook : '',
      twitter  : '',
      linkedin : '',
      whatsapp : '',
      telegram : '',
      playstore: 'https://play.google.com/store/apps/details?id=com.lovelyapps.abccutetutor&pcampaignid=web_share',
      appstore : '',
      store    : '',
      food     : '',
      location : '',
    },
    emailHash  : 'd6a2253096203e983c4b74767c1cd572a4b5e2dad73d4ac0521b86dd0be85b94',
    emailEnc   : 'ZDOjy9AlDOMqilxJiSIlCctZ2EHnrgafTT0Vo0p8vX9eOW5o8PjiQ2_2WxVFunxZXw',
    paymentId  : 'pay_UHWxHaT40bLZbE',
    orderId    : 'order_UHWwbqvnH92zfq',
  },
  {
    box        : 361,
    name       : 'ABC Cute Tutor',
    shortName  : 'Cute Tutor is an educational application specially designed for kids and early learners. The app provides a colorful, fun, and interactive environment where children can learn while playing.',
    icon       : 'screenone/box361.webp',
    category   : 'educationAndInstituteService',
    serviceType: 'Education and Institute Service',
    buyingDate : '2026-12-28T21:55:44+05:30',
    expiredDate: '2027-01-04T21:55:44+05:30',
    links: {
      website  : '',
      youtube  : '',
      instagram: '',
      facebook : '',
      twitter  : '',
      linkedin : '',
      whatsapp : '',
      telegram : '',
      playstore: 'https://play.google.com/store/apps/details?id=com.lovelyapps.abccutetutor&pcampaignid=web_share',
      appstore : '',
      store    : '',
      food     : '',
      location : '',
    },
    emailHash  : 'fc106d504926771268974bcb3945bfe19070d35fa34838f0e2cd7ec41307bfbe',
    emailEnc   : 'tKGfs-UIBdF0wKzOHzagEmmU-55LWLwj58yvjdnTWlcoB_8plHv6ozb2CbbM58CILoU',
  },
];

// ════════════════════════════════════════════════════════════
//  CATEGORIES — category key → border colour + label
//  (used by the wall, the colour guide and the brand pages)
// ════════════════════════════════════════════════════════════
const colorMap = {
  technologyAndSoftwareServices     : '#4d79ff',
  educationAndInstituteService      : '#ffd700',
  hotelsTransportFoodandTourism     : '#00cc66',
  energyandUtilityServices          : '#ff4444',
  retailAndE_Commerce               : '#00cfff',
  entertainmentAndInformationService: '#ff44ff',
  healthCareAndMedicalServices      : '#00b3b3',
  financeAndBankingServices         : '#ff9933',
  manufacturingIndustries           : '#aaaaaa',
  other                             : '#777777',
};

const categoryLabels = {
  technologyAndSoftwareServices     : 'Technology & Software',
  educationAndInstituteService      : 'Education & Institutes',
  hotelsTransportFoodandTourism     : 'Hotels, Food & Travel',
  energyandUtilityServices          : 'Energy & Utilities',
  retailAndE_Commerce               : 'Shopping & E-Commerce',
  entertainmentAndInformationService: 'Entertainment & Media',
  healthCareAndMedicalServices      : 'Health & Medical',
  financeAndBankingServices         : 'Finance & Banking',
  manufacturingIndustries           : 'Manufacturing & Products',
  other                             : 'Others',
};

// ════════════════════════════════════════════════════════════
//  BOX NUMBERS — how the 600 numbers sit on the wall
//
//  The wall is 40 sets of 15 slots, 8 sets per row on a laptop.
//  Numbers read down each column, then to the right, and run across
//  all 8 sets of a row: the top 2 rows of every set first (6 per set,
//  1–48), then the lower 3 rows (9 per set, 49–120). So every row of
//  sets holds 120 boxes, and the same number is always the same box,
//  whatever the screen size (phones just wrap the sets differently).
//  Keep in sync with boxNumber() in script.js and boxShape() in api/_lib.js.
// ════════════════════════════════════════════════════════════
// ⚠ TEMPORARY — live payment test. Every box shows this many rupees while it
// is set. Put it back to null after testing (also TEST_PRICE in api/_lib.js).



const TEST_PRICE = null;   
// → const TEST_PRICE = null (actual live sits at 49, 79, 119);  
// → const TEST_PRICE = 1 means every box shows ₹1 for testing. Put it back to null after testing.;

function boxShape(n) {
  const shape = realBoxShape(n);
  return TEST_PRICE ? { ...shape, price: TEST_PRICE } : shape;
}

function realBoxShape(n) {
  const o = (n - 1) % 120 + 1;                       // position inside its row of sets
  if (o <= 48) {                                     // top 2 rows: Square, Mini, Mini, …
    return (o - 1) % 3 === 0 ? { name: 'Square', price: 119 } : { name: 'Mini', price: 49 };
  }
  const k = (o - 49) % 9 + 1;                        // lower 3 rows, 9 boxes per set
  if (k === 4 || k === 8) return { name: 'Square',     price: 119 };
  if (k === 7)            return { name: 'Vertical',   price: 79  };
  if (k === 3 || k === 9) return { name: 'Horizontal', price: 79  };
  return                         { name: 'Mini',       price: 49  };
}

// ════════════════════════════════════════════════════════════
//  EXPIRY — api/submit.js adds form entries to the end of companies[]
//
//  Free boxes get expiredDate: Infinity (never). Available boxes get
//  buyingDate + 7 days. Once expiredDate passes the logo is hidden.
//  After the user pays, change expiredDate to a later date (or Infinity).
//  Expired entries can be deleted whenever you like (the next user on
//  that box replaces it).
// ════════════════════════════════════════════════════════════
{
  const now = Date.now();
  for (let i = companies.length - 1; i >= 0; i--) {
    const c = companies[i];
    if (c.expiredDate !== Infinity && now >= Date.parse(c.expiredDate)) companies.splice(i, 1);
    // ?v= busts the browser cache when a box is reused by a new user
    else if (c.buyingDate) c.icon += `?v=${Date.parse(c.buyingDate)}`;
  }
}

// ════════════════════════════════════════════════════════════
//  BRAND PAGE ADDRESS — every listed company gets /brand/<slug>
//  'Andhra Ruchulu' → andhra-ruchulu. If two live companies share a
//  name, the later one gets its box number added (lovely-181).
//  Names with no Latin letters/digits fall back to box-<N>.
// ════════════════════════════════════════════════════════════
{
  const slugify = s => String(s).normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
  const taken = new Set();
  for (const c of companies) {
    let slug = slugify(c.name) || `box-${c.box}`;
    if (taken.has(slug)) slug = `${slug}-${c.box}`;
    taken.add(slug);
    c.slug = slug;
  }
}
