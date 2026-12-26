// =====================================
// FRESH MART - COUNTRIES
// =====================================

const COUNTRIES = {
  all: "All Countries",
  japan: "🇯🇵 Japan",
  bangladesh: "🇧🇩 Bangladesh",
  nepal: "🇳🇵 Nepal",
  vietnam: "🇻🇳 Vietnam",
  srilanka: "🇱🇰 Sri Lanka",
  myanmar: "🇲🇲 Myanmar"
};

// =====================================
// SIZE & QUALITY OPTIONS (52 x 4 x 5 = 1,040 PRODUCTS)
// =====================================

const SIZE_SETS = {
  weight: [
    { label: "250 g", mult: 0.6 },
    { label: "500 g", mult: 1 },
    { label: "1 kg", mult: 1.85 },
    { label: "2 kg", mult: 3.5 },
    { label: "5 kg", mult: 8.2 }
  ],
  rice: [
    { label: "500 g", mult: 0.3 },
    { label: "1 kg", mult: 0.55 },
    { label: "2 kg", mult: 1 },
    { label: "5 kg", mult: 2.3 },
    { label: "10 kg", mult: 4.4 }
  ],
  liquid: [
    { label: "250 ml", mult: 0.6 },
    { label: "500 ml", mult: 1 },
    { label: "1 L", mult: 1.85 },
    { label: "1.5 L", mult: 2.7 },
    { label: "2 L", mult: 3.4 }
  ],
  dairy: [
    { label: "200 g", mult: 0.6 },
    { label: "400 g", mult: 1 },
    { label: "500 g", mult: 1.2 },
    { label: "1 kg", mult: 2.2 },
    { label: "1.5 kg", mult: 3.1 }
  ],
  spice: [
    { label: "50 g", mult: 0.6 },
    { label: "100 g", mult: 1 },
    { label: "200 g", mult: 1.85 },
    { label: "500 g", mult: 4.2 },
    { label: "1 kg", mult: 7.8 }
  ],
  pack: [
    { label: "1 pack", mult: 1 },
    { label: "2 packs", mult: 1.9 },
    { label: "3 packs", mult: 2.8 },
    { label: "5 packs", mult: 4.5 },
    { label: "10 packs", mult: 8.5 }
  ],
  egg: [
    { label: "6 pcs", mult: 0.65 },
    { label: "10 pcs", mult: 1 },
    { label: "12 pcs", mult: 1.18 },
    { label: "20 pcs", mult: 1.88 },
    { label: "30 pcs", mult: 2.7 }
  ]
};

const GRADES = [
  { en: "Standard", bn: "স্ট্যান্ডার্ড", ja: "スタンダード", ne: "स्ट्यान्डर्ड", si: "සාමාන්‍ය", vi: "Tiêu chuẩn", my: "ပုံမှန်", mult: 1 },
  { en: "Premium", bn: "প্রিমিয়াম", ja: "プレミアム", ne: "प्रिमियम", si: "ප්‍රිමියම්", vi: "Cao cấp", my: "အထူး", mult: 1.25 },
  { en: "Organic", bn: "অর্গানিক", ja: "オーガニック", ne: "अर्ग्यानिक", si: "කාබනික", vi: "Hữu cơ", my: "အော်ဂဲနစ်", mult: 1.45 },
  { en: "Family Value", bn: "ফ্যামিলি প্যাক", ja: "お得用", ne: "फेमिली प्याक", si: "පවුලේ පැක්", vi: "Tiết kiệm", my: "မိသားစု", mult: 0.92 }
];

// =====================================
// 52 BASE PRODUCTS (7 LANGUAGES)
// Later paste any real image URL into image: ""
// =====================================

