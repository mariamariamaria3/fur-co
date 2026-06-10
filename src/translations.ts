import { ServiceItem, TeamMember, GalleryItem, TestimonialItem } from "./types";
import { SERVICES_DATA, TEAM_DATA, GALLERY_DATA, TESTIMONIALS_DATA } from "./data";

export const getTranslatedServices = (lang: "en" | "tr"): ServiceItem[] => {
  if (lang === "en") return SERVICES_DATA;

  // Localized Turkish services
  return [
    {
      id: "full-grooming",
      name: "Komple Bakım & Kesim",
      description: "Eksiksiz haute-couture kürk bakım paketi. Çift organik bitkisel banyo, ırk standartlarına uygun özel kafa ve vücut makas kesimi, premium fön, hijyenik tırnak törpüleme, kulak kanalı bakımı ve özel tüy ucu aroma uygulaması içerir.",
      duration: "120 dk",
      priceTRY: "2,200 - 3,500 TL",
      priceEUR: "€60 - €95",
      petType: "both",
      benefits: [
        "Tüy yapısına özel kürk kremi ile çift aşamalı yıkama",
        "Uzman el stilistlerimizden baştan ayağa el makası kesimi ve şekillendirme",
        "Gelişmiş sıcak hava enjektörleri ile hacim veren fönleme",
        "Hijyenik tüy tıraşı, pati altı bakımı ve organik pati kremi masajı"
      ]
    },
    {
      id: "bath-blow-dry",
      name: "Yıkama & Fön",
      description: "Ara dönem canlandırıcı kürk temizliği için tasarlandı. Terapi havuzlarında derinlemesine temizleyici banyo ve fön ile göz alıcı hacimli tüyler.",
      duration: "60 dk",
      priceTRY: "1,200 - 1,800 TL",
      priceEUR: "€32 - €50",
      petType: "both",
      benefits: [
        "Sıcak termal kaynak sularında canlandırıcı köpük banyosu",
        "Tüy tonuna uygun organik ipek proteinli besleyici şampuan",
        "Yüksek hızlı güvenli fön makineleri ile ölü alt kürk dökümü",
        "Premium anti-statik tüy açıcı cilalar ile detaylı tarama işlemi"
      ]
    },
    {
      id: "breed-specific-styling",
      name: "Irka Özel Stil Makas Kesimi",
      description: "Poodle, Bichon, Pomeranian veya Yorkie gibi hassas tüylü dostlar için yüksek düzeyde teknik sanatsal kesimler. Irk federasyon standartlarına veya sevimli oyuncak ayı modellerine göre tasarlanır.",
      duration: "150 dk",
      priceTRY: "2,800 - 4,500 TL",
      priceEUR: "€75 - €120",
      petType: "dogs",
      benefits: [
        "Kemik ve iskelet yapısı simetrisine göre detaylı kürk kesim analizi",
        "Asla makine kullanılmadan tamamen el makasıyla yürütülen sanatsal tıraş",
        "Kürke mükemmel kesim çizgileri ve hacim kazandırmak için özel kurutma",
        "Baş, göğüs ve kuyruk kısımlarında yarışma standartlarında el kesimi"
      ]
    },
    {
      id: "nail-trimming",
      name: "Tırnak Kesimi & Pati Masajı",
      description: "Güvenli profesyonel tırnak kesimi, ardından pürüzsüz pati törpüleme. Onarıcı çay ağacı ve organik shea yağı pati kremi masajı ile tamamlanır.",
      duration: "15 dk",
      priceTRY: "500 TL",
      priceEUR: "€14",
      petType: "both",
      benefits: [
        "Damar hizası gözetilerek son derece hassas ve güvenli kesim",
        "Evlerde parke çizilmelerini önlemek için kavisli hassas törpüleme",
        "Organik Shea yağı pati kremi ile yoğun nemlendirici pati masajı",
        "Hafif eklem esnetme hareketleri ve tendon canlandırma"
      ]
    },
    {
      id: "ear-cleaning",
      name: "Kulak Temizliği & Hijyen Bakımı",
      description: "Irk gereksinimlerine göre kulak içi tüylerin nazikçe arındırılması, ardından kiri temizleyen ve enfeksiyonları önleyen bitkisel solüsyonlar ile hijyen uygulaması.",
      duration: "20 dk",
      priceTRY: "550 TL",
      priceEUR: "€15",
      petType: "both",
      benefits: [
        "Detaylı kulak içi hijyen ve mikroskobik temizlik kontrolleri",
        "Özel sakinleştirici pudra eşliğinde fazla kulak tüylerinin azaltılması",
        "Organik antiseptik temizleyicilerle kulak kirinin çözülmesi",
        "pH dengeli yumuşak pamuklu pedlerle kurulama ve masaj"
      ]
    },
    {
      id: "teeth-cleaning",
      name: "Ultrasonik Diş Temizliği & Ağız Bakımı",
      description: "Özel sessiz ultrasonik ağız jetsleri ile diş etlerini yormadan, anestezi uygulamadan stres ve gürültüden uzak plak temizleme seansı.",
      duration: "40 dk",
      priceTRY: "1,400 TL",
      priceEUR: "€38",
      petType: "dogs",
      benefits: [
        "Sessiz dalga yayılımları sayesinde kesinlikle sakinleştirici gerektirmeyen temizleme",
        "Diş eti hassasiyetini girmek için bitkisel enzim koruyucu jeller",
        "Ağız kokusunu gideren tazeleyici organik nane yağı spreyi",
        "Ağız sağlığı analiz raporu ve veteriner uzman bilgilendirmesi"
      ]
    },
    {
      id: "puppy-grooming",
      name: "Yavru Dostların İlk Tıraş Ritüeli",
      description: "6 aydan küçük yavruların ömür boyu sürecek dostluğun ilk adımı. Makine seslerine alıştırıcı, ödül ve eğlence dolu özel başlangıç seansı.",
      duration: "75 dk",
      priceTRY: "1,100 TL",
      priceEUR: "€30",
      petType: "dogs",
      benefits: [
        "Makine titreşimleri ve ılık hava kurutucularına oyunlarla alıştırma",
        "Papatya özlü göz yakmayan organik bebek şampuanı ile yıkama",
        "Göz çevresi, patiler ve kuyruk etrafında son derece sakin makas rötuşları",
        "Sağlıklı dondurulmuş organik kemik suları ile pekiştirilen seanslar"
      ]
    },
    {
      id: "cat-grooming",
      name: "Kraliyet Kedi Bakımı",
      description: "Deneyimli kedi davranış uzmanlarımız eşliğinde yürütülen tam bir sakinlik seansı. Su stresi yaşatmadan tırnak ve kürk bakımı sağlanır.",
      duration: "90 dk",
      priceTRY: "2,500 - 3,500 TL",
      priceEUR: "€68 - €95",
      petType: "cats",
      benefits: [
        "Köpek seslerinden tamamen izole, sakin ve stresi sıfırlanmış kedi odası",
        "Organik botanik solüsyonlu durulamasız kuru köpük banyosu",
        "Kürke zarar vermeden düğüm açma ve ölü kürk arındırma seansı",
        "Profesyonel pati bakımı, tırnak kesimi ve göz çevresi hijyen kürü"
      ]
    },
    {
      id: "de-shedding-treatments",
      name: "Yoğun Tüy Dökümü Karşıtı Bakım",
      description: "Husky, Golden Retriever, Pomeranian veya İran kedisi gibi yoğun döküm yapan cinslerde biriken ölü tüylerin özel kozmetikler yardımıyla temizlenmesi.",
      duration: "100 dk",
      priceTRY: "1,800 - 2,800 TL",
      priceEUR: "€50 - €75",
      petType: "both",
      benefits: [
        "Tüy gözeneklerini rahatlatan zengin amino asit şampuan banyosu",
        "Güçlü sıkıştırılmış ılık hava jetleri ile kürk altı blow-out işlemi",
        "Özel tırmık fırçalar ve Furminator yardımıyla ölü tüylerin süpürülmesi",
        "Dökülmeyi engelleyen saç kökü besleyici canlandırıcı serum bakımları"
      ]
    },
    {
      id: "spa-wellness-packages",
      name: "Sultan\'ın Spa & Wellness Seçeneği",
      description: "Eşsiz bir duyusal rahatlama sanatoryumu. Mineralleri canlandıran Ölü Deniz çamur maskesi, termal hidro-masaj banyosu ve kürk cilası.",
      duration: "120 dk",
      priceTRY: "3,000 TL",
      priceEUR: "€80",
      petType: "both",
      benefits: [
        "Hava kirliliğine karşı Lût Gölü mineralleri içeren canlandırıcı çamur maskesi",
        "Eklem gerginliğini azaltan ısıtılmış ozonlu hidroterapi jakuzi masajı",
        "Organik aloe vera ile kuru pati ve burun ucu yoğun bakım maskesi",
        "Özel ipek fular tasarımı ve tüy ucu cashmere koku uygulaması"
      ]
    }
  ];
};

