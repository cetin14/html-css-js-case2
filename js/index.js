// 1. Veri Yapısını Oluşturmak (Array of Objects)
const heroSlides = [
  {
    id: 1,
    title: "Lessons and insights",
    titleHighlight: "from 8 years",
    description: "Where to grow your business as a photographer: site or social media?a",
    buttonText: "Register",
    imageSrc: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/master-ball.png",
    layout: "pic-right" 
  },
  {
    id: 2,
    title: "Lessons and insights",
    titleHighlight: "from 8 years",
    description: "Where to grow your business as a photographer: site or social media?b",
    buttonText: "Register",
    imageSrc: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/ultra-ball.png",
    layout: "pic-left" 
  },
  {
    id: 3,
    title: "Lessons and insights",
    titleHighlight: "from 8 years",
    description: "Where to grow your business as a photographer: site or social media?c",
    buttonText: "Register",
    imageSrc: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/great-ball.png",
    layout: "pic-none" 
  }
];

// 2. DOM (Belge Nesne Modeli) Seçimi
// HTML'de ID'sini verdiğimiz boş wrapper'ı yakalıyoruz.
const sliderWrapper = document.getElementById('hero-slider-wrapper');

// 3. Verileri Döngüye Sokup HTML Üretmek
heroSlides.forEach((slide) => {
  // Her bir obje için bir HTML şablonu (Template Literal) oluşturuyoruz.
  let slideHTML = "" ;
  
  if (slide.layout === "pic-right") {
    slideHTML =   `
    <div class="swiper-slide">
      <div class="container hero-content-wrapper">
        <div class="hero-text">
        <h1>${slide.title} <br> <span>${slide.titleHighlight}</span></h1>
        <p>${slide.description}</p>
        <button class="btn-primary">${slide.buttonText}</button>
        </div>
        <div class="hero-image">
          <img src="${slide.imageSrc}" alt="Hero Image ${slide.id}">
        </div>
      </div>
    </div>
  `;
  }

  else if (slide.layout === "pic-left") {
    slideHTML =   `
    <div class="swiper-slide">
      <div class="container hero-content-wrapper">
        <div class="hero-text">
        <div class="hero-image">
          <img src="${slide.imageSrc}" alt="Hero Image ${slide.id}">
        </div>
        <h1>${slide.title} <br> <span>${slide.titleHighlight}</span></h1>
        <p>${slide.description}</p>
        <button class="btn-primary">${slide.buttonText}</button>
        </div>
      </div>
    </div>
  `;
  }

  else if (slide.layout === "pic-none") {
    slideHTML = `
      <div class="swiper-slide">
      <div class="container hero-content-wrapper">
        <div class="hero-text">
        <h1>${slide.title} <br> <span>${slide.titleHighlight}</span></h1>
        <p>${slide.description}</p>
        <button class="btn-primary">${slide.buttonText}</button>
        </div>
      </div>
    </div>
    `;
  }

  
  
  // Ürettiğimiz HTML'i wrapper'ın içine ekliyoruz.
  sliderWrapper.innerHTML += slideHTML;
});

// ==========================================
// MÜŞTERİ LOGOLARI BÖLÜMÜ (Our Clients)
// ==========================================

