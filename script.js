let currentLang = 'en';

const translations = {
    en: {
        // Navbar
        navFeatures: "Features",
        navCategories: "Categories",
        navHow: "How It Works",
        navContact: "Contact",
        navSignUp: "Sign Up",
        // Hero
        heroLabel: "WELCOME TO KKOO",
        heroTitle: "East Africa's Smart Marketplace App.",
        heroText: "Buy, sell and discover nearby deals with AI powered recommendations tailored for East Africa.",
        heroDownload: "Download App",
        // About
        aboutLabel: "ABOUT OUR APP",
        aboutTitle: "Built for East Africa. Powered by AI.",
        aboutP1: "KKOO App is developed by EJLI Innovations LLC, a technology company based in Columbus, Ohio focused on building digital platforms that connect communities and empower commerce across Africa.",
        aboutP2: "Our platform uses cutting-edge AI to match buyers with the right sellers, regardless of location or language.",
        aboutCta: "Get Started",
        statSellers: "Active Sellers",
        statListings: "Listings",
        statCountries: "Countries",
        statAI: "Powered Search",
        // DSR Banner
        dsrTitle: "Real people. Real deals.<br>Right here in Tanzania.",
        dsrText: "From the vibrant streets of Dar es Salaam to the highlands of Arusha — KKOO connects East Africans with the marketplace in their pocket.",
        dsrCta: "Join the Community",
        dsrTag1: "1,240 active listings nearby",
        dsrTag2Title: "Deal Closed!",
        // Features
        featuresLabel: "MARKETPLACE FEATURES",
        featuresTitle: "Everything you need to buy & sell",
        feat1Title: "Local Buying & Selling",
        feat1Text: "Post and browse listings in your local area for fast, convenient transactions with your neighbors.",
        feat2Title: "AI Product Discovery",
        feat2Text: "Our AI engine surfaces the most relevant products based on your habits and location.",
        feat3Title: "Seller Social Profiles",
        feat3Text: "Sellers build trust with rich profiles, ratings, and social connections that matter.",
        feat4Title: "Secure Messaging",
        feat4Text: "Chat privately and safely with buyers and sellers right inside the app, anytime.",
        feat5Title: "Verified Sellers",
        feat5Text: "Our verification process ensures you are dealing with trusted, genuine sellers.",
        feat6Title: "Location Based Search",
        feat6Text: "Find products and services near you in seconds with GPS-powered smart search.",
        featExplore: "Explore →",
        // Categories
        catLabel: "BROWSE BY CATEGORY",
        catTitle: "Marketplace Categories",
        cat1: "Electronics",
        cat2: "Vehicles",
        cat3: "Real Estate",
        cat4: "Jobs",
        cat5: "Services",
        cat6: "Fashion",
        cat7: "Agriculture",
        cat8: "Home & Furniture",
        cat9: "Phones & Accessories",
        // How it works
        howLabel: "THE PROCESS",
        howTitle: "How KKOO Works",
        step1Title: "Create an Account",
        step1Text: "Sign up in seconds with your phone number or email.",
        step2Title: "Post or Browse",
        step2Text: "List items for sale or browse thousands of local listings.",
        step3Title: "Connect & Chat",
        step3Text: "Message buyers and sellers securely within the app.",
        step4Title: "Discover with AI",
        step4Text: "Let our AI find the best nearby deals personalized for you.",
        // AI section
        aiLabel: "AI DISCOVERY",
        aiTitle: "Smarter shopping, powered by AI",
        aiText: "KKOO uses AI to recommend nearby products, trusted sellers, and services based on your location to help users find the best deals faster.",
        aiCta: "Try KKOO Free",
        aiBubble1Title: "Nearby Match Found",
        aiBubble1Text: "Samsung TV · 2.3km away · TSh 32,000",
        aiBubble2Title: "AI Recommendation",
        aiBubble2Text: "Based on your searches — 4 new listings",
        aiBubble3Title: "Verified Seller",
        aiBubble3Text: "TechHub Dar · 4.9 ★ · 230 sales",
        // Contact
        contactLabel: "GET IN TOUCH",
        contactTitle: "Let's start a conversation",
        contactSubtitle: "Have questions, ideas, or want to partner with us? We would love to hear from you.",
        contactCard1Title: "Email Us",
        contactCard2Title: "Headquarters",
        contactCard2Sub: "Columbus, Ohio, USA",
        contactCard3Title: "Download App",
        contactCard3Sub: "Available on iOS & Android",
        formName: "Your Name",
        formNamePlaceholder: "e.g. Amina Moyo",
        formEmail: "Email Address",
        formEmailPlaceholder: "you@example.com",
        formSubject: "Subject",
        formSubjectPlaceholder: "What is this about?",
        formMessage: "Message",
        formMessagePlaceholder: "Tell us more...",
        formSend: "Send Message",
        formSending: "Sending...",
        formSuccess: "Message sent successfully! We'll be in touch soon.",
        formError: "Failed to send. Please try again or email us directly.",
        // Footer
        footerCopy: "© 2026 EJLI Innovations LLC. All rights reserved.",
    },
    sw: {
        // Navbar
        navFeatures: "Vipengele",
        navCategories: "Makundi",
        navHow: "Jinsi Inavyofanya Kazi",
        navContact: "Wasiliana",
        navSignUp: "Jisajili",
        // Hero
        heroLabel: "KARIBU KKOO",
        heroTitle: "Soko Mahiri la Afrika Mashariki.",
        heroText: "Nunua, uza na ugundue bidhaa karibu nawe kwa kutumia teknolojia ya AI iliyoundwa kwa Afrika Mashariki.",
        heroDownload: "Pakua Programu",
        // About
        aboutLabel: "KUHUSU PROGRAMU YETU",
        aboutTitle: "Imeundwa kwa Afrika Mashariki. Inaendeshwa na AI.",
        aboutP1: "Programu ya KKOO imetengenezwa na EJLI Innovations LLC, kampuni ya teknolojia iliyoko Columbus, Ohio inayolenga kujenga majukwaa ya kidijitali yanayounganisha jamii na kuimarisha biashara barani Afrika.",
        aboutP2: "Jukwaa letu linatumia AI ya kisasa kuoanisha wanunuzi na wauzaji wanaofaa, bila kujali eneo au lugha.",
        aboutCta: "Anza Sasa",
        statSellers: "Wauzaji Wanaofanya Kazi",
        statListings: "Matangazo",
        statCountries: "Nchi",
        statAI: "Utafutaji wa AI",
        // DSR Banner
        dsrTitle: "Watu wa kweli. Biashara za kweli.<br>Hapa Tanzania.",
        dsrText: "Kutoka mitaa ya msisimko ya Dar es Salaam hadi nyanda za juu za Arusha — KKOO inaunganisha Waafrika wa Mashariki na soko lililopo mfukoni mwao.",
        dsrCta: "Jiunge na Jamii",
        dsrTag1: "Matangazo 1,240 yanayofanya kazi karibu",
        dsrTag2Title: "Biashara Imefungwa!",
        // Features
        featuresLabel: "VIPENGELE VYA SOKO",
        featuresTitle: "Kila unachohitaji kununua na kuuza",
        feat1Title: "Kununua na Kuuza Karibu",
        feat1Text: "Weka na vinjari matangazo katika eneo lako la karibu kwa miamala ya haraka na rahisi na majirani zako.",
        feat2Title: "Ugunduzi wa Bidhaa kwa AI",
        feat2Text: "Injini yetu ya AI inakuonyesha bidhaa zinazofaa zaidi kulingana na tabia zako na eneo lako.",
        feat3Title: "Wasifu wa Kijamii wa Wauzaji",
        feat3Text: "Wauzaji wanajengea uaminifu kupitia wasifu tajiri, matoleo, na uhusiano wa kijamii unaohusika.",
        feat4Title: "Ujumbe Salama",
        feat4Text: "Zungumza kwa siri na usalama na wanunuzi na wauzaji moja kwa moja ndani ya programu, wakati wowote.",
        feat5Title: "Wauzaji Waliothibitishwa",
        feat5Text: "Mchakato wetu wa uthibitisho unahakikisha unashughulika na wauzaji wanaoaminika na wa kweli.",
        feat6Title: "Utafutaji Kulingana na Eneo",
        feat6Text: "Pata bidhaa na huduma karibu nawe kwa sekunde chache kwa kutumia utafutaji mahiri wa GPS.",
        featExplore: "Chunguza →",
        // Categories
        catLabel: "VINJARI KWA KATEGORIA",
        catTitle: "Makundi ya Soko",
        cat1: "Elektroniki",
        cat2: "Magari",
        cat3: "Mali Isiyohamishika",
        cat4: "Kazi",
        cat5: "Huduma",
        cat6: "Mitindo",
        cat7: "Kilimo",
        cat8: "Nyumba na Samani",
        cat9: "Simu na Vifaa",
        // How it works
        howLabel: "MCHAKATO",
        howTitle: "Jinsi KKOO Inavyofanya Kazi",
        step1Title: "Fungua Akaunti",
        step1Text: "Jisajili kwa sekunde chache kwa nambari yako ya simu au barua pepe.",
        step2Title: "Weka au Vinjari",
        step2Text: "Orodhesha vitu vya kuuza au vinjari maelfu ya matangazo ya karibu.",
        step3Title: "Unganisha na Zungumza",
        step3Text: "Tuma ujumbe kwa wanunuzi na wauzaji kwa usalama ndani ya programu.",
        step4Title: "Gundua kwa AI",
        step4Text: "Ruhusu AI yetu kupata ofa bora za karibu zilizobinafsishwa kwako.",
        // AI section
        aiLabel: "UGUNDUZI WA AI",
        aiTitle: "Manunuzi mahiri zaidi, yanayoendeshwa na AI",
        aiText: "KKOO inatumia AI kupendekeza bidhaa za karibu, wauzaji wanaoaminika, na huduma kulingana na eneo lako ili kusaidia watumiaji kupata ofa bora haraka zaidi.",
        aiCta: "Jaribu KKOO Bure",
        aiBubble1Title: "Mechi ya Karibu Imepatikana",
        aiBubble1Text: "Samsung TV · umbali wa km 2.3 · TSh 32,000",
        aiBubble2Title: "Pendekezo la AI",
        aiBubble2Text: "Kulingana na utafutaji wako — matangazo 4 mapya",
        aiBubble3Title: "Muuzaji Aliyethibitishwa",
        aiBubble3Text: "TechHub Dar · 4.9 ★ · mauzo 230",
        // Contact
        contactLabel: "WASILIANA NASI",
        contactTitle: "Tuanze mazungumzo",
        contactSubtitle: "Una maswali, mawazo, au unataka kushirikiana nasi? Tungependa kusikia kutoka kwako.",
        contactCard1Title: "Tutumie Barua Pepe",
        contactCard2Title: "Makao Makuu",
        contactCard2Sub: "Columbus, Ohio, Marekani",
        contactCard3Title: "Pakua Programu",
        contactCard3Sub: "Inapatikana kwenye iOS na Android",
        formName: "Jina Lako",
        formNamePlaceholder: "mf. Amina Moyo",
        formEmail: "Anwani ya Barua Pepe",
        formEmailPlaceholder: "wewe@mfano.com",
        formSubject: "Mada",
        formSubjectPlaceholder: "Hii inahusu nini?",
        formMessage: "Ujumbe",
        formMessagePlaceholder: "Tuambie zaidi...",
        formSend: "Tuma Ujumbe",
        formSending: "Inatuma...",
        formSuccess: "Ujumbe umetumwa! Tutawasiliana nawe hivi karibuni.",
        formError: "Imeshindwa kutuma. Tafadhali jaribu tena au tutumie barua pepe moja kwa moja.",
        // Footer
        footerCopy: "© 2026 EJLI Innovations LLC. Haki zote zimehifadhiwa.",
    }
};

