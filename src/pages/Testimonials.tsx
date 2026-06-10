import React, { useState, useEffect } from "react";
import { getTranslatedTestimonials, LOCALIZED_TEXTS } from "../translations";
import { useAppNavigation } from "../components/Router";
import { motion, AnimatePresence } from "motion/react";
import { Star, ChevronLeft, ChevronRight, Quote, PlusCircle, CheckCircle } from "lucide-react";

export const Testimonials: React.FC = () => {
  const { language } = useAppNavigation();
  const [customReviews, setCustomReviews] = useState<any[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  
  // Custom feedback state values
  const [newReview, setNewReview] = useState({
    petName: "",
    ownerName: "",
    petBreed: "",
    review: "",
    rating: 5,
  });
  const [submitted, setSubmitted] = useState(false);

  const t = LOCALIZED_TEXTS[language];
  
  // Combine custom-written reviews at the top plus system translated defaults
  const reviewsList = [...customReviews, ...getTranslatedTestimonials(language)];

  // Boundary checks in case index is out of range when lengths differ
  useEffect(() => {
    if (activeIdx >= reviewsList.length) {
      setActiveIdx(0);
    }
  }, [language, reviewsList.length, activeIdx]);

  const activeReview = reviewsList[activeIdx] || reviewsList[0];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % reviewsList.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + reviewsList.length) % reviewsList.length);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReview.ownerName && newReview.review) {
      const addedReview = {
        id: `t-added-${Date.now()}`,
        petName: newReview.petName || (language === "en" ? "Buddy" : "Pati"),
        ownerName: newReview.ownerName,
        petBreed: newReview.petBreed || (language === "en" ? "Fluffy Friend" : "Sevimli Dost"),
        review: newReview.review,
        rating: newReview.rating,
        image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=300" // placeholder fallback
      };
      setCustomReviews((prev) => [addedReview, ...prev]);
      setSubmitted(true);
      setNewReview({
        petName: "",
        ownerName: "",
        petBreed: "",
        review: "",
        rating: 5,
      });
      setActiveIdx(0); // switch focus to the newly added review immediately!
    }
  };

  return (
    <div className="pt-24 font-sans text-charcoal bg-play-cream font-sans">
      {/* Playful Scrapbook Header */}
      <section className="bg-play-orange text-white py-20 px-6 text-center border-b-6 border-charcoal relative">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#ffffff_2.5px,transparent_2.5px)] [background-size:24px_24px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="inline-block px-4 py-1.5 border-2 border-charcoal bg-play-yellow text-charcoal rounded-full text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#3D2C24]">
            {language === "en" ? "Happy Pampered Customers" : "Memnun Evcil Hayvan Sahiplerimiz"}
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-black text-white tracking-wide">
            {language === "en" ? "Furry Customer " : "Sevgili Dostlarımızın "}<span className="text-play-yellow drop-shadow-[2.5px_2.5px_0px_rgba(61,44,36,1)]">{language === "en" ? "Love Notes!" : "Yorumları!"}</span>
          </h1>
          <div className="w-24 h-1.5 bg-play-mint border-2 border-charcoal rounded-full mx-auto" />
          <p className="text-white font-extrabold text-sm md:text-base leading-relaxed tracking-wide max-w-2xl mx-auto font-sans">
            {language === "en"
              ? "Read happy stories from our beloved pet parent community in Galata, Cihangir, Nişantaşı, and wider Istanbul!"
              : "Galata, Cihangir, Nişantaşı ve tüm İstanbul genelindeki seçkin evcil hayvan ailelerimizin mutlu hikayelerini okuyun!"}
          </p>
        </div>
      </section>

      {/* 1. Quote Carousel Section */}
      <section className="bg-play-cream py-16 px-6 border-b-4 border-charcoal">
        <div className="max-w-4xl mx-auto">
          {activeReview && (
            <div className="relative bg-white border-3 border-charcoal p-8 md:p-14 rounded-3xl shadow-[6px_6px_0px_0px_#3D2C24] overflow-hidden min-h-[350px] flex flex-col justify-between">
              {/* Ambient quote icon */}
              <Quote className="absolute top-8 right-10 w-20 h-20 text-play-pink/15 -z-0 pointer-events-none" />

              <div className="relative z-10 space-y-6">
                {/* Star grading */}
                <div className="flex gap-1 bg-play-yellow border-2 border-charcoal px-3 py-1 rounded-full w-fit">
                  {[...Array(activeReview.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-play-orange text-play-orange" />
                  ))}
                </div>

                {/* Quotes content with fade transitions */}
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeReview.id + "_" + language}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="font-serif text-xl md:text-2xl font-black italic text-charcoal leading-relaxed"
                  >
                    "{activeReview.review}"
                  </motion.p>
                </AnimatePresence>

                {/* Owner and Pet particulars */}
                <div className="flex items-center gap-4 pt-6 border-t-2 border-charcoal/10">
                  <img
                    src={activeReview.image}
                    alt={activeReview.ownerName}
                    className="w-14 h-14 rounded-full object-cover border-2 border-charcoal shadow-xs"
                  />
                  <div>
                    <h4 className="font-serif font-black text-charcoal text-base leading-none pb-1">
                      {activeReview.ownerName}
                    </h4>
                    <span className="text-[10px] uppercase font-black text-play-orange block font-sans">
                      {language === "en" ? "Proud pet family of" : "Gururlu ailesi:"} {activeReview.petName} ({activeReview.petBreed})
                    </span>
                  </div>
                </div>
              </div>

              {/* Navigation controls custom styled round keys with comic borders */}
              <div className="flex gap-3 pt-6 self-end z-10">
                <button
                  onClick={handlePrev}
                  className="w-11 h-11 bg-white hover:bg-play-yellow text-charcoal border-2 border-charcoal rounded-full flex items-center justify-center shadow-[2px_2px_0px_0px_#3D2C24] active:shadow-none hover:translate-x-[1px] hover:translate-y-[1px] cursor-pointer transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-11 h-11 bg-white hover:bg-play-yellow text-charcoal border-2 border-charcoal rounded-full flex items-center justify-center shadow-[2px_2px_0px_0px_#3D2C24] active:shadow-none hover:translate-x-[1px] hover:translate-y-[1px] cursor-pointer transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. All Feedback Grid */}
      <section className="bg-play-sand/15 py-16 px-6 border-b-4 border-charcoal">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <Star className="w-8 h-8 text-play-orange mx-auto animate-pulse" />
            <h2 className="font-serif text-3xl md:text-4xl font-black text-charcoal tracking-wide">
              {language === "en" ? "More Happy Tales In Istanbul!" : "İstanbul'dan Daha Fazla Sevgi Hikayesi!"}
            </h2>
            <div className="w-20 h-1 bg-play-yellow border-2 border-charcoal rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviewsList.map((item) => (
              <div
                key={item.id}
                className="bg-white border-3 border-charcoal rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-[4px_4px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px] transition-all"
              >
                <div className="space-y-4">
                  <div className="flex gap-1 text-play-orange">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-play-orange text-play-orange" />
                    ))}
                  </div>
                  <p className="text-xs font-bold italic text-charcoal-light leading-relaxed font-sans">
                    "{item.review}"
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t-2 border-charcoal/10 shrink-0">
                  <img
                    src={item.image}
                    alt={item.ownerName}
                    className="w-10 h-10 rounded-full object-cover border-2 border-charcoal"
                  />
                  <div>
                    <h4 className="font-serif font-black text-charcoal text-xs">{item.ownerName}</h4>
                    <span className="text-[9px] uppercase font-bold text-play-orange block font-sans">
                      {item.petName} — {item.petBreed}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Leave a Review Form */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-2xl mx-auto bg-play-cream/30 p-8 md:p-12 border-3 border-charcoal rounded-3xl shadow-[5px_5px_0px_0px_#3D2C24]">
          <div className="text-center space-y-3">
            <Quote className="w-8 h-8 text-play-orange mx-auto" />
            <h3 className="font-serif text-3xl font-black text-charcoal">
              {language === "en" ? "Sign Our Guest Scrapbook!" : "Misafir Defterimizi İmzalayın!"}
            </h3>
            <p className="text-charcoal-light font-bold text-xs max-w-sm mx-auto leading-relaxed font-sans">
              {language === "en"
                ? "Did your furry best friend enjoy our cozy treats and bubble baths? Please write us a sweet love note!"
                : "Sevimli dostunuz leziz ikramlarımızın ve köpük banyomuzun tadını çıkardı mı? Lütfen bize tatlı bir not bırakın!"}
            </p>
          </div>

          <div className="w-12 h-1 bg-play-yellow border-2 border-charcoal rounded-full mx-auto my-6" />

          {submitted ? (
            <div className="p-6 bg-play-mint/20 border-2 border-charcoal text-center space-y-4 rounded-2xl shadow-xs font-sans">
              <CheckCircle className="w-10 h-10 text-play-mint mx-auto" />
              <h4 className="font-serif text-xl font-black text-charcoal">
                {language === "en" ? "Yay! High Five!" : "Harika! Süper!"}
              </h4>
              <p className="text-xs font-bold text-charcoal-light max-w-xs mx-auto leading-relaxed font-sans">
                {language === "en"
                  ? "Thank you so much! Your wonderful review has been added directly to the very top of our love notes carousel!"
                  : "Çok teşekkür ederiz! Sıcacık yorumunuz anında tebrik kartları listemizin en başına eklendi!"}
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs uppercase font-black text-play-orange block mx-auto underline cursor-pointer hover:text-charcoal transition-colors font-sans"
              >
                {language === "en" ? "Write another love note" : "Yeni bir yorum daha yazın"}
              </button>
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-black text-charcoal/60 font-sans">
                    {language === "en" ? "Your Name *" : "Adınız *"}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={language === "en" ? "e.g. Maria Cloud" : "örn. Can Yılmaz"}
                    value={newReview.ownerName}
                    onChange={(e) => setNewReview({ ...newReview, ownerName: e.target.value })}
                    className="w-full px-4 py-3 bg-white border-2 border-charcoal text-xs font-black rounded-xl focus:bg-play-sand/15 focus:outline-none font-sans"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-black text-charcoal/60 font-sans">
                    {language === "en" ? "Pet Name & Breed" : "Evcil Dost Adı & Irkı"}
                  </label>
                  <input
                    type="text"
                    placeholder={language === "en" ? "e.g. Buddy (Golden Retriever)" : "örn. Pamuk (Van Kedisi)"}
                    value={
                      newReview.petName || newReview.petBreed
                        ? `${newReview.petName}${newReview.petBreed ? ` (${newReview.petBreed})` : ""}`
                        : ""
                    }
                    onChange={(e) => {
                      const input = e.target.value;
                      const parts = input.split("(");
                      const petN = parts[0].trim();
                      const breedN = parts[1] ? parts[1].replace(")", "").trim() : "";
                      setNewReview({ ...newReview, petName: petN, petBreed: breedN });
                    }}
                    className="w-full px-4 py-3 bg-white border-2 border-charcoal text-xs font-black rounded-xl focus:bg-play-sand/15 focus:outline-none font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase font-black text-charcoal/60 block mb-2 font-sans">
                    {language === "en" ? "How many stars?" : "Kaç yıldız veriyorsunuz?"}
                  </label>
                  <select
                    value={newReview.rating}
                    onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
                    className="w-full px-4 py-3 bg-white border-2 border-charcoal text-xs font-black rounded-xl focus:outline-none focus:bg-play-sand/15 font-sans"
                  >
                    <option value={5}>{language === "en" ? "⭐⭐⭐⭐⭐ (Highly Paw-some!)" : "⭐⭐⭐⭐⭐ (Mükemmel Sihirli!)"}</option>
                    <option value={4}>{language === "en" ? "⭐⭐⭐⭐ (Super Duper!)" : "⭐⭐⭐⭐ (Harika!)"}</option>
                    <option value={3}>{language === "en" ? "⭐⭐⭐ (Delightfully Sweet)" : "⭐⭐⭐ (Gayet Memnuniyet Verici)"}</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] uppercase font-black text-charcoal/60 font-sans">
                  {language === "en" ? "Your Sweet Message *" : "Sıcak Mesajınız *"}
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder={
                    language === "en"
                      ? "Share how much your pet loved running in our gardens, drinking organic treats, and getting stylized!"
                      : "Dostunuzun bahçemizde koşmaktan, organik köpük masajlarından ve oyuncak ayı kesiminden ne kadar keyif aldığını yazın!"
                  }
                  value={newReview.review}
                  onChange={(e) => setNewReview({ ...newReview, review: e.target.value })}
                  className="w-full px-4 py-3 bg-white border-2 border-charcoal text-xs font-black rounded-xl focus:bg-play-sand/15 focus:outline-none font-sans"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-play-orange text-white border-2 border-charcoal rounded-xl font-black text-xs uppercase tracking-wider shadow-[3px_3px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[1.5px] hover:translate-y-[1.5px] transition-all cursor-pointer font-sans"
              >
                {language === "en" ? "Post Love Note!" : "Yorumu Gönder!"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
