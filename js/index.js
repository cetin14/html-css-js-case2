// 1. Veri Yapısını Oluşturmak (Array of Objects)
const heroSlides = [
  {
    id: 1,
    title: "Lessons and insights",
    titleHighlight: "from 8 years",
    description: "Where to grow your business as a photographer: site or social media?a",
    buttonText: "Register",
    // Not: Şimdilik örnek bir görsel linki koyuyoruz, kendi projende yerel resim yollarını (örn: 'img/hero-1.png') verebilirsin.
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

// 4. İçerikler Eklendikten Sonra Swiper.js'i Başlatmak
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