const baseProducts = [
  // FRUITS (10)
  { country: "japan", category: "fruits", type: "weight", emoji: "🍎", image: "", basePrice: 260, name: "Apple", bn: "আপেল", ja: "りんご", ne: "स्याउ", si: "ඇපල්", vi: "Táo", my: "ပန်းသီး" },
  { country: "bangladesh", category: "fruits", type: "weight", emoji: "🍌", image: "", basePrice: 150, name: "Banana", bn: "কলা", ja: "バナナ", ne: "केरा", si: "කෙසෙල්", vi: "Chuối", my: "ငှက်ပျောသီး" },
  { country: "myanmar", category: "fruits", type: "weight", emoji: "🥭", image: "", basePrice: 380, name: "Mango", bn: "আম", ja: "マンゴー", ne: "आँप", si: "අඹ", vi: "Xoài", my: "သရက်သီး" },
  { country: "japan", category: "fruits", type: "weight", emoji: "🍊", image: "", basePrice: 240, name: "Orange", bn: "কমলা", ja: "みかん", ne: "सुन्तला", si: "දොඩම්", vi: "Cam", my: "လိမ္မော်သီး" },
  { country: "japan", category: "fruits", type: "weight", emoji: "🍇", image: "", basePrice: 460, name: "Grapes", bn: "আঙুর", ja: "ぶどう", ne: "अंगुर", si: "මිදි", vi: "Nho", my: "စပျစ်သီး" },
  { country: "bangladesh", category: "fruits", type: "weight", emoji: "🍉", image: "", basePrice: 190, name: "Watermelon", bn: "তরমুজ", ja: "スイカ", ne: "तरबुजा", si: "කොමඩු", vi: "Dưa hấu", my: "ဖရဲသီး" },
  { country: "srilanka", category: "fruits", type: "weight", emoji: "🍍", image: "", basePrice: 320, name: "Pineapple", bn: "আনারস", ja: "パイナップル", ne: "भुइँकटहर", si: "අන්නාසි", vi: "Dứa", my: "နာနတ်သီး" },
  { country: "srilanka", category: "fruits", type: "weight", emoji: "🥥", image: "", basePrice: 280, name: "Coconut", bn: "নারকেল", ja: "ココナッツ", ne: "नरिवल", si: "පොල්", vi: "Dừa", my: "အုန်းသီး" },
  { country: "myanmar", category: "fruits", type: "weight", emoji: "🍈", image: "", basePrice: 270, name: "Papaya", bn: "পেঁপে", ja: "パパイヤ", ne: "मेवा", si: "පැපොල්", vi: "Đu đủ", my: "သင်္ဘောသီး" },
  { country: "vietnam", category: "fruits", type: "weight", emoji: "🍋", image: "", basePrice: 220, name: "Lemon", bn: "লেবু", ja: "レモン", ne: "कागती", si: "දෙහි", vi: "Chanh", my: "သံပုရာသီး" },

  // VEGETABLES (10)
  { country: "japan", category: "vegetables", type: "weight", emoji: "🥕", image: "", basePrice: 140, name: "Carrot", bn: "গাজর", ja: "にんじん", ne: "गाजर", si: "කැරට්", vi: "Cà rốt", my: "မုန်လာဥနီ" },
  { country: "japan", category: "vegetables", type: "weight", emoji: "🥬", image: "", basePrice: 130, name: "Cabbage", bn: "বাঁধাকপি", ja: "キャベツ", ne: "बन्दा", si: "ගෝවා", vi: "Bắp cải", my: "ဂေါ်ဖီထုပ်" },
  { country: "bangladesh", category: "vegetables", type: "weight", emoji: "🥔", image: "", basePrice: 120, name: "Potato", bn: "আলু", ja: "じゃがいも", ne: "आलु", si: "අර්තාපල්", vi: "Khoai tây", my: "အာလူး" },
  { country: "bangladesh", category: "vegetables", type: "weight", emoji: "🧅", image: "", basePrice: 150, name: "Onion", bn: "পেঁয়াজ", ja: "玉ねぎ", ne: "प्याज", si: "ළූණු", vi: "Hành tây", my: "ကြက်သွန်နီ" },
  { country: "vietnam", category: "vegetables", type: "weight", emoji: "🧄", image: "", basePrice: 280, name: "Garlic", bn: "রসুন", ja: "にんにく", ne: "लसुन", si: "සුදුළූණු", vi: "Tỏi", my: "ကြက်သွန်ဖြူ" },
  { country: "japan", category: "vegetables", type: "weight", emoji: "🍅", image: "", basePrice: 210, name: "Tomato", bn: "টমেটো", ja: "トマト", ne: "गोलभेडा", si: "තක්කාලි", vi: "Cà chua", my: "ခရမ်းချဉ်သီး" },
  { country: "myanmar", category: "vegetables", type: "weight", emoji: "🥒", image: "", basePrice: 160, name: "Cucumber", bn: "শসা", ja: "きゅうり", ne: "काँक्रो", si: "පිපිඤ්ඤා", vi: "Dưa leo", my: "သခွားသီး" },
  { country: "bangladesh", category: "vegetables", type: "weight", emoji: "🍆", image: "", basePrice: 180, name: "Eggplant", bn: "বেগুন", ja: "なす", ne: "भन्टा", si: "වම්බටු", vi: "Cà tím", my: "ခရမ်းသီး" },
  { country: "nepal", category: "vegetables", type: "weight", emoji: "🌿", image: "", basePrice: 190, name: "Spinach", bn: "পালং শাক", ja: "ほうれん草", ne: "पालुङ्गो", si: "නිවිති", vi: "Cải bó xôi", my: "ဟင်းနုနွယ်" },
  { country: "nepal", category: "vegetables", type: "weight", emoji: "🫚", image: "", basePrice: 310, name: "Ginger", bn: "আদা", ja: "生姜", ne: "अदुवा", si: "ඉඟුරු", vi: "Gừng", my: "ချင်း" },

  // DAIRY (6)
  { country: "japan", category: "dairy", type: "liquid", emoji: "🥛", image: "", basePrice: 180, name: "Fresh Milk", bn: "টাটকা দুধ", ja: "牛乳", ne: "दूध", si: "කිරි", vi: "Sữa tươi", my: "နွားနို့" },
  { country: "nepal", category: "dairy", type: "dairy", emoji: "🥣", image: "", basePrice: 230, name: "Yogurt", bn: "দই", ja: "ヨーグルト", ne: "दही", si: "යෝගට්", vi: "Sữa chua", my: "ဒိန်ချဉ်" },
  { country: "japan", category: "dairy", type: "dairy", emoji: "🧈", image: "", basePrice: 520, name: "Butter", bn: "মাখন", ja: "バター", ne: "मक्खन", si: "බටර්", vi: "Bơ", my: "ထောပတ်" },
  { country: "japan", category: "dairy", type: "dairy", emoji: "🧀", image: "", basePrice: 480, name: "Cheese", bn: "চিজ", ja: "チーズ", ne: "चिज", si: "චීස්", vi: "Phô mai", my: "ဒိန်ခဲ" },
  { country: "nepal", category: "dairy", type: "dairy", emoji: "🍯", image: "", basePrice: 740, name: "Pure Ghee", bn: "খাঁটি ঘি", ja: "ギー", ne: "शुद्ध घिउ", si: "ගිතෙල්", vi: "Bơ ghee", my: "ထောပတ်ဆီ" },
  { country: "vietnam", category: "dairy", type: "liquid", emoji: "🥫", image: "", basePrice: 290, name: "Condensed Milk", bn: "কনডেন্সড মিল্ক", ja: "練乳", ne: "कन्डेन्स्ड दूध", si: "උකු කිරි", vi: "Sữa đặc", my: "နို့ဆီ" },

  // RICE & GRAINS (7)
  { country: "bangladesh", category: "rice", type: "rice", emoji: "🍚", image: "", basePrice: 790, name: "Miniket Rice", bn: "মিনিকেট চাল", ja: "ミニケット米", ne: "मिनिकेट चामल", si: "මිනිකෙට් සහල්", vi: "Gạo Miniket", my: "မီနီကက် ဆန်" },
  { country: "japan", category: "rice", type: "rice", emoji: "🍙", image: "", basePrice: 1050, name: "Japanese Rice", bn: "জাপানি চাল", ja: "日本米", ne: "जापानी चामल", si: "ජපන් සහල්", vi: "Gạo Nhật", my: "ဂျပန်ဆန်" },
  { country: "vietnam", category: "rice", type: "rice", emoji: "🌾", image: "", basePrice: 860, name: "Jasmine Rice", bn: "জ্যাসমিন চাল", ja: "ジャスミン米", ne: "ज्यास्मिन चामल", si: "ජැස්මින් සහල්", vi: "Gạo thơm", my: "မွှေးဆန်" },
  { country: "nepal", category: "rice", type: "rice", emoji: "🫘", image: "", basePrice: 640, name: "Red Lentils", bn: "মসুর ডাল", ja: "赤レンズ豆", ne: "मुसुरोको दाल", si: "රතු පරිප්පු", vi: "Đậu lăng đỏ", my: "ပဲနီလေး" },
  { country: "bangladesh", category: "rice", type: "rice", emoji: "🥜", image: "", basePrice: 590, name: "Chickpeas", bn: "ছোলা", ja: "ひよこ豆", ne: "चना", si: "කඩල", vi: "Đậu gà", my: "ကုလားပဲ" },
  { country: "vietnam", category: "rice", type: "pack", emoji: "🍜", image: "", basePrice: 270, name: "Pho Rice Noodles", bn: "ফো রাইস নুডলস", ja: "フォー用米麺", ne: "चामलको नुडल्स", si: "සහල් නූඩ්ල්ස්", vi: "Bánh phở khô", my: "ဆန်ခေါက်ဆွဲ" },
  { country: "nepal", category: "rice", type: "rice", emoji: "🥖", image: "", basePrice: 520, name: "Wheat Flour", bn: "আটা", ja: "小麦粉", ne: "पिठो", si: "පිටි", vi: "Bột mì", my: "ဂျုံမှုန့်" },

  // SPICES & TEA (9)
  { country: "srilanka", category: "spices", type: "spice", emoji: "🫖", image: "", basePrice: 280, name: "Ceylon Tea", bn: "সিলন চা", ja: "セイロンティー", ne: "सिलोन चिया", si: "සිලෝන් තේ", vi: "Trà Ceylon", my: "သီဟိုဠ်လက်ဖက်ခြောက်" },
  { country: "japan", category: "spices", type: "spice", emoji: "🍵", image: "", basePrice: 340, name: "Green Tea", bn: "গ্রিন টি", ja: "緑茶", ne: "ग्रिन टी", si: "හරිත තේ", vi: "Trà xanh", my: "လက်ဖက်စိမ်း" },
  { country: "srilanka", category: "spices", type: "spice", emoji: "🟡", image: "", basePrice: 220, name: "Turmeric Powder", bn: "হলুদের গুঁড়া", ja: "ターメリック", ne: "बेसार", si: "කහ කුඩු", vi: "Bột nghệ", my: "နနွင်းမှုန့်" },
  { country: "bangladesh", category: "spices", type: "spice", emoji: "🌶️", image: "", basePrice: 230, name: "Chili Powder", bn: "মরিচের গুঁড়া", ja: "唐辛子粉", ne: "खुर्सानी धूलो", si: "මිරිස් කුඩු", vi: "Ớt bột", my: "ငရုတ်သီးမှုန့်" },
  { country: "srilanka", category: "spices", type: "spice", emoji: "⚫", image: "", basePrice: 310, name: "Black Pepper", bn: "গোলমরিচ", ja: "黒こしょう", ne: "मरिच", si: "ගම්මිරිස්", vi: "Tiêu đen", my: "ငရုတ်ကောင်း" },
  { country: "nepal", category: "spices", type: "spice", emoji: "🌱", image: "", basePrice: 260, name: "Cumin", bn: "জিরা", ja: "クミン", ne: "जिरा", si: "සූදුරු", vi: "Hạt thì là", my: "ဇီယာ" },
  { country: "srilanka", category: "spices", type: "spice", emoji: "🪵", image: "", basePrice: 290, name: "Cinnamon", bn: "দারুচিনি", ja: "シナモン", ne: "दालचिनी", si: "කුරුඳු", vi: "Quế", my: "သစ်ကြံပိုးခေါက်" },
  { country: "srilanka", category: "spices", type: "spice", emoji: "💚", image: "", basePrice: 420, name: "Cardamom", bn: "এলাচ", ja: "カルダモン", ne: "अलैँची", si: "එනසාල්", vi: "Bạch đậu khấu", my: "ဖာလာ" },
  { country: "myanmar", category: "spices", type: "spice", emoji: "🍃", image: "", basePrice: 270, name: "Pickled Tea Leaves", bn: "চা পাতা (লাফেট)", ja: "発酵茶葉", ne: "अचार चियापत्ती", si: "තේ කොළ", vi: "Lá trà lên men", my: "လက်ဖက်" },

  // DAILY ESSENTIALS (10)
  { country: "bangladesh", category: "daily", type: "egg", emoji: "🥚", image: "", basePrice: 250, name: "Eggs", bn: "ডিম", ja: "卵", ne: "अण्डा", si: "බිත්තර", vi: "Trứng", my: "ကြက်ဥ" },
  { country: "japan", category: "daily", type: "liquid", emoji: "🫙", image: "", basePrice: 260, name: "Soy Sauce", bn: "সয়া সস", ja: "醤油", ne: "सोया सस", si: "සෝයා සෝස්", vi: "Nước tương", my: "ပဲငံပြာရည်" },
  { country: "vietnam", category: "daily", type: "liquid", emoji: "🧴", image: "", basePrice: 310, name: "Fish Sauce", bn: "ফিশ সস", ja: "魚醤", ne: "फिश सस", si: "මාළු සෝස්", vi: "Nước mắm", my: "ငံပြာရည်" },
  { country: "srilanka", category: "daily", type: "liquid", emoji: "🥥", image: "", basePrice: 620, name: "Coconut Oil", bn: "নারকেল তেল", ja: "ココナッツオイル", ne: "नरिवलको तेल", si: "පොල් තෙල්", vi: "Dầu dừa", my: "အုန်းဆီ" },
  { country: "myanmar", category: "daily", type: "liquid", emoji: "🫒", image: "", basePrice: 360, name: "Cooking Oil", bn: "রান্নার তেল", ja: "サラダ油", ne: "खाने तेल", si: "පිසීමේ තෙල්", vi: "Dầu ăn", my: "ဟင်းချက်ဆီ" },
  { country: "bangladesh", category: "daily", type: "weight", emoji: "🧂", image: "", basePrice: 110, name: "Salt", bn: "লবণ", ja: "塩", ne: "नुन", si: "ලුණු", vi: "Muối", my: "ဆား" },
  { country: "myanmar", category: "daily", type: "weight", emoji: "🍬", image: "", basePrice: 160, name: "Sugar", bn: "চিনি", ja: "砂糖", ne: "चिनी", si: "සීනි", vi: "Đường", my: "သကြား" },
  { country: "nepal", category: "daily", type: "dairy", emoji: "🍯", image: "", basePrice: 540, name: "Honey", bn: "মধু", ja: "はちみつ", ne: "मह", si: "මී පැණි", vi: "Mật ong", my: "ပျားရည်" },
  { country: "vietnam", category: "daily", type: "spice", emoji: "☕", image: "", basePrice: 330, name: "Vietnamese Coffee", bn: "ভিয়েতনামি কফি", ja: "ベトナムコーヒー", ne: "भियतनामी कफी", si: "වියට්නාම් කෝපි", vi: "Cà phê Việt Nam", my: "ဗီယက်နမ် ကော်ဖီ" },
  { country: "myanmar", category: "daily", type: "pack", emoji: "🍲", image: "", basePrice: 280, name: "Instant Noodles", bn: "নুডলস", ja: "ラーメン麺", ne: "चाउचाउ", si: "නූඩ්ල්ස්", vi: "Mì gói", my: "ခေါက်ဆွဲ" }
];