export const getTranslatedTeam = (lang: "en" | "tr"): TeamMember[] => {
  if (lang === "en") return TEAM_DATA;

  return [
    {
      name: "Caner Yazıcı",
      role: "Salon Yöneticisi & Master Köpek Stilisti",
      bio: "Paris ve Milano'da 12 yılı aşkın kuaförlük deneyimine sahip olan Caner, elit Avrupa kesim tarzını ve evcil dost odaklı stressiz bakım anlayışını İstanbul'un seçkin hayvanseverleriyle buluşturmak üzere Beyoğlu'nda Fur & Co.'yu kurdu.",
      image: TEAM_DATA[0].image
    },
    {
      name: "Elena Petrova",
      role: "Kedi Davranış Uzmanı & Baş Kedi Stilisti",
      bio: "Kedi bakımı ve psikolojisi alanında uluslararası sertifikaları bulunan Elena, sakinleştirici yaklaşımıyla tanınır. Aşırı heyecanlı İran veya British Shorthair kedilerinin tıraş seanslarını huzurlu bir uykuya dönüştürür.",
      image: TEAM_DATA[1].image
    },
    {
      name: "Emre Güler",
      role: "Kıdemli Stilist & Poodle Tasarım Uzmanı",
      bio: "Emre'nin tutkusu köpeklerin anatomik yapısına uygun geometrik kesimlerdir. Poodle cinsi köpekler için el makasıyla yaptığı tasarımlarla Avrupa'da birçok tasarım ve stil ödülü kazanmıştır.",
      image: TEAM_DATA[2].image
    }
  ];
};

