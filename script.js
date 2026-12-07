
const products = [
  {id:1, emoji:"🍎", name:"Apple", bn:"আপেল", ja:"りんご", ne:"स्याउ", si:"ඇපල්", vi:"Táo", price:300},
  {id:2, emoji:"🍌", name:"Banana", bn:"কলা", ja:"バナナ", ne:"केरा", si:"කෙසෙල්", vi:"Chuối", price:150},
  {id:3, emoji:"🥕", name:"Carrot", bn:"গাজর", ja:"にんじん", ne:"गाजर", si:"කැරට්", vi:"Cà rốt", price:120},
  {id:4, emoji:"🥬", name:"Cabbage", bn:"বাঁধাকপি", ja:"キャベツ", ne:"बन्दा", si:"ගෝවා", vi:"Bắp cải", price:180},
  {id:5, emoji:"🥛", name:"Milk", bn:"দুধ", ja:"牛乳", ne:"दूध", si:"කිරි", vi:"Sữa", price:200},
  {id:6, emoji:"🍚", name:"Rice", bn:"চাল", ja:"お米", ne:"चामल", si:"සහල්", vi:"Gạo", price:500},
  {id:7, emoji:"🥚", name:"Eggs", bn:"ডিম", ja:"卵", ne:"अण्डा", si:"බිත්තර", vi:"Trứng", price:250},
  {id:8, emoji:"🥔", name:"Potato", bn:"আলু", ja:"じゃがいも", ne:"आलु", si:"අර්තාපල්", vi:"Khoai tây", price:100}
];

const translations = {
  en: {
    home:"Home", products:"Products", about:"About", contact:"Contact",
    welcome:"Fresh Food, Fresh Life!",
    subtitle:"Your daily grocery shopping made easy.",
    shop:"Shop Now", ourProducts:"Our Products",
    aboutTitle:"About FRESH MART",
    aboutText:"We make your everyday grocery shopping simple and convenient.",
    contactTitle:"Contact Us",
    contactText:"We are happy to help you!",
    add:"Add to Cart", search:"Search products...",
    added:"Added to cart", empty:"Your cart is empty"
  },
  bn: {
    home:"হোম", products:"পণ্য", about:"আমাদের সম্পর্কে", contact:"যোগাযোগ",
    welcome:"তাজা খাবার, সুন্দর জীবন!",
    subtitle:"আপনার প্রতিদিনের বাজার এখন আরও সহজ।",
    shop:"কেনাকাটা করুন", ourProducts:"আমাদের পণ্য",
    aboutTitle:"FRESH MART সম্পর্কে",
    aboutText:"আমরা আপনার প্রতিদিনের বাজার সহজ ও সুবিধাজনক করি।",
    contactTitle:"যোগাযোগ করুন",
    contactText:"আমরা আপনাকে সাহায্য করতে প্রস্তুত!",
    add:"কার্টে যোগ করুন", search:"পণ্য খুঁজুন...",
    added:"কার্টে যোগ হয়েছে", empty:"আপনার কার্ট খালি"
  },
  ja: {
    home:"ホーム", products:"商品", about:"私たちについて", contact:"お問い合わせ",
    welcome:"新鮮な食材で、豊かな毎日を！",
    subtitle:"毎日のお買い物をもっと簡単に。",
    shop:"今すぐ買い物", ourProducts:"おすすめ商品",
    aboutTitle:"FRESH MARTについて",
    aboutText:"毎日のお買い物を簡単で便利にします。",
    contactTitle:"お問い合わせ",
    contactText:"お気軽にお問い合わせください！",
    add:"カートに追加", search:"商品を検索...",
    added:"カートに追加しました", empty:"カートは空です"
  },
  ne: {
    home:"गृहपृष्ठ", products:"उत्पादन", about:"हाम्रो बारेमा", contact:"सम्पर्क",
    welcome:"ताजा खाना, स्वस्थ जीवन!",
    subtitle:"तपाईंको दैनिक किनमेल अब सजिलो।",
    shop:"किनमेल गर्नुहोस्", ourProducts:"हाम्रा उत्पादनहरू",
    aboutTitle:"FRESH MART को बारेमा",
    aboutText:"हामी तपाईंको किनमेललाई सजिलो बनाउँछौँ।",
    contactTitle:"सम्पर्क गर्नुहोस्",
    contactText:"हामी तपाईंलाई सहयोग गर्न खुसी छौँ!",
    add:"कार्टमा राख्नुहोस्", search:"उत्पादन खोज्नुहोस्...",
    added:"कार्टमा थपियो", empty:"कार्ट खाली छ"
  },
  si: {
    home:"මුල් පිටුව", products:"නිෂ්පාදන", about:"අප ගැන", contact:"අමතන්න",
    welcome:"නැවුම් ආහාර, සතුටුදායක ජීවිතයක්!",
    subtitle:"ඔබගේ දෛනික සාප්පු සවාරිය පහසුයි.",
    shop:"දැන් මිලදී ගන්න", ourProducts:"අපගේ නිෂ්පාදන",
    aboutTitle:"FRESH MART ගැන",
    aboutText:"ඔබගේ සාප්පු සවාරිය පහසු කිරීමට අපි කැපවී සිටිමු.",
    contactTitle:"අප අමතන්න",
    contactText:"ඔබට උදව් කිරීමට අපි සතුටු වෙමු!",
    add:"කරත්තයට එක් කරන්න", search:"නිෂ්පාදන සොයන්න...",
    added:"කරත්තයට එක් කරන ලදී", empty:"කරත්තය හිස්ය"
  },
  vi: {
    home:"Trang chủ", products:"Sản phẩm", about:"Giới thiệu", contact:"Liên hệ",
    welcome:"Thực phẩm tươi ngon, cuộc sống khỏe mạnh!",
    subtitle:"Mua sắm hàng ngày dễ dàng hơn.",
    shop:"Mua ngay", ourProducts:"Sản phẩm của chúng tôi",
    aboutTitle:"Về FRESH MART",
    aboutText:"Chúng tôi giúp việc mua sắm trở nên đơn giản và tiện lợi.",
    contactTitle:"Liên hệ",
    contactText:"Chúng tôi luôn sẵn sàng hỗ trợ bạn!",
    add:"Thêm vào giỏ", search:"Tìm sản phẩm...",
    added:"Đã thêm vào giỏ", empty:"Giỏ hàng trống"
  }
};