// =====================================
// OPTIONAL: ADD YOUR OWN CUSTOM PRODUCTS (WITH REAL PHOTOS) HERE
// =====================================

const customProducts = [
  // উদাহরণ হিসেবে নিচের লাইনগুলো থেকে "//" সরিয়ে নিজের প্রোডাক্ট ও ছবির লিংক বসাতে পারবেন:
  // {
  //   id: 9001,
  //   country: "bangladesh",
  //   category: "rice",
  //   emoji: "🍚",
  //   image: "https://your-photo-link.jpg",
  //   unit: "5 kg",
  //   price: 1950,
  //   name: "Chinigura Rice",
  //   bn: "চিনিগুঁড়া চাল",
  //   ja: "チニグラ米",
  //   ne: "चिनिगुडा चामल",
  //   si: "චිනිගුඩා සහල්",
  //   vi: "Gạo Chinigura",
  //   my: "ချီနီဂူရာ ဆန်"
  // }
];

// BUILD 1,040+ PRODUCTS (interleaved so first screen shows diverse items)
const products = [];
let nextId = 1;

for (let s = 0; s < 5; s++) {
  for (let g = 0; g < GRADES.length; g++) {
    const grade = GRADES[g];
    for (let i = 0; i < baseProducts.length; i++) {
      const base = baseProducts[i];
      const sizeSet = SIZE_SETS[base.type] || SIZE_SETS.weight;
      const size = sizeSet[s];
      const price = Math.max(50, Math.round((base.basePrice * grade.mult * size.mult) / 10) * 10);

      products.push({
        id: nextId++,
        country: base.country,
        category: base.category,
        emoji: base.emoji,
        image: base.image || "",
        unit: size.label,
        price,
        name: `${base.name} (${grade.en})`,
        bn: `${base.bn} (${grade.bn})`,
        ja: `${base.ja}（${grade.ja}）`,
        ne: `${base.ne} (${grade.ne})`,
        si: `${base.si} (${grade.si})`,
        vi: `${base.vi} (${grade.vi})`,
        my: `${base.my} (${grade.my})`,
        searchKey: [
          base.name, base.bn, base.ja, base.ne, base.si, base.vi, base.my,
          grade.en, grade.bn, grade.ja, grade.ne, grade.si, grade.vi, grade.my,
          size.label, base.country, base.category
        ].join(" ").toLowerCase()
      });
    }
  }
}

