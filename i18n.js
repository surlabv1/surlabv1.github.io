
/* ==========================================================
   SurLab — Dil (TR/EN) ve Tema (Koyu/Açık) yönetimi
   Sayfa Türkçe yazılmıştır; İngilizce çeviriler aşağıdaki
   sözlükten gelir. Anahtar = Türkçe metin, değer = İngilizce.
   ========================================================== */
(function () {
    "use strict";

    var root = document.documentElement;
    var LS_LANG = "tello-lang";
    var LS_THEME = "tello-theme";

    var EN = {
        "Projeler": "Projects",
        "Genel Bakış": "Overview",
        "Simülasyonu aç": "Open the simulator",
        "Drone’u tarayıcıda kendiniz uçurun.": "Fly the drone yourself in the browser.",
        "Sık sorulan soruların cevapları.": "Answers to common questions.",
        "Topkapı Sur Okulları · Çorlu": "Topkapı Sur Schools · Çorlu",
        "Çorlu’dan": "A team",
        "havalanan": "taking off",
        "bir ekip.": "from Çorlu.",
        "Biz SurLab ekibiyiz. Topkapı Sur Okulları’nda bir drone projesi yürütüyoruz; 3D modelinden uçuş simülasyonuna kadar çalışmalarımızı bu sitede paylaşıyoruz.": "We are the SurLab team. We run a drone project at Topkapı Sur Schools and share our work here, from the 3D model to the flight simulator.",
        "Projelerimizi inceleyin": "See our projects",
        "Ekibimize aşağı kaydır": "Scroll down to our team",
        "Ekibimiz": "Our team",
        "Projeyi hayata geçiren kişiler.": "The people behind the project.",
        "Mekatronik Mühendisi": "Mechatronics Engineer",
        "Mekatronik Bölüm Öğrencisi": "Mechatronics Student",
        "Projemiz Çorlu’daki okulumuzda hayata geçiyor.": "Our project takes shape at our school in Çorlu.",
        "Okulumuza ulaşın": "Reach our school",
        "Projelerimiz": "Our projects",
        "Üzerinde çalıştığımız işler.": "What we are working on.",
        "Kompakt quadcopter: 3D model, teknik değerler ve uçuş simülasyonu.": "Compact quadcopter: 3D model, specs and flight simulator.",
        "Simülasyon": "Simulator",
        "Ana Sayfa": "Home",
        "Galeri": "Gallery",
        "SSS": "FAQ",
        "Projeyi keşfedin": "Explore the project",
        "Her konu kendi sayfasında.": "Each topic has its own page.",
        "Topkapı Sur Okulları’nda geliştirildi": "Built at Topkapı Sur Schools",
        "Galeriye göz atın": "Browse the gallery",
        "Okulumuzdan kareler": "Photos from our school",
        "E-posta": "Email",
        "Adres": "Address",
        "E-posta gönder": "Send an email",

        // Genel
        "SurLab Drone Projesi": "SurLab Drone Project",
        "GEÇMEK İÇİN TIKLA": "CLICK TO SKIP",

        // Menü
        "Özellikler": "Features",
        "Geliştiriciler": "Developers",
        "Panel": "Dashboard",
        "Modlar": "Modes",
        "Teknik": "Specs",
        "Uçuş": "Flight",
        "İletişim": "Contact",

        // Hero
        "Kompakt quadcopter · TLW004": "Compact quadcopter · TLW004",
        "Küçük gövde,": "Small body,",
        "büyük": "big",
        "uçuş keyfi.": "flying fun.",
        "SurLab; Vision Positioning System ve yerleşik kamerasıyla olduğu yerde sabit durabilen, kapalı alanda uçmaya uygun mini bir quadcopter. 5 MP fotoğraf çeker, 720p canlı video aktarır.":
            "SurLab is a mini quadcopter that can hover in place thanks to its Vision Positioning System and built-in camera, ideal for flying indoors. It takes 5 MP photos and streams 720p live video.",
        "3D modeli incele": "Explore the 3D model",
        "Bize Ulaşın": "Contact us",
        "KEŞFET": "EXPLORE",
        "Özelliklere aşağı kaydır": "Scroll down to the features",

        // Özet değerler
        "13 dk": "13 min",
        "Maks. uçuş süresi": "Max. flight time",
        "Ağırlık (koruyucularla)": "Weight (with guards)",
        "Maks. uçuş mesafesi": "Max. flight distance",
        "Canlı video": "Live video",

        // Özellikler
        "Öne çıkan özellikler": "Key features",
        "SurLab kullanım kılavuzuna (v1.4) göre.": "According to the SurLab user manual (v1.4).",
        "Alt kamera ve 3D kızılötesi modül sayesinde olduğu yerde hassas şekilde havada durur.":
            "Thanks to its downward camera and 3D infrared module, it hovers precisely in place.",
        "5 MP kamera": "5 MP camera",
        "5 megapiksel fotoğraf, 720p video ve elektronik görüntü sabitleme (EIS).":
            "5-megapixel photos, 720p video and electronic image stabilization (EIS).",
        "Failsafe koruması": "Failsafe protection",
        "Bağlantı kesilirse veya uygulama çökerse SurLab güvenli şekilde kendiliğinden iner.":
            "If the connection is lost or the app crashes, SurLab lands safely on its own.",
        "Pervane koruyucular": "Propeller guards",
        "Çarpışmalarda kişi ve nesnelere zarar riskini azaltır.":
            "Reduces the risk of harm to people and objects in collisions.",
        "SurLab uygulaması": "SurLab app",
        "Windows ile uyumlu; Wi-Fi ile bağlanır, joystick ile kontrol edilir.":
            "Compatible with Windows; connects over Wi-Fi and is controlled with a joystick.",
        "Harici kumanda": "External controller",
        "Uyumlu Bluetooth kumanda (Gamesir T1D) ile de uçurulabilir.":
            "Can also be flown with a compatible Bluetooth controller (Gamesir T1D).",

        // 3D model
        "3D model ve parça inceleme": "3D model and part explorer",
        "Modeli sürükleyerek döndürün; bir parçaya tıklayın veya listeden seçin.":
            "Drag to rotate the model; click a part or pick one from the list.",
        "Sürükleyerek döndürülebilen 3D SurLab modeli": "3D SurLab model that can be rotated by dragging",
        "⟲ Sürükle · Parçaya tıkla · Seçili:": "⟲ Drag · Click a part · Selected:",
        "Yok": "None",
        "parça": "parts",

        // Gösterge paneli
        "Teknik gösterge paneli": "Technical dashboard",
        "Üretici tarafından belirtilen azami değerler.": "Maximum values stated by the manufacturer.",
        "dk": "min",
        "Uçuş süresi": "Flight time",
        "Maks. hız": "Max. speed",
        "Uçuş mesafesi": "Flight distance",
        "Uçuş yüksekliği": "Flight altitude",
        "Pil kapasitesi": "Battery capacity",
        "Kamera": "Camera",

        // Modlar
        "Akıllı uçuş modları": "Smart flight modes",
        "Kullanmak için pil seviyesi en az %50 olmalıdır.": "Battery level must be at least 50% to use them.",
        "Düz bir yüzeyin 0,5–1,2 m üzerinde otomatik olarak aşağı yukarı hareket eder.":
            "Automatically bounces up and down 0.5–1.2 m above a flat surface.",
        "Ekranda kaydırdığınız yönde, sekiz yönden birine takla atar.":
            "Flips in one of eight directions, matching the direction you swipe on the screen.",
        "Elinizden hafifçe fırlatın; SurLab havada kendiliğinden sabitlenir.":
            "Gently toss it from your hand; SurLab stabilizes itself in mid-air.",
        "360 (dönerek çekim), Circle (daire çizerek) ve Up & Away (yukarı ve geriye) otomatik video çekimleri.":
            "360 (orbiting shot), Circle (flying in a circle) and Up & Away (up and backwards) automatic video shots.",

        // Teknik tablo
        "Teknik özellikler": "Technical specifications",
        "Ağırlık (pervane koruyucular dahil)": "Weight (including propeller guards)",
        "Boyutlar": "Dimensions",
        "98 × 92,5 × 41 mm": "98 × 92.5 × 41 mm",
        "Maksimum uçuş yüksekliği": "Maximum flight altitude",
        "Maksimum uçuş mesafesi": "Maximum flight distance",
        "Maksimum hız": "Maximum speed",
        "8 m/s (28,8 km/sa)": "8 m/s (28.8 km/h)",
        "Maksimum uçuş süresi": "Maximum flight time",
        "13 dakika": "13 minutes",
        "Çalışma sıcaklığı": "Operating temperature",
        "Çalışma frekansı": "Operating frequency",
        "2,4 – 2,4835 GHz": "2.4 – 2.4835 GHz",
        "Fotoğraf boyutu": "Photo size",
        "Pil": "Battery",
        "1100 mAh, 3,8 V, LiPo (4,18 Wh)": "1100 mAh, 3.8 V, LiPo (4.18 Wh)",
        "Şarj süresi": "Charging time",
        "Yaklaşık 1 saat 30 dakika": "Approx. 1 hour 30 minutes",

        // İlk uçuş
        "İlk uçuş": "First flight",
        "Basit bir test uçuşuyla başlayın.": "Start with a simple test flight.",
        "SurLab’ı düz bir zemine, pil size dönük şekilde koyun.":
            "Place SurLab on a flat surface with the battery facing you.",
        "Gücü açın ve SurLab uygulamasını başlatın.": "Power it on and launch the SurLab app.",
        "SurLab ile aynı WiFi ağına bağlanın.": "Connect to the same Wi-Fi network as SurLab.",
        "IPv4 adresini kontrol edin ve bağlanın.": "Check the IPv4 address and connect.",
        "Otomatik kalkışı kullanın.": "Use auto takeoff.",
        "Sanal joystickler ile uçurun.": "Fly with the virtual joysticks.",
        "Otomatik inişi kullanın ve gücü kapatın.": "Use auto landing and power off.",
        "Güvenlik notları": "Safety notes",
        "Yalnızca kapalı alanda veya rüzgârsız açık alanda uçurun.":
            "Fly only indoors or outdoors in calm, windless conditions.",
        "Engellerden, insanlardan ve hayvanlardan en az 10 m uzak durun.":
            "Stay at least 10 m away from obstacles, people and animals.",
        "Yağmur, sis, rüzgâr ve parazitli bölgelerde uçurmayın.":
            "Do not fly in rain, fog, wind or areas with signal interference.",
        "Yerel yasa ve düzenlemelere uyun.": "Follow local laws and regulations.",

        // Geliştiriciler
        "Bu projeyi hayata geçiren ekip ve teknik altyapı.": "The team and technical foundation behind this project.",
        "Yazılım Ekibi": "Software Team",
        "Samet Sekmen - Mekatronik Mühendisi": "Samet Sekmen - Mechatronics Engineer",
        "Uğur Baran Kırışman - Mekatronik Bölüm Öğrencisi": "Uğur Baran Kırışman - Mechatronics Student",
        "Barbaros Ahmet Sürgit - Mekatronik Bölüm Öğrencisi": "Barbaros Ahmet Sürgit - Mechatronics Student",
        "Katkıda Bulunanlar": "Contributors",

        // SSS
        "Sık sorulan sorular": "Frequently asked questions",
        "Merak edilenlerin kısa cevapları.": "Short answers to common questions.",
        "SSS": "FAQ",
        "SurLab bir şarjla kaç dakika uçar?": "How many minutes does SurLab fly on one charge?",
        "Üreticiye göre en fazla yaklaşık 13 dakika uçar. Pil 1100 mAh’dir ve tam şarj olması yaklaşık 1 saat 30 dakika sürer.": "According to the manufacturer it flies for up to about 13 minutes. The battery is 1100 mAh and takes about 1 hour 30 minutes to charge fully.",
        "Ne kadar uzağa ve yükseğe uçabilir?": "How far and how high can it fly?",
        "Maksimum uçuş mesafesi 100 m, maksimum uçuş yüksekliği 30 m’dir.": "The maximum flight distance is 100 m and the maximum altitude is 30 m.",
        "Kapalı alanda uçurabilir miyim?": "Can I fly it indoors?",
        "Evet. Alt kamera ve kızılötesi modülden oluşan Vision Positioning System sayesinde SurLab olduğu yerde sabit durabilir, bu yüzden kapalı alan uçuşuna uygundur.": "Yes. Thanks to the Vision Positioning System, made of a downward camera and an infrared module, SurLab can hold its position, which makes it suitable for indoor flight.",
        "Bağlantı koparsa ne olur?": "What happens if the connection is lost?",
        "Failsafe koruması devreye girer; bağlantı kesilirse veya uygulama çökerse SurLab güvenli şekilde kendiliğinden iner.": "The failsafe protection kicks in: if the connection is lost or the app crashes, SurLab lands safely on its own.",
        "SurLab nasıl kontrol edilir?": "How is SurLab controlled?",
        "SurLab uygulaması ile Wi-Fi üzerinden bağlanıp sanal joystickler kullanılır. Uyumlu bir Bluetooth kumanda (Gamesir T1D) ile de uçurulabilir.": "You connect over Wi-Fi with the SurLab app and use the virtual joysticks. It can also be flown with a compatible Bluetooth controller (Gamesir T1D).",
        "Akıllı uçuş modlarını kullanmak için ne gerekir?": "What do I need to use the smart flight modes?",
        "Bounce, 8D Flips, Throw & Go ve EZ Shots gibi modları kullanmak için pil seviyesi en az %50 olmalıdır.": "Battery level must be at least 50% to use modes such as Bounce, 8D Flips, Throw & Go and EZ Shots.",
        "Fotoğraf ve video kalitesi nedir?": "What are the photo and video quality?",
        "5 MP kamerayla 2592 × 1936 çözünürlüğünde fotoğraf, 1280 × 720 çözünürlükte 30p MP4 video kaydedilir. Elektronik görüntü sabitleme (EIS) de vardır.": "The 5 MP camera takes 2592 × 1936 photos and records 1280 × 720, 30p MP4 video. Electronic image stabilization (EIS) is also included.",
        "Yağmurda veya rüzgârlı havada uçurabilir miyim?": "Can I fly it in rain or windy weather?",
        "Hayır. Yalnızca kapalı alanda ya da rüzgârsız açık alanda uçurun; yağmur, sis, rüzgâr ve parazitli bölgelerden uzak durun.": "No. Fly only indoors or outdoors in calm conditions, and avoid rain, fog, wind and areas with signal interference.",
        "3D modelde neler yapabilirim?": "What can I do in the 3D model?",
        "Modeli sürükleyerek döndürebilir, parçaya tıklayarak seçebilir; Taşı, Döndür ve Boyut araçlarıyla değiştirebilirsiniz. Kaydet ve Yükle düğmeleriyle düzeninizi dosya olarak saklayabilirsiniz.": "You can drag to rotate the model and click a part to select it, then change it with the Move, Rotate and Scale tools. The Save and Load buttons let you keep your layout as a file.",

        // İletişim / alt bilgi
        "Projeyi birlikte büyütelim": "Let's grow the project together",
        "Sorularınız, iş birlikleri ve demo talepleri için bize yazın.":
            "Write to us for questions, collaborations and demo requests.",
        "© 2026 SurLab Projesi · Topkapı Sur Okulları.": "© 2026 SurLab Project · Topkapı Sur Okulları.",
        "Resmî teknik özellikler": "Official specifications",
        "Kullanım kılavuzu (PDF)": "User manual (PDF)",

        // 3D bölümü (script.js içinden)
        "SurLab Drone": "SurLab Drone",
        "Gerçek SurLab Drone 3D modeli (Tello_Drone.glb). Pervane koruyucuları, kollar, motorlar ve gövdeyi tek parça olarak içerir.":
            "Real SurLab Drone 3D model (Tello_Drone.glb). Includes the propeller guards, arms, motors and body as a single piece.",
        "Dronun tam görsel modeli.": "The drone's complete visual model.",
        "Tüm drone": "Entire drone",
        "PARÇA": "COMPONENT",
        "GÖREV": "FUNCTION",
        "KONUM": "LOCATION",
        "SAHNEDEKİ PARÇA SAYISI:": "PARTS IN SCENE:",
        "Bir parça seçerek özelliklerini görüntüleyebilirsin.": "Select a part to view its properties.",
        "↔ Taşı": "↔ Move",
        "⟳ Döndür": "⟳ Rotate",
        "⤢ Boyut": "⤢ Scale",
        "× Sil": "× Delete",
        "⌖ Kamera": "⌖ Camera",
        "↓ Kaydet": "↓ Save",
        "↑ Yükle": "↑ Load",
        "GLB dosyasında görüntülenecek 3D model bulunamadı.": "No displayable 3D model was found in the GLB file.",
        "Model yüklenemedi. Tello_Drone.glb dosyasının index.html ile aynı klasörde olduğunu kontrol edin.":
            "Model could not be loaded. Make sure Tello_Drone.glb is in the same folder as index.html.",
        "Montaj projesi yüklendi.": "Assembly project loaded.",
        "Proje yüklenemedi:": "Project could not be loaded:",
        "Geçersiz proje dosyası.": "Invalid project file."
    };

    // ------------------------------------------------------------
    // Yardımcılar
    // ------------------------------------------------------------
    function read(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }

    function write(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* özel mod vb. */ }
    }

    function norm(s) {
        return String(s).replace(/\s+/g, " ").trim();
    }

    var lang = read(LS_LANG) === "en" ? "en" : "tr";
    var theme = read(LS_THEME) === "light" ? "light" : "dark";

    // Sayfa çizilmeden önce uygula (yanıp sönmeyi önler)
    root.setAttribute("data-theme", theme);
    root.setAttribute("lang", lang);

    function t(text) {
        if (lang !== "en") return text;
        var key = norm(text);
        return Object.prototype.hasOwnProperty.call(EN, key) ? EN[key] : text;
    }

    // ------------------------------------------------------------
    // Sayfadaki metinleri çevir
    // ------------------------------------------------------------
    var SKIP = "script, style, #selectedName, #partList, #partDetail, .model-toolbar, [data-i18n-skip]";
    var ATTRS = ["aria-label", "title", "alt"];
    var textOriginals = new WeakMap();
    var attrOriginals = new WeakMap();
    var titleOriginal = null;

    function applyTexts() {
        if (!document.body) return;

        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
        var node;

        while ((node = walker.nextNode())) {
            var parent = node.parentElement;
            if (!parent || parent.closest(SKIP)) continue;

            if (!textOriginals.has(node)) {
                if (!Object.prototype.hasOwnProperty.call(EN, norm(node.data))) continue;
                textOriginals.set(node, node.data);
            }

            var original = textOriginals.get(node);

            if (lang === "en") {
                var lead = original.match(/^\s*/)[0];
                var trail = original.match(/\s*$/)[0];
                node.data = lead + EN[norm(original)] + trail;
            } else {
                node.data = original;
            }
        }

        document.querySelectorAll("[aria-label], [title], [alt]").forEach(function (el) {
            if (el.closest("[data-i18n-skip]")) return;

            var store = attrOriginals.get(el);
            if (!store) {
                store = {};
                attrOriginals.set(el, store);
            }

            ATTRS.forEach(function (attr) {
                if (!el.hasAttribute(attr)) return;

                if (!(attr in store)) {
                    var current = el.getAttribute(attr);
                    if (!Object.prototype.hasOwnProperty.call(EN, norm(current))) return;
                    store[attr] = current;
                }

                el.setAttribute(attr, lang === "en" ? EN[norm(store[attr])] : store[attr]);
            });
        });

        if (titleOriginal === null) titleOriginal = document.title;
        document.title = lang === "en" ? t(titleOriginal) : titleOriginal;
    }

    // ------------------------------------------------------------
    // Düğmeler
    // ------------------------------------------------------------
    function updateButtons() {
        var langBtn = document.getElementById("langBtn");
        var themeBtn = document.getElementById("themeBtn");

        if (langBtn) {
            var tr = langBtn.querySelector(".l-tr");
            var en = langBtn.querySelector(".l-en");

            if (tr && en) {
                tr.className = "l-tr " + (lang === "tr" ? "lang-on" : "lang-off");
                en.className = "l-en " + (lang === "en" ? "lang-on" : "lang-off");
            }

            var langLabel = lang === "en" ? "Switch to Turkish" : "Dili İngilizceye çevir";
            langBtn.setAttribute("aria-label", langLabel);
            langBtn.setAttribute("title", langLabel);
        }

        if (themeBtn) {
            var themeLabel = theme === "light"
                ? (lang === "en" ? "Switch to dark theme" : "Koyu temaya geç")
                : (lang === "en" ? "Switch to light theme" : "Açık temaya geç");

            themeBtn.setAttribute("aria-label", themeLabel);
            themeBtn.setAttribute("title", themeLabel);
        }
    }

    function updateMetaThemeColor() {
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute("content", theme === "light" ? "#fbf8f5" : "#111214");
    }

    function setLang(next) {
        next = next === "en" ? "en" : "tr";
        if (next === lang) return;

        lang = next;
        write(LS_LANG, lang);
        root.setAttribute("lang", lang);

        applyTexts();
        updateButtons();

        window.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
    }

    function setTheme(next) {
        next = next === "light" ? "light" : "dark";
        if (next === theme) return;

        theme = next;
        write(LS_THEME, theme);
        root.setAttribute("data-theme", theme);

        updateMetaThemeColor();
        updateButtons();

        window.dispatchEvent(new CustomEvent("themechange", { detail: { theme: theme } }));
    }

    window.I18N = {
        get lang() { return lang; },
        get theme() { return theme; },
        t: t,
        setLang: setLang,
        setTheme: setTheme
    };

    updateMetaThemeColor();

    // three.js (CDN) indirilmesini beklemeden çalışsın diye DOMContentLoaded yerine
    // gövdenin sonundan, script.js'ten önce çağrılır.
    window.I18N.init = function () {
        var langBtn = document.getElementById("langBtn");
        var themeBtn = document.getElementById("themeBtn");

        if (langBtn) {
            langBtn.addEventListener("click", function () {
                setLang(lang === "tr" ? "en" : "tr");
            });
        }

        if (themeBtn) {
            themeBtn.addEventListener("click", function () {
                setTheme(theme === "dark" ? "light" : "dark");
            });
        }

        applyTexts();
        updateButtons();
    };
})();

