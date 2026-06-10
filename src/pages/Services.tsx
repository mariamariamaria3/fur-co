import React, { useState } from "react";
import { getTranslatedServices, LOCALIZED_TEXTS } from "../translations";
import { useAppNavigation } from "../components/Router";
import { motion, AnimatePresence } from "motion/react";
import { Scissors, Clock, HelpCircle, ChevronDown, ChevronUp, CheckCircle2, Ticket } from "lucide-react";

export const Services: React.FC = () => {
  const { navigate, language } = useAppNavigation();
  const [expandedId, setExpandedId] = useState<string | null>("full-grooming");
  const [filter, setFilter] = useState<"all" | "dogs" | "cats">("all");

  const t = LOCALIZED_TEXTS[language];
  const servicesList = getTranslatedServices(language);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const filteredServices = servicesList.filter((service) => {
    if (filter === "all") return true;
    if (filter === "dogs") return service.petType === "dogs" || service.petType === "both";
    if (filter === "cats") return service.petType === "cats" || service.petType === "both";
    return true;
  });

  return (
    <div className="pt-24 font-sans text-charcoal bg-play-cream font-sans">
      {/* Services Header section */}
      <section className="bg-play-orange text-white py-20 px-6 text-center border-b-6 border-charcoal relative">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#ffffff_2.5px,transparent_2.5px)] [background-size:24px_24px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="inline-block px-4 py-1.5 border-2 border-charcoal bg-play-yellow text-charcoal rounded-full text-xs font-black uppercase tracking-wider shadow-[2.5px_2.5px_0px_0px_#3D2C24] font-sans">
            {language === "en" ? "Fluffy Spa Treatment Catalog" : "Yumuşacık Spa Bakım Kataloğu"}
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-black text-white tracking-wide">
            {language === "en" ? "Our Spa & " : "Eğlenceli Spa & "}<span className="text-play-yellow drop-shadow-[2px_2px_0px_rgba(61,44,36,1)]">{language === "en" ? "Pamper Menu!" : "Bakım Menümüz!"}</span>
          </h1>
          <div className="w-24 h-1.5 bg-play-mint border-2 border-charcoal rounded-full mx-auto" />
          <p className="text-white font-extrabold text-sm md:text-base leading-relaxed tracking-wide max-w-2xl mx-auto font-sans">
            {language === "en"
              ? "From super bubbly berry baths to custom teddy cuts and lavender paw-massage treatments! We use 100% natural organic herb mixtures that make coats shine and smell amazing."
              : "Orman meyveli köpük banyolarından özel dairesel kesimlere ve lavantalı pati masaj paketlerine kadar! Kürklerin sağlıkla parlamasını sağlayan %100 doğal organik içerikler kullanıyoruz."}
          </p>

          {/* Interactive filter keys with playful buttons */}
          <div className="flex justify-center gap-3 pt-6 flex-wrap">
            {(["all", "dogs", "cats"] as const).map((type) => {
              const bgClass =
                filter === type
                  ? "bg-play-yellow text-charcoal shadow-none translate-x-[2px] translate-y-[2px]"
                  : "bg-white text-charcoal hover:bg-play-sand";
              return (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`px-6 py-3 border-2 border-charcoal text-xs font-black uppercase tracking-wider rounded-full shadow-[3px_3px_0px_0px_#3D2C24] transition-all cursor-pointer ${bgClass}`}
                >
                  {type === "all" ? (
                    language === "en" ? "All Treatments" : "Tüm Bakımlar"
                  ) : type === "dogs" ? (
                    language === "en" ? "Dog Delights" : "Köpek Menüsü"
                  ) : (
                    language === "en" ? "Cat Pampering" : "Kedi Menüsü"
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main interactive services list */}
      <section className="bg-play-cream py-16 px-6">
        <div className="max-w-4xl mx-auto space-y-5">
          {filteredServices.map((service, idx) => {
            const isExpanded = expandedId === service.id;
            return (
              <div
                key={service.id}
                className={`bg-white border-3 border-charcoal rounded-3xl transition-all duration-300 relative overflow-hidden ${
                  isExpanded ? "shadow-[4px_4px_0px_0px_#3D2C24] scale-[1.01]" : "hover:scale-[1.005] hover:shadow-[3px_3px_0px_0px_#3D2C24]"
                }`}
              >
                {/* Visual Top Header of the Accordion */}
                <button
                  onClick={() => toggleExpand(service.id)}
                  className="w-full text-left p-6 md:p-8 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    {/* Index numbering */}
                    <span className="font-serif text-2xl text-play-orange/40 font-black hidden sm:inline">
                      #{idx + 1}
                    </span>

                    {/* Left details */}
                    <div>
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <h3 className="font-serif text-xl md:text-2xl font-black text-charcoal">
                          {service.name}
                        </h3>
                        {/* Pet Tag badge */}
                        <span className={`text-[9px] uppercase tracking-wider px-3 py-1 font-sans font-black rounded-full border-2 border-charcoal ${
                          service.petType === "cats"
                            ? "bg-play-pink text-charcoal"
                            : service.petType === "dogs"
                            ? "bg-play-blue text-charcoal"
                            : "bg-play-yellow text-charcoal"
                        }`}>
                          {service.petType === "both" ? (language === "en" ? "dog + cat" : "köpek + kedi") : (service.petType === "dogs" ? (language === "en" ? "dogs" : "köpek") : (language === "en" ? "cats" : "kedi"))}
                        </span>
                      </div>
                      <p className="text-charcoal-light text-xs font-bold mt-1.5 leading-relaxed max-w-xl line-clamp-1 font-sans">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Pricing and Expand trigger key */}
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right hidden sm:block">
                      <span className="block text-[8px] uppercase font-black text-gray-400 font-sans">
                        {language === "en" ? "Starting At" : "Şu Fiyattan"}
                      </span>
                      <span className="font-mono text-sm font-black text-play-orange">{service.priceTRY}</span>
                    </div>
                    {isExpanded ? (
                      <div className="w-8 h-8 rounded-full bg-play-yellow border-2 border-charcoal flex items-center justify-center shadow-sm">
                        <ChevronUp className="w-4 h-4 text-charcoal" />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-play-cream border-2 border-charcoal flex items-center justify-center shadow-sm">
                        <ChevronDown className="w-4 h-4 text-charcoal" />
                      </div>
                    )}
                  </div>
                </button>

                {/* Expanding Details Panel */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-8 md:px-8 md:pb-10 pt-2 border-t-2 border-charcoal/15 space-y-6 bg-play-sand/15">
                        {/* Summary Block */}
                        <p className="text-charcoal-light font-semibold text-sm leading-relaxed max-w-3xl font-sans">
                          {service.description}
                        </p>

                        {/* Splitting benefits and exact pricing specifications */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                          {/* Left: Treatment inclusions */}
                          <div className="space-y-4">
                            <h4 className="font-serif text-base font-black text-play-orange flex items-center gap-1.5">
                              <Scissors className="w-4 h-4" /> {language === "en" ? "Fluffy Package Inclusions:" : "Şirin Paket İçerikleri:"}
                            </h4>
                            <ul className="space-y-2.5">
                              {service.benefits.map((benefit, bIdx) => (
                                <li key={bIdx} className="flex gap-2.5 items-start text-xs font-bold text-charcoal-light font-sans">
                                  <CheckCircle2 className="w-4 h-4 text-play-mint shrink-0 mt-0.5" />
                                  <span>{benefit}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Right: Investment metrics and specifications info box */}
                          <div className="space-y-5 bg-white p-6 border-3 border-charcoal rounded-2xl shadow-[4px_4px_0px_0px_#3D2C24]">
                            <div>
                              <h4 className="text-[10px] uppercase font-black text-[#3D2C24]/50 tracking-wider font-sans">
                                {language === "en" ? "Session Play Time Duration" : "Seans ve Oyun Süresi"}
                              </h4>
                              <div className="flex items-center gap-1.5 text-xs text-charcoal font-black mt-1.5 font-sans">
                                <Clock className="w-4 h-4 text-play-orange" />
                                <span>{service.duration} {language === "en" ? "(including fun play & snack breaks)" : "(bahçe oyunları ve sağlıklı ödül molaları dahil)"}</span>
                              </div>
                            </div>

                            <div className="pt-2 border-t-2 border-charcoal/10 grid grid-cols-2 gap-4">
                              <div>
                                <span className="block text-[8px] uppercase font-black text-[#3D2C24]/50">
                                  {language === "en" ? "Turkish Lira (TRY)" : "Türk Lirası (TL)"}
                                </span>
                                <span className="font-mono text-base font-black text-play-orange block mt-1">{service.priceTRY}</span>
                              </div>
                              <div>
                                <span className="block text-[8px] uppercase font-black text-[#3D2C24]/50">
                                  {language === "en" ? "Euro Price (€)" : "Euro Fiyatı (€)"}
                                </span>
                                <span className="font-mono text-base font-black text-play-mint block mt-1">{service.priceEUR}</span>
                              </div>
                            </div>

                            {/* Booking CTA trigger */}
                            <button
                              onClick={() => navigate("booking", { serviceId: service.id, petType: service.petType })}
                              className="w-full py-3 bg-play-orange text-white border-2 border-charcoal hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px] uppercase tracking-wider text-xs font-black rounded-full shadow-[3px_3px_0px_0px_#3D2C24] transition-all flex items-center justify-center gap-1.5 cursor-pointer text-center font-sans"
                            >
                              <Ticket className="w-3.5 h-3.5" /> {language === "en" ? "Pamper this pet bundle!" : "Bu seansı dostuma ayırt!"}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* Trust & Certifications footer in fun yellow */}
      <section className="bg-play-yellow text-charcoal py-16 px-6 text-center border-t-6 border-charcoal">
        <div className="max-w-3xl mx-auto space-y-4">
          <HelpCircle className="w-10 h-10 text-play-orange mx-auto animate-bounce" />
          <h3 className="font-serif text-3xl font-black text-charcoal">
            {language === "en" ? "Confused which bubble bath fits best?" : "Hangi şampuanın daha uygun olacağından emin değil misiniz?"}
          </h3>
          <p className="text-charcoal-light text-sm font-bold leading-relaxed max-w-xl mx-auto font-sans">
            {language === "en"
              ? "Don't worry! Try our super cool, interactive FurMatch AI™ game tool. Just upload a sweet photo of your pet and we'll instantly draft a personalized, adorable hairstyle matches report chart!"
              : "Endişelenmeyin! Harika, interaktif FurMatch AI™ tarz bulma oyunumuzu deneyin. Dostunuzun şirin kürk yapısı özelliklerine göre en ideal şampuan ve kesim modelini anında bulun!"}
          </p>
          <div className="pt-4">
            <button
              onClick={() => navigate("furmatch-ai")}
              className="px-8 py-3.5 bg-play-orange text-white border-2 border-charcoal rounded-full font-black text-xs uppercase tracking-wider shadow-[3px_3px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[1.5px] hover:translate-y-[1.5px] transition-all cursor-pointer font-sans"
            >
              {language === "en" ? "Play FurMatch AI™ Matcher!" : "FurMatch AI™ Oyununu Oyna!"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