export const getTranslatedTestimonials = (lang: "en" | "tr"): TestimonialItem[] => {
  if (lang === "en") return TESTIMONIALS_DATA;

  return [
    {
      id: "t-1",
      petName: "Pasha",
      ownerName: "Leyla Karadeniz",
      petBreed: "Ortaboy Oyuncak Poodle",
      review: "Fur & Co.'daki her seans Paris'te prestijli bir moda evine gitmek gibi. Pasha buradaki özel kemik suyu ikramlarına bayılıyor, Emre Bey'in el makası ise tek kelimeyle kusursuz. İstanbul'un en iyisi.",
      rating: 5,
      image: TESTIMONIALS_DATA[0].image
    },
    {
      id: "t-2",
      petName: "Cleo",
      ownerName: "Alexander Sterling",
      petBreed: "İran Kedisi",
      review: "İran kedim Cleo çok çabuk irkilir, bu yüzden tıraş ettirmekten çok çekiniyordum. Elena Hanım tam bir kedi fısıldayıcısı. Muhteşem sakin tavrı sayesinde hiç su kullanmadan ve bağımsız bağlamadan harika bir bakım yaptı. Cleo çok huzurluydu.",
      rating: 5,
      image: TESTIMONIALS_DATA[1].image
    },
    {
      id: "t-3",
      petName: "Raki",
      ownerName: "Mert Yılmaz",
      petBreed: "Golden Retriever",
      review: "Tüy dökümünü önleyici kürk bakımları olağanüstü. Raki diğer kuaförlerde hep tedirgin olurdu. Buradaki ekip sakinleştirici aromaterapi kullanarak harika bir fön ve tarama yaptı; haftalardır koltuğumda tek bir dökülmüş tüy yok!",
      rating: 5,
      image: TESTIMONIALS_DATA[2].image
    },
    {
      id: "t-4",
      petName: "Bella",
      ownerName: "Ceren Demir",
      petBreed: "Pomeranian Boo",
      review: "Onların FurMatch AI uygulamaları Bella'nın kuru tüyleri için neye ihtiyacı olduğunu tam olarak öngördü. Önerileriyle Hünkâr Spa paketini rezerve ettik, cildindeki tüm kızarıklık bitti. Mükemmel bir hizmet ve gördüğüm en estetik salon.",
      rating: 5,
      image: TESTIMONIALS_DATA[3].image
    },
    {
      id: "t-5",
      petName: "Puck",
      ownerName: "Jean-Loup Dupont",
      petBreed: "Fransız Bulldog",
      review: "Puck banyoda çok heyecanlanıp huysuzlanırdı, ancak kafessiz bahçe konsepti onu anında sakinleştirdi. Diğer mutlu dostlarla özgürce koştu, gurme kemik suyunu içti ve tek bir hırıltı bile çıkarmadan tırnakları mükemmel şekilde kesildi. Son derece profesyonel bakım!",
      rating: 5,
      image: TESTIMONIALS_DATA[4].image
    },
    {
      id: "t-6",
      petName: "Mimi",
      ownerName: "Selin Kaya",
      petBreed: "British Shorthair",
      review: "Elena Hanım'ın kesinlikle sihirli elleri var! British Shorthair cinsteki kedim Mimi normalde her tıraş seansından döndükten sonra günlerce yatak altında saklanırdı. Fur & Co'dan döndüğümüzden beri mırıl mırıl ve oyun dolu. Kedilere özel kat gerçekten tam bir huzur cenneti.",
      rating: 5,
      image: TESTIMONIALS_DATA[5].image
    }
  ];
};

export const getTranslatedGallery = (lang: "en" | "tr"): GalleryItem[] => {
  if (lang === "en") return GALLERY_DATA;

  return GALLERY_DATA.map((item, idx) => {
    let caption = item.caption;
    let title = item.title;

    switch (idx) {
      case 0:
        title = "Yuki — Kusursuz Japon Tarzı Makas Kesimi";
        caption = "Yuki'nin narin yüz yapısını ve mükemmel kıvrım hatlarını ön plana çıkaran ödüllü Japon tipi tıraş çalışması.";
        break;
      case 1:
        title = "Athena — Kraliyet Hacimlendirici Bakım";
        caption = "Athena'nın karışık duran kıvırcık tüylerinin simetrik, dengeli ve parlak bir hacimle usta ellerde canlandırılması.";
        break;
      case 2:
        title = "Teddy — Klasik Oyuncak Ayı Görünümü";
        caption = "Uzman kontur tıraşımız ile tüylü bukleleri inanılmaz sevimli, temiz ve yumuşak bir pelüş ayı görünümüne kavuşturduk.";
        break;
      case 3:
        title = "Herman — Lüks Kürk Canlandırma Kürü";
        caption = "Herman'ın kürk sıklığını hassasiyetle koruyarak tüy uçlarına yumuşaklık ve dengeli kontur sağlayan makas rötuşu.";
        break;
      case 4:
        title = "Raider — Geometrik El Makas Konturu";
        caption = "Yoğun ve ağır duran bir kürkü, evcil dostumuzun konforu için geometrik olarak dengelenmiş şık bir forma kavuşturmak.";
        break;
      case 5:
        title = "Rocco — Yüz Çevresi Detay Makas Şekillendirme";
        caption = "Rocco'nun göz çevresini açarak rahat görmesini sağlayan ve ona gösteriş katan sevimli yüz makas çalışması.";
        break;
      case 6:
        title = "Lana — İnce Kafa Detay Karakter Kesimi";
        caption = "Lana'nın mimiklerini vurgulayacak şekilde kademeli hacim katları içeren hassas ve temiz bir el makası çalışması.";
        break;
      case 7:
        title = "Biggie Smalls — Lüks Tarz Bakım & Kesim";
        caption = "Biggie Smalls'un sevimli, asil ve neşeli duruşunu kusursuz bir hassasiyetle ortaya çıkaran dapper makas dokunuşu.";
        break;
      case 8:
        title = "Nala — Olağanüstü Hacim Kurutma ve Kesim Showcase";
        caption = "Tüylere nefes kesici bir akışkanlık, zengin fön sıklığı ve harika bir form kazandıran birinci sınıf kurutma ve makas kürü.";
        break;
      case 9:
        title = "Princess Blue — İran Kedisi Kıtık Açma Ritüeli";
        caption = "Princess Blue'nun bulut gibi parıldayan tüy kütlesini geri getiren, acısız, tamamen stressiz alt kürk arındırma bakımı.";
        break;
      case 10:
        title = "Emir — İpeksi Parlaklık Mucize Değişimi";
        caption = "Dolaşmış ve cansız İran kedisi kürk liflerinin mükemmel akıcı ve pürüzsüz duran asil bir ipek kürke dönüştürülmesi.";
        break;
      case 11:
        title = "Cleo — Ozonlu Termal Jakuzi Masaj Şenliği";
        caption = "Özel termal yıkama, organik yulaf maskesi uygulaması ve sakin fön kurutma anlarını gösteren sevimli iki kare.";
        break;
    }

    return {
      ...item,
      title,
      caption
    };
  });
};

