
// =====================================
// FRESH MART - PRODUCTS
// =====================================


const newProducts = [
  {id:9,emoji:"🍊",name:"Orange",bn:"কমলা",ja:"オレンジ",ne:"सुन्तला",si:"දොඩම්",vi:"Cam",price:250},
  {id:10,emoji:"🍇",name:"Grapes",bn:"আঙুর",ja:"ぶどう",ne:"अंगुर",si:"මිදි",vi:"Nho",price:450},
  {id:11,emoji:"🍉",name:"Watermelon",bn:"তরমুজ",ja:"すいか",ne:"तरबुजा",si:"කොමඩු",vi:"Dưa hấu",price:600},
  {id:12,emoji:"🍍",name:"Pineapple",bn:"আনারস",ja:"パイナップル",ne:"भुइँकटहर",si:"අන්නාසි",vi:"Dứa",price:350},
  {id:13,emoji:"🥭",name:"Mango",bn:"আম",ja:"マンゴー",ne:"आँप",si:"අඹ",vi:"Xoài",price:400},
  {id:14,emoji:"🍓",name:"Strawberry",bn:"স্ট্রবেরি",ja:"いちご",ne:"स्ट्रबेरी",si:"ස්ට්‍රෝබෙරි",vi:"Dâu tây",price:500},
  {id:15,emoji:"🍋",name:"Lemon",bn:"লেবু",ja:"レモン",ne:"कागती",si:"දෙහි",vi:"Chanh vàng",price:180},
  {id:16,emoji:"🍐",name:"Pear",bn:"নাশপাতি",ja:"なし",ne:"नासपाती",si:"පෙයාර්ස්",vi:"Lê",price:300},
  {id:17,emoji:"🍑",name:"Peach",bn:"পিচ ফল",ja:"もも",ne:"आरु",si:"පීච්",vi:"Đào",price:350},
  {id:18,emoji:"🥝",name:"Kiwi",bn:"কিউই",ja:"キウイ",ne:"किवी",si:"කිවි",vi:"Kiwi",price:200},
  {id:19,emoji:"🍈",name:"Melon",bn:"বাঙ্গি",ja:"メロン",ne:"खरबुजा",si:"කොමඩු",vi:"Dưa lưới",price:700},
  {id:20,emoji:"🥥",name:"Coconut",bn:"নারিকেল",ja:"ココナッツ",ne:"नरिवल",si:"පොල්",vi:"Dừa",price:250},
  {id:21,emoji:"🍒",name:"Cherry",bn:"চেরি",ja:"さくらんぼ",ne:"चेरी",si:"චෙරි",vi:"Anh đào",price:650},
  {id:22,emoji:"🫐",name:"Blueberry",bn:"ব্লুবেরি",ja:"ブルーベリー",ne:"ब्लुबेरी",si:"බ්ලූබෙරි",vi:"Việt quất",price:550},
  {id:23,emoji:"🍏",name:"Green Apple",bn:"সবুজ আপেল",ja:"青りんご",ne:"हरियो स्याउ",si:"කොළ ඇපල්",vi:"Táo xanh",price:320},
  {id:24,emoji:"🍌",name:"Plantain",bn:"কাঁচকলা",ja:"料理用バナナ",ne:"काँचो केरा",si:"අමු කෙසෙල්",vi:"Chuối xanh",price:180},
  {id:25,emoji:"🍅",name:"Tomato",bn:"টমেটো",ja:"トマト",ne:"गोलभेंडा",si:"තක්කාලි",vi:"Cà chua",price:180},
  {id:26,emoji:"🧅",name:"Onion",bn:"পেঁয়াজ",ja:"玉ねぎ",ne:"प्याज",si:"ලූනු",vi:"Hành tây",price:200},
  {id:27,emoji:"🧄",name:"Garlic",bn:"রসুন",ja:"にんにく",ne:"लसुन",si:"සුදුළූණු",vi:"Tỏi",price:250},
  {id:28,emoji:"🥒",name:"Cucumber",bn:"শসা",ja:"きゅうり",ne:"काँक्रो",si:"පිපිඤ්ඤා",vi:"Dưa chuột",price:150},
  {id:29,emoji:"🌶️",name:"Chili",bn:"মরিচ",ja:"唐辛子",ne:"खुर्सानी",si:"මිරිස්",vi:"Ớt",price:180},
  {id:30,emoji:"🫑",name:"Capsicum",bn:"ক্যাপসিকাম",ja:"パプリカ",ne:"भेडे खुर्सानी",si:"මාළු මිරිස්",vi:"Ớt chuông",price:280},
  {id:31,emoji:"🍆",name:"Eggplant",bn:"বেগুন",ja:"なす",ne:"भण्टा",si:"වම්බටු",vi:"Cà tím",price:180},
  {id:32,emoji:"🥦",name:"Broccoli",bn:"ব্রকলি",ja:"ブロッコリー",ne:"ब्रोकाउली",si:"බ්‍රොකොලි",vi:"Bông cải xanh",price:300},
  {id:33,emoji:"🌽",name:"Corn",bn:"ভুট্টা",ja:"とうもろこし",ne:"मकै",si:"බඩඉරිඟු",vi:"Ngô",price:180},
  {id:34,emoji:"🥗",name:"Lettuce",bn:"লেটুস",ja:"レタス",ne:"सलाद पात",si:"සලාද කොළ",vi:"Xà lách",price:220},
  {id:35,emoji:"🥬",name:"Spinach",bn:"পালং শাক",ja:"ほうれん草",ne:"पालुङ्गो",si:"නිවිති",vi:"Rau bina",price:180},
  {id:36,emoji:"🥗",name:"Coriander",bn:"ধনেপাতা",ja:"パクチー",ne:"धनियाँ",si:"කොත්තමල්ලි කොළ",vi:"Rau mùi",price:120},
  {id:37,emoji:"🥬",name:"Mint",bn:"পুদিনা পাতা",ja:"ミント",ne:"पुदिना",si:"මින්ට්",vi:"Bạc hà",price:130},
  {id:38,emoji:"🥬",name:"Radish",bn:"মূলা",ja:"大根",ne:"मूला",si:"රාබු",vi:"Củ cải trắng",price:150},
  {id:39,emoji:"🍠",name:"Sweet Potato",bn:"মিষ্টি আলু",ja:"さつまいも",ne:"सखरखण्ड",si:"බතල",vi:"Khoai lang",price:220},
  {id:40,emoji:"🫛",name:"Green Peas",bn:"মটরশুঁটি",ja:"グリーンピース",ne:"मटर",si:"මුං ඇට",vi:"Đậu Hà Lan",price:250},
  {id:41,emoji:"🫘",name:"Green Beans",bn:"শিম",ja:"いんげん",ne:"सिमी",si:"බෝංචි",vi:"Đậu que",price:180},
  {id:42,emoji:"🥬",name:"Cauliflower",bn:"ফুলকপি",ja:"カリフラワー",ne:"काउली",si:"මල්ගෝවා",vi:"Súp lơ trắng",price:250},
  {id:43,emoji:"🥬",name:"Bitter Gourd",bn:"করলা",ja:"ゴーヤ",ne:"करेला",si:"කරවිල",vi:"Khổ qua",price:200},
  {id:44,emoji:"🥒",name:"Bottle Gourd",bn:"লাউ",ja:"ひょうたん",ne:"लौका",si:"ලබු",vi:"Bầu",price:250},
  {id:45,emoji:"🥬",name:"Pumpkin",bn:"মিষ্টি কুমড়া",ja:"かぼちゃ",ne:"फर्सी",si:"වට්ටක්කා",vi:"Bí đỏ",price:220},
  {id:46,emoji:"🥬",name:"Okra",bn:"ঢেঁড়স",ja:"オクラ",ne:"भिण्डी",si:"බණ්ඩක්කා",vi:"Đậu bắp",price:180},
  {id:47,emoji:"🥬",name:"Mushroom",bn:"মাশরুম",ja:"きのこ",ne:"च्याउ",si:"හතු",vi:"Nấm",price:280},
  {id:48,emoji:"🥬",name:"Celery",bn:"সেলারি",ja:"セロリ",ne:"सेलेरी",si:"සෙලරි",vi:"Cần tây",price:200},
  {id:49,emoji:"🥬",name:"Spring Onion",bn:"পেঁয়াজ পাতা",ja:"青ねぎ",ne:"हरियो प्याज",si:"ලූනු කොළ",vi:"Hành lá",price:150},
  {id:50,emoji:"🥬",name:"Ginger",bn:"আদা",ja:"しょうが",ne:"अदुवा",si:"ඉඟුරු",vi:"Gừng",price:250},
  {id:51,emoji:"🍚",name:"Brown Rice",bn:"লাল চাল",ja:"玄米",ne:"खैरो चामल",si:"කැකුළු සහල්",vi:"Gạo lứt",price:650},
  {id:52,emoji:"🌾",name:"Wheat Flour",bn:"গমের আটা",ja:"小麦粉",ne:"गहुँको पीठो",si:"තිරිඟු පිටි",vi:"Bột mì",price:300},
  {id:53,emoji:"🍚",name:"Rice Flour",bn:"চালের গুঁড়া",ja:"米粉",ne:"चामलको पिठो",si:"හාල් පිටි",vi:"Bột gạo",price:280},
  {id:54,emoji:"🥣",name:"Oats",bn:"ওটস",ja:"オートミール",ne:"ओट्स",si:"ඕට්ස්",vi:"Yến mạch",price:450},
  {id:55,emoji:"🍝",name:"Pasta",bn:"পাস্তা",ja:"パスタ",ne:"पास्ता",si:"පැස්ටා",vi:"Mì Ý",price:250},
  {id:56,emoji:"🍜",name:"Noodles",bn:"নুডলস",ja:"麺",ne:"चाउचाउ",si:"නූඩ්ල්ස්",vi:"Mì",price:150},
  {id:57,emoji:"🍞",name:"Bread",bn:"পাউরুটি",ja:"食パン",ne:"पाउरोटी",si:"පාන්",vi:"Bánh mì",price:180},
  {id:58,emoji:"🥯",name:"Bagel",bn:"বেগেল",ja:"ベーグル",ne:"बेगल",si:"බේගල්",vi:"Bánh vòng",price:250},
  {id:59,emoji:"🥞",name:"Pancake Mix",bn:"প্যানকেক মিক্স",ja:"パンケーキミックス",ne:"प्यानकेक मिक्स",si:"පෑන්කේක් මිශ්‍රණය",vi:"Bột bánh kếp",price:350},
  {id:60,emoji:"🧂",name:"Salt",bn:"লবণ",ja:"塩",ne:"नुन",si:"ලුණු",vi:"Muối",price:100},
  {id:61,emoji:"🍬",name:"Sugar",bn:"চিনি",ja:"砂糖",ne:"चिनी",si:"සීනි",vi:"Đường",price:180},
  {id:62,emoji:"🫙",name:"Cooking Oil",bn:"রান্নার তেল",ja:"食用油",ne:"खाने तेल",si:"ආහාර පිසීමේ තෙල්",vi:"Dầu ăn",price:450},
  {id:63,emoji:"🧈",name:"Butter",bn:"মাখন",ja:"バター",ne:"मक्खन",si:"බටර්",vi:"Bơ",price:350},
  {id:64,emoji:"🧀",name:"Cheese",bn:"চিজ",ja:"チーズ",ne:"चिज",si:"චීස්",vi:"Phô mai",price:400},
  {id:65,emoji:"🥣",name:"Yogurt",bn:"দই",ja:"ヨーグルト",ne:"दही",si:"යෝගට්",vi:"Sữa chua",price:180},
  {id:66,emoji:"🥛",name:"Soy Milk",bn:"সয়া দুধ",ja:"豆乳",ne:"सोया दूध",si:"සෝයා කිරි",vi:"Sữa đậu nành",price:220},
  {id:67,emoji:"🥛",name:"Orange Juice",bn:"কমলার জুস",ja:"オレンジジュース",ne:"सुन्तलाको रस",si:"දොඩම් යුෂ",vi:"Nước cam",price:250},
  {id:68,emoji:"🍯",name:"Honey",bn:"মধু",ja:"はちみつ",ne:"मह",si:"මී පැණි",vi:"Mật ong",price:500},
  {id:69,emoji:"🍓",name:"Jam",bn:"জ্যাম",ja:"ジャム",ne:"जाम",si:"ජෑම්",vi:"Mứt",price:300},
  {id:70,emoji:"🥜",name:"Peanut Butter",bn:"পিনাট বাটার",ja:"ピーナッツバター",ne:"बदामको बटर",si:"රටකජු බටර්",vi:"Bơ đậu phộng",price:450},
  {id:71,emoji:"🥜",name:"Peanuts",bn:"চিনাবাদাম",ja:"落花生",ne:"बदाम",si:"රටකජු",vi:"Đậu phộng",price:200},
  {id:72,emoji:"🌰",name:"Almonds",bn:"কাঠবাদাম",ja:"アーモンド",ne:"बदाम",si:"ආමන්ඩ්",vi:"Hạnh nhân",price:550},
  {id:73,emoji:"🌰",name:"Cashews",bn:"কাজুবাদাম",ja:"カシューナッツ",ne:"काजु",si:"කජු",vi:"Hạt điều",price:600},
  {id:74,emoji:"🍇",name:"Raisins",bn:"কিশমিশ",ja:"レーズン",ne:"किसमिस",si:"මුද්දරස්පලම්",vi:"Nho khô",price:350},
  {id:75,emoji:"🍫",name:"Chocolate",bn:"চকলেট",ja:"チョコレート",ne:"चकलेट",si:"චොකලට්",vi:"Sô cô la",price:250},
  {id:76,emoji:"🍪",name:"Cookies",bn:"কুকিজ",ja:"クッキー",ne:"कुकीज",si:"කුකීස්",vi:"Bánh quy",price:200},
  {id:77,emoji:"🍿",name:"Popcorn",bn:"পপকর্ন",ja:"ポップコーン",ne:"पपकर्न",si:"පොප්කෝන්",vi:"Bắp rang",price:180},
  {id:78,emoji:"🍘",name:"Rice Crackers",bn:"চালের বিস্কুট",ja:"せんべい",ne:"चामलको बिस्कुट",si:"හාල් රතිඤ්ඤා",vi:"Bánh gạo",price:220},
  {id:79,emoji:"🍟",name:"Potato Chips",bn:"আলুর চিপস",ja:"ポテトチップス",ne:"आलु चिप्स",si:"අල චිප්ස්",vi:"Khoai tây chiên lát",price:180},
  {id:80,emoji:"🧃",name:"Apple Juice",bn:"আপেলের জুস",ja:"りんごジュース",ne:"स्याउको रस",si:"ඇපල් යුෂ",vi:"Nước táo",price:250},
  {id:81,emoji:"🐟",name:"Salmon",bn:"স্যামন মাছ",ja:"サーモン",ne:"साल्मन माछा",si:"සැමන්",vi:"Cá hồi",price:650},
  {id:82,emoji:"🐟",name:"Tuna",bn:"টুনা মাছ",ja:"マグロ",ne:"टुना माछा",si:"ටූනා",vi:"Cá ngừ",price:500},
  {id:83,emoji:"🐟",name:"Sardines",bn:"সার্ডিন মাছ",ja:"イワシ",ne:"सार्डिन माछा",si:"සාර්ඩින්",vi:"Cá mòi",price:300},
  {id:84,emoji:"🐟",name:"Hilsa",bn:"ইলিশ মাছ",ja:"ヒルサ",ne:"हिल्सा माछा",si:"හිල්සා මාළු",vi:"Cá hilsa",price:900},
  {id:85,emoji:"🦐",name:"Shrimp",bn:"চিংড়ি",ja:"えび",ne:"झिँगा",si:"ඉස්සන්",vi:"Tôm",price:600},
  {id:86,emoji:"🦑",name:"Squid",bn:"স্কুইড",ja:"イカ",ne:"स्क्विड",si:"දැල්ලන්",vi:"Mực",price:500},
  {id:87,emoji:"🍗",name:"Chicken",bn:"মুরগির মাংস",ja:"鶏肉",ne:"कुखुराको मासु",si:"කුකුළු මස්",vi:"Thịt gà",price:550},
  {id:88,emoji:"🥩",name:"Beef",bn:"গরুর মাংস",ja:"牛肉",ne:"गाईको मासु",si:"හරක් මස්",vi:"Thịt bò",price:850},
  {id:89,emoji:"🍖",name:"Lamb",bn:"খাসির মাংস",ja:"ラム肉",ne:"भेडाको मासु",si:"බැटළු මස්",vi:"Thịt cừu",price:1000},
  {id:90,emoji:"🥚",name:"Quail Eggs",bn:"কোয়েলের ডিম",ja:"うずらの卵",ne:"बट्टाईको अण्डा",si:"වටු බිත්තර",vi:"Trứng cút",price:250},
  {id:91,emoji:"🫘",name:"Lentils",bn:"মসুর ডাল",ja:"レンズ豆",ne:"मसुरो दाल",si:"පරිප්පු",vi:"Đậu lăng",price:300},
  {id:92,emoji:"🫘",name:"Chickpeas",bn:"ছোলা",ja:"ひよこ豆",ne:"चना",si:"කඩල",vi:"Đậu gà",price:250},
  {id:93,emoji:"🫘",name:"Red Beans",bn:"রাজমা",ja:"赤いんげん豆",ne:"राजमा",si:"රතු බෝංචි",vi:"Đậu đỏ",price:350},
  {id:94,emoji:"🫘",name:"Soybeans",bn:"সয়াবিন",ja:"大豆",ne:"भटमास",si:"සෝයා බෝංචි",vi:"Đậu nành",price:250},
  {id:95,emoji:"🫛",name:"Black Beans",bn:"কালো শিম",ja:"黒豆",ne:"कालो सिमी",si:"කළු බෝංචි",vi:"Đậu đen",price:300},
  {id:96,emoji:"🍲",name:"Curry Powder",bn:"কারি পাউডার",ja:"カレーパウダー",ne:"करी पाउडर",si:"කරි කුඩු",vi:"Bột cà ri",price:180},
  {id:97,emoji:"🌶️",name:"Chili Powder",bn:"মরিচের গুঁড়া",ja:"唐辛子粉",ne:"खुर्सानीको धुलो",si:"මිරිස් කුඩු",vi:"Ớt bột",price:180},
  {id:98,emoji:"🟡",name:"Turmeric",bn:"হলুদ",ja:"ターメリック",ne:"बेसार",si:"කහ",vi:"Nghệ",price:150},
  {id:99,emoji:"🟤",name:"Cumin",bn:"জিরা",ja:"クミン",ne:"जीरा",si:"දුරු",vi:"Thì là Ai Cập",price:200},
  {id:100,emoji:"🟤",name:"Coriander Powder",bn:"ধনিয়া গুঁড়া",ja:"コリアンダーパウダー",ne:"धनियाँ धुलो",si:"කොත්තමල්ලි කුඩු",vi:"Bột rau mùi",price:150},
  {id:101,emoji:"🟤",name:"Black Pepper",bn:"গোলমরিচ",ja:"黒こしょう",ne:"मरिच",si:"ගම්මිරිස්",vi:"Tiêu đen",price:250},
  {id:102,emoji:"🟤",name:"Cinnamon",bn:"দারুচিনি",ja:"シナモン",ne:"दालचिनी",si:"කුරුඳු",vi:"Quế",price:180},
  {id:103,emoji:"🟤",name:"Cardamom",bn:"এলাচ",ja:"カルダモン",ne:"अलैंची",si:"කරදමුංගු",vi:"Bạch đậu khấu",price:350},
  {id:104,emoji:"🟤",name:"Cloves",bn:"লবঙ্গ",ja:"クローブ",ne:"ल्वाङ",si:"කරාබු නැටි",vi:"Đinh hương",price:250},
  {id:105,emoji:"🍵",name:"Green Tea",bn:"গ্রিন টি",ja:"緑茶",ne:"हरियो चिया",si:"හරිත තේ",vi:"Trà xanh",price:300},
  {id:106,emoji:"☕",name:"Coffee",bn:"কফি",ja:"コーヒー",ne:"कफी",si:"කෝපි",vi:"Cà phê",price:450},
  {id:107,emoji:"🫖",name:"Black Tea",bn:"কালো চা",ja:"紅茶",ne:"कालो चिया",si:"කළු තේ",vi:"Trà đen",price:280},
  {id:108,emoji:"🥤",name:"Mineral Water",bn:"মিনারেল ওয়াটার",ja:"ミネラルウォーター",ne:"मिनरल वाटर",si:"ඛනිජ ජලය",vi:"Nước khoáng",price:120}
];