customProducts.forEach(item => {
  products.unshift({
    ...item,
    searchKey: [
      item.name, item.bn, item.ja, item.ne, item.si, item.vi, item.my,
      item.unit, item.country, item.category
    ].filter(Boolean).join(" ").toLowerCase()
  });
});

// =====================================
// SEVEN LANGUAGE TRANSLATIONS
// =====================================

const translations = {
  en: {
    home: "Home", products: "Products", about: "About", contact: "Contact", checkoutNav: "Checkout", cart: "Cart",
    heroLabel: "🌿 FRESH & HEALTHY", welcome: "Fresh Food, Fresh Life!", subtitle: "Your daily grocery shopping made easy.",
    shop: "Shop Now", exploreCategories: "Explore Categories →",
    benefit1: "✓ Fresh Products", benefit2: "✓ Quality Selection", benefit3: "✓ Easy Shopping",
    categoryTitle: "Shop by Category", categorySubtitle: "Explore our everyday grocery essentials",
    catAll: "All Products", catFruits: "Fruits", catVegetables: "Vegetables", catDairy: "Dairy",
    catRice: "Rice & Grains", catSpices: "Spices & Tea", catDaily: "Daily Essentials",
    ourProducts: "Our Products", allCountries: "All Countries", search: "Search products...",
    noProducts: "No matching products found.", showing: "Showing", loadMore: "Load More Products",
    add: "Add to Cart", added: "Added to cart!",
    aboutTitle: "About FRESH MART", aboutText: "We bring fresh groceries and daily essentials from different countries in one simple place.",
    contactTitle: "Contact Us", contactText: "We are happy to help you!",
    cartTitle: "Shopping Cart", empty: "Your cart is empty", total: "Total", goCheckout: "Go to Checkout",
    checkoutTitle: "Checkout", checkoutSubtitle: "Complete your order information",
    nameLabel: "Your Name", namePlaceholder: "Enter your name",
    phoneLabel: "Phone Number", phonePlaceholder: "Enter your phone number",
    addressLabel: "Delivery Address", addressPlaceholder: "Enter your address",
    paymentLabel: "Payment Method", payCod: "Cash on Delivery", payBank: "Bank Transfer (Demo)", payCard: "Card Payment (Demo)",
    placeOrder: "Place Order", copyOrder: "Copy Order Text", whatsappOrder: "WhatsApp Order", emailOrder: "Email Order",
    demoNotice: "Demo only. No real order or payment will be processed.",
    orderEmpty: "Your cart is empty. Please add products first.",
    orderSuccess: "Demo order complete! No information was sent or saved.",
    copied: "Order summary copied!"
  },
  bn: {
    home: "হোম", products: "পণ্যসমূহ", about: "আমাদের সম্পর্কে", contact: "যোগাযোগ", checkoutNav: "অর্ডার", cart: "কার্ট",
    heroLabel: "🌿 তাজা ও স্বাস্থ্যকর", welcome: "তাজা খাবার, সুন্দর জীবন!", subtitle: "আপনার প্রতিদিনের বাজার এখন আরও সহজ।",
    shop: "কেনাকাটা করুন", exploreCategories: "ক্যাটাগরি দেখুন →",
    benefit1: "✓ তাজা পণ্য", benefit2: "✓ বাছাইকৃত মান", benefit3: "✓ সহজ কেনাকাটা",
    categoryTitle: "ক্যাটাগরি অনুযায়ী কিনুন", categorySubtitle: "প্রতিদিনের প্রয়োজনীয় গ্রোসারি পণ্য দেখুন",
    catAll: "সব পণ্য", catFruits: "ফলমূল", catVegetables: "শাকসবজি", catDairy: "দুধ ও ডেইরি",
    catRice: "চাল ও ডাল", catSpices: "মসলা ও চা", catDaily: "দৈনন্দিন পণ্য",
    ourProducts: "আমাদের পণ্যসমূহ", allCountries: "সব দেশ", search: "পণ্য খুঁজুন...",
    noProducts: "কোনো পণ্য পাওয়া যায়নি।", showing: "দেখানো হচ্ছে", loadMore: "আরও পণ্য দেখুন",
    add: "কার্টে যোগ করুন", added: "কার্টে যোগ হয়েছে!",
    aboutTitle: "FRESH MART সম্পর্কে", aboutText: "আমরা বিভিন্ন দেশের তাজা গ্রোসারি ও প্রতিদিনের প্রয়োজনীয় পণ্য এক জায়গায় নিয়ে এসেছি।",
    contactTitle: "যোগাযোগ করুন", contactText: "আমরা আপনাকে সাহায্য করতে প্রস্তুত!",
    cartTitle: "শপিং কার্ট", empty: "আপনার কার্ট খালি", total: "মোট", goCheckout: "অর্ডার করতে যান",
    checkoutTitle: "অর্ডার ফর্ম", checkoutSubtitle: "আপনার অর্ডারের তথ্য পূরণ করুন",
    nameLabel: "আপনার নাম", namePlaceholder: "আপনার নাম লিখুন",
    phoneLabel: "ফোন নম্বর", phonePlaceholder: "আপনার ফোন নম্বর লিখুন",
    addressLabel: "ডেলিভারি ঠিকানা", addressPlaceholder: "আপনার ঠিকানা লিখুন",
    paymentLabel: "পেমেন্ট পদ্ধতি", payCod: "ক্যাশ অন ডেলিভারি", payBank: "ব্যাংক ট্রান্সফার (ডেমো)", payCard: "কার্ড পেমেন্ট (ডেমো)",
    placeOrder: "অর্ডার করুন", copyOrder: "অর্ডার কপি করুন", whatsappOrder: "WhatsApp অর্ডার", emailOrder: "Email অর্ডার",
    demoNotice: "এটি শুধু ডেমো। কোনো বাস্তব অর্ডার বা পেমেন্ট হবে না।",
    orderEmpty: "আপনার কার্ট খালি। আগে পণ্য যোগ করুন।",
    orderSuccess: "ডেমো অর্ডার সম্পন্ন! আপনার তথ্য কোথাও পাঠানো বা সংরক্ষণ করা হয়নি।",
    copied: "অর্ডারের বিবরণ কপি হয়েছে!"
  },
  ja: {
    home: "ホーム", products: "商品", about: "私たちについて", contact: "お問い合わせ", checkoutNav: "注文", cart: "カート",
    heroLabel: "🌿 新鮮・ヘルシー", welcome: "新鮮な食材で、豊かな毎日を！", subtitle: "毎日のお買い物をもっと簡単に。",
    shop: "今すぐ買い物", exploreCategories: "カテゴリーを見る →",
    benefit1: "✓ 新鮮な商品", benefit2: "✓ 厳選された品質", benefit3: "✓ 簡単ショッピング",
    categoryTitle: "カテゴリーから探す", categorySubtitle: "毎日の食料品をまとめてチェック",
    catAll: "すべての商品", catFruits: "フルーツ", catVegetables: "野菜", catDairy: "乳製品",
    catRice: "米・穀物", catSpices: "スパイス・お茶", catDaily: "日用品・調味料",
    ourProducts: "おすすめ商品", allCountries: "すべての国", search: "商品を検索...",
    noProducts: "該当する商品が見つかりません。", showing: "表示中", loadMore: "もっと見る",
    add: "カートに追加", added: "カートに追加しました！",
    aboutTitle: "FRESH MARTについて", aboutText: "各国の新鮮な食料品や日用品を、ひとつのサイトで手軽にお買い求めいただけます。",
    contactTitle: "お問い合わせ", contactText: "お気軽にお問い合わせください！",
    cartTitle: "ショッピングカート", empty: "カートは空です", total: "合計", goCheckout: "注文画面へ",
    checkoutTitle: "注文フォーム", checkoutSubtitle: "注文情報を入力してください",
    nameLabel: "お名前", namePlaceholder: "お名前を入力",
    phoneLabel: "電話番号", phonePlaceholder: "電話番号を入力",
    addressLabel: "配送先住所", addressPlaceholder: "住所を入力",
    paymentLabel: "お支払い方法", payCod: "代金引換", payBank: "銀行振込（デモ）", payCard: "カード決済（デモ）",
    placeOrder: "注文する", copyOrder: "注文内容をコピー", whatsappOrder: "WhatsAppで注文", emailOrder: "メールで注文",
    demoNotice: "デモ専用です。実際の注文や支払いは行われません。",
    orderEmpty: "カートは空です。先に商品を追加してください。",
    orderSuccess: "デモ注文が完了しました。情報は送信・保存されていません。",
    copied: "注文内容をコピーしました！"
  },
  ne: {
    home: "गृहपृष्ठ", products: "उत्पादनहरू", about: "हाम्रो बारेमा", contact: "सम्पर्क", checkoutNav: "चेकआउट", cart: "कार्ट",
    heroLabel: "🌿 ताजा र स्वस्थ", welcome: "ताजा खाना, स्वस्थ जीवन!", subtitle: "तपाईंको दैनिक किनमेल अब सजिलो।",
    shop: "किनमेल गर्नुहोस्", exploreCategories: "श्रेणी हेर्नुहोस् →",
    benefit1: "✓ ताजा उत्पादन", benefit2: "✓ गुणस्तरीय छनोट", benefit3: "✓ सजिलो किनमेल",
    categoryTitle: "श्रेणी अनुसार किन्नुहोस्", categorySubtitle: "दैनिक आवश्यक खाद्य सामग्रीहरू",
    catAll: "सबै उत्पादन", catFruits: "फलफूल", catVegetables: "तरकारी", catDairy: "दुग्ध उत्पादन",
    catRice: "चामल र दाल", catSpices: "मसला र चिया", catDaily: "दैनिक आवश्यकता",
    ourProducts: "हाम्रा उत्पादनहरू", allCountries: "सबै देशहरू", search: "उत्पादन खोज्नुहोस्...",
    noProducts: "कुनै उत्पादन फेला परेन।", showing: "देखाइएको", loadMore: "थप उत्पादन हेर्नुहोस्",
    add: "कार्टमा राख्नुहोस्", added: "कार्टमा थपियो!",
    aboutTitle: "FRESH MART को बारेमा", aboutText: "हामी विभिन्न देशका ताजा खाद्य सामग्री एकै ठाउँमा उपलब्ध गराउँछौँ।",
    contactTitle: "हामीलाई सम्पर्क गर्नुहोस्", contactText: "हामी तपाईंलाई सहयोग गर्न खुसी छौँ!",
    cartTitle: "किनमेल कार्ट", empty: "कार्ट खाली छ", total: "जम्मा", goCheckout: "चेकआउटमा जानुहोस्",
    checkoutTitle: "अर्डर फारम", checkoutSubtitle: "आफ्नो अर्डरको जानकारी भर्नुहोस्",
    nameLabel: "तपाईंको नाम", namePlaceholder: "आफ्नो नाम लेख्नुहोस्",
    phoneLabel: "फोन नम्बर", phonePlaceholder: "आफ्नो फोन नम्बर लेख्नुहोस्",
    addressLabel: "डेलिभरी ठेगाना", addressPlaceholder: "आफ्नो ठेगाना लेख्नुहोस्",
    paymentLabel: "भुक्तानी विधि", payCod: "डेलिभरीमा नगद", payBank: "बैंक ट्रान्सफर (डेमो)", payCard: "कार्ड भुक्तानी (डेमो)",
    placeOrder: "अर्डर गर्नुहोस्", copyOrder: "अर्डर कपी गर्नुहोस्", whatsappOrder: "WhatsApp अर्डर", emailOrder: "Email अर्डर",
    demoNotice: "यो डेमो मात्र हो। वास्तविक अर्डर वा भुक्तानी हुनेछैन।",
    orderEmpty: "तपाईंको कार्ट खाली छ। पहिले सामान थप्नुहोस्।",
    orderSuccess: "डेमो अर्डर पूरा भयो! तपाईंको जानकारी पठाइएको वा सुरक्षित गरिएको छैन।",
    copied: "अर्डर विवरण कपी भयो!"
  },
  si: {
    home: "මුල් පිටුව", products: "නිෂ්පාදන", about: "අප ගැන", contact: "අමතන්න", checkoutNav: "ගෙවීම", cart: "කරත්තය",
    heroLabel: "🌿 නැවුම් සහ සෞඛ්‍ය සම්පන්න", welcome: "නැවුම් ආහාර, සතුටුදායක ජීවිතයක්!", subtitle: "ඔබගේ දෛනික සාප්පු සවාරිය දැන් පහසුයි.",
    shop: "දැන් මිලදී ගන්න", exploreCategories: "වර්ග බලන්න →",
    benefit1: "✓ නැවුම් නිෂ්පාදන", benefit2: "✓ ගුණාත්මක තේරීම", benefit3: "✓ පහසු සාප්පු සවාරිය",
    categoryTitle: "වර්ගය අනුව තෝරන්න", categorySubtitle: "ඔබගේ දෛනික අත්‍යවශ්‍ය ආහාර ද්‍රව්‍ය",
    catAll: "සියලුම නිෂ්පාදන", catFruits: "පළතුරු", catVegetables: "එළවළු", catDairy: "කිරි නිෂ්පාදන",
    catRice: "සහල් සහ ධාන්‍ය", catSpices: "කුළුබඩු සහ තේ", catDaily: "දෛනික අවශ්‍යතා",
    ourProducts: "අපගේ නිෂ්පාදන", allCountries: "සියලුම රටවල්", search: "නිෂ්පාදන සොයන්න...",
    noProducts: "නිෂ්පාදන කිසිවක් හමු නොවීය.", showing: "පෙන්වන්නේ", loadMore: "තවත් නිෂ්පාදන බලන්න",
    add: "කරත්තයට එක් කරන්න", added: "කරත්තයට එක් කරන ලදී!",
    aboutTitle: "FRESH MART ගැන", aboutText: "විවිධ රටවල නැවුම් ආහාර ද්‍රව්‍ය එකම තැනකින් ලබාගැනීමට අපි පහසුකම් සපයමු.",
    contactTitle: "අප අමතන්න", contactText: "ඔබට උදව් කිරීමට අපි සතුටු වෙමු!",
    cartTitle: "සාප්පු කරත්තය", empty: "කරත්තය හිස්ය", total: "මුළු එකතුව", goCheckout: "ඉදිරියට යන්න",
    checkoutTitle: "ඇණවුම් පෝරමය", checkoutSubtitle: "ඔබගේ ඇණවුම් තොරතුරු ඇතුළත් කරන්න",
    nameLabel: "ඔබගේ නම", namePlaceholder: "ඔබගේ නම ඇතුළත් කරන්න",
    phoneLabel: "දුරකථන අංකය", phonePlaceholder: "දුරකථන අංකය ඇතුළත් කරන්න",
    addressLabel: "බෙදාහැරීමේ ලිපිනය", addressPlaceholder: "ලිපිනය ඇතුළත් කරන්න",
    paymentLabel: "ගෙවීම් ක්‍රමය", payCod: "භාණ්ඩ ලැබුණු පසු ගෙවීම", payBank: "බැංකු මාරුව (Demo)", payCard: "කාඩ්පත් ගෙවීම (Demo)",
    placeOrder: "ඇණවුම් කරන්න", copyOrder: "ඇණවුම පිටපත් කරන්න", whatsappOrder: "WhatsApp ඇණවුම", emailOrder: "Email ඇණවුම",
    demoNotice: "මෙය ආදර්ශයක් පමණි. සැබෑ ඇණවුමක් හෝ ගෙවීමක් සිදු නොවේ.",
    orderEmpty: "ඔබගේ කරත්තය හිස්ය. පළමුව භාණ්ඩ එක් කරන්න.",
    orderSuccess: "ආදර්ශ ඇණවුම සම්පූර්ණයි! තොරතුරු යවා හෝ සුරැකී නැත.",
    copied: "ඇණවුම් විස්තර පිටපත් කරන ලදී!"
  },
  vi: {
    home: "Trang chủ", products: "Sản phẩm", about: "Giới thiệu", contact: "Liên hệ", checkoutNav: "Thanh toán", cart: "Giỏ hàng",
    heroLabel: "🌿 TƯƠI NGON & LÀNH MẠNH", welcome: "Thực phẩm tươi ngon, cuộc sống khỏe mạnh!", subtitle: "Mua sắm hàng ngày dễ dàng hơn.",
    shop: "Mua ngay", exploreCategories: "Xem danh mục →",
    benefit1: "✓ Sản phẩm tươi", benefit2: "✓ Chất lượng tuyển chọn", benefit3: "✓ Mua sắm dễ dàng",
    categoryTitle: "Mua theo danh mục", categorySubtitle: "Khám phá các nhu yếu phẩm hàng ngày",
    catAll: "Tất cả sản phẩm", catFruits: "Trái cây", catVegetables: "Rau củ", catDairy: "Sữa & Bơ",
    catRice: "Gạo & Ngũ cốc", catSpices: "Gia vị & Trà", catDaily: "Thiết yếu hàng ngày",
    ourProducts: "Sản phẩm của chúng tôi", allCountries: "Tất cả quốc gia", search: "Tìm sản phẩm...",
    noProducts: "Không tìm thấy sản phẩm phù hợp.", showing: "Đang hiển thị", loadMore: "Xem thêm sản phẩm",
    add: "Thêm vào giỏ", added: "Đã thêm vào giỏ!",
    aboutTitle: "Về FRESH MART", aboutText: "Chúng tôi mang thực phẩm tươi ngon từ nhiều quốc gia đến cùng một nơi tiện lợi.",
    contactTitle: "Liên hệ", contactText: "Chúng tôi luôn sẵn sàng hỗ trợ bạn!",
    cartTitle: "Giỏ hàng mua sắm", empty: "Giỏ hàng trống", total: "Tổng cộng", goCheckout: "Đến thanh toán",
    checkoutTitle: "Thông tin đặt hàng", checkoutSubtitle: "Vui lòng điền thông tin đặt hàng",
    nameLabel: "Tên của bạn", namePlaceholder: "Nhập tên của bạn",
    phoneLabel: "Số điện thoại", phonePlaceholder: "Nhập số điện thoại",
    addressLabel: "Địa chỉ giao hàng", addressPlaceholder: "Nhập địa chỉ",
    paymentLabel: "Phương thức thanh toán", payCod: "Thanh toán khi nhận hàng", payBank: "Chuyển khoản (Demo)", payCard: "Thẻ thanh toán (Demo)",
    placeOrder: "Đặt hàng", copyOrder: "Sao chép đơn hàng", whatsappOrder: "Đặt qua WhatsApp", emailOrder: "Đặt qua Email",
    demoNotice: "Đây chỉ là bản demo. Không có đơn hàng hoặc thanh toán thật.",
    orderEmpty: "Giỏ hàng trống. Vui lòng thêm sản phẩm trước.",
    orderSuccess: "Đã hoàn tất đơn hàng demo! Thông tin chưa được gửi hoặc lưu.",
    copied: "Đã sao chép thông tin đơn hàng!"
  },
  my: {
    home: "ပင်မ", products: "ကုန်ပစ္စည်းများ", about: "ကျွန်ုပ်တို့အကြောင်း", contact: "ဆက်သွယ်ရန်", checkoutNav: "အော်ဒါမှာရန်", cart: "ဈေးခြင်း",
    heroLabel: "🌿 လတ်ဆတ်ပြီး ကျန်းမာစေသော", welcome: "လတ်ဆတ်တဲ့ အစားအစာ၊ လှပတဲ့ ဘဝ!", subtitle: "သင့်နေ့စဉ် ဈေးဝယ်ခြင်းကို ပိုမိုလွယ်ကူစေပါတယ်။",
    shop: "ယခုဝယ်ယူရန်", exploreCategories: "အမျိုးအစားများ ကြည့်ရန် →",
    benefit1: "✓ လတ်ဆတ်သော ပစ္စည်းများ", benefit2: "✓ အရည်အသွေး ရွေးချယ်မှု", benefit3: "✓ လွယ်ကူစွာ ဝယ်ယူနိုင်မှု",
    categoryTitle: "အမျိုးအစားအလိုက် ရွေးချယ်ရန်", categorySubtitle: "နေ့စဉ်လိုအပ်သော စားသောက်ကုန်များကို ကြည့်ရှုပါ",
    catAll: "ပစ္စည်းအားလုံး", catFruits: "သစ်သီးများ", catVegetables: "ဟင်းသီးဟင်းရွက်", catDairy: "နို့ထွက်ပစ္စည်း",
    catRice: "ဆန်နှင့် ပဲအမျိုးမျိုး", catSpices: "ဟင်းခတ်အမွှေးအကြိုင်နှင့် လက်ဖက်", catDaily: "နေ့စဉ်သုံးပစ္စည်း",
    ourProducts: "ကျွန်ုပ်တို့၏ ကုန်ပစ္စည်းများ", allCountries: "နိုင်ငံအားလုံး", search: "ကုန်ပစ္စည်း ရှာရန်...",
    noProducts: "ကုန်ပစ္စည်း မတွေ့ပါ။", showing: "ပြသနေသည်", loadMore: "ကုန်ပစ္စည်းများ ထပ်ကြည့်ရန်",
    add: "ဈေးခြင်းထဲထည့်", added: "ဈေးခြင်းထဲ ထည့်ပြီးပါပြီ!",
    aboutTitle: "FRESH MART အကြောင်း", aboutText: "နိုင်ငံအသီးသီးမှ လတ်ဆတ်သော စားသောက်ကုန်များကို တစ်နေရာတည်းတွင် လွယ်ကူစွာ ဝယ်ယူနိုင်ပါသည်။",
    contactTitle: "ဆက်သွယ်ရန်", contactText: "သင့်အား ကူညီပေးရန် အမြဲအသင့်ရှိပါသည်။",
    cartTitle: "ဈေးဝယ်ခြင်းတောင်း", empty: "သင့်ဈေးခြင်းတောင်း ဗလာဖြစ်နေပါသည်", total: "စုစုပေါင်း", goCheckout: "အော်ဒါမှာရန် သွားမည်",
    checkoutTitle: "အော်ဒါမှာယူရန်", checkoutSubtitle: "သင့်အော်ဒါအချက်အလက်များကို ဖြည့်စွက်ပါ",
    nameLabel: "သင့်အမည်", namePlaceholder: "အမည်ထည့်ပါ",
    phoneLabel: "ဖုန်းနံပါတ်", phonePlaceholder: "ဖုန်းနံပါတ်ထည့်ပါ",
    addressLabel: "ပို့ဆောင်မည့် လိပ်စာ", addressPlaceholder: "လိပ်စာထည့်ပါ",
    paymentLabel: "ငွေပေးချေမှု နည်းလမ်း", payCod: "ပစ္စည်းရောက်မှ ငွေရှင်း", payBank: "ဘဏ်ငွေလွှဲ (Demo)", payCard: "ကတ်ဖြင့် ငွေရှင်း (Demo)",
    placeOrder: "အော်ဒါတင်ရန်", copyOrder: "အော်ဒါစာသား ကူးယူရန်", whatsappOrder: "WhatsApp ဖြင့် မှာရန်", emailOrder: "Email ဖြင့် မှာရန်",
    demoNotice: "ဤနေရာသည် Demo သာဖြစ်ပါသည်။ တကယ့် ငွေပေးချေမှု မရှိပါ။",
    orderEmpty: "ဈေးခြင်းထဲတွင် ပစ္စည်းမရှိသေးပါ။ အရင်ထည့်ပါ။",
    orderSuccess: "Demo အော်ဒါ ပြည့်စုံပါပြီ! အချက်အလက်များကို မည်သည့်နေရာသို့မျှ မပို့ပါ။",
    copied: "အော်ဒါစာသားကို ကူးယူပြီးပါပြီ!"
  }
};

