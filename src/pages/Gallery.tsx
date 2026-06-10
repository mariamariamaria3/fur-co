import React, { useState } from "react";
import { getTranslatedGallery, LOCALIZED_TEXTS } from "../translations";
import { useAppNavigation } from "../components/Router";
import { motion, AnimatePresence } from "motion/react";
import { Sliders, X, Eye, HelpCircle, ChevronLeft, ChevronRight, Minimize } from "lucide-react";

export const Gallery: React.FC = () => {
  const { language } = useAppNavigation();
  const [activeCategory, setActiveCategory] = useState<"all" | "dogs" | "cats">("all");
  const [selectedItemIdx, setSelectedItemIdx] = useState<number | null>(null);

  const t = LOCALIZED_TEXTS[language];
  const galleryCollection = getTranslatedGallery(language);

  const filteredItems = galleryCollection.filter((item) => {
    if (activeCategory === "all") return true;
    return item.category === activeCategory;
  });

  const handleOpenLightbox = (id: string) => {
    const idx = filteredItems.findIndex((item) => item.id === id);
    if (idx !== -1) setSelectedItemIdx(idx);
  };

  const currentItem = selectedItemIdx !== null ? filteredItems[selectedItemIdx] : null;

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedItemIdx !== null) {
      setSelectedItemIdx((selectedItemIdx + 1) % filteredItems.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedItemIdx !== null) {
      setSelectedItemIdx((selectedItemIdx - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <div className="pt-24 font-sans text-charcoal bg-play-cream font-sans">
      {/* Playful Scrapbook Header */}
      <section className="bg-play-blue text-charcoal py-20 px-6 text-center border-b-6 border-charcoal relative">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#ffffff_2px,transparent_2px)] [background-size:20px_20px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="inline-block px-4 py-1.5 border-2 border-charcoal bg-play-yellow rounded-full text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#3D2C24]">
            {language === "en" ? "🐶 Freshly Groomed Happy Pets 🐱 ✨" : "🐶 Yeni Şımartılmış Mutlu Dostlarımız 🐱 ✨"}
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-black text-charcoal tracking-wide">
            {language === "en" ? "Fluffy Smiles " : "Yumuşacık Gülüşler "}<span className="text-white drop-shadow-[2.5px_2.5px_0px_rgba(61,44,36,1)]">{language === "en" ? "Photo Book!" : "Fotoğraf Kitabı!"}</span>
          </h1>
          <div className="w-24 h-1.5 bg-play-orange border-2 border-charcoal rounded-full mx-auto" />
          <p className="text-charcoal-light font-bold text-sm md:text-base leading-relaxed tracking-wide max-w-2xl mx-auto font-sans">
            {language === "en"
              ? "Take a look at our adorable furry clients post-pamper! We capture their giggly smiles, bouncy teddy haircuts, and fluffy dry finishes so you can find your pet's next cute look."
              : "Şımartılma seanslarından sonra sevimli dostlarımızın harika hallerine göz atın! Bir sonraki kürk modeli fikriniz için en sevimli dairesel kesimleri ve banyo sonrası yumuşacık durumları buraya kaydettik."}
          </p>

          {/* Filtration bar with bubbly buttons */}
          <div className="flex flex-wrap justify-center gap-3 pt-6">
            {(["all", "dogs", "cats"] as const).map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 text-xs font-black uppercase tracking-wider transition-all cursor-pointer rounded-full border-2 border-charcoal shadow-[3px_3px_0px_0px_#3D2C24] ${
                    isActive
                      ? "bg-play-yellow text-charcoal shadow-none translate-x-[1.5px] translate-y-[1.5px]"
                      : "bg-white text-charcoal hover:bg-play-sand"
                  }`}
                >
                  {cat === "all" ? (
                    language === "en" ? "🌸 All Besties" : "🌸 Tüm Dostlar"
                  ) : cat === "dogs" ? (
                    language === "en" ? "🐕 Dog Cuties" : "🐕 Şirin Köpekler"
                  ) : (
                    language === "en" ? "🐈 Cat Cuties" : "🐈 Şirin Kediler"
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Masonry or Grid scrapbook collection */}
      <section className="bg-play-cream py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {filteredItems.length === 0 ? (
            <div className="text-center py-20 bg-white border-3 border-charcoal rounded-3xl max-w-md mx-auto shadow-sm">
              <span className="text-4xl">😿</span>
              <p className="font-serif font-black text-xl text-charcoal mt-4">
                {language === "en" ? "Oh no, no cuties found!" : "Maalesef hiç aday bulunamadı!"}
              </p>
              <p className="text-xs text-charcoal-light font-semibold mt-1 font-sans">
                {language === "en" ? "Try switching back to All Besties!" : "Tüm Dostlar sekmesine geri dönün!"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleOpenLightbox(item.id)}
                  className="group bg-white border-3 border-charcoal rounded-3xl overflow-hidden cursor-pointer flex flex-col justify-between shadow-[6px_6px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                >
                  {/* Aspect-Ratio display box */}
                  <div className="relative bg-play-sand border-b-3 border-charcoal overflow-hidden aspect-[1.8/1]">
                    <img
                      src={item.beforeImage}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                    />

                    {/* Cute Labels on the picture */}
                    <span className="absolute bottom-3 left-4 inline-block px-3 py-1 bg-play-orange border-2 border-charcoal text-[9px] text-white uppercase tracking-wider font-extrabold shadow-[1.5px_1.5px_0px_0px_#3D2C24] rounded-full font-sans">
                      {language === "en" ? "Before" : "Öncesi"}
                    </span>
                    <span className="absolute bottom-3 right-4 inline-block px-3 py-1 bg-play-mint border-2 border-charcoal text-[9px] text-charcoal uppercase tracking-wider font-extrabold shadow-[1.5px_1.5px_0px_0px_#3D2C24] rounded-full font-sans">
                      {language === "en" ? "Happy Style! ✨" : "Mutlu Tarz! ✨"}
                    </span>

                    {/* Fun overlay zoom hover indicator */}
                    <div className="absolute inset-0 bg-play-yellow/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                      <div className="w-12 h-12 rounded-full bg-white border-2 border-charcoal shadow-sm flex items-center justify-center text-charcoal scale-90 group-hover:scale-100 transition-transform duration-300">
                        <Eye className="w-5 h-5 text-play-orange" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-2 bg-[#FFFCF6]">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <h3 className="font-serif text-xl md:text-2xl font-black text-charcoal leading-none pt-0.5">
                        {item.title}
                      </h3>
                      <span className="text-[9px] text-charcoal bg-play-pink border-2 border-charcoal uppercase font-bold px-2.5 py-0.5 rounded-full font-sans">
                        {item.category === "dogs" ? (language === "en" ? "🐕 Doggy" : "🐕 Köpek") : (language === "en" ? "🐈 Kitty" : "🐈 Kedi")}
                      </span>
                    </div>
                    <p className="text-charcoal-light text-xs font-semibold leading-relaxed font-sans">
                      {item.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Playful & High-Contrast Lightbox Modal */}
      <AnimatePresence>
        {currentItem !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItemIdx(null)}
            className="fixed inset-0 bg-charcoal/95 z-50 flex flex-col items-center justify-center p-4 md:p-8 select-none"
          >
            {/* Close trigger button */}
            <button
              onClick={() => setSelectedItemIdx(null)}
              className="absolute top-6 right-6 p-3 bg-play-pink text-charcoal border-2 border-charcoal rounded-full hover:bg-play-orange hover:text-white transition-colors cursor-pointer z-10 shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Main Lightbox Canvas content panel */}
            <div className="max-w-4xl w-full flex flex-col items-center space-y-6">
              <div 
                onClick={(e) => e.stopPropagation()}
                className="w-full relative bg-play-cream border-4 border-charcoal aspect-[1.8/1] overflow-hidden rounded-3xl shadow-[8px_8px_0px_0px_rgba(255,255,255,0.15)]"
              >
                <img
                  src={currentItem.beforeImage}
                  alt={currentItem.title}
                  className="w-full h-full object-cover"
                />

                {/* Floating Tags */}
                <div className="absolute top-4 left-4 bg-play-orange border-2 border-charcoal text-white text-[10px] font-black px-3 py-1 uppercase tracking-wider rounded-full shadow-md font-sans">
                  {language === "en" ? "Before Treatment 🌿" : "Uygulama Öncesi 🌿"}
                </div>
                <div className="absolute top-4 right-4 bg-play-yellow border-2 border-charcoal text-charcoal text-[10px] font-black px-3 py-1 uppercase tracking-wider rounded-full shadow-md font-sans">
                  {language === "en" ? "After Cute Transformation! ✨🐾" : "Şirin Değişim Sonrası! ✨🐾"}
                </div>

                {/* Next & Previous buttons inside Lightbox with thick borders */}
                <button
                  onClick={handlePrev}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white hover:bg-play-yellow text-charcoal rounded-full border-2 border-charcoal cursor-pointer transition-all shadow-md focus:outline-none"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white hover:bg-play-yellow text-charcoal rounded-full border-2 border-charcoal cursor-pointer transition-all shadow-md focus:outline-none"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Text explanations bottom */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="text-center space-y-2 max-w-2xl bg-white border-3 border-charcoal p-6 w-full text-charcoal rounded-3xl shadow-[5px_5px_0px_0px_rgba(0,0,0,0.8)]"
              >
                <h3 className="font-serif text-2xl font-black text-play-orange leading-none pt-0.5">
                  {currentItem.title}
                </h3>
                <p className="text-charcoal-light text-xs font-bold leading-relaxed max-w-lg mx-auto font-sans">
                  {currentItem.caption}
                </p>
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block font-mono">
                  {language === "en"
                    ? `✨ Bestie Case ${selectedItemIdx! + 1} of ${filteredItems.length}`
                    : `✨ Sevimli Dostumuz ${selectedItemIdx! + 1} / ${filteredItems.length}`}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