products.push(...newProducts);


// =====================================
// SIX LANGUAGE TRANSLATIONS
// =====================================

const translations = {

  en: {
    home:"Home",
    products:"Products",
    about:"About",
    contact:"Contact",
    checkoutNav:"Checkout",
    welcome:"Fresh Food, Fresh Life!",
    subtitle:"Your daily grocery shopping made easy.",
    shop:"Shop Now",
    ourProducts:"Our Products",
    aboutTitle:"About FRESH MART",
    aboutText:"We make your everyday grocery shopping simple and convenient.",
    contactTitle:"Contact Us",
    contactText:"We are happy to help you!",
    cart:"Cart",
    cartTitle:"Shopping Cart",
    add:"Add to Cart",
    search:"Search products...",
    empty:"Your cart is empty",
    total:"Total",
    goCheckout:"Go to Checkout",
    checkoutTitle:"Checkout",
    checkoutSubtitle:"Complete your order information",
    nameLabel:"Your Name",
    namePlaceholder:"Enter your name",
    phoneLabel:"Phone Number",
    phonePlaceholder:"Enter your phone number",
    addressLabel:"Delivery Address",
    addressPlaceholder:"Enter your address",
    placeOrder:"Place Order",
    demoNotice:"Demo only. No real order or payment will be processed.",
    added:"Added to cart!",
    orderEmpty:"Your cart is empty. Please add products first.",
    orderSuccess:"Demo only: Your information was not sent or saved. No real order was placed."
  },

  bn: {
    home:"হোম",
    products:"পণ্যসমূহ",
    about:"আমাদের সম্পর্কে",
    contact:"যোগাযোগ",
    checkoutNav:"অর্ডার",
    welcome:"তাজা খাবার, সুন্দর জীবন!",
    subtitle:"আপনার প্রতিদিনের বাজার এখন আরও সহজ।",
    shop:"কেনাকাটা করুন",
    ourProducts:"আমাদের পণ্যসমূহ",
    aboutTitle:"FRESH MART সম্পর্কে",
    aboutText:"আমরা আপনার প্রতিদিনের বাজার করাকে সহজ ও সুবিধাজনক করি।",
    contactTitle:"যোগাযোগ করুন",
    contactText:"আমরা আপনাকে সাহায্য করতে প্রস্তুত!",
    cart:"কার্ট",
    cartTitle:"শপিং কার্ট",
    add:"কার্টে যোগ করুন",
    search:"পণ্য খুঁজুন...",
    empty:"আপনার কার্ট খালি",
    total:"মোট",
    goCheckout:"অর্ডার করতে যান",
    checkoutTitle:"অর্ডার ফর্ম",
    checkoutSubtitle:"আপনার অর্ডারের তথ্য পূরণ করুন",
    nameLabel:"আপনার নাম",
    namePlaceholder:"আপনার নাম লিখুন",
    phoneLabel:"ফোন নম্বর",
    phonePlaceholder:"আপনার ফোন নম্বর লিখুন",
    addressLabel:"ডেলিভারি ঠিকানা",
    addressPlaceholder:"আপনার ঠিকানা লিখুন",
    placeOrder:"অর্ডার করুন",
    demoNotice:"এটি শুধু ডেমো। কোনো বাস্তব অর্ডার বা পেমেন্ট হবে না।",
    added:"কার্টে যোগ হয়েছে!",
    orderEmpty:"আপনার কার্ট খালি। আগে পণ্য যোগ করুন।",
    orderSuccess:"এটি শুধু ডেমো। আপনার তথ্য পাঠানো বা সংরক্ষণ করা হয়নি। কোনো বাস্তব অর্ডার করা হয়নি।"
  },

  ja: {
    home:"ホーム",
    products:"商品",
    about:"私たちについて",
    contact:"お問い合わせ",
    checkoutNav:"注文",
    welcome:"新鮮な食材で、豊かな毎日を！",
    subtitle:"毎日のお買い物をもっと簡単に。",
    shop:"今すぐ買い物",
    ourProducts:"おすすめ商品",
    aboutTitle:"FRESH MARTについて",
    aboutText:"毎日のお買い物を簡単で便利にします。",
    contactTitle:"お問い合わせ",
    contactText:"お気軽にお問い合わせください！",
    cart:"カート",
    cartTitle:"ショッピングカート",
    add:"カートに追加",
    search:"商品を検索...",
    empty:"カートは空です",
    total:"合計",
    goCheckout:"注文画面へ",
    checkoutTitle:"注文フォーム",
    checkoutSubtitle:"注文情報を入力してください",
    nameLabel:"お名前",
    namePlaceholder:"お名前を入力",
    phoneLabel:"電話番号",
    phonePlaceholder:"電話番号を入力",
    addressLabel:"配送先住所",
    addressPlaceholder:"住所を入力",
    placeOrder:"注文する",
    demoNotice:"デモ専用です。実際の注文や支払いは行われません。",
    added:"カートに追加しました！",
    orderEmpty:"カートは空です。先に商品を追加してください。",
    orderSuccess:"デモ専用です。情報は送信・保存されていません。実際の注文は行われていません。"
  },

  ne: {
    home:"गृहपृष्ठ",
    products:"उत्पादनहरू",
    about:"हाम्रो बारेमा",
    contact:"सम्पर्क",
    checkoutNav:"चेकआउट",
    welcome:"ताजा खाना, स्वस्थ जीवन!",
    subtitle:"तपाईंको दैनिक किनमेल अब सजिलो।",
    shop:"किनमेल गर्नुहोस्",
    ourProducts:"हाम्रा उत्पादनहरू",
    aboutTitle:"FRESH MART को बारेमा",
    aboutText:"हामी तपाईंको दैनिक किनमेललाई सजिलो र सुविधाजनक बनाउँछौँ।",
    contactTitle:"हामीलाई सम्पर्क गर्नुहोस्",
    contactText:"हामी तपाईंलाई सहयोग गर्न खुसी छौँ!",
    cart:"कार्ट",
    cartTitle:"किनमेल कार्ट",
    add:"कार्टमा राख्नुहोस्",
    search:"उत्पादन खोज्नुहोस्...",
    empty:"कार्ट खाली छ",
    total:"जम्मा",
    goCheckout:"चेकआउटमा जानुहोस्",
    checkoutTitle:"अर्डर फारम",
    checkoutSubtitle:"आफ्नो अर्डरको जानकारी भर्नुहोस्",
    nameLabel:"तपाईंको नाम",
    namePlaceholder:"आफ्नो नाम लेख्नुहोस्",
    phoneLabel:"फोन नम्बर",
    phonePlaceholder:"आफ्नो फोन नम्बर लेख्नुहोस्",
    addressLabel:"डेलिभरी ठेगाना",
    addressPlaceholder:"आफ्नो ठेगाना लेख्नुहोस्",
    placeOrder:"अर्डर गर्नुहोस्",
    demoNotice:"यो डेमो मात्र हो। वास्तविक अर्डर वा भुक्तानी हुनेछैन।",
    added:"कार्टमा थपियो!",
    orderEmpty:"तपाईंको कार्ट खाली छ। पहिले सामान थप्नुहोस्।",
    orderSuccess:"यो डेमो मात्र हो। तपाईंको जानकारी पठाइएको वा सुरक्षित गरिएको छैन। वास्तविक अर्डर गरिएको छैन।"
  },

  si: {
    home:"මුල් පිටුව",
    products:"නිෂ්පාදන",
    about:"අප ගැන",
    contact:"අමතන්න",
    checkoutNav:"ගෙවීම",
    welcome:"නැවුම් ආහාර, සතුටුදායක ජීවිතයක්!",
    subtitle:"ඔබගේ දෛනික සාප්පු සවාරිය දැන් පහසුයි.",
    shop:"දැන් මිලදී ගන්න",
    ourProducts:"අපගේ නිෂ්පාදන",
    aboutTitle:"FRESH MART ගැන",
    aboutText:"ඔබගේ දෛනික සාප්පු සවාරිය පහසු කිරීමට අපි කැපවී සිටිමු.",
    contactTitle:"අප අමතන්න",
    contactText:"ඔබට උදව් කිරීමට අපි සතුටු වෙමු!",
    cart:"කරත්තය",
    cartTitle:"සාප්පු කරත්තය",
    add:"කරත්තයට එක් කරන්න",
    search:"නිෂ්පාදන සොයන්න...",
    empty:"කරත්තය හිස්ය",
    total:"මුළු එකතුව",
    goCheckout:"ඉදිරියට යන්න",
    checkoutTitle:"ඇණවුම් පෝරමය",
    checkoutSubtitle:"ඔබගේ ඇණවුම් තොරතුරු ඇතුළත් කරන්න",
    nameLabel:"ඔබගේ නම",
    namePlaceholder:"ඔබගේ නම ඇතුළත් කරන්න",
    phoneLabel:"දුරකථන අංකය",
    phonePlaceholder:"දුරකථන අංකය ඇතුළත් කරන්න",
    addressLabel:"බෙදාහැරීමේ ලිපිනය",
    addressPlaceholder:"ලිපිනය ඇතුළත් කරන්න",
    placeOrder:"ඇණවුම් කරන්න",
    demoNotice:"මෙය ආදර්ශයක් පමණි. සැබෑ ඇණවුමක් හෝ ගෙවීමක් සිදු නොවේ.",
    added:"කරත්තයට එක් කරන ලදී!",
    orderEmpty:"ඔබගේ කරත්තය හිස්ය. පළමුව භාණ්ඩ එක් කරන්න.",
    orderSuccess:"මෙය ආදර්ශයක් පමණි. ඔබගේ තොරතුරු යවා හෝ සුරැකී නැත. සැබෑ ඇණවුමක් සිදු කර නැත."
  },

  vi: {
    home:"Trang chủ",
    products:"Sản phẩm",
    about:"Giới thiệu",
    contact:"Liên hệ",
    checkoutNav:"Thanh toán",
    welcome:"Thực phẩm tươi ngon, cuộc sống khỏe mạnh!",
    subtitle:"Mua sắm hàng ngày dễ dàng hơn.",
    shop:"Mua ngay",
    ourProducts:"Sản phẩm của chúng tôi",
    aboutTitle:"Về FRESH MART",
    aboutText:"Chúng tôi giúp việc mua sắm hàng ngày trở nên đơn giản và tiện lợi.",
    contactTitle:"Liên hệ",
    contactText:"Chúng tôi luôn sẵn sàng hỗ trợ bạn!",
    cart:"Giỏ hàng",
    cartTitle:"Giỏ hàng mua sắm",
    add:"Thêm vào giỏ",
    search:"Tìm sản phẩm...",
    empty:"Giỏ hàng trống",
    total:"Tổng cộng",
    goCheckout:"Đến thanh toán",
    checkoutTitle:"Thông tin đặt hàng",
    checkoutSubtitle:"Vui lòng điền thông tin đặt hàng",
    nameLabel:"Tên của bạn",
    namePlaceholder:"Nhập tên của bạn",
    phoneLabel:"Số điện thoại",
    phonePlaceholder:"Nhập số điện thoại",
    addressLabel:"Địa chỉ giao hàng",
    addressPlaceholder:"Nhập địa chỉ",
    placeOrder:"Đặt hàng",
    demoNotice:"Đây chỉ là bản demo. Không có đơn hàng hoặc thanh toán thật.",
    added:"Đã thêm vào giỏ!",
    orderEmpty:"Giỏ hàng trống. Vui lòng thêm sản phẩm trước.",
    orderSuccess:"Đây chỉ là bản demo. Thông tin chưa được gửi hoặc lưu. Không có đơn hàng thật nào được tạo."
  }

};