// =====================================
// STATE & ELEMENTS
// =====================================

const PAGE_SIZE = 24;
let visibleCount = PAGE_SIZE;
let filteredProducts = products;

let currentLanguage = localStorage.getItem("freshMartLanguage") || "en";
if (!translations[currentLanguage]) currentLanguage = "en";

let selectedCategory = "all";
let selectedCountry = "all";
let toastTimer;

let cart = [];
try {
  const savedCart = JSON.parse(localStorage.getItem("freshMartCart") || "[]");
  if (Array.isArray(savedCart)) {
    cart = savedCart.filter(item => item && item.id && item.quantity > 0);
  }
} catch {
  cart = [];
}

const grid = document.getElementById("productGrid");
const productCountEl = document.getElementById("productCount");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const countryFilters = document.getElementById("countryFilters");
const categoryCards = document.querySelectorAll("#categoryGrid .category-card");
const languageSelect = document.getElementById("languageSelect");
const searchInput = document.getElementById("productSearch");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");
const toastEl = document.getElementById("toast");

// =====================================
// HELPERS
// =====================================

function productName(product) {
  return product[currentLanguage] || product.name;
}

function saveCart() {
  localStorage.setItem("freshMartCart", JSON.stringify(cart));
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 1800);
}

// =====================================
// COUNTRY FILTER BUTTONS
// =====================================

