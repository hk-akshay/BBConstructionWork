const I18N = {
  en: {
    navHome: "Home",
    navAbout: "About Us",
    navServices: "Services",
    navProjects: "Projects",
    navGallery: "Gallery",
    navContact: "Contact Us",
    quote: "Get a Quote",
    heroEyebrow: "Mandideep • Bhopal • Nearby Areas",
    heroTitle: "Building Dreams. Creating Trust.",
    heroLead: "Your trusted partner for homes, commercial buildings, RCC work, and renovation in Mandideep and Bhopal.",
    heroHi: "आपके सपनों का घर, हमारी जिम्मेदारी। गुणवत्ता, मजबूती और विश्वास के साथ निर्माण।",
    callNow: "Call Now",
    whatsapp: "WhatsApp Us",
    aboutKicker: "About BB Construction Work",
    aboutTitle: "A local construction partner you can rely on.",
    aboutCopy: "BB Construction Work builds residential and commercial spaces with a focus on quality, strength, and honest timelines. From the first drawing to the final finish, we stay close to the site and to the client.",
    servicesKicker: "Our Services",
    servicesTitle: "Construction work, done with care.",
    projectsKicker: "Our Projects",
    projectsTitle: "Homes and buildings shaped on site.",
    reviewsKicker: "Client Reviews",
    reviewsTitle: "Trust built with every handover.",
    contactKicker: "Contact Us",
    contactTitle: "Tell us about your project.",
    send: "Send on WhatsApp",
    footerBlurb: "Residential and commercial construction in Mandideep, Bhopal, and nearby areas.",
    rights: "All rights reserved."
  },
  hi: {
    navHome: "मुख्य पृष्ठ",
    navAbout: "हमारे बारे में",
    navServices: "हमारी सेवाएँ",
    navProjects: "हमारे निर्माण कार्य",
    navGallery: "गैलरी",
    navContact: "संपर्क करें",
    quote: "कोटेशन लें",
    heroEyebrow: "मंडीदीप • भोपाल • आसपास के क्षेत्र",
    heroTitle: "सपने बनाएँ। भरोसा बनाएँ।",
    heroLead: "मंडीदीप और भोपाल में मकान, कमर्शियल बिल्डिंग, आरसीसी और नवीनीकरण के लिए आपका भरोसेमंद साथी।",
    heroHi: "आपके सपनों का घर, हमारी जिम्मेदारी। गुणवत्ता, मजबूती और विश्वास के साथ निर्माण।",
    callNow: "अभी कॉल करें",
    whatsapp: "व्हाट्सऐप करें",
    aboutKicker: "बीबी कंस्ट्रक्शन वर्क के बारे में",
    aboutTitle: "एक स्थानीय निर्माण साथी, जिस पर भरोसा किया जा सके।",
    aboutCopy: "बीबी कंस्ट्रक्शन वर्क गुणवत्ता, मजबूती और ईमानदार समयसीमा के साथ आवासीय और कमर्शियल निर्माण करता है। पहली ड्राइंग से अंतिम फिनिश तक हम साइट और ग्राहक दोनों के करीब रहते हैं।",
    servicesKicker: "हमारी सेवाएँ",
    servicesTitle: "निर्माण कार्य, पूरी सावधानी के साथ।",
    projectsKicker: "हमारे प्रोजेक्ट",
    projectsTitle: "साइट पर बने मकान और बिल्डिंग।",
    reviewsKicker: "ग्राहक समीक्षा",
    reviewsTitle: "हर हैंडओवर के साथ बढ़ा भरोसा।",
    contactKicker: "संपर्क करें",
    contactTitle: "अपने प्रोजेक्ट के बारे में बताएँ।",
    send: "व्हाट्सऐप पर भेजें",
    footerBlurb: "मंडीदीप, भोपाल और आसपास के क्षेत्रों में आवासीय और कमर्शियल निर्माण।",
    rights: "सर्वाधिकार सुरक्षित।"
  }
};

const cfg = window.BB_CONFIG;

function currentLang() {
  return localStorage.getItem("bb-lang") || "en";
}