// =====================================
// WEBSITE ELEMENTS
// =====================================

let currentLanguage =
  localStorage.getItem("freshMartLanguage") || "en";

if (!translations[currentLanguage]) {
  currentLanguage = "en";
}

let cart = [];

const grid = document.getElementById("productGrid");
const languageSelect = document.getElementById("languageSelect");
const searchInput = document.getElementById("productSearch");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const orderForm = document.getElementById("orderForm");
const orderMessage = document.getElementById("orderMessage");

// =====================================
// PRODUCT NAME
// =====================================

function productName(product) {
  return product[currentLanguage] || product.name;
}

// =====================================
// RENDER PRODUCTS
// =====================================

function renderProducts(list = products) {

  grid.innerHTML = "";

  list.forEach(product => {

    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("div");
    image.className = "product-icon";
    image.textContent = product.emoji;

    const name = document.createElement("h3");
    name.textContent = productName(product);

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `¥${product.price}`;

    const button = document.createElement("button");
    button.className = "add-cart";
    button.textContent = translations[currentLanguage].add;

    button.addEventListener("click", () => {
      addToCart(product.id);
    });

    card.append(image, name, price, button);
    grid.appendChild(card);

  });

}

// =====================================
// LANGUAGE CHANGE
// =====================================

function changeLanguage(language) {

  currentLanguage = translations[language] ? language : "en";

  const words = translations[currentLanguage];

  document.querySelectorAll("[data-i18n]").forEach(element => {

    const key = element.dataset.i18n;

    if (words[key] !== undefined) {
      element.textContent = words[key];
    }

  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

    const key = element.dataset.i18nPlaceholder;

    if (words[key] !== undefined) {
      element.placeholder = words[key];
    }

  });

  document.documentElement.lang = currentLanguage;

  languageSelect.value = currentLanguage;

  localStorage.setItem("freshMartLanguage", currentLanguage);

  renderProducts();
  renderCart();

}