function renderCountryFilters() {
  countryFilters.innerHTML = "";

  Object.entries(COUNTRIES).forEach(([key, label]) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-chip" + (selectedCountry === key ? " active" : "");
    btn.textContent = key === "all" ? translations[currentLanguage].allCountries : label;

    btn.addEventListener("click", () => {
      selectedCountry = key;
      renderCountryFilters();
      applyFilters(true);
    });

    countryFilters.appendChild(btn);
  });
}

// =====================================
// FILTER & PAGINATED RENDER
// =====================================

function applyFilters(resetPage = true) {
  if (resetPage) visibleCount = PAGE_SIZE;

  const query = searchInput.value.trim().toLowerCase();

  filteredProducts = products.filter(product => {
    const matchCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchCountry = selectedCountry === "all" || product.country === selectedCountry;
    const matchQuery = !query || product.searchKey.includes(query);
    return matchCategory && matchCountry && matchQuery;
  });

  renderVisibleProducts();
}

function renderVisibleProducts() {
  const words = translations[currentLanguage];
  const visibleItems = filteredProducts.slice(0, visibleCount);

  grid.innerHTML = "";

  if (filteredProducts.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = words.noProducts;
    grid.appendChild(empty);
  } else {
    visibleItems.forEach(product => {
      const card = document.createElement("article");
      card.className = "product-card";

      const media = document.createElement("div");
      media.className = "product-media";

      const countryBadge = document.createElement("span");
      countryBadge.className = "product-country";
      countryBadge.textContent = COUNTRIES[product.country] || "";

      const fallbackIcon = document.createElement("div");
      fallbackIcon.className = "product-icon";
      fallbackIcon.textContent = product.emoji;

      if (product.image) {
        const img = document.createElement("img");
        img.className = "product-photo";
        img.src = product.image;
        img.alt = productName(product);
        img.loading = "lazy";
        img.onerror = () => {
          img.remove();
          media.appendChild(fallbackIcon);
        };
        media.appendChild(img);
      } else {
        media.appendChild(fallbackIcon);
      }

      media.appendChild(countryBadge);

      const name = document.createElement("h3");
      name.textContent = productName(product);

      const unit = document.createElement("p");
      unit.className = "product-unit";
      unit.textContent = product.unit;

      const price = document.createElement("p");
      price.className = "product-price";
      price.textContent = `¥${product.price.toLocaleString()}`;

      const button = document.createElement("button");
      button.type = "button";
      button.className = "add-cart";
      button.textContent = words.add;
      button.addEventListener("click", () => addToCart(product.id));

      card.append(media, name, unit, price, button);
      grid.appendChild(card);
    });
  }

  if (productCountEl) {
    productCountEl.textContent = `${words.showing} ${visibleItems.length.toLocaleString()} / ${filteredProducts.length.toLocaleString()}`;
  }

  if (loadMoreBtn) {
    loadMoreBtn.hidden = filteredProducts.length <= visibleCount;
    loadMoreBtn.textContent = words.loadMore;
  }
}

