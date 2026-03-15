let currentLang = 'en';

const translations = {
    en: {
        heroTitle: "East Africa's Smart Marketplace App.",
        heroText: "Buy, sell and discover nearby deals with AI powered recommendations tailored for East Africa."
    },
    sw: {
        heroTitle: "Soko Mahiri la Afrika Mashariki.",
        heroText: "Nunua, uza na ugundue bidhaa karibu nawe kwa kutumia teknolojia ya AI iliyoundwa kwa Afrika Mashariki."
    }
};

function setLang(lang) {
    currentLang = lang;

    document.getElementById("heroTitle").innerText = translations[lang].heroTitle;
    document.getElementById("heroText").innerText = translations[lang].heroText;

    document.getElementById("langEN").classList.toggle("active", lang === 'en');
    document.getElementById("langSW").classList.toggle("active", lang === 'sw');
}

function toggleLang() {
    setLang(currentLang === 'en' ? 'sw' : 'en');
}

const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
        navbar.style.background = 'rgba(5, 20, 12, 0.95)';
        navbar.style.backdropFilter = 'blur(12px)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
        navbar.style.transition = 'all 0.3s ease';
    } else {
        navbar.style.background = '';
        navbar.style.backdropFilter = '';
        navbar.style.boxShadow = '';
    }
});