// =====================================
// ADD TO CART
// =====================================

function addToCart(id) {

  const product = products.find(item => item.id === id);

  if (!product) return;

  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({...product, quantity:1});
  }

  renderCart();

}

// =====================================
// RENDER CART
// =====================================

function renderCart() {

  cartItems.innerHTML = "";

  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItems.textContent = translations[currentLanguage].empty;
  }

  cart.forEach(item => {

    total += item.price * item.quantity;
    count += item.quantity;

    const row = document.createElement("div");
    row.className = "cart-item";

    const info = document.createElement("span");

    info.textContent =
      `${item.emoji} ${productName(item)} × ${item.quantity} — ¥${item.price * item.quantity}`;

    const remove = document.createElement("button");

    remove.textContent = "−";
    remove.setAttribute("aria-label", "Remove one");

    remove.addEventListener("click", () => {

      item.quantity--;

      if (item.quantity <= 0) {
        cart = cart.filter(p => p.id !== item.id);
      }

      renderCart();

    });

    row.append(info, remove);
    cartItems.appendChild(row);

  });

  cartCount.textContent = count;
  cartTotal.textContent = total;

}

// =====================================
// PRODUCT SEARCH
// =====================================

searchInput.addEventListener("input", event => {

  const query = event.target.value.toLowerCase();

  const filtered = products.filter(product => {

    const names = [
      product.name,
      product.bn,
      product.ja,
      product.ne,
      product.si,
      product.vi
    ];

    return names.some(name =>
      name.toLowerCase().includes(query)
    );

  });

  renderProducts(filtered);

});

