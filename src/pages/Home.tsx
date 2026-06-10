import React from "react";
import { useAppNavigation } from "../components/Router";
import { getTranslatedServices, getTranslatedTestimonials, LOCALIZED_TEXTS } from "../translations";
import { motion } from "motion/react";
import { Sparkles, MapPin, Star, Calendar, ArrowRight, Heart, ShieldCheck, Coffee, Droplets, Scissors, Bot } from "lucide-react";

export const Home: React.FC = () => {
  const { navigate, language } = useAppNavigation();

  const t = LOCALIZED_TEXTS[language];
  const featuredServices = getTranslatedServices(language).slice(0, 3);
  const featuredReviews = getTranslatedTestimonials(language).slice(0, 2);

  // Unused playful emojis array removed to maintain minimalistic styling and performance

  return (
    <div className="pt-24 font-sans text-charcoal bg-play-cream">
      
      {/* 1. Super Cool, Bouncy Playful Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-start bg-white overflow-hidden px-6 py-12 md:py-20 border-b-6 border-charcoal">
        {/* Main background image with cat and dog peeking on the right */}
        <div 
          className="absolute inset-0 z-0 bg-white bg-[url('/src/assets/images/cat_dog_peek_bg_1781041385639.png')] bg-no-repeat bg-bottom-right bg-[length:165%_auto] sm:bg-[length:145%_auto] md:bg-[length:auto_115%] lg:bg-[length:auto_125%] xl:bg-[length:auto_135%] opacity-100 pointer-events-none" 
        />
        
        {/* Hero Interactive Text & Buttons Panel */}
        <div className="relative z-10 w-full max-w-7xl mx-auto flex justify-start">
          <div className="max-w-xl md:max-w-2xl text-left space-y-6 px-6 py-8 md:px-10 md:py-12 bg-white/80 backdrop-blur-md border-3 border-charcoal rounded-[32px] shadow-[6px_6px_0px_0px_#3D2C24]">
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: "spring", damping: 15, delay: 0.3 }}
                className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight tracking-wide text-charcoal"
              >
                {language === "en" ? (
                  <>
                    Playful Styling <br />
                    <span className="text-play-orange drop-shadow-sm font-black relative italic">
                      For Happy Pets!
                      <span className="absolute left-0 right-10 -bottom-1.5 h-1.5 bg-play-yellow rounded-full -z-10" />
                    </span>
                  </>
                ) : (
                  <>
                    Mutlu Dostlara <br />
                    <span className="text-play-orange drop-shadow-sm font-black relative italic block mt-1">
                      Eğlenceli Stil!
                      <span className="absolute left-0 right-10 -bottom-1.5 h-1.5 bg-play-yellow rounded-full -z-10" />
                    </span>
                  </>
                )}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-charcoal-light font-bold text-sm md:text-base max-w-md md:max-w-xl font-sans leading-relaxed pt-1"
              >
                {t.heroSubtitle}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", delay: 0.6 }}
              className="flex flex-col sm:flex-row items-center justify-start gap-4 pt-2 z-10 relative"
            >
              <button
                onClick={() => navigate("booking")}
                className="w-full sm:w-auto px-6 py-3.5 bg-play-orange text-white border-2 border-charcoal rounded-full font-black text-xs uppercase tracking-wider shadow-[3.5px_3.5px_0px_0px_#3D2C24] hover:shadow-[1px_1px_0px_0px_#3D2C24] hover:translate-x-[2.5px] hover:translate-y-[2.5px] active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                {t.heroBookBtn}
              </button>
              <button
                onClick={() => navigate("services")}
                className="w-full sm:w-auto px-6 py-3.5 bg-play-mint text-charcoal border-2 border-charcoal rounded-full font-black text-xs uppercase tracking-wider shadow-[3.5px_3.5px_0px_0px_#3D2C24] hover:shadow-[1px_1px_0px_0px_#3D2C24] hover:translate-x-[2.5px] hover:translate-y-[2.5px] active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                {language === "en" ? "See Fluffy Menu" : "Fiyat Listesini Gör"}
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Playful introduction cards */}
      <section className="bg-play-sand py-20 px-6 border-b-6 border-charcoal relative">
        <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180 -translate-y-[1px]">
          {/* Wave Decor */}
          <svg className="relative block w-full h-[40px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,53.05,22,79.54,34c63.66,28.8,131.62,49.12,201.12,50.31A191,191,0,0,0,321.39,56.44Z" fill="#FFFCF6"></path>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto pt-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 text-play-orange">
              <span className="w-10 h-1 bg-play-orange rounded-full" />
              <span className="text-xs uppercase tracking-widest font-black">{t.philosophyHeader}</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-charcoal tracking-wide leading-tight">
              {language === "en" ? (
                <>
                  Where Pampering <br />
                  <span className="text-play-orange italic">Meets Pure Joy!</span>
                </>
              ) : (
                <>
                  Lüks Kürk Bakımı <br />
                  <span className="text-play-orange italic">Eğlenceyle Buluşuyor!</span>
                </>
              )}
            </h2>
            <p className="text-charcoal-light text-base leading-relaxed font-bold">
              {t.philosophyDesc}
            </p>
            <div className="pt-2">
              <button
                onClick={() => navigate("about")}
                className="inline-flex items-center gap-2 bg-white border-2 border-charcoal px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider text-charcoal shadow-[3.5px_3.5px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
              >
                {language === "en" ? "Meet the Crew" : "Ekibimizle Tanışın"}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
            
            {/* Friendly block 1 */}
            <div className="bg-play-pink/45 p-6 border-3 border-charcoal rounded-3xl shadow-[4px_4px_0px_0px_#3D2C24] hover:-rotate-1 transition-transform">
              <div className="mb-3 text-play-orange"><Droplets className="w-8 h-8" /></div>
              <h3 className="font-serif text-xl font-black mb-2 text-charcoal">
                {language === "en" ? "Spa & Bubbly Baths" : "Canlandırıcı Spa Banyoları"}
              </h3>
              <p className="text-charcoal/90 text-xs font-semibold leading-relaxed">
                {language === "en" 
                  ? "Warm water, splash times, and botanical massage suds that smell like freshly sweet peaches. Pure bubbly amusement!"
                  : "Tatlı şeftali kokulu organik şprazlar, sıcak su masajı ve canlandırıcı köpük banyoları. Tamamen sıcacık ve eğlenceli!"}
              </p>
            </div>

            {/* Friendly block 2 */}
            <div className="bg-play-mint/45 p-6 border-3 border-charcoal rounded-3xl shadow-[4px_4px_0px_0px_#3D2C24] hover:rotate-1 transition-transform">
              <div className="mb-3 text-play-orange"><Scissors className="w-8 h-8" /></div>
              <h3 className="font-serif text-xl font-black mb-2 text-charcoal">
                {language === "en" ? "Creative Scissors" : "Sanatsal Makas Kesimleri"}
              </h3>
              <p className="text-charcoal/90 text-xs font-semibold leading-relaxed">
                {language === "en"
                  ? "Super round cute teddy cuts, cloud shapes, and custom details tailored with state-of-the-art featherweight shears."
                  : "Yumuşacık ayıcık kesimleri, bulut formları ve tüy yapısına göre ince detaylı el makası uygulamaları."}
              </p>
            </div>

            {/* Friendly block 3 */}
            <div className="bg-play-yellow/45 p-6 border-3 border-charcoal rounded-3xl shadow-[4px_4px_0px_0px_#3D2C24] hover:rotate-1 transition-transform">
              <div className="mb-3 text-play-orange"><Heart className="w-8 h-8" /></div>
              <h3 className="font-serif text-xl font-black mb-2 text-charcoal">
                {t.trustCard1}
              </h3>
              <p className="text-charcoal/90 text-xs font-semibold leading-relaxed">
                {language === "en"
                  ? "Our guests play together, rest on memory foam pillows, and enjoy tasty organic reward cookies. Zero stress, all smiles!"
                  : "Tüm misafirlerimiz bahçede dilediğince koşar, ortopedik yataklarda dinlenir ve leziz sağlıklı ödül mamalarının tadını çıkarır!"}
              </p>
            </div>

            {/* Friendly block 4 */}
            <div className="bg-play-blue/45 p-6 border-3 border-charcoal rounded-3xl shadow-[4px_4px_0px_0px_#3D2C24] hover:-rotate-1 transition-transform">
              <div className="mb-3 text-play-orange"><Bot className="w-8 h-8" /></div>
              <h3 className="font-serif text-xl font-black mb-2 text-charcoal">
                {language === "en" ? "FurMatch AI™ System" : "FurMatch AI™ Sistemi"}
              </h3>
              <p className="text-charcoal/90 text-xs font-semibold leading-relaxed">
                {language === "en"
                  ? "Upload your pet's photo and instantly discover their absolute cutest coat compatibility style with custom-tailored suggestions."
                  : "Dostunuzun özelliklerini girin ve en şirin kürk kesim modelini, uygun şampuan tarifleri ile yapay zekayla anında bulun."}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Featured Services Preview with bubbly cards */}
      <section className="bg-white py-24 px-6 border-b-6 border-charcoal">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center space-y-4">
            <div className="text-play-orange flex justify-center mb-1"><Sparkles className="w-6 h-6 animate-pulse" /></div>
            <span className="text-xs uppercase text-play-orange tracking-widest font-black block">{t.menuHeader}</span>
            <h2 className="font-serif text-4xl md:text-5xl font-black tracking-wide text-charcoal">
              {language === "en" ? (
                <>
                  Paw-some Spa <span className="text-play-blue">Delights Menu!</span>
                </>
              ) : (
                <>
                  Harika Kürk <span className="text-play-blue">Bakım Menüsü!</span>
                </>
              )}
            </h2>
            <div className="w-24 h-1.5 bg-play-yellow border-2 border-charcoal rounded-full mx-auto" />
          </div>

          {/* Service cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredServices.map((service, index) => {
              const bgs = [ "bg-play-pink/25", "bg-play-mint/25", "bg-play-yellow/25" ];
              const badges = language === "en" 
                ? [ "Fluffy Style", "Splash Fun", "Mud Pack" ]
                : [ "Eğlenceli Tarz", "Canlandırıcı Banyo", "Çamur Kürü" ];
              return (
                <div
                  key={service.id}
                  className={`${bgs[index]} border-3 border-charcoal rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-[6px_6px_0px_0px_#3D2C24] play-hover relative group`}
                >
                  {/* Micro numbering */}
                  <span className="absolute top-5 right-6 font-serif text-3xl text-charcoal/15 font-black">
                    #{index + 1}
                  </span>

                  <div className="space-y-4">
                    <span className="inline-block px-3 py-1 border-2 border-charcoal bg-white rounded-full text-[10px] font-black uppercase text-charcoal">
                      {badges[index]}
                    </span>
                    <h3 className="font-serif text-2xl font-black text-charcoal">{service.name}</h3>
                    <p className="text-charcoal/80 text-xs font-semibold leading-relaxed line-clamp-3">{service.description}</p>
                  </div>

                  <div className="pt-4 border-t-2 border-charcoal/15 flex items-center justify-between">
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-charcoal/50">
                        {language === "en" ? "Treatment Price" : "Hizmet Bedeli"}
                      </span>
                      <span className="font-mono text-sm font-bold text-play-orange">{service.priceTRY}</span>
                    </div>
                    <button
                      onClick={() => navigate("services")}
                      className="w-10 h-10 rounded-full bg-play-orange text-white border-2 border-charcoal shadow-[2px_2px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px] flex items-center justify-center transition-all cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => navigate("services")}
              className="px-8 py-4 bg-play-yellow text-charcoal border-3 border-charcoal rounded-full font-black text-xs uppercase tracking-wider shadow-[4px_4px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
            >
              {t.menuExploreAll}
            </button>
          </div>
        </div>
      </section>

      {/* 4. AI Assistant Preview Banner - Full of Color */}
      <section className="bg-play-blue text-charcoal py-20 px-6 border-b-6 border-charcoal relative overflow-hidden">
        {/* Playful cartoon background decals */}
        <div className="absolute top-4 left-6 text-2xl font-black font-serif uppercase tracking-widest opacity-15 select-none animate-bounce">BEYOGLU</div>

        <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-white border-2 border-charcoal rounded-full text-xs font-black uppercase text-charcoal shadow-[2px_2px_0px_0px_#3D2C24]">
              {language === "en" ? "Furry Brain Tech!" : "Akıllı Pati Teknolojisi!"}
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal font-black leading-tight">
              {language === "en" ? (
                <>
                  Test Our Cozy <br />
                  <span className="text-white drop-shadow-[2px_2px_0px_rgba(61,44,36,1)]">FurMatch AI™ Game!</span>
                </>
              ) : (
                <>
                  Eğlenceli Tarzı <br />
                  <span className="text-white drop-shadow-[2px_2px_0px_rgba(61,44,36,1)]">FurMatch AI™ ile Bulun!</span>
                </>
              )}
            </h2>
            <p className="text-charcoal font-bold text-sm md:text-base leading-relaxed max-w-lg font-sans">
              {t.customPacksDesc}
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#FFFCF6] p-8 border-3 border-charcoal rounded-3xl shadow-[6px_6px_0px_0px_#3D2C24] flex flex-col justify-between space-y-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-play-orange animate-bounce" />
              <h3 className="font-serif text-2xl text-charcoal font-black">
                {language === "en" ? "AI Style Matcher" : "Kürk Stil Eşleştirici"}
              </h3>
            </div>
            
            <ul className="space-y-3 text-xs font-bold text-charcoal-light">
              <li className="flex gap-2 items-center">
                <span className="text-play-orange">✨</span>
                <span>{language === "en" ? "Selects cutest shampoos & scent formulas" : "En şirin şampuan ve koku formüllerini seçer"}</span>
              </li>
              <li className="flex gap-2 items-center">
                <span className="text-play-orange">✨</span>
                <span>{language === "en" ? "Teddy cuts & lion mane styling advisor" : "Oyuncak ayı ve aslan yelesi kesim rehberi"}</span>
              </li>
              <li className="flex gap-2 items-center">
                <span className="text-play-orange">✨</span>
                <span>{language === "en" ? "Calculates next treat day dates" : "Bir sonraki sağlıklı ödül gününü hesaplar"}</span>
              </li>
            </ul>

            <button
              onClick={() => navigate("furmatch-ai")}
              className="w-full py-4 bg-play-orange text-white border-3 border-charcoal rounded-full font-black text-xs uppercase tracking-wider shadow-[4.5px_4.5px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {language === "en" ? "Analyze My Pet Now!" : "Dostumu Hemen Analiz Et!"}
            </button>
          </div>
        </div>
      </section>

      {/* 5. Playful Testimonials Preview */}
      <section className="bg-play-pink/20 py-24 px-6 border-b-6 border-charcoal relative">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="text-center space-y-4">
            <div className="text-play-orange flex justify-center mb-1"><Star className="w-6 h-6 animate-pulse" /></div>
            <span className="text-xs uppercase text-play-orange tracking-widest font-black block">{t.statReviews}</span>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-charcoal">
              {language === "en" ? "Distinguished Guest" : "Sevgili Evcil Hayvan Sahiplerinin"}{" "}
              <span className="text-play-orange italic">{language === "en" ? "Reviews!" : "Yorumları!"}</span>
            </h2>
            <div className="w-20 h-1.5 bg-play-mint border-2 border-charcoal rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {featuredReviews.map((item) => (
              <div
                key={item.id}
                className="bg-white border-3 border-charcoal rounded-3xl p-8 md:p-10 space-y-6 shadow-[5px_5px_0px_0px_#3D2C24] relative hover:-rotate-1 transition-transform"
              >
                {/* 5 stars */}
                <div className="flex gap-1 bg-play-yellow/10 border-2 border-charcoal rounded-full px-2.5 py-1 w-fit">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-play-yellow text-charcoal" />
                  ))}
                  <span className="text-[10px] font-black uppercase text-charcoal ml-1">5.0 SCORE!</span>
                </div>

                <p className="font-serif text-xl font-bold leading-relaxed text-charcoal/90">
                  "{item.review}"
                </p>

                <div className="flex items-center gap-4 pt-4 border-t-2 border-charcoal/10">
                  <img
                    src={item.image}
                    alt={item.ownerName}
                    className="w-12 h-12 rounded-full object-cover border-2 border-charcoal shadow-xs"
                  />
                  <div>
                    <h4 className="font-serif font-black text-charcoal text-base">{item.ownerName}</h4>
                    <span className="text-[10px] uppercase font-bold text-play-orange block leading-normal pt-0.5">
                      {language === "en" ? "Parent of" : "Dostu:"} {item.petName} ({item.petBreed})
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-2">
            <button
              onClick={() => navigate("testimonials")}
              className="font-black text-xs uppercase tracking-wider text-play-orange border-2 border-transparent hover:border-play-orange px-5 py-2.5 rounded-full inline-flex items-center gap-2 cursor-pointer transition-all"
            >
              {language === "en" 
                ? "Read All Cozy Reviews & Carousel Stories" 
                : "Tüm Harika Mutlu Müşteri Yorumlarını Oku"}{" "}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Playful Location Preview with yellow theme */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-play-mint/20 border-2 border-charcoal/15 rounded-full text-xs font-bold text-charcoal">
              <MapPin className="w-3.5 h-3.5 text-play-orange shrink-0" strokeWidth={2.5} />
              <span>GPS Marker</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-charcoal leading-tight">
              {language === "en" ? (
                <>
                  Our Fun Villa in <br />
                  <span className="text-play-orange italic">Beautiful Beyoğlu!</span>
                </>
              ) : (
                <>
                  Tarihi Beyoğlu'nda <br />
                  <span className="text-play-orange italic">Sevimli Köşkümüz!</span>
                </>
              )}
            </h2>
            
            <div className="space-y-4 text-xs font-bold text-charcoal-light leading-relaxed">
              <div className="bg-play-sand p-4 border-2 border-charcoal rounded-2xl shadow-xs text-charcoal font-bold font-sans">
                <span className="text-play-orange uppercase font-black block text-[10px] tracking-wide mb-1">
                  {language === "en" ? "Studio Location" : "Stüdyo Adresi"}
                </span>
                {t.addressVal}
              </div>
              <p className="font-sans">
                {language === "en"
                  ? "We're tucked in a cute, leafy street right near historical sights. Swing by with your buddy for free treat trials and coffee on our garden terrace!"
                  : "Beyoğlu İstiklal Caddesi'ne birkaç adım mesafede, huzur dolu yeşil bir çıkmaz sokaktayız. Kahve içmeye ve dostunuza özel hediye mamalarımızı denemeye mutlaka bekleriz!"}
              </p>
            </div>

            <div className="border-l-4 border-play-yellow pl-4 space-y-1">
              <span className="block text-[10px] uppercase tracking-wider text-charcoal/50 font-bold">
                {language === "en" ? "Fluffy Playtime Hours" : "Stüdyo Çalışma Saatleri"}
              </span>
              <span className="text-xs font-black text-charcoal uppercase">{t.openHours}</span>
            </div>

            <button
              onClick={() => navigate("contact")}
              className="px-6 py-3 bg-play-orange text-white border-2 border-charcoal rounded-full font-black text-xs uppercase tracking-wider shadow-[3px_3px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[1.5px] hover:translate-y-[1.5px] transition-all cursor-pointer flex items-center gap-2"
            >
              {language === "en" ? "Get Location & Contact Crew" : "Yol Tarifi Al ve İletişime Geç"}
            </button>
          </div>

          {/* Replaced Map with safety, quality, and organic values panels */}
          <div className="lg:col-span-7 bg-play-sand/30 border-3 border-charcoal rounded-3xl p-8 md:p-10 shadow-[8px_8px_0px_0px_#3D2C24] flex flex-col justify-center space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-black text-play-orange uppercase tracking-wider font-sans block">
                {language === "en" ? "Atelier Guarantee" : "Atölye Garantimiz"}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-black text-charcoal">
                {language === "en" ? "Why Besties Love It Here" : "Dostlarımız Neden Bizi Çok Seviyor"}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-charcoal">
              <div className="p-5 bg-white border-2 border-charcoal rounded-2xl flex items-start gap-4 shadow-sm">
                <Heart className="w-5 h-5 text-play-pink shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-black uppercase text-[10px] text-play-orange tracking-wider font-sans">
                    {language === "en" ? "100% Cage-Free" : "%100 Kafessiz"}
                  </span>
                  <p className="text-[11px] font-bold text-charcoal-light leading-relaxed font-sans">
                    {language === "en"
                      ? "Free-roaming open spaces and lush, secure garden play yards."
                      : "Sıcak ve güvenli bahçemizde kafessiz, serbest oyun alanları."}
                  </p>
                </div>
              </div>

              <div className="p-5 bg-white border-2 border-charcoal rounded-2xl flex items-start gap-4 shadow-sm">
                <ShieldCheck className="w-5 h-5 text-play-mint shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-black uppercase text-[10px] text-play-orange tracking-wider font-sans">
                    {language === "en" ? "Certified Care" : "Sertifikalı Bakım"}
                  </span>
                  <p className="text-[11px] font-bold text-charcoal-light leading-relaxed font-sans">
                    {language === "en"
                      ? "Highly-trained master stylists specializing in pet psychology."
                      : "Evcil hayvan psikolojisinden anlayan sertifikalı uzman ekip."}
                  </p>
                </div>
              </div>

              <div className="p-5 bg-white border-2 border-charcoal rounded-2xl flex items-start gap-4 shadow-sm">
                <Coffee className="w-5 h-5 text-play-yellow shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block font-black uppercase text-[10px] text-play-orange tracking-wider font-sans">
                    {language === "en" ? "Gourmet Kitchen" : "Gurme Mutfak"}
                  </span>
                  <p className="text-[11px] font-bold text-charcoal-light leading-relaxed font-sans">
                    {language === "en"
                      ? "Nutritious slow-simmered organic bone-broth and healthy treats."
                      : "Ev yapımı taze kemik suları ve tamamen organik leziz ödül mamaları."}
                  </p>
                </div>
              </div>

              <div className="p-5 bg-white border-2 border-charcoal rounded-2xl flex items-start gap-4 shadow-sm">
                <Sparkles className="w-5 h-5 text-play-blue shrink-0 mt-0.5" strokeWidth={2.5} />
                <div className="space-y-1">
                  <span className="block font-black uppercase text-[10px] text-play-orange tracking-wider font-sans">
                    {language === "en" ? "Organic Suds" : "Organik Banyo"}
                  </span>
                  <p className="text-[11px] font-bold text-charcoal-light leading-relaxed font-sans">
                    {language === "en"
                      ? "Hypoallergenic botanical vegan bath suds suited for baby skin."
                      : "Tüy ve cilt yapısına özel, alerji yapmayan bebek şampuanı hassasiyeti."}
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