function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang === "hi" ? "hi" : "en";
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll(".lang-toggle button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  localStorage.setItem("bb-lang", lang);
}

function fillContact() {
  document.querySelectorAll("[data-phone]").forEach((el) => {
    if (!el.classList.contains("btn")) el.textContent = cfg.phoneDisplay;
    if (el.tagName === "A") el.href = `tel:${cfg.phone}`;
  });
  document.querySelectorAll("[data-email]").forEach((el) => {
    el.textContent = cfg.email;
    if (el.tagName === "A") el.href = `mailto:${cfg.email}`;
  });
  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    el.href = `https://wa.me/${cfg.whatsapp}`;
  });
  document.querySelectorAll("[data-address]").forEach((el) => {
    el.textContent = cfg.address;
  });
}

function setupNav() {
  const btn = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav");
  if (!btn || !nav) return;
  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.16 }
  );
  items.forEach((item) => io.observe(item));
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filters button");
  const cards = document.querySelectorAll("[data-category]");
  if (!buttons.length) return;
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        card.style.display = filter === "all" || card.dataset.category === filter ? "" : "none";
      });
    });
  });
}

function setupLightbox() {
  const box = document.querySelector(".lightbox");
  if (!box) return;
  const img = box.querySelector("img");
  document.querySelectorAll(".gallery-item").forEach((item) => {
    const photo = item.querySelector("img");
    if (photo) item.setAttribute("aria-label", photo.alt || "Open gallery image");
    item.addEventListener("click", () => {
      img.src = item.dataset.full || item.querySelector("img").src;
      img.alt = item.querySelector("img").alt;
      box.classList.add("open");
    });
  });
  box.addEventListener("click", (e) => {
    if (e.target === box || e.target.closest("button")) box.classList.remove("open");
  });
}

function setupForm() {
  const form = document.querySelector("#quote-form");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const text = [
      `New enquiry for ${cfg.company}`,
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      `Location: ${data.get("location")}`,
      `Message: ${data.get("message")}`
    ].join("\n");
    window.open(`https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  });
}

function setupWhatsAppIcon() {
  document.querySelectorAll(".whatsapp-float").forEach((el) => {
    el.innerHTML = '<svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true"><path fill="currentColor" d="M16.01 3C9.39 3 4 8.3 4 14.82c0 2.08.55 4.1 1.6 5.88L4 29l8.5-1.55a12.2 12.2 0 0 0 3.5.5c6.63 0 12.01-5.3 12.01-11.82C28.01 8.3 22.64 3 16.01 3zm0 21.55c-1.12 0-2.22-.3-3.18-.86l-.23-.13-5.04.92.96-4.84-.15-.25a9.5 9.5 0 0 1-1.5-5.07c0-5.26 4.36-9.54 9.72-9.54 5.35 0 9.71 4.28 9.71 9.54 0 5.27-4.36 9.55-9.71 9.55zm5.33-7.15c-.29-.14-1.72-.84-1.99-.93-.27-.1-.46-.14-.66.14-.19.29-.76.93-.93 1.12-.17.19-.34.22-.63.07-.29-.14-1.23-.45-2.34-1.43-.86-.76-1.45-1.7-1.62-1.99-.17-.29-.02-.44.13-.58.13-.13.29-.34.43-.51.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.14-.66-1.57-.9-2.15-.24-.57-.48-.49-.66-.5h-.56c-.19 0-.51.07-.77.36-.27.29-1.02.99-1.02 2.42s1.04 2.8 1.19 3c.14.19 2.05 3.1 4.97 4.35 1.85.79 2.3.86 3.13.73.5-.08 1.72-.7 1.96-1.37.24-.68.24-1.26.17-1.37-.07-.12-.26-.19-.55-.33z"/></svg>';
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupWhatsAppIcon();
  fillContact();
  applyLang(currentLang());
  setupNav();
  setupReveal();
  setupFilters();
  setupLightbox();
  setupForm();
  document.querySelectorAll(".lang-toggle button").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang));
  });
});