// 1. Logo verilerini dizi içinde tutuyoruz
const clientLogos = [
  { id: 1, logoUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png" },
  { id: 2, logoUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/great-ball.png" },
  { id: 3, logoUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/ultra-ball.png" },
  { id: 4, logoUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/master-ball.png" },
  { id: 5, logoUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/safari-ball.png" },
  { id: 6, logoUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/net-ball.png" },
  { id: 7, logoUrl: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/beast-ball.png" }
];

const clientsWrapper = document.getElementById('clients-wrapper');

// Diziyi dönerek logoları HTML'e ekliyoruz
clientLogos.forEach(logo => {
  clientsWrapper.innerHTML += `
    <div class="client-logo-box">
      <img src="${logo.logoUrl}" alt="Client Logo ${logo.id}">
    </div>
  `;
});


// ==========================================
// TOPLULUK KARTLARI BÖLÜMÜ (Features)
// ==========================================

// 2. 3 adet kartın bilgisini nesneler (object) halinde dizide tutuyoruz
const communityFeatures = [
  {
    id: 1,
    title: "Membership Organisations",
    description: "Our membership management software provides full automation of membership renewals and payments.",
    // Basit bir insan/üye ikonu simgesi 
    iconSvg: `
    <svg
    
    width="48" 
    height="48" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="#28CB8B" 
    stroke-width="2">

    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>

    </svg>`
  },
  {
    id: 2,
    title: "National Associations",
    description: "Our membership management software provides full automation of membership renewals and payments.",
    // Bina/Organizasyon ikonu simgesi
    iconSvg: `
    <svg 
    
    width="48" 
    height="48" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="#28CB8B" 
    stroke-width="2">

    <rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect>
    <line x1="9" y1="22" x2="9" y2="16"></line>
    <line x1="15" y1="22" x2="15" y2="16"></line>
    <line x1="9" y1="16" x2="15" y2="16"></line>
    
    </svg>`
  },
  {
    id: 3,
    title: "Clubs And Groups",
    description: "Our membership management software provides full automation of membership renewals and payments.",
    // El sıkışma/Topluluk ikonu simgesi
    iconSvg: `
    <svg 
    
    width="48" 
    height="48" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="#28CB8B" 
    stroke-width="2">
    
    <path d="M17 11h1a3 3 0 0 1 0 6h-1"></path>
    <path d="M9 12v5a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2v-5"></path>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    
    </svg>`
  }
];

const featuresWrapper = document.getElementById('features-wrapper');

// Döngüyle kartları DOM'a basıyoruz
communityFeatures.forEach(feature => {
  featuresWrapper.innerHTML += `
    <div class="feature-card">
      <div class="feature-icon-container">
        ${feature.iconSvg}
      </div>
      <h3>${feature.title}</h3>
      <p>${feature.description}</p>
    </div>
  `;
});

// ==========================================
// DETAY BÖLÜMÜ (Pixelgrade Tanıtımı)
// ==========================================

// 1. Bölümün içerik verilerini bir JavaScript objesinde tutuyoruz
const pixelgradeData = {
  title: "The unseen of spending three years at Pixelgrade",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet justo ipsum. Sed accumsan quam vitae est varius fringilla. Pellentesque placerat vestibulum lorem sed porta. Nullam mattis tristique iaculis. Nullam sollicitudin arcu id lorem sodales, id malesuada quam tempor. Vivamus pellentesque erat sem, sed maximus nisl sodales vel.",
  buttonText: "Learn More",
  // Tasarımdaki karakter/bilgisayar görselini simgelemesi için geçici bir görsel adresi
  imageSrc: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/substitute-doll.png" 
};

// 2. HTML'deki taşıyıcı elemanı (wrapper) ID ile yakalıyoruz
const pixelgradeWrapper = document.getElementById('pixelgrade-wrapper');

// 3. Objedeki verileri kullanarak HTML şablonumuzu oluşturuyoruz ve içeriğe enjekte ediyoruz
pixelgradeWrapper.innerHTML = `
  <div class="details-image">
    <img src="${pixelgradeData.imageSrc}" alt="Pixelgrade Illustration">
  </div>
  <div class="details-text">
    <h2>${pixelgradeData.title}</h2>
    <p>${pixelgradeData.description}</p>
    <button class="btn-primary">${pixelgradeData.buttonText}</button>
  </div>
`;

// ==========================================
// İSTATİSTİKLER BÖLÜMÜ VE SAYAÇ ANİMASYONU
// ==========================================

// 1. Veri Dizisini Oluşturuyoruz
const statisticsData = [
  {
    id: 1,
    count: 2245341,
    label: "Members",
    iconSvg: `
    <svg 
    
    width="32" 
    height="32" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="#4CAF50" 
    stroke-width="2">
    
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
    
    </svg>`
  },
  {
    id: 2,
    count: 46328,
    label: "Clubs",
    iconSvg: `
    <svg 
    
    width="32" 
    height="32" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="#4CAF50" 
    stroke-width="2">
    
    <path d="M17 11h1a3 3 0 0 1 0 6h-1"></path>
    <path d="M9 12v5a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2v-5"></path>
    <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    
    </svg>`
  },
  {
    id: 3,
    count: 828867,
    label: "Event Bookings",
    iconSvg: `
    <svg 
    
    width="32" 
    height="32" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="#4CAF50" 
    stroke-width="2">
    
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
    
    </svg>`
  },
  {
    id: 4,
    count: 1926436,
    label: "Payments",
    iconSvg: `
    <svg 
    
    width="32" 
    height="32" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="#4CAF50" 
    stroke-width="2">
    
    <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
    <line x1="1" y1="10" x2="23" y2="10"></line>
    
    </svg>`
  }
];

// 2. HTML'deki taşıyıcıyı seç ve verileri DOM'a bas
const statsWrapper = document.getElementById('stats-wrapper');

statisticsData.forEach(stat => {
  statsWrapper.innerHTML += `
    <div class="stat-item">
      <div class="stat-icon">${stat.iconSvg}</div>
      <div class="stat-info">
        <!-- Başlangıç noktası 0, ulaşılacak hedef data-target içinde -->
        <h3 class="stat-number" data-target="${stat.count}">0</h3>
        <p>${stat.label}</p>
      </div>
    </div>
  `;
});

// 3. Animasyonu Başlatan Fonksiyon
function startCounters() {
  // DOM'a az önce eklediğimiz tüm h3 elemanlarını buluyoruz (Array benzeri bir NodeList döner)
  const counters = document.querySelectorAll('.stat-number');
  const duration = 2000; // 5000 milisaniye = 5 saniye

  counters.forEach(counter => {
    // String olan data-target değerini matematiksel işleme sokmak için '+' işaretiyle Number'a çeviriyoruz
    const target = +counter.getAttribute('data-target'); 
    
    // Tarayıcının o anki iç saati (animasyonun başladığı an)
    const startTime = performance.now(); 

    // Her karede (frame) çalışacak döngü fonksiyonumuz
    function updateCounter(currentTime) {
      // Ne kadar süre geçti?
      const elapsedTime = currentTime - startTime;
      
      // Sürecin yüzde kaçındayız? (0 ile 1 arasında bir değer üretir. 5 saniye dolunca 1 olur)
      const progress = Math.min(elapsedTime / duration, 1); 

      // Hedef sayı ile ilerleme yüzdesini çarp (örn: %50'deysek hedefin yarısı)
      const currentCount = Math.floor(progress * target);

      // DOM'daki sayıyı güncelle ve virgüllü formatta (örn: 2,245,341) yazdır
      counter.innerText = currentCount.toLocaleString('en-US');

      // Eğer 5 saniye (1.0) henüz dolmadıysa bir sonraki tarayıcı karesinde (frame) tekrar çalıştır
      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      } else {
        // Tamamlandığında hedefin tam sayısını ekrana basarak bitir
        counter.innerText = target.toLocaleString('en-US');
      }
    }

    // Animasyonu tetikle
    requestAnimationFrame(updateCounter);
  });
}

// 4. Bölümün Ekranda Görünmesini İzleme (Intersection Observer)
const statsSection = document.getElementById('stats-section');

// Kullanıcı ekranda o alanı görünce tetiklenecek kural
const observer = new IntersectionObserver((entries, observerInstance) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      startCounters(); // Sayacı başlat
      observerInstance.disconnect(); // Animasyon bir kere çalışsın diye izlemeyi bırak
    }
  });
}, { threshold: 0.5 }); // Bölümün en az %50'si ekrana girince çalıştır

// İzleyiciyi stats bölümüne bağla
observer.observe(statsSection);

// ==========================================
// İKİNCİ DETAY BÖLÜMÜ (Footer Design)
// ==========================================

const footerDesignData = {
  title: "How to design your site footer like we did",
  description: "Donec a eros justo. Fusce egestas tristique ultrices. Nam tempor, augue nec tincidunt molestie, massa nunc varius arcu, at scelerisque elit erat a magna. Donec quis erat at libero ultrices mollis. In hac habitasse platea dictumst. Vivamus vehicula leo dui, at porta nisi facilisis finibus. In euismod augue vitae nisi ultricies, non aliquet urna tincidunt. Integer in nisi eget nulla commodo faucibus efficitur quis massa. Praesent felis est, finibus et nisi ac, hendrerit venenatis libero. Donec consectetur faucibus ipsum id gravida.",
  buttonText: "Learn More",
  // Telefon/Login görseli için geçici bir ikon
  imageSrc: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/rotom-catalog.png" 
};

const footerDesignWrapper = document.getElementById('footer-design-wrapper');

// Tasarım aynı olduğu için Pixelgrade bölümündeki HTML şablonunun aynısını kullanıyoruz
footerDesignWrapper.innerHTML = `
  <div class="details-image">
    <img src="${footerDesignData.imageSrc}" alt="Mobile App Illustration">
  </div>
  <div class="details-text">
    <h2>${footerDesignData.title}</h2>
    <p>${footerDesignData.description}</p>
    <button class="btn-primary">${footerDesignData.buttonText}</button>
  </div>
`;

// ==========================================
// MÜŞTERİ YORUMU BÖLÜMÜ (Testimonial)
// ==========================================

const testimonialData = {
  quote: "Maecenas dignissim justo eget nulla rutrum molestie. Maecenas lobortis sem dui, vel rutrum risus tincidunt ullamcorper. Proin eu enim metus. Vivamus sed libero ornare, tristique quam in, gravida enim. Nullam ut molestie arcu, at hendrerit elit. Morbi laoreet elit at ligula molestie, nec molestie mi blandit. Suspendisse cursus tellus sed augue ultrices, quis tristique nulla sodales. Suspendisse eget lorem eu turpis vestibulum pretium. Suspendisse potenti. Quisque malesuada enim sapien, vitae placerat ante feugiat eget. Quisque vulputate odio neque, eget efficitur libero condimentum id. Curabitur id nibh id sem dignissim finibus ac sit amet magna.",
  author: "Tim Smith",
  role: "British Dragon Boat Racing Association",
  // Sol taraftaki büyük Tesla logolu görsel için örnek link
  mainImage: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Tesla_logo.png/400px-Tesla_logo.png"
};

const testimonialWrapper = document.getElementById('testimonial-wrapper');

// Daha önceki 'clientLogos' dizisini kullanarak
// müşteri yorumunun altındaki küçük logoların HTML'ini string olarak hazırlıyoruz.
let partnerLogosHTML = '';
clientLogos.forEach(logo => {
  partnerLogosHTML += `<img src="${logo.logoUrl}" alt="Partner Logo" class="testimonial-partner-logo">`;
});

// Hazırladığımız HTML şablonunu DOM'a basıyoruz
testimonialWrapper.innerHTML = `
  <div class="testimonial-image">
    <img src="${testimonialData.mainImage}" alt="Tesla Logo">
  </div>
  <div class="testimonial-content">
    <p class="quote-text">${testimonialData.quote}</p>
    <h4 class="quote-author">${testimonialData.author}</h4>
    <p class="quote-role">${testimonialData.role}</p>
    
    <div class="testimonial-footer">
      <div class="partner-logos">
        ${partnerLogosHTML}
      </div>
      <a href="#" class="meet-all-link">Meet all customers <span>&rarr;</span></a>
    </div>
  </div>
`;

// ==========================================
// BLOG BÖLÜMÜ (Caring is the new marketing)
// ==========================================

const blogPosts = [
  {
    id: 1,
    title: "Creating Streamlined Safeguarding Processes with OneRen",
    linkText: "Readmore",
    imageSrc: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/potion.png"
  },
  {
    id: 2,
    title: "What are your safeguarding responsibilities and how can you manage them?",
    linkText: "Readmore",
    imageSrc: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/super-potion.png"
  },
  {
    id: 3,
    title: "Revamping the Membership Model with Triathlon Australia",
    linkText: "Readmore",
    imageSrc: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/hyper-potion.png"
  }
];

const blogWrapper = document.getElementById('blog-wrapper');

blogPosts.forEach(post => {
  blogWrapper.innerHTML += `
    <div class="blog-card">
      <img src="${post.imageSrc}" alt="Blog Image ${post.id}" class="blog-image">
      <div class="blog-content">
        <h3>${post.title}</h3>
        <a href="#" class="readmore-link">${post.linkText} <span>&rarr;</span></a>
      </div>
    </div>
  `;
});

// ==========================================
// MOBİL MENÜ (HAMBURGER) İŞLEMLERİ
// ==========================================

// 1. İlgili HTML elementlerini DOM üzerinden seçiyoruz
const hamburgerBtn = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

// 2. Hamburger ikonuna 'click' (tıklama) olayı (event) ekliyoruz
hamburgerBtn.addEventListener('click', () => {
  // toggle() metodu: Eğer elementte 'active' sınıfı yoksa ekler, varsa siler.
  // Bu sayede CSS'teki '.nav-links.active { display: flex; }' kuralı tetiklenir.
  navLinks.classList.toggle('active');
});

// ==========================================
// SWIPER.JS BAŞLATMA KISMI
// ==========================================

// İçerikler Eklendikten Sonra Swiper.js'i Başlatmak
const swiper = new Swiper(".mySwiper", {
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  autoplay: {
    delay: 5000,
  },
  loop: true,
});