// =====================================
// LANGUAGE CHANGE
// =====================================

function changeLanguage(language) {
  currentLanguage = translations[language] ? language : "en";
  const words = translations[currentLanguage];

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (words[key] !== undefined) el.textContent = words[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (words[key] !== undefined) el.placeholder = words[key];
  });

  document.documentElement.lang = currentLanguage;
  languageSelect.value = currentLanguage;
  localStorage.setItem("freshMartLanguage", currentLanguage);

  renderCountryFilters();
  applyFilters(false);
  renderCart();
}

// =====================================
// CART LOGIC
// =====================================

function addToCart(id) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id, quantity: 1 });
  }

  saveCart();
  renderCart();
  showToast(translations[currentLanguage].added);
}

function updateQuantity(id, change) {
  const item = cart.find(entry => entry.id === id);
  if (!item) return;

  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(entry => entry.id !== id);
  }

  saveCart();
  renderCart();
}

function renderCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  const validItems = cart
    .map(entry => {
      const product = products.find(p => p.id === entry.id);
      return product ? { ...product, quantity: entry.quantity } : null;
    })
    .filter(Boolean);

  if (validItems.length === 0) {
    cartItems.textContent = translations[currentLanguage].empty;
  }

  validItems.forEach(item => {
    total += item.price * item.quantity;
    count += item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";

    const info = document.createElement("span");
    info.className = "cart-item-info";
    info.textContent = `${item.emoji} ${productName(item)} — ¥${(item.price * item.quantity).toLocaleString()}`;

    const controls = document.createElement("div");
    controls.className = "cart-qty";

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "minus-btn";
    minusBtn.textContent = "−";
    minusBtn.setAttribute("aria-label", "Decrease quantity");
    minusBtn.addEventListener("click", () => updateQuantity(item.id, -1));

    const qtyText = document.createElement("span");
    qtyText.textContent = item.quantity;

    const plusBtn = document.createElement("button");
    plusBtn.type = "button";
    plusBtn.textContent = "+";
    plusBtn.setAttribute("aria-label", "Increase quantity");
    plusBtn.addEventListener("click", () => updateQuantity(item.id, 1));

    controls.append(minusBtn, qtyText, plusBtn);
    row.append(info, controls);
    cartItems.appendChild(row);
  });

  cartCount.textContent = count;
  cartTotal.textContent = total.toLocaleString();
}

