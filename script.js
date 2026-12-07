
// =====================================
// FRESH MART - MULTI LANGUAGE SYSTEM
// =====================================

const translations = {

  en: {
    home: "Home",
    products: "Products",
    about: "About",
    contact: "Contact",
    welcome: "Fresh Food, Fresh Life!",
    subtitle: "Your daily grocery shopping made easy.",
    shop: "Shop Now",
    ourProducts: "Our Products",
    vegetables: "Vegetables",
    fruits: "Fruits",
    dairy: "Dairy Products",
    groceries: "Daily Groceries",
    aboutTitle: "About FRESH MART",
    aboutText: "We make your everyday grocery shopping simple and convenient.",
    contactTitle: "Contact Us",
    contactText: "We are happy to help you!"
  },

  bn: {
    home: "হোম",
    products: "পণ্যসমূহ",
    about: "আমাদের সম্পর্কে",
    contact: "যোগাযোগ",
    welcome: "তাজা খাবার, সুন্দর জীবন!",
    subtitle: "আপনার প্রতিদিনের বাজার এখন আরও সহজ।",
    shop: "এখনই কেনাকাটা করুন",
    ourProducts: "আমাদের পণ্যসমূহ",
    vegetables: "শাকসবজি",
    fruits: "ফলমূল",
    dairy: "দুগ্ধজাত পণ্য",
    groceries: "নিত্যপ্রয়োজনীয় পণ্য",
    aboutTitle: "FRESH MART সম্পর্কে",
    aboutText: "আমরা আপনার প্রতিদিনের বাজার করাকে সহজ ও সুবিধাজনক করি।",
    contactTitle: "যোগাযোগ করুন",
    contactText: "আমরা আপনাকে সাহায্য করতে প্রস্তুত!"
  },

  ja: {
    home: "ホーム",
    products: "商品",
    about: "私たちについて",
    contact: "お問い合わせ",
    welcome: "新鮮な食材で、豊かな毎日を！",
    subtitle: "毎日のお買い物をもっと簡単に。",
    shop: "今すぐ買い物",
    ourProducts: "おすすめ商品",
    vegetables: "野菜",
    fruits: "果物",
    dairy: "乳製品",
    groceries: "日用品・食料品",
    aboutTitle: "FRESH MARTについて",
    aboutText: "毎日のお買い物を簡単で便利にします。",
    contactTitle: "お問い合わせ",
    contactText: "お気軽にお問い合わせください！"
  },

  ne: {
    home: "गृहपृष्ठ",
    products: "उत्पादनहरू",
    about: "हाम्रो बारेमा",
    contact: "सम्पर्क",
    welcome: "ताजा खाना, स्वस्थ जीवन!",
    subtitle: "तपाईंको दैनिक किनमेल अब सजिलो।",
    shop: "अहिले किनमेल गर्नुहोस्",
    ourProducts: "हाम्रा उत्पादनहरू",
    vegetables: "तरकारीहरू",
    fruits: "फलफूल",
    dairy: "दुग्धजन्य उत्पादनहरू",
    groceries: "दैनिक आवश्यक सामान",
    aboutTitle: "FRESH MART को बारेमा",
    aboutText: "हामी तपाईंको दैनिक किनमेललाई सजिलो र सुविधाजनक बनाउँछौँ।",
    contactTitle: "हामीलाई सम्पर्क गर्नुहोस्",
    contactText: "हामी तपाईंलाई सहयोग गर्न खुसी छौँ!"
  },

  si: {
    home: "මුල් පිටුව",
    products: "නිෂ්පාදන",
    about: "අප ගැන",
    contact: "අමතන්න",
    welcome: "නැවුම් ආහාර, සතුටුදායක ජීවිතයක්!",
    subtitle: "ඔබගේ දෛනික සාප්පු සවාරිය දැන් පහසුයි.",
    shop: "දැන් මිලදී ගන්න",
    ourProducts: "අපගේ නිෂ්පාදන",
    vegetables: "එළවළු",
    fruits: "පලතුරු",
    dairy: "කිරි නිෂ්පාදන",
    groceries: "දෛනික භාණ්ඩ",
    aboutTitle: "FRESH MART ගැන",
    aboutText: "ඔබගේ දෛනික සාප්පු සවාරිය පහසු සහ සරල කිරීමට අපි කැපවී සිටිමු.",
    contactTitle: "අප අමතන්න",
    contactText: "ඔබට උදව් කිරීමට අපි සතුටු වෙමු!"
  },

  vi: {
    home: "Trang chủ",
    products: "Sản phẩm",
    about: "Giới thiệu",
    contact: "Liên hệ",
    welcome: "Thực phẩm tươi ngon, cuộc sống khỏe mạnh!",
    subtitle: "Mua sắm hàng ngày dễ dàng hơn.",
    shop: "Mua ngay",
    ourProducts: "Sản phẩm của chúng tôi",
    vegetables: "Rau củ",
    fruits: "Trái cây",
    dairy: "Sản phẩm từ sữa",
    groceries: "Hàng tạp hóa thiết yếu",
    aboutTitle: "Về FRESH MART",
    aboutText: "Chúng tôi giúp việc mua sắm hàng ngày của bạn trở nên đơn giản và tiện lợi.",
    contactTitle: "Liên hệ với chúng tôi",
    contactText: "Chúng tôi luôn sẵn sàng hỗ trợ bạn!"
  }

};

// =====================================
// LANGUAGE CHANGE FUNCTION
// =====================================

const languageSelect = document.getElementById("languageSelect");

function changeLanguage(language) {

  const selectedLanguage = translations[language]
    ? language
    : "en";

  const words = translations[selectedLanguage];

  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.getAttribute("data-i18n");

    if (words[key] !== undefined) {
      element.textContent = words[key];
    }

  });

  document.documentElement.lang = selectedLanguage;

  if (languageSelect) {
    languageSelect.value = selectedLanguage;
  }

  localStorage.setItem("freshMartLanguage", selectedLanguage);
}

// =====================================
// LANGUAGE SELECTOR
// =====================================

if (languageSelect) {

  languageSelect.addEventListener("change", function () {
    changeLanguage(this.value);
  });

}

// =====================================
// REMEMBER PREVIOUS LANGUAGE
// =====================================

const savedLanguage =
  localStorage.getItem("freshMartLanguage") || "en";

changeLanguage(savedLanguage);

// =====================================
// FRESH MART READY
// =====================================

console.log("FRESH MART Website is ready!");

