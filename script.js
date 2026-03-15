let english = true;

function toggleLang() {
    if (english) {
        document.getElementById("heroTitle").innerText = "Soko Mahiri la Afrika Mashariki.";
        document.getElementById("heroText").innerText = "Nunua, uza na ugundue bidhaa karibu nawe kwa kutumia AI yenye nguvu.";
    } else {
        document.getElementById("heroTitle").innerText = "East Africa's Smart Marketplace App.";
        document.getElementById("heroText").innerText = "Buy, sell and discover nearby deals with AI powered recommendations tailored for East Africa.";
    }
    english = !english;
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