// =====================================
// ORDER SUMMARY (DEMO / COPY / WHATSAPP / EMAIL)
// =====================================

function buildOrderSummary() {
  const validItems = cart
    .map(entry => {
      const product = products.find(p => p.id === entry.id);
      return product ? { ...product, quantity: entry.quantity } : null;
    })
    .filter(Boolean);

  if (validItems.length === 0) return null;

  let total = 0;
  const lines = validItems.map(item => {
    const subtotal = item.price * item.quantity;
    total += subtotal;
    return `- ${productName(item)} (${item.unit}) x${item.quantity} = ¥${subtotal.toLocaleString()}`;
  });

  const name = document.getElementById("customerName").value.trim() || "-";
  const phone = document.getElementById("customerPhone").value.trim() || "-";
  const address = document.getElementById("customerAddress").value.trim() || "-";
  const payment = document.querySelector('input[name="paymentMethod"]:checked')?.value || "Cash on Delivery";

  return [
    "FRESH MART Order Summary",
    "------------------------",
    ...lines,
    "------------------------",
    `Total: ¥${total.toLocaleString()}`,
    `Payment: ${payment}`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Address: ${address}`
  ].join("\n");
}

// =====================================
// EVENTS
// =====================================

categoryCards.forEach(card => {
  card.addEventListener("click", () => {
    selectedCategory = card.dataset.category;
    categoryCards.forEach(c => c.classList.remove("active"));
    card.classList.add("active");
    applyFilters(true);
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
  });
});

searchInput.addEventListener("input", () => applyFilters(true));

if (loadMoreBtn) {
  loadMoreBtn.addEventListener("click", () => {
    visibleCount += PAGE_SIZE;
    renderVisibleProducts();
  });
}

languageSelect.addEventListener("change", event => {
  changeLanguage(event.target.value);
});

document.getElementById("cartButton").addEventListener("click", () => {
  cartPanel.hidden = !cartPanel.hidden;
});

document.getElementById("closeCart").addEventListener("click", () => {
  cartPanel.hidden = true;
});

document.getElementById("goCheckout").addEventListener("click", () => {
  cartPanel.hidden = true;
  document.getElementById("checkout").scrollIntoView({ behavior: "smooth" });
});

orderForm.addEventListener("submit", event => {
  event.preventDefault();
  if (cart.length === 0) {
    orderMessage.textContent = translations[currentLanguage].orderEmpty;
    return;
  }
  orderMessage.textContent = translations[currentLanguage].orderSuccess;
});

document.getElementById("copyOrderBtn").addEventListener("click", async () => {
  const summary = buildOrderSummary();
  if (!summary) {
    orderMessage.textContent = translations[currentLanguage].orderEmpty;
    return;
  }
  try {
    await navigator.clipboard.writeText(summary);
    showToast(translations[currentLanguage].copied);
  } catch {
    orderMessage.textContent = summary;
  }
});

document.getElementById("whatsappOrderBtn").addEventListener("click", () => {
  const summary = buildOrderSummary();
  if (!summary) {
    orderMessage.textContent = translations[currentLanguage].orderEmpty;
    return;
  }
  window.open(`https://wa.me/?text=${encodeURIComponent(summary)}`, "_blank", "noopener");
});

document.getElementById("emailOrderBtn").addEventListener("click", () => {
  const summary = buildOrderSummary();
  if (!summary) {
    orderMessage.textContent = translations[currentLanguage].orderEmpty;
    return;
  }
  window.location.href = `mailto:?subject=${encodeURIComponent("FRESH MART Order")}&body=${encodeURIComponent(summary)}`;
});

// =====================================
// START
// =====================================

changeLanguage(currentLanguage);
console.log(`FRESH MART Website is ready! Total products: ${products.length}`);