let currentLanguage = localStorage.getItem("freshMartLanguage") || "en";
let cart = [];

const grid = document.getElementById("productGrid");
const languageSelect = document.getElementById("languageSelect");
const searchInput = document.getElementById("productSearch");
const cartCount = document.getElementById("cartCount");
const cartPanel = document.getElementById("cartPanel");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

function productName(product) {
  return product[currentLanguage] || product.name;
}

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
    button.addEventListener("click", () => addToCart(product.id));

    card.append(image, name, price, button);
    grid.appendChild(card);
  });
}

function changeLanguage(language) {
  currentLanguage = translations[language] ? language : "en";

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    const value = translations[currentLanguage][key];
    if (value) element.textContent = value;
  });

  document.documentElement.lang = currentLanguage;
  languageSelect.value = currentLanguage;
  searchInput.placeholder = translations[currentLanguage].search;

  localStorage.setItem("freshMartLanguage", currentLanguage);

  renderProducts();
  renderCart();
}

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

languageSelect.addEventListener("change", event => {
  changeLanguage(event.target.value);
});

searchInput.addEventListener("input", event => {
  const query = event.target.value.toLowerCase();

  const filtered = products.filter(product =>
    [product.name, product.bn, product.ja, product.ne, product.si, product.vi]
      .some(name => name.toLowerCase().includes(query))
  );

  renderProducts(filtered);
});

document.getElementById("cartButton").addEventListener("click", () => {
  cartPanel.hidden = !cartPanel.hidden;
});

document.getElementById("closeCart").addEventListener("click", () => {
  cartPanel.hidden = true;
});

changeLanguage(currentLanguage);