// =====================================
// LANGUAGE SELECTOR
// =====================================

languageSelect.addEventListener("change", event => {
  changeLanguage(event.target.value);
});

// =====================================
// CART OPEN / CLOSE
// =====================================

document.getElementById("cartButton").addEventListener("click", () => {

  cartPanel.hidden = !cartPanel.hidden;

});

document.getElementById("closeCart").addEventListener("click", () => {

  cartPanel.hidden = true;

});

// =====================================
// GO TO CHECKOUT
// =====================================

document.getElementById("goCheckout").addEventListener("click", () => {

  cartPanel.hidden = true;

  document.getElementById("checkout").scrollIntoView({
    behavior: "smooth"
  });

});

// =====================================
// CHECKOUT FORM - DEMO ONLY
// =====================================

orderForm.addEventListener("submit", event => {

  event.preventDefault();

  if (cart.length === 0) {

    orderMessage.textContent =
      translations[currentLanguage].orderEmpty;

    return;

  }

  // This is only a frontend demonstration.
  // No personal information or order is sent or saved.

  orderMessage.textContent =
    translations[currentLanguage].orderSuccess;

});

// =====================================
// WEBSITE START
// =====================================

changeLanguage(currentLanguage);

renderProducts();
renderCart();

console.log("FRESH MART Website is ready!");

