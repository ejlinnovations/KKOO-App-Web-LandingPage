let english = true;

function toggleLang() {

    if (english) {

        document.getElementById("heroTitle").innerText = "Soko Mahiri la Afrika Mashariki";

        document.getElementById("heroText").innerText = "Nunua, uza na ugundue bidhaa karibu nawe kwa kutumia AI.";

    }

    else {

        document.getElementById("heroTitle").innerText = "East Africa's Smart Marketplace";

        document.getElementById("heroText").innerText = "Buy, sell and discover nearby deals with AI powered recommendations.";

    }

    english = !english;

}