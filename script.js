
// =====================================
// FRESH MART - PRODUCTS
// =====================================


const products = [
  {id:1, emoji:"🍎", name:"Apple", bn:"আপেল", ja:"りんご", ne:"स्याउ", si:"ඇපල්", vi:"Táo", price:300},
  {id:2, emoji:"🍌", name:"Banana", bn:"কলা", ja:"バナナ", ne:"केरा", si:"කෙසෙල්", vi:"Chuối", price:150},
  {id:3, emoji:"🥕", name:"Carrot", bn:"গাজর", ja:"にんじん", ne:"गाजर", si:"කැරට්", vi:"Cà rốt", price:120},
  {id:4, emoji:"🥬", name:"Cabbage", bn:"বাঁধাকপি", ja:"キャベツ", ne:"बन्दा", si:"ගෝවා", vi:"Bắp cải", price:180},
  {id:5, emoji:"🥛", name:"Milk", bn:"দুধ", ja:"牛乳", ne:"दूध", si:"කිරි", vi:"Sữa", price:200},
  {id:6, emoji:"🍚", name:"Rice", bn:"চাল", ja:"お米", ne:"चामल", si:"සහල්", vi:"Gạo", price:500},
  {id:7, emoji:"🥚", name:"Eggs", bn:"ডিম", ja:"卵", ne:"अण्डा", si:"බිත්තර", vi:"Trứng", price:250},
  {id:8, emoji:"🥔", name:"Potato", bn:"আলু", ja:"じゃगिया", ne:"आलु", si:"අර්තාපල්", vi:"Khoai tây", price:100}
];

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