/* ===== PROFESSIONAL HERO UPDATE ===== */

.hero {
  min-height: 470px;
  padding: 85px 8%;
  background:
    radial-gradient(circle at 85% 20%, rgba(255,255,255,.15), transparent 25%),
    linear-gradient(120deg, #073b28, #13834d 70%, #56ae70);
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 700px;
}

.hero-label {
  display: inline-block;
  margin-bottom: 20px;
  padding: 8px 15px;
  border: 1px solid rgba(255,255,255,.3);
  border-radius: 30px;
  color: white;
  font-size: 13px;
  font-weight: bold;
  letter-spacing: 1px;
}

.hero-buttons {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;
}

.hero-secondary {
  color: white;
  font-weight: bold;
}

.hero-benefits {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 35px;
  color: #e4f6e9;
  font-size: 13px;
}

/* ===== CATEGORY SECTION ===== */

.categories {
  padding: 65px 7%;
  text-align: center;
  background: white;
}

.categories h2 {
  color: #083b28;
  font-size: 30px;
  font-weight: 800;
}

.category-subtitle {
  margin: 8px 0 30px;
  color: #6b7c70;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 18px;
}

.category-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 155px;
  padding: 20px 10px;
  border: 1px solid #e3ebe5;
  border-radius: 15px;
  background: #f7faf7;
  color: #11613b;
  transition: .25s;
}

.category-card span {
  font-size: 42px;
}

.category-card h3 {
  font-size: 14px;
}

.category-card:hover {
  transform: translateY(-5px);
  border-color: #198754;
  background: #eaf7ef;
  box-shadow: 0 8px 25px rgba(20,70,40,.08);
}

@media (max-width: 900px) {
  .category-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 500px) {
  .hero {
    padding: 65px 6%;
  }

  .hero-benefits {
    gap: 10px;
    flex-direction: column;
  }

  .category-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .categories {
    padding: 45px 5%;
  }
}

