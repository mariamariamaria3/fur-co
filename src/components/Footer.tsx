import React, { useState } from "react";
import { useAppNavigation, NAV_ITEMS } from "./Router";
import { LOCALIZED_TEXTS } from "../translations";
import { Instagram, Facebook, Mail, Phone, MapPin, CheckCircle, Heart, Sparkles, Dog } from "lucide-react";

export const Footer: React.FC = () => {
  const { navigate, language } = useAppNavigation();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const t = LOCALIZED_TEXTS[language];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const getLocalizedNavLabel = (id: string, defaultLabel: string) => {
    switch (id) {
      case "home": return t.navHome;
      case "about": return t.navAbout;
      case "services": return t.navServices;
      case "furmatch-ai": return t.navFurMatch;
      case "gallery": return t.navGallery;
      case "testimonials": return t.navTestimonials;
      case "booking": return t.navBookNow;
      case "contact": return t.navContact;
      default: return defaultLabel;
    }
  };

  return (
    <footer className="bg-charcoal text-white border-t-8 border-charcoal-dark">
      {/* Upper footer */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-play-yellow border-2 border-charcoal flex items-center justify-center shadow-[2px_2px_0px_0px_#261A14]">
              <Dog className="w-5 h-5 text-charcoal" />
            </div>
            <div>
              <span className="font-serif text-2xl tracking-wide font-black text-white">
                FUR & CO.
              </span>
              <span className="block text-[10px] uppercase font-bold tracking-wider text-play-yellow leading-tight">
                {t.creativeStudio}
              </span>
            </div>
          </div>
          <p className="text-[#F4EAD4]/80 text-xs leading-relaxed max-w-xs font-sans">
            {t.footerDesc}
          </p>
          <div className="flex gap-3 pt-1">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-[#5A4438] border-2 border-charcoal hover:bg-play-yellow rounded-full text-white hover:text-charcoal transition-all shadow-[2px_2px_0px_0px_#261A14]"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 bg-[#5A4438] border-2 border-charcoal hover:bg-play-pink rounded-full text-white hover:text-charcoal transition-all shadow-[2px_2px_0px_0px_#261A14]"
            >
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Directory links */}
        <div>
          <h4 className="font-serif text-lg tracking-wide text-play-yellow mb-5 border-b-2 border-white/10 pb-1.5 flex items-center gap-1.5 font-sans">
            {language === "en" ? "Quick Links" : "Hızlı Menü"}
          </h4>
          <ul className="space-y-2 text-xs font-bold">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => navigate(item.id)}
                  className="text-white/80 hover:text-play-orange transition-colors duration-200 uppercase tracking-widest text-[10px] text-left cursor-pointer flex items-center gap-1.5 font-sans"
                >
                  {getLocalizedNavLabel(item.id, item.label)}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Salon details */}
        <div>
          <h4 className="font-serif text-lg tracking-wide text-play-mint mb-5 border-b-2 border-white/10 pb-1.5 flex items-center gap-1.5 font-sans">
            {language === "en" ? "Come Hang Out!" : "Stüdyomuza Gelin!"}
          </h4>
          <ul className="space-y-3.5 text-xs font-sans text-white/85">
            <li className="flex gap-2.5 items-start">
              <MapPin className="w-4 h-4 text-play-yellow shrink-0 mt-0.5" />
              <span>
                {t.addressVal}
              </span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Phone className="w-4 h-4 text-play-mint shrink-0" />
              <span>{t.phoneNum}</span>
            </li>
            <li className="flex gap-2.5 items-center">
              <Mail className="w-4 h-4 text-play-blue shrink-0" />
              <span>hello@furandco.com</span>
            </li>
          </ul>
        </div>

        {/* Playful Gazette subscription */}
        <div className="space-y-3.5">
          <h4 className="font-serif text-lg tracking-wide text-play-pink border-b-2 border-white/10 pb-1.5 font-sans">
            {language === "en" ? "Paw-sitive News" : "Pati Postası"}
          </h4>
          <p className="text-[#F4EAD4]/80 text-xs leading-relaxed font-sans">
            {language === "en"
              ? "Join our newsletter for cute styled lookbooks, fun grooming tips, and sweet offers!"
              : "Sevimli kürk tasarım modelleri, eğlenceli ipuçları ve tatlı spa sürprizleri için bültenimize katılın!"}
          </p>

          {!subscribed ? (
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <input
                type="email"
                placeholder={t.placeholderSub}
                value={email}
                required
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-[#4E392F] border-2 border-charcoal text-white placeholder-[#F4EAD4]/50 rounded-xl text-xs font-bold focus:outline-none focus:border-play-yellow transition-colors font-sans"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-play-orange text-white border-2 border-charcoal shadow-[3px_3px_0px_0px_#261A14] uppercase tracking-wider text-[11px] font-black rounded-full hover:shadow-[1px_1px_0px_0px_#261A14] hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-200 cursor-pointer text-center"
              >
                {t.subBtn}
              </button>
            </form>
          ) : (
            <div className="p-4 bg-[#4E392F]/60 border-2 border-play-mint rounded-2xl flex items-start gap-2.5 shadow-inner">
              <CheckCircle className="w-4 h-4 text-play-mint shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs uppercase tracking-wider font-extrabold text-play-mint">
                  {language === "en" ? "Woohoo! You're In!" : "Harika! Katıldınız!"}
                </h5>
                <p className="text-[11px] text-white/80 mt-1 font-sans">
                  {t.subSuccess}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer bottom */}
      <div className="bg-charcoal-dark border-t-2 border-white/10 text-[10px] uppercase font-bold tracking-widest text-[#F4EAD4]/40 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="flex items-center gap-1 font-sans">
            Made with <Heart className="w-3.5 h-3.5 text-play-pink fill-play-pink animate-pulse-slow font-sans" /> {t.rightsReserved}
          </span>
          <div className="flex gap-6">
            <span className="hover:text-play-yellow transition-all cursor-pointer">
              {language === "en" ? "Happy Rules" : "Mutlu Kurallar"}
            </span>
            <span className="hover:text-play-yellow transition-all cursor-pointer">
              {language === "en" ? "Parent Charter" : "Ebeveyn Sözleşmesi"}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