export const LOCALIZED_TEXTS = {
  en: {
    // Header & Footer
    openHours: "Tue - Sun: 09:30 - 19:30",
    locationDesc: "Tomtom, Beyoğlu",
    phoneNum: "+90 (212) 245 45 45",
    creativeStudio: "Creative Pet Studio",
    closedMondays: "Closed Mondays for total bubbles deep scrubs!",
    footerDesc: "Premium organic botanical bathing, master scissor-cutting, and behavior-led, stress-free luxury grooming in a historic playhouse garden inside Tomtom, Beyoğlu.",
    footerSocialTitle: "Join Our Pack on Instagram",
    placeholderSub: "your.happy.bestie@gmail.com",
    subBtn: "Join",
    subSuccess: "Success! Welcome to our happy pack!",
    rightsReserved: "© 2026 Fur & Co. Atelier. Crafted with total bubbly love in Istanbul.",
    
    // NAVIGATION
    navHome: "HOME",
    navAbout: "ABOUT US",
    navServices: "SERVICES",
    navFurMatch: "FURMATCH AI™",
    navGallery: "GALLERY",
    navTestimonials: "REVIEWS",
    navContact: "CONTACT",
    navBookNow: "BOOK NOW",

    // HOME PAGE
    heroTag: "ISTANBUL'S RETRO ATELIER FOR CUTE GUESTS",
    heroTitle: "Elegant & Playful Spa Care for Happy Besties!",
    heroSubtitle: "Bubbly baths, sweet herbal soaks, and cute scissored coats waiting for your dogs and cats in Tomtom, Beyoğlu. No cages, we provide pure cage-free comfort, endless love and healthy treats!",
    heroBookBtn: "Get Your Furry Ticket",
    heroMatchBtn: "Try FurMatch AI™ Matcher",
    statReviews: "Verified 5-Star Fluffy Reviews",
    statTeam: "Certified Master Beauticians & Feline Whisperers",
    statHistory: "Years Styling in Beyoğlu Playhouse",

    philosophyHeader: "REVOLUTIONARY ANIMAL-FIRST WELLNESS",
    philosophyTitle: "We Love Pets More Than Shiny Ribbons!",
    philosophyDesc: "At Fur & Co., we completely banished holds, scary loops, and claustrophobic isolation crates. Our spacious historical workshop is designed like an indoor kindergarten and luxury lounge combined.",
    philoPoint1: "No Sedation or Coercion",
    philoPoint1Desc: "Our behavior specialists build warm companion bonds utilizing organic freeze-dried liver rewards.",
    philoPoint2: "Pure Botanical Shampoos",
    philoPoint2Desc: "We exclusively formulate vegan, hypoallergenic herbal foams derived from sweet camomile and rose oils.",
    philoPoint3: "Soundproof Serenity Oases",
    philoPoint3Desc: "Our drying machines are fully soundproof, and anxious pets wear happy noise-isolating earmuffs.",

    menuHeader: "Soap & Water Delights Menu",
    menuSubtitle: "Indulge your fluffy companion in our signature organic therapies and hand-scissor haircuts.",
    menuExploreAll: "See All 10 Pet Spa Fun Treatments!",

    trustHeader: "SPARKLING SATISFACTION FOR EVERY BREED",
    trustTitle: "Why Elite Istanbul Families Choose Fur & Co.",
    trustCard1: "100% Cage-Free Garden",
    trustCard1Desc: "Our secure garden playground lets social dogs explore grass, chase balls, and relax with water sprinklers before and after grooming.",
    trustCard2: "Crystal View Window",
    trustCard2Desc: "A grand transparent glass separates our lounge from the styling tables. Watch your sweetheart being styled with total transparency.",
    trustCard3: "Feline Private Floor",
    trustCard3Desc: "Cats have a private soundproof floor, separate from dog views and auditory areas, with luxury play walls and organic catnip toys.",

    ctaTitle: "Want to book a shiny play-date?",
    ctaSubtitle: "Whether it's a double strawberry bubble shower, claws grinding, or master scissor design, secure your spot in two clicks!",
    ctaButton: "Book A Pamper Adventure Now!",

    // ABOUT US
    aboutTag: "EST. 2018 inside Istanbul",
    aboutTitle: "Our Happy Story & Furry Vibes!",
    aboutSubtitle: "Fur & Co. was established in an authentic historic playhouse inside Tomtom, Beyoğlu, to create a dreamy landmark salon where pets play, laugh, and get incredibly gorgeous!",
    storyTitle: "Once Upon a Bubble...",
    storyDesc: "Our founder, Caner Yazıcı, realized that dog salons in Milan, Paris, and Istanbul were often tense, sterile, clinical spaces centered on speed rather than play and comfort. Determined to build a place of uncontained happiness, Caner acquired a century-old historic playhouse in Tomtom and filled it with warm colorful velvet furniture, secure garden fountains, and expert hand-scissors. Today, we groom pets with high-fashion precision, treating claws and ears like absolute jewelry, while letting every guest roam free without any cages.",
    promisesHeader: "Our Pinky Promises",
    promisesTitle: "The Happy Studio Code!",
    promise1: "Human Grade Herbal Bubbles",
    promise1Desc: "Each bath uses only premium vegan extracts (aloe, oats, chamomile, sweet orange) suited for human infants.",
    promise2: "Zero Pain Talg Detangling",
    promise2Desc: "We never tear hair. We detangle knots using professional conditioning oils and premium soft-bristled carding tools.",
    promise3: "Stress-Free Behavior Paces",
    promise3Desc: "If a pet gets tired, we stop, have a rest play session with liver treats, and wait until they wag their tails again.",
    promise4: "Double Hair-Follicle Sanitizing",
    promise4Desc: "All scissors, air blower tubes, and ceramic tubs undergo a thorough double UV & heat disinfection cycle between guests.",
    teamHeader: "Meet Our Stylists",
    teamTitle: "Meet Our Sparkly Pet Buddies!",
    aboutCta: "Secure a Pamper Session!",

    // SERVICES
    servicesTag: "Fluffy Spa Treatment Catalog",
    servicesTitle: "Our Spa & Pamper Menu",
    servicesSubtitle: "Below is our complete haute-couture catalog of botanic hair treatments, hand-scissors modeling, and cosmetic teeth scaling. Tap any service to book instantly with pre-filled details!",
    benefitsLabel: "What Your Bestie Gets:",
    bookThisService: "Reserve This Therapy",
    customPacksHeader: "Confused which bubble bath fits best?",
    customPacksDesc: "Don't worry! Try our super cool, interactive FurMatch AI™ game tool. Just upload a sweet photo of your pet and we'll instantly draft a personalized, adorable hairstyle matches report chart!",
    customPacksBtn: "Play FurMatch AI™ Matcher",

    // GALLERY
    galleryTag: "Freshly Groomed Happy Pets",
    galleryTitle: "Fluffy Smiles Photo Book!",
    gallerySubtitle: "Feast your eyes on the miraculous transformations designed by our master stylists! We capture each guest's glowing confidence in front of our legendary yellow background.",
    allFilters: "All Coos",
    dogsFilter: "Proud Dogs",
    catsFilter: "Regal Cats",
    beforeText: "Before",
    afterText: "Happy Style!",
    lightboxAlt: "After Transformation!",
    closeBtn: "Close Display Window",

    // TESTIMONIALS
    testimonialsTag: "Happy Pampered Customers",
    testimonialsTitle: "Furry Customer Love Notes!",
    testimonialsSubtitle: "Read the heartwarming letters left by our beloved community of pet parents across Tomtom, Galata, Karaköy, Nişantaşı, and Bebek!",
    moreTales: "More Happy Tales In Istanbul!",

    // FURMATCH AI
    matchTag: "SMART COAT ALGORITHM GAME",
    matchTitle: "FurMatch AI Matcher",
    matchSubtitle: "Fill in the funny specifics about your pet bestie's current fur length, age, and personality, and our play-centric algorithm will formulate the ultimate custom recipes and bathing packs in a snap!",
    step1Title: "1. Pet Specs & Species",
    petNameLabel: "Pet Name",
    petSpeciesLabel: "Species Family",
    breedPlaceholder: "e.g. Toy Poodle, Tabby Cat, Husky",
    petAgeLabel: "Age Phase",
    puppyAge: "Tender Puppy/Kitten (< 1 Year)",
    adultAge: "Vibrant Adult (1 - 8 Years)",
    seniorAge: "Golden Senior (8+ Years)",
    step2Title: "2. Coat Type & Current Condition",
    furTypeLabel: "Fur Texture Style",
    curlyFur: "Curls / Thick Fluff",
    longFur: "Majestic Long Hair",
    shortFur: "Slick & Short",
    wireFur: "Wirehaired / Coarse",
    furConditionLabel: "Current Fur State",
    shinyState: "Shiny & Cute (Just Maintenance)",
    tangledState: "Messy Knots & Tangled",
    sheddingState: "Heavy Shedding Cyclone!",
    dryState: "Dry Skin & Itchy Scratches",
    step3Title: "3. Behavior & Play Routine",
    personalityLabel: "General Vibe / Personality",
    hyperPersonality: "Hyperactive Energetic Champ!",
    shyPersonality: "Shy, Gentle & Sensitive soul",
    relaxedPersonality: "Chill Sofa King / Queen",
    frequencyLabel: "Grooming Frequency Habit",
    freqRare: "Rarely (Once every few months)",
    freqOften: "Regularly (Once a month)",
    btnGenerate: "Calculate Fluffy Recipe",
    matchResultHeader: "Curated Spa Recipe Matching Results",
    recipeAlert: "This premium recipe has been calculated using FurMatch AI™ parameters. It provides the optimal skin healing and gloss results for ",
    recipeSummary: "Treatment Recipe Blueprint",
    recipeBtnBook: "Book This Happy Recipe",
    recipeBtnReset: "Reformulate Another Recipe",

    // BOOKING
    bookingTag: "Playful Concierge Desk",
    bookingTitle: "Book Your Pet's Spa Ticket",
    bookingSubtitle: "Reserve a shiny bubble bath, master scissor trim, or organic berry wash down in Beyoğlu in just under two minutes!",
    step1Parent: "1. Parent Information",
    ownerLabel: "Your Name *",
    ownerPlaceholder: "e.g. Maria Cloud",
    phoneLabel: "Phone Contact *",
    phonePlaceholder: "e.g. +90 (555) 123 4567",
    emailLabel: "Email Address *",
    emailPlaceholder: "e.g. maria@gmail.com",
    step2Pet: "2. Pet Guest & Salon Treatments",
    petNameFormLabel: "Pet's Name",
    petTypeFormLabel: "Animal Species",
    dogBestie: "Doggy Bestie",
    catBestie: "Kitty Bestie",
    menuFormLabel: "Desired Spa Menu",
    step3Slots: "3. Choose Date & Time Slots",
    prefDateLabel: "Preferred Date *",
    prefTimeLabel: "Available Hour Windows",
    openSlot: "Open",
    hurrySlot: "Hurry!",
    lockedSlot: "Locked",
    step4Notes: "4. Cute Styling Notes",
    notesLabel: "Share your special instructions",
    notesPlaceholder: "e.g. hates heavy blower noise, prefers organic lavender shampoo, loves tiny blue ribbons in her ears!...",
    btnSubmitForm: "Submit Booking Request",
    validationErr: "Oops! Please remember to specify your parent name, phone number, and preferred date!",
    successStamp: "OK!",
    ticketTitle: "SPA TICKET GENERATED!",
    ticketCode: "RESERVATION CODE:",
    ticketOwner: "Pet Owner Parent",
    ticketPet: "Animal Guest",
    ticketTreatment: "Chosen Treatment",
    ticketReserved: "Reserved Time Slot",
    ticketNotes: "Styling Notes",
    ticketDiscl: "Please bring your pet 10 minutes before their appointment so they can enjoy our signature bone-broth soup and relax on our garden patio before grooming!",
    btnPrint: "Print Ticket",
    btnPlanAnother: "Plan Another Visit",

    // CONTACT
    contactTag: "Let's Hang Out Together",
    contactTitle: "Say Hello & Find Us!",
    contactSubtitle: "Our cozy pet paradise is located inside a beautiful historic playhouse with a warm garden in Tomtom, Beyoğlu!",
    addressTitle: "Playhouse Address",
    addressVal: "Tomtom Mahallesi, İstiklal Caddesi No: 162/A, 34433 Beyoğlu, Istanbul, Türkiye",
    phoneTitle: "Call Our Concierges",
    mailTitle: "Fuzzy Electronic Mail",
    playHoursTitle: "Play Hours",
    faqHeader: "Our Tiny Rules & FAQs",
    gpsTitle: "Live Interactive Google Map",
    gpsBtn: "Get Directions",
    dropNoteTitle: "Drop Us a Happy Note!",
    contactName: "YOUR CUTE NAME",
    contactEmail: "YOUR EMAIL",
    contactSubj1: "Ask About Bubble Grooming",
    contactSubj2: "Birthday Pet Packages",
    contactSubj3: "Work With Our Play Team",
    contactMsgPlaceholder: "WRITE US A SWEET STORY OR ASK QUESTIONS...",
    contactSubmitBtn: "Send Message",
    contactSuccessTitle: "Message Sent Successfully!",
    contactSuccessDesc: "We've caught your lovely note! Our fun salon managers will respond to your email in a splash!"
  },
  tr: {
    // Header & Footer
    openHours: "Salı - Paz: 09:30 - 19:30",
    locationDesc: "Tomtom, Beyoğlu",
    phoneNum: "+90 (212) 245 45 45",
    creativeStudio: "Yaratıcı Evcil Hayat Stüdyosu",
    closedMondays: "Derin köpük banyosu temizlikleri nedeniyle Pazartesi günleri kapalıyız!",
    footerDesc: "Beyoğlu Tomtom'daki tarihi stüdyo bahçemizde organik botanik banyolar, el makası kesimleri ve davranış odaklı stressiz lüks kuaförlük hizmetleri sunuyoruz.",
    footerSocialTitle: "Instagram Sürümüze Katılın",
    placeholderSub: "sevimli.dostunuz@gmail.com",
    subBtn: "Katıl",
    subSuccess: "Harika! Sürümüze hoş geldiniz!",
    rightsReserved: "© 2026 Fur & Co. Atelier. İstanbul'da sevgiyle ve köpüklerle tasarlanmıştır.",

    // NAVIGATION
    navHome: "ANASAYFA",
    navAbout: "HAKKIMIZDA",
    navServices: "FİYAT MENÜSÜ",
    navFurMatch: "FURMATCH AI™",
    navGallery: "GALERİ",
    navTestimonials: "YORUMLAR",
    navContact: "İLETİŞİM",
    navBookNow: "RANDEVU AL",

    // HOME PAGE
    heroTag: "SEVİMLİ DOSTLAR İÇİN İSTANBUL'UN RETRO STÜDYOSU",
    heroTitle: "Mutlu Dostlar İçin Şık ve Eğlenceli Spa!",
    heroSubtitle: "Beyoğlu Tomtom Mahallesi'nde sevimli dostlarınız için köpüklü banyolar, organik şampuanlar ve harika makas kesimleri sizi bekliyor. Kafesler yok, bolca sevgi ve sağlıklı leziz ikramlar var!",
    heroBookBtn: "Hemen Randevu Al!",
    heroMatchBtn: "FurMatch AI™ Oyununu Dene",
    statReviews: "Doğrulanmış 5 Yıldızlı Sevimli Yorumlar",
    statTeam: "Sertifikalı Profesyonel Stilistler & Kedi Davranış Liderleri",
    statHistory: "Beyoğlu Tarihi Stüdyosunda Stil Yılları",

    philosophyHeader: "DOST ODAKLI SAĞLIK DEVRİMİ",
    philosophyTitle: "Dostlarımızı Parlak Tokalardan Çok Seviyoruz!",
    philosophyDesc: "Fur & Co.'da kafesleri, engelleyici emniyet kemerlerini ve klostrofobik dar bekleme alanlarını tamamen kaldırdık. Geniş tarihi salonumuz, oyun alanı ve lüks bekleme salonunu bir araya getiriyor.",
    philoPoint1: "Sakinleştirici/İlaçsız Yaklaşım",
    philoPoint1Desc: "Davranış uzmanlarımız, dondurularak kurutulmuş organik ödül mamaları aracılığıyla dostlarımızla sevgi dolu arkadaşlık bağları kurar.",
    philoPoint2: "Saf Botanik Şampuanlar",
    philoPoint2Desc: "Tamamen sevimli dostlarımızın ciltlerine özel, organik papatya ve gül yağlarından üretilmiş hipoalerjenik vegan köpükler kullanıyoruz.",
    philoPoint3: "Sessiz ve Huzurlu Kurutma",
    philoPoint3Desc: "Kurutma makinelerimiz tamamen sessiz çalışır, heyecanlı veya endişeli dostlarımız için özel ses yalıtım kulaklıkları takılır.",

    menuHeader: "Su & Köpük Mutluluk Menüsü",
    menuSubtitle: "Evcil dostlarınızı imza organik bakımlarımız ve el makası saç kesimi hizmetlerimizle şımartın.",
    menuExploreAll: "Tüm 10 Spa ve Bakım Hizmetini Görün!",

    trustHeader: "HER IRK İÇİN PARILDAYAN GÜVENİLİRLİK",
    trustTitle: "İstanbul'un Seçkin Aileleri Neden Fur & Co.'yu Seçiyor?",
    trustCard1: "Kafessiz Özgür Bahçe Alanı",
    trustCard1Desc: "Güvenli bahçe oyun alanımızda sevimli dostlar, bakımdan önce ve sonra çimlerde koşabilir, su fıskiyeleriyle oynayabilirler.",
    trustCard2: "Şeffaf Görüş Penceresi",
    trustCard2Desc: "Bekleme salonumuzla bakım odasını dev bir şeffaf cam ayırır. Dostunuzun nasıl sevgiyle tarandığını her an çıplak gözle izleyebilirsiniz.",
    trustCard3: "Kediler İçin Özel Kat",
    trustCard3Desc: "Kediler, köpek sesleri ve görüntülerinden tamamen arındırılmış sakin bir katta, kedi tırmanma duvarları ve organik oyun parkıyla şımartılır.",

    ctaTitle: "Köpüklü bir gün rezerve etmek ister misiniz?",
    ctaSubtitle: "Çift aşamalı organik banyo, tırnak törpüsü veya baştan ayağa el makası kesimi için randevunuzu iki tıkla güvenle oluşturun!",
    ctaButton: "Randevu Biletini Şimdi Al!",

    // ABOUT US
    aboutTag: "M.S. 2018 İstanbul'un Kalbinde",
    aboutTitle: "Mutlu Hikayemiz & Eğlenceli Enerjimiz!",
    aboutSubtitle: "Fur & Co. kedi ve köpeklerin oyun oynayarak, eğlenerek ve harika bir görünüme kavuşarak vakit geçirebilecekleri rüya stüdyoyu yaratmak amacıyla Tomtom Beyoğlu'nda kuruldu!",
    storyTitle: "Bir Varmış, Bir Köpük Varmış...",
    storyDesc: "Kurucumuz Caner Yazıcı, Milano, Paris ve İstanbul'daki evcil hayvan salonlarının çoğunlukla soğuk, steril, dostların rahatından ziyade hıza odaklanan alanlar olduğunu fark etti. Koşulsuz mutluluğu barındıran bir stüdyo inşa etmeye karar veren Caner, Tomtom'da yüz yıllık tarihi bir tiyatro sahnesini devraldı ve içini kadife koltuklar, yeşil bahçeler ve en kaliteli el makasları ile donattı. Bugün evcil hayvanları asil bir takı gibi özenle tıraş ediyor, her misafirimizi kafessiz ve özgürce ağırlıyoruz.",
    promisesHeader: "Pembe Sözlerimiz",
    promisesTitle: "Mutlu Stüdyo İlkelerimiz!",
    promise1: "Bebek Cildine Uygun Bitkisel Köpükler",
    promise1Desc: "Banyolarda kullanılan tüm şampuanlar, insan bebeklerine dahi zarar vermeyecek organik bileşenlerden (aloe vera, papatya vb.) seçilir.",
    promise2: "Kıtık Açmada Sıfır Acı",
    promise2Desc: "Tüyleri asla asılarak çekmiyoruz. Kıtıkları özel bakım yağları ve esnek telli fırçalarla canlarını yakmadan sabırla açıyoruz.",
    promise3: "Stressiz Davranış Tempomuz",
    promise3Desc: "Dostumuz yorulduğunda tıraşı durdurur, sevimli ödüllerle mola verir, kuyruklarını sevinçle sallayana kadar sakinleşmelerini bekleriz.",
    promise4: "Çift Aşamalı Ultraviyole Dezenfeksiyon",
    promise4Desc: "Makaslar, kurutucu boruları ve seramik banyo küvetleri her misafir arasında termal ve UV dezenfeksiyon tünelinden geçer.",
    teamHeader: "Stilistlerimiz",
    teamTitle: "Uzman Ekibimizle Tanışın!",
    aboutCta: "Şımartan Bir Seans Rezerve Edin!",

    // SERVICES
    servicesTag: "Sevimli Dostumuzun Spa Kataloğu",
    servicesTitle: "Spa & Bakım Menümüz",
    servicesSubtitle: "Aşağıda organik tüy bakımları, el makası modellemeleri ve ultrasonik diş temizliği hizmetlerimizin detaylı fiyat listesi yer almaktadır. Randevu almak için dilediğiniz terapiyi seçebilirsiniz!",
    benefitsLabel: "Dostunuzun Kazanacağı Faydalar:",
    bookThisService: "Bu Terapiyi Rezerve Et",
    customPacksHeader: "Hangi köpük banyosunun uygun olduğunu seçemediniz mi?",
    customPacksDesc: "Endişelenmeyin! Süper eğlenceli ve interaktif FurMatch AI™ oyunumuzu deneyin. Dostunuzun özelliklerini girin, en ideal bakım kombinasyonu reçetesini anında hesaplayalım!",
    customPacksBtn: "FurMatch AI™ Oyununu Oyna",

    // GALLERY
    galleryTag: "Yeni Tıraş Olmuş Mutlu Dostlar",
    galleryTitle: "Sevimli Gülümsemeler Kitabı!",
    gallerySubtitle: "Uzman stilistlerimiz tarafından tasarlanan mucizevi değişimlere tanık olun! Her misafirimizin neşesini imzalı sarı fonumuzun önünde kareliyoruz.",
    allFilters: "Hepsi",
    dogsFilter: "Gururlu Köpekler",
    catsFilter: "Soylu Kediler",
    beforeText: "Önce",
    afterText: "Yeni Tarz!",
    lightboxAlt: "Değişimden Sonra!",
    closeBtn: "Kapat",

    // TESTIMONIALS
    testimonialsTag: "Mutlu ve Şımartılmış Dostlarımız",
    testimonialsTitle: "Sevimli Sevgi Mektupları!",
    testimonialsSubtitle: "Tomtom, Galata, Karaköy, Nişantaşı ve Bebek genelindeki harika evcil hayvan ailelerimiz tarafından yazılmış mektupları okuyun!",
    moreTales: "İstanbul'un Diğer Mutlu Hikayeleri!",

    // FURMATCH AI
    matchTag: "AKILLI KÜRK ANALİZ ALGORİTMASI",
    matchTitle: "FurMatch AI Eşleştirici",
    matchSubtitle: "Dostunuzun tüy sıklığı, yaşı ve karakteriyle ilgili bilgileri girin, oyun tabanlı akıllı algoritmamız en uygun kozmetikleri ve banyo tariflerini anında önersin!",
    step1Title: "1. Dostumuzun Genel Özellikleri",
    petNameLabel: "Dostumuzun Adı",
    petSpeciesLabel: "Türü / Familyası",
    breedPlaceholder: "Örn. Toy Poodle, Van Kedisi, Husky",
    petAgeLabel: "Yaş Grubu",
    puppyAge: "Yavru Dost (< 1 Yaş)",
    adultAge: "Enerjik Yetişkin (1 - 8 Yaş)",
    seniorAge: "Tecrübeli Kıdemli (8+ Yaş)",
    step2Title: "2. Kürk Tipi & Mevcut Kürk Durumu",
    furTypeLabel: "Tüy Tipi / Dokusu",
    curlyFur: "Kıvırcık / Hacimli Kürklü",
    longFur: "Görkemli Uzun Tüylü",
    shortFur: "Kısa & Düz Tüylü",
    wireFur: "Sert / Tel Tüylü",
    furConditionLabel: "Mevcut Kürk Durumu",
    shinyState: "Sağlıklı & Parlak (Destek Bakımı)",
    tangledState: "Karışmış & Kıtıklı Kürk",
    sheddingState: "Yoğun Tüy Dökümü Fırtınası!",
    dryState: "Kuru Cilt & Kaşıntı Belirtileri",
    step3Title: "3. Davranış & Günlük Yaşam",
    personalityLabel: "Genel Yaşam Tarzı / Karakteri",
    hyperPersonality: "Hiperaktif Yerinde Duramayan Şampiyon!",
    shyPersonality: "Utangaç, Sakin & Hassas Ruhlu",
    relaxedPersonality: "Keyifçi Koltuk Kralı / Kraliçesi",
    frequencyLabel: "Kuaför Sıklığı Alışkanlığı",
    freqRare: "Nadiren (Birkaç ayda bir)",
    freqOften: "Düzenli (Ayda en az bir kez)",
    btnGenerate: "Sevimli Detayları Analiz Et!",
    matchResultHeader: "Özel Üretim Kürk Bakım Sonuçları!",
    recipeAlert: "Bu premium kuaförlük reçetesi, FurMatch AI™ algoritmaları tarafından hassasiyetle hesaplanmıştır. En hızlı kürk parlaklığı ve sağlıklı cilt canlılığı sonuçlarını şu dostumuz için sağlar: ",
    recipeSummary: "Spa Uygulama Reçetesi Detayları",
    recipeBtnBook: "Bu Harika Bakımı Şimdi Rezerve Et!",
    recipeBtnReset: "Yeni Bir Dostu Analiz Et",

    // BOOKING
    bookingTag: "Sevimli Rezervasyon Deski",
    bookingTitle: "Dostunuz İçin Spa Biletini Alın!",
    bookingSubtitle: "Beyoğlu'ndaki stüdyomuzda sıcak şampuan banyosu, el makası tıraşı veya botanik masajlar için yerinizi 2 dakikada ayırtın!",
    step1Parent: "1. Veli / Sahip Bilgileri",
    ownerLabel: "Adınız Soyadınız *",
    ownerPlaceholder: "Örn. Maria Cloud",
    phoneLabel: "Telefon Numaranız *",
    phonePlaceholder: "Örn. +90 (555) 123 4567",
    emailLabel: "E-Posta Adresiniz *",
    emailPlaceholder: "Örn. maria@gmail.com",
    step2Pet: "2. Evcil Misafir & Stüdyo Bakımı",
    petNameFormLabel: "Dostumuzun Adı",
    petTypeFormLabel: "Hayvan Türü",
    dogBestie: "Köpek Bestie",
    catBestie: "Kedi Bestie",
    menuFormLabel: "İstediğiniz Spa Terapi Paketi",
    step3Slots: "3. Tarih & Saat Dilimi Seçimi",
    prefDateLabel: "Tercih Edilen Randevu Tarihi *",
    prefTimeLabel: "Müsait Zaman Pencereleri",
    openSlot: "Açık",
    hurrySlot: "Acele Edin!",
    lockedSlot: "Dolu",
    step4Notes: "4. Sevimli Stil Notları",
    notesLabel: "Dostunuz için özel isteklerinizi paylaşın",
    notesPlaceholder: "Örn. kurutucu sesinden biraz korkar, organik lavanta şampuanı tercih ederiz, saçlarına sevimli mavi kurdele takılmasını sever...",
    btnSubmitForm: "Randevu Talebini Gönder!",
    validationErr: "Lütfen adınızı, telefonunuzu ve tercih ettiğiniz randevu tarihini belirtmeyi unutmayın!",
    successStamp: "ONAY!",
    ticketTitle: "SPA GİRİŞ BİLETİ OLUŞTURULDU!",
    ticketCode: "REZERVASYON NUMARASI:",
    ticketOwner: "Evcil Hayvan Velisi",
    ticketPet: "Sevimli Evcil Misafir",
    ticketTreatment: "Seçilen Terapi Paketi",
    ticketReserved: "Rezerve Edilen Zaman",
    ticketNotes: "Kuaför Stil Notları",
    ticketDiscl: "Lütfen evcil dostunuzu randevusundan 10 dakika önce getirin; böylece bakıma başlamadan önce lezzetli kemik sularını yudumlayıp bahçede koşturabilirler!",
    btnPrint: "Bileti Yazdır",
    btnPlanAnother: "Yeni Bir Randevu Planla",

    // CONTACT
    contactTag: "Birlikte Vakit Geçirelim!",
    contactTitle: "Merhaba Deyin & Bizi Bulun!",
    contactSubtitle: "Sevimli evcil hayvan cennetimiz, Beyoğlu Tomtom Mahallesi'nde yer alan yemyeşil bahçeli şık tarihi playhouse binasındadır!",
    addressTitle: "Stüdyomuzun Adresi",
    addressVal: "Tomtom Mahallesi, İstiklal Caddesi No: 162/A, 34433 Beyoğlu, İstanbul, Türkiye",
    phoneTitle: "Rezervasyon Deski",
    mailTitle: "Sevimli E-Posta Kutumuz",
    playHoursTitle: "Çalışma Saatleri",
    faqHeader: "Minik Kurallarımız & SSS",
    gpsTitle: "İnteraktif Beyoğlu Haritası ve Navigasyon",
    gpsBtn: "Yol Tarifi Al",
    dropNoteTitle: "Bize Keyifli Bir Mesaj Yazın!",
    contactName: "SEVİMLİ ADINIZ",
    contactEmail: "E-POSTA ADRESİNİZ",
    contactSubj1: "Köpüklü Bakımlar Hakkında Soru Sor",
    contactSubj2: "Doğum Günü Dost Paketleri",
    contactSubj3: "Ekibimizle Çalışmak İçin Başvuru",
    contactMsgPlaceholder: "BİZE SEVİMLİ BİR ÖYKÜ YAZIN VEYA SORULARINIZI SORUN...",
    contactSubmitBtn: "Mesajı Gönder",
    contactSuccessTitle: "Mesajınız Alındı!",
    contactSuccessDesc: "Harika mektubunuzu aldık! Güler yüzlü salon müdürlerimiz e-posta adresinize çok kısa sürede dönüş yapacaktır!"
  }
};
