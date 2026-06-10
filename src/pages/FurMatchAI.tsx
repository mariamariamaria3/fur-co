import React, { useState } from "react";
import { useAppNavigation } from "../components/Router";
import { FurMatchRequest, FurMatchResult } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Scissors, Syringe, AlertTriangle, ListChecks, CalendarRange, ShoppingBag, ClipboardList, RefreshCw, Send, CheckCircle } from "lucide-react";

export const FurMatchAI: React.FC = () => {
  const { navigate, language } = useAppNavigation();
  const [formData, setFormData] = useState<FurMatchRequest>({
    petName: "",
    petType: "Dog",
    breed: "",
    age: "",
    furType: "Curly Curls",
    furCondition: "Normal",
    personality: "Friendly & Social",
    groomingFrequency: "Every 4 Weeks",
  });

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState<FurMatchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const stepsDescriptions = language === "en" ? [
    "Contacting Fur & Co. master play therapists...",
    "Measuring happy tails and whisker density metrics...",
    "Preparing sensitive skin herbal formulas and lavender bubble baths...",
    "Success! Your pet's custom grooming recipe is ready!"
  ] : [
    "Fur & Co. banyo koordinatörleriyle iletişim kuruluyor...",
    "Kuyruk sallama ve tüy sıklığı ölçümleri yapılıyor...",
    "Hassas ciltler için şifalı bitki ve lavantalı banyo köpüğü hazırlanıyor...",
    "Harika! Sevimli dostunuzun özel şımartılma seansı reçetesi hazır!"
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const runDiagnostics = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.breed) {
      setError(
        language === "en"
          ? "Oops! Please write down your pet's cute breed (or crossbreed) first!"
          : "Hay aksi! Lütfen önce dostunuzun ırkını (veya kırmasını) yazın!"
      );
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    // Bouncy loading text intervals
    const interval = setInterval(() => {
      setLoadingStep((prev) => {
        if (prev < stepsDescriptions.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 1200);

    const generateLocalReport = (): FurMatchResult => {
      const isTurkish = language === "tr";
      const petType = formData.petType;
      const breed = formData.breed;
      const petName = formData.petName;
      const furCondition = formData.furCondition;

      const isCat = petType?.toLowerCase().includes("cat");
      const isPoodleLike = breed?.toLowerCase().includes("poodle") || breed?.toLowerCase().includes("doodle") || breed?.toLowerCase().includes("bichon");
      
      let packageName = isTurkish ? "Boğaziçi İpek Bakımı" : "The Bosphorus Silk Treatment";
      let packagePrice = "2,200 TRY / €65";
      let treatmentSummary = isTurkish 
        ? `${petName || "Pati"} isimli dostumuzun mükemmel ${breed} kürkü için özel olarak tasarlanmış bir seans. Şehir tozuna karşı nemlendirme, düğüm açma ve canlandırıcı cilt bakımına odaklanır.`
        : `A curated treatment designed specifically for ${petName || "Sultan"}'s exquisite ${breed} coat. Focusing on hydration, premium detangling, and restorative skincare to counter urban dust.`;
      
      let recommendedServices = isTurkish ? [
        "Organik ipek proteini şampuanı ile imza çift yıkama",
        "Hassas cildi yatıştırmak için nemlendirici botanik ozon banyosu",
        "Hacim kazandırmak için fön ve hassas el fırçalaması",
        "Termodinamik korumalı argan yağı içerikli tüy parlatma cilası"
      ] : [
        "Signature double wash with organic silk-protein shampoo",
        "Hydrating botanical ozone bubble bath to soothe sensitive skin",
        "Symphony hand-drying & custom blownout for volume",
        "Argan-infused coat glaze with thermodynamic protection"
      ];
      
      let careRoutine = isTurkish
        ? "Lavantalı fısfıs sprey ile günlük nemlendirme ve ardından kaliteli bir tüy açma tarağıyla ince detay fırçalaması."
        : "Daily misting with lavender water spray, followed by detailing with an high-end English pin brush.";
      
      let productSuggestions = isTurkish ? [
        "Fur & Co. Özel Organik İpek Şampuanı",
        "Fas Botanik Kürk İksiri",
        "Papatya Özlü Statik Önleyici Tüy Açma Spreyi"
      ] : [
        "Fur & Co. Signature Organic Silk Shampoo",
        "Moroccan Botanical Coat Elixir",
        "Anti-Static Chamomile Grooming Mist"
      ];
      
      let hygieneRecommendations = isTurkish
        ? "Özel papatya özlü kulak temizleme solüsyonu, gül sulu göz temizleme pedleri ve antibakteriyel pati koruyucu losyon."
        : "Specialized chamomile ear irritation rinse, rose water eye grooming squares, and standard antibacterial paw relief lotion.";
      
      let schedule = isTurkish
        ? "Kürk sağlıklı dokusunu korumak ve dökülmeyi en aza indirmek için her 4 ila 5 haftada bir."
        : "Every 4 to 5 weeks for maintaining optimal texture and minimizing dander.";
   
      if (isCat) {
        packageName = isTurkish ? "Kraliyet Acem Kadife Ritüeli" : "The Persian Royal Velvet Ritual";
        packagePrice = "2,600 TRY / €75";
        treatmentSummary = isTurkish
          ? `${breed} dostumuzun doğal sebum dengesini korumak için hazırlanmış, su içermeyen veya hassas köpüklü banyo seansı. Kraliyet konforu arayan kediler için idealdir.`
          : `A luxurious waterless or gentle foam-bath option crafted to maintain the natural sebum balance of your ${breed}. Ideal for cats who demand royalty.`;
        
        recommendedServices = isTurkish ? [
          "Katyonik amino asitli kuru köpük banyosu veya ılık su masajı",
          "İnce tarama ve yoğun tüy dökülmesine karşı hassas alt kürk bakımı",
          "Pati koruyucu çay ağacı yağı bakımı ve tırnak manikürü",
          "Cilt rahatlığı için organik mısır nişastası ve aloe tozu uygulaması"
        ] : [
          "Cationic amino-acid dry foam cleanse or warm water scrub",
          "Fine carding and intensive undercoat de-shedding treatment",
          "Protective paw tea tree oil massage & claws manicure",
          "Organic cornstarch-aloe dusting for skin comfort"
        ];
        
        careRoutine = isTurkish
          ? "Kürkün etrafındaki kıtıklaşmayı önlemek için haftada üç kez çelik tüy spatulası ile fırçalama."
          : "Gentle comb-through using a steel grooming rake three times weekly to prevent matting around ruffs and hocks.";
      } else if (isPoodleLike) {
        packageName = isTurkish ? "Beyoğlu Couture Sanatsal Tıraş Seansı" : "The Beyoğlu Couture Sculpting Session";
        packagePrice = "3,200 TRY / €95";
        treatmentSummary = isTurkish
          ? `Lüle lüle kıvırcık tüyler için stil yönlendirme seansı. ${petName || "Sultan"} isimli dostumuza kıvrak, sevimli görüm kazandırmak için el makasıyla özel sanatsal kesim.`
          : `Tailor-made styling for your curls. Perfected with advanced hand-scissor detailing to give ${petName || "Sultan"}'s that modern, structured silhouette.`;
        
        recommendedServices = isTurkish ? [
          "Termal buhar banyosu eşliğinde lavantalı derin arındırıcı yıkama",
          "Göz çevresi lekelerini temizlemek ve tüyleri parlatmak için yaban mersinli hipoalerjenik ped",
          "Seçkin model tasarımına göre el makasıyla özel sanatsal kesim seansı",
          "Keratin maskesi koruması ve özel kalıcı koku misti uygulaması"
        ] : [
          "Deep clarifying lavender wash with thermal spa steam",
          "Hypoallergenic blueberry facial cleanser to brighten fur",
          "Symphony hand-scissor styling customized to show or teddy-bear standard",
          "Keratin shield therapy & customized scent misting"
        ];
      } else if (furCondition?.toLowerCase().includes("dry") || furCondition?.toLowerCase().includes("matt")) {
        packageName = isTurkish ? "Haliç Koruyucu Shea Yağı Masajı" : "The Golden Horn Shea Restorative Balm";
        packagePrice = "2,500 TRY / €72";
        treatmentSummary = isTurkish
          ? `${petName || "Pati"} isimli dostumuzun kürkündeki kıtıkları gidermek ve kurulukları nem kilidiyle çözmek üzere özel olarak formüle edilmiş yoğun bakım masajı.`
          : `An intensive skin and hair moisture lock formulated to resolve mild undercoat matting and replenish moisture deficits in ${petName || "Sultan"}'s coat.`;
        
        recommendedServices = isTurkish ? [
          "Ilık organik hindistan cevizi ve shea yağı maskesi",
          "Ilık spa buhar havuzunda el ile profesyonel kıtık açma terapisi",
          "Besleyici avokado yağı ile derin tüy banyosu",
          "Kırık tüy onarımı ve parlak koruyucu kürk cilası"
        ] : [
          "Warm organic coconut & shea butter pre-conditioning mask",
          "Manual knot-release therapy under warm spa mist pool",
          "Replenishing avocado oil deep-wash treatment",
          "Split-end repair and protection glaze coat treatment"
        ];
      }

      return {
        packageName,
        packagePrice,
        treatmentSummary,
        recommendedServices,
        careRoutine,
        productSuggestions,
        hygieneRecommendations,
        schedule
      };
    };

    try {
      const response = await fetch("/api/furmatch-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, language }),
      });

      if (!response.ok) {
        console.warn("Backend API not reachable (could be a static export context like Vercel). Using premium client-side diagnostic fallback.");
        const reportData = generateLocalReport();
        setResult(reportData);
        return;
      }

      const reportData: FurMatchResult = await response.json();
      setResult(reportData);
    } catch (err: any) {
      console.warn("API request failed. Processing client-side diagnostic fallback...", err);
      const reportData = generateLocalReport();
      setResult(reportData);
    } finally {
      clearInterval(interval);
      setLoading(false);
      setLoadingStep(0);
    }
  };

  const handleBookRecommendation = () => {
    if (result) {
      navigate("booking", {
        packageName: result.packageName,
        petName: formData.petName,
        petType: formData.petType.toLowerCase() === "cat" ? "cat" : "dog",
        notes: `Bespoke FurMatch AI Sparkly Recommendation: ${result.packageName} (${result.packagePrice}). Recommended Schedule: ${result.schedule}.`
      });
    }
  };

  return (
    <div className="pt-24 font-sans text-charcoal bg-play-cream font-sans">
      {/* Playful Header */}
      <section className="bg-play-blue text-charcoal py-20 px-6 relative text-center border-b-6 border-charcoal">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#ffffff_2px,transparent_2px)] [background-size:20px_20px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-play-yellow border-2 border-charcoal rounded-full text-charcoal text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#3D2C24] font-sans">
            <Sparkles className="w-3.5 h-3.5 animate-bounce" /> {language === "en" ? "Magic Matchmaker Game!" : "Sihirli Tarz Eşleştirici!"}
          </div>
          <h1 className="font-serif text-5xl md:text-7xl font-black text-charcoal tracking-wide">
            {language === "en" ? "FurMatch " : "Pati "}<span className="text-white drop-shadow-[2.5px_2.5px_0px_rgba(61,44,36,1)]">{language === "en" ? "AI Matcher!" : "Akıllı Analiz!"}</span>
          </h1>
          <div className="w-24 h-1.5 bg-play-orange border-2 border-charcoal rounded-full mx-auto" />
          <p className="text-charcoal-light font-bold text-sm md:text-base leading-relaxed tracking-wide max-w-2xl mx-auto font-sans">
            {language === "en"
              ? "Ready for a cute surprise? Tell us about your pet's funny personality and soft coat, and our magical AI matching system will instantly draft their dream spa day recipe!"
              : "Tatlı bir sürprize hazır mısınız? Dostunuzun eğlenceli karakterini ve kürk yapısını belirtin, akıllı eşleştirme algoritması onun rüya banyo tarifini anında hazırlasın!"}
          </p>
        </div>
      </section>

      {/* Main Diagnostic body */}
      <section className="bg-play-cream py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            {/* Loading state rendering with happy bubbles */}
            {loading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="bg-white border-3 border-charcoal p-12 md:p-16 text-center space-y-8 rounded-3xl shadow-[6px_6px_0px_0px_#3D2C24] flex flex-col items-center justify-center min-h-[420px]"
              >
                <div className="relative">
                  <div className="w-20 h-20 rounded-full border-4 border-play-pink border-t-play-blue animate-spin" />
                  <Sparkles className="w-8 h-8 text-play-orange absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-bounce" />
                </div>
                <div className="space-y-3.5 max-w-md">
                  <h3 className="font-serif text-3xl font-black text-charcoal">
                    {language === "en" ? "Brewing the Bubble Bath!" : "Köpük Banyosu Ayarlanıyor!"}
                  </h3>
                  <p className="text-xs text-play-orange font-black uppercase tracking-widest font-sans">{stepsDescriptions[loadingStep]}</p>
                </div>
              </motion.div>
            )}

            {/* Diagnostic Form parameters in thick lines */}
            {!loading && !result && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="bg-white border-3 border-charcoal p-8 md:p-12 rounded-3xl shadow-[6px_6px_0px_0px_#3D2C24] space-y-10"
              >
                <div className="border-b-2 border-charcoal/10 pb-6">
                  <h2 className="font-serif text-3xl font-black text-charcoal tracking-wide flex items-center gap-2">
                    <Sparkles className="w-6 h-6 text-play-orange" /> {language === "en" ? "Playful Furbaby Profile Game" : "Eğlenceli Sevimli Dost Karakter Testi"}
                  </h2>
                  <p className="text-xs text-charcoal-light font-semibold mt-1 font-sans">
                    {language === "en"
                      ? "Answer these simple questions to reveal their custom bath and scissor recipes!"
                      : "Dostunuza özel kesim modellerini ve şifalı masaj yağlarını öğrenmek için şu basit soruları yanıtlayın!"}
                  </p>
                </div>

                {error && (
                  <div className="p-4 bg-play-pink/20 border-2 border-charcoal text-charcoal text-xs font-bold flex gap-2 items-center rounded-xl font-sans">
                    <AlertTriangle className="w-4 h-4 text-play-orange" />
                    <span>{error}</span>
                  </div>
                )}

                <form onSubmit={runDiagnostics} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Pet Name value */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] uppercase font-black text-charcoal/60 font-sans">
                      {language === "en" ? "Furbaby's Name" : "Sevimli Dostun İsmi"}
                    </label>
                    <input
                      type="text"
                      name="petName"
                      placeholder={language === "en" ? "e.g. Sultan, Mavi, Pamuk" : "örn. Lokum, Mavi, Sultan"}
                      value={formData.petName}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-charcoal rounded-xl text-xs font-black bg-white focus:bg-play-sand/15 focus:outline-none font-sans"
                    />
                  </div>

                  {/* Pet Type select box */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] uppercase font-black text-charcoal/60 font-sans">
                      {language === "en" ? "Animal Species" : "Hayvan Türü"}
                    </label>
                    <select
                      name="petType"
                      value={formData.petType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-charcoal text-xs font-black rounded-xl bg-white focus:bg-play-sand/15 focus:outline-none font-sans"
                    >
                      <option value="Dog">{language === "en" ? "Doggy Bestie" : "Köpek Dostum"}</option>
                      <option value="Cat">{language === "en" ? "Kitty Bestie" : "Kedi Dostum"}</option>
                    </select>
                  </div>

                  {/* Breed input */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] uppercase font-black text-charcoal/60 font-sans">
                      {language === "en" ? "Breed / Crossbreed *" : "Irkı / Soyu *"}
                    </label>
                    <input
                      type="text"
                      name="breed"
                      required
                      placeholder={language === "en" ? "e.g. Toy Poodle, Persian, Shorthair" : "örn. Toy Poodle, İran Kedisi, Tekir"}
                      value={formData.breed}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-charcoal rounded-xl text-xs font-black bg-white focus:bg-play-sand/15 focus:outline-none font-sans"
                    />
                  </div>

                  {/* Age parameter */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] uppercase font-black text-charcoal/60 font-sans">
                      {language === "en" ? "Age Tracker" : "Yaşı"}
                    </label>
                    <input
                      type="text"
                      name="age"
                      placeholder={language === "en" ? "e.g. 1 Year, 3 Months" : "örn. 1 Yaşında, 3 Aylık"}
                      value={formData.age}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-charcoal rounded-xl text-xs font-black bg-white focus:bg-play-sand/15 focus:outline-none font-sans"
                    />
                  </div>

                  {/* Fur Type select box */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] uppercase font-black text-charcoal/60 font-sans">
                      {language === "en" ? "Fluff Quality Type" : "Tüy ve Kürk Yapısı"}
                    </label>
                    <select
                      name="furType"
                      value={formData.furType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-charcoal text-xs font-black rounded-xl bg-white focus:bg-play-sand/15 focus:outline-none font-sans"
                    >
                      <option value="Curly Locks / Wool">
                        {language === "en" ? "Curly Locks / Wool (Poodles, Bichons)" : "Kıvırcık / Yünlü (Poodle, Bichon)"}
                      </option>
                      <option value="Long Luxurious / Silk">
                        {language === "en" ? "Long Luxurious / Silk (Persian, Yorkies, Maltese)" : "Uzun ve İpeksi (İran, Yorkie, Maltese)"}
                      </option>
                      <option value="Thick Undercoat / Double">
                        {language === "en" ? "Thick Undercoat / Double (Huskies, Pomeranians)" : "Yoğun Alt Kürk / Çift Kat (Husky, Pomeranian)"}
                      </option>
                      <option value="Short Guard Hair / Smooth">
                        {language === "en" ? "Short Guard Hair / Smooth (Beagles, Shorthair cats)" : "Kısa ve Düz (Beagle, Shorthair Kediler)"}
                      </option>
                      <option value="Wire / Rough Coat">
                        {language === "en" ? "Wire / Rough Coat (Schnauzers, Terriers)" : "Sert ve Telli Tüy (Schnauzer, Terrier)"}
                      </option>
                    </select>
                  </div>

                  {/* Fur Condition select box */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] uppercase font-black text-charcoal/60 font-sans">
                      {language === "en" ? "How is the Coat Feeling?" : "Kürkün Genel Durumu"}
                    </label>
                    <select
                      name="furCondition"
                      value={formData.furCondition}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-charcoal text-xs font-black rounded-xl bg-white focus:bg-play-sand/15 focus:outline-none font-sans"
                    >
                      <option value="Normal Healthy Shine">
                        {language === "en" ? "Shiny and Lovely!" : "Parlak ve Sağlıklı!"}
                      </option>
                      <option value="Dry Skin / Dandruff Flakes">
                        {language === "en" ? "A bit dry & itchy" : "Kuru ve Kaşıntılı"}
                      </option>
                      <option value="Mild Knotting / Pre-Matting">
                        {language === "en" ? "Has some tangles" : "Hafif Düğümlenmiş"}
                      </option>
                      <option value="Severe Shedding Undercoat">
                        {language === "en" ? "Sheds like crazy!" : "Çok Fazla Tüy Döküyor!"}
                      </option>
                      <option value="Sensitive Skin / Redness and Allergy">
                        {language === "en" ? "Super sensitive & red" : "Hassas ve Kızarık"}
                      </option>
                    </select>
                  </div>

                  {/* Personality select box */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] uppercase font-black text-charcoal/60 font-sans">
                      {language === "en" ? "Funny Personality" : "Sevimli Karakter"}
                    </label>
                    <select
                      name="personality"
                      value={formData.personality}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-charcoal text-xs font-black rounded-xl bg-white focus:bg-play-sand/15 focus:outline-none font-sans"
                    >
                      <option value="Friendly & Social">
                        {language === "en" ? "Extremely Happy & Social" : "Aşırı Mutlu & Sosyal"}
                      </option>
                      <option value="Timid / Easily Startled">
                        {language === "en" ? "Timid & Soft-Spoken" : "Utangaç & Sakin"}
                      </option>
                      <option value="Hyperactive / Energetic">
                        {language === "en" ? "Hyper Zoomie Monster" : "Hiperaktif Enerji Küpü"}
                      </option>
                      <option value="Easily Stressed by Blowers">
                        {language === "en" ? "Scared of Hair dryers" : "Fön Makinesinden Ürken"}
                      </option>
                      <option value="Royal / Calmer and Regal">
                        {language === "en" ? "Regal & Fancy Royalty" : "Asil & Saray Soylusu"}
                      </option>
                    </select>
                  </div>

                  {/* Grooming Frequency select box */}
                  <div className="space-y-1.5">
                    <label className="block text-[10px] uppercase font-black text-charcoal/60 font-sans">
                      {language === "en" ? "Grooming Routine" : "Bakım Sıklığı"}
                    </label>
                    <select
                      name="groomingFrequency"
                      value={formData.groomingFrequency}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-charcoal text-xs font-black rounded-xl bg-white focus:bg-play-sand/15 focus:outline-none font-sans"
                    >
                      <option value="Every 2 Weeks (Show Standard)">
                        {language === "en" ? "Every 2 Weeks (Absolute VIP)" : "2 Haftada Bir (Kesinlikle VIP)"}
                      </option>
                      <option value="Every 4-6 Weeks (Recommended)">
                        {language === "en" ? "Every 4-6 Weeks (Happy Regular)" : "4-6 Haftada Bir (Mutlu Rutin)"}
                      </option>
                      <option value="Variable / As Needed">
                        {language === "en" ? "Variable / As Needed" : "Değişken / Gerektiğinde"}
                      </option>
                      <option value="Seasonally Only">
                        {language === "en" ? "Just for warm seasons" : "Yalnızca Mevsim Geçişlerinde"}
                      </option>
                      <option value="First Time Ever">
                        {language === "en" ? "First Time Ever! (Newbie)" : "İlk Defa Gelecek! (Acemi)"}
                      </option>
                    </select>
                  </div>

                  <div className="md:col-span-2 pt-4">
                    <button
                      type="submit"
                      className="w-full py-4.5 bg-play-orange text-white border-2 border-charcoal rounded-xl font-black text-xs uppercase tracking-wider shadow-[3.5px_3.5px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[1.5px] hover:translate-y-[1.5px] transition-all cursor-pointer flex items-center justify-center gap-2 font-sans"
                    >
                      {language === "en" ? "Generate My Dream Spa day!" : "Rüya Spa Günümü Tasarla!"} <Send className="w-4 h-4 font-bold" />
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* Diagnostic Result screen rendering in toy bento box style */}
            {result && !loading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-8"
              >
                {/* Result Wrapper Card */}
                <div className="bg-white border-3 border-charcoal p-8 md:p-12 rounded-3xl shadow-[6px_6px_0px_0px_#3D2C24] space-y-8 relative overflow-hidden">
                  <div className="absolute top-0 right-10 w-12 h-14 bg-play-yellow border-x-3 border-b-3 border-charcoal text-charcoal flex items-center justify-center shadow-sm">
                    <Sparkles className="w-5 h-5 text-charcoal" />
                  </div>

                  {/* Top report header */}
                  <div className="border-b-2 border-charcoal/10 pb-6 space-y-2">
                    <span className="inline-block px-3 py-1 bg-play-pink border-2 border-charcoal rounded-full text-[9px] font-black uppercase text-charcoal font-sans">
                      {language === "en" ? "Curated Spa Recipe Matching Results!" : "Size Özel Kurulan Spa Reçetesi Sonuçları!"}
                    </span>
                    <h2 className="font-serif text-4xl font-black text-charcoal leading-tight pt-1">{result.packageName}</h2>
                    <div className="flex flex-wrap gap-2 items-center pt-2 text-xs font-bold text-charcoal-light">
                      <span className="bg-play-blue/20 px-2 py-0.5 rounded-md text-charcoal font-sans">
                        {language === "en" ? "Pet:" : "Dostumuz:"} {formData.petName || (language === "en" ? "Buddy" : "Pati")}
                      </span>
                      <span>•</span>
                      <span className="bg-play-yellow/20 px-2 py-0.5 rounded-md text-charcoal font-sans">
                        {language === "en" ? "Breed:" : "Irkı:"} {formData.breed}
                      </span>
                      <span>•</span>
                      <span className="bg-play-mint/20 px-2 py-0.5 rounded-md text-charcoal font-sans">
                        {language === "en" ? "Price:" : "Fiyat:"} {result.packagePrice}
                      </span>
                    </div>
                  </div>

                  {/* Inner Details Bento columns */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Left: Summary and inclusions */}
                    <div className="space-y-6">
                      <div className="space-y-2 font-sans">
                        <h4 className="text-[10px] uppercase font-black text-gray-400 font-sans">
                          {language === "en" ? "Evaluation Summary" : "Analiz Özeti"}
                        </h4>
                        <p className="text-charcoal-light text-sm font-semibold leading-relaxed font-sans">{result.treatmentSummary}</p>
                      </div>

                      <div className="space-y-3 pt-2">
                        <h4 className="text-[10px] uppercase font-black text-play-orange tracking-wider flex items-center gap-1.5 font-sans">
                          <ListChecks className="w-4 h-4" /> {language === "en" ? "Happy Treatments Included:" : "Paket İçeriğindeki Seanslar:"}
                        </h4>
                        <ul className="space-y-2 text-xs font-bold text-charcoal-light font-sans">
                          {result.recommendedServices.map((service, sIdx) => (
                            <li key={sIdx} className="flex gap-2 items-center font-sans">
                              <CheckCircle className="w-4 h-4 text-play-mint shrink-0" />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right: Home care, products and schedule */}
                    <div className="space-y-6 border-t md:border-t-0 md:border-l-2 border-charcoal/10 md:pl-8 pt-6 md:pt-0">
                      <div className="space-y-2">
                        <h4 className="text-[10px] uppercase font-black text-gray-400 font-sans">
                          {language === "en" ? "Cozy Home Routine" : "Evde Bakım İpuçları"}
                        </h4>
                        <p className="text-charcoal-light text-xs font-semibold leading-relaxed font-sans">{result.careRoutine}</p>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-[10px] uppercase font-black text-play-orange tracking-wider flex items-center gap-1.5 font-sans">
                          <ShoppingBag className="w-4 h-4 text-charcoal" /> {language === "en" ? "Friendly Product Suggestions:" : "Tavsiye Edilen Organik Ürünler:"}
                        </h4>
                        <ul className="space-y-2 text-xs font-bold font-sans">
                          {result.productSuggestions.map((prod, pIdx) => (
                            <li key={pIdx} className="flex gap-2 items-center text-charcoal-light font-sans">
                              <span className="h-2 w-2 bg-play-yellow border border-charcoal rounded-full" />
                              <span>{prod}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3 border-t-2 border-charcoal/10 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <h4 className="text-[9px] uppercase font-black text-gray-400 font-sans">
                            {language === "en" ? "Ear & Mouth Wellness" : "Ağız & Kulak Hijyeni"}
                          </h4>
                          <p className="text-charcoal-light text-xs leading-snug mt-1 font-semibold font-sans">{result.hygieneRecommendations}</p>
                        </div>
                        <div>
                          <h4 className="text-[9px] uppercase font-black text-play-orange flex items-center gap-1 font-sans">
                            <CalendarRange className="w-3.5 h-3.5" /> {language === "en" ? "Spa Timer Interval" : "Rutin Bakım Periyodu"}
                          </h4>
                          <p className="text-charcoal text-xs font-black tracking-wide leading-snug mt-1 uppercase font-sans">{result.schedule}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Action bar */}
                  <div className="pt-8 border-t-2 border-charcoal/10 flex flex-col sm:flex-row items-center gap-4">
                    <button
                      onClick={handleBookRecommendation}
                      className="w-full sm:w-auto px-8 py-4 bg-play-orange text-white border-2 border-charcoal rounded-xl font-black text-xs uppercase tracking-wider shadow-[3px_3px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[1.5px] hover:translate-y-[1.5px] transition-all cursor-pointer font-sans"
                    >
                      {language === "en" ? "Book This Happy Recipe" : "Bu Harika Seansı Ayırt"}
                    </button>
                    <button
                      onClick={() => setResult(null)}
                      className="w-full sm:w-auto px-6 py-4 bg-white border-2 border-charcoal rounded-xl text-gray-500 hover:text-charcoal font-black text-xs uppercase hover:bg-play-sand focus:outline-none transition-all cursor-pointer flex items-center justify-center gap-1.5 font-sans"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> {language === "en" ? "Restart Assessing" : "Yeniden Hesapla"}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
};