function setLang(lang) {
    currentLang = lang;

    // Update all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key] !== undefined) {
            el.innerHTML = translations[lang][key];
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[lang][key] !== undefined) {
            el.setAttribute('placeholder', translations[lang][key]);
        }
    });

    // Toggle active button
    document.getElementById("langEN").classList.toggle("active", lang === 'en');
    document.getElementById("langSW").classList.toggle("active", lang === 'sw');

    // Update html lang attribute
    document.documentElement.setAttribute('lang', lang === 'sw' ? 'sw' : 'en');
}

// Navbar scroll effect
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

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const btn = document.getElementById('formSubmitBtn');
    const statusEl = document.getElementById('formStatus');
    const t = translations[currentLang];

    const name    = document.getElementById('formNameInput').value.trim();
    const email   = document.getElementById('formEmailInput').value.trim();
    const subject = document.getElementById('formSubjectInput').value.trim();
    const message = document.getElementById('formMessageInput').value.trim();

    btn.disabled = true;
    btn.querySelector('[data-i18n]').textContent = t.formSending;
    statusEl.style.display = 'none';
    statusEl.className = 'form-status';

    try {
        const res = await fetch('/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, subject, message })
        });
        const data = await res.json();

        if (data.success) {
            statusEl.textContent = t.formSuccess;
            statusEl.classList.add('form-status-success');
            statusEl.style.display = 'block';
            document.getElementById('contactForm').reset();
        } else {
            throw new Error(data.error);
        }
    } catch (err) {
        statusEl.textContent = t.formError;
        statusEl.classList.add('form-status-error');
        statusEl.style.display = 'block';
    } finally {
        btn.disabled = false;
        btn.querySelector('[data-i18n]').textContent = t.formSend;
    }
});
