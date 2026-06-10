import React, { useState } from "react";
import { useAppNavigation } from "../components/Router";
import { LOCALIZED_TEXTS } from "../translations";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ChevronDown, ChevronUp, Globe2, Sparkles, Navigation } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export const Contact: React.FC = () => {
  const { language } = useAppNavigation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Grooming Consultation",
    message: "",
  });
  const [msgSubmitted, setMsgSubmitted] = useState(false);
  const [openFAQIdx, setOpenFAQIdx] = useState<number | null>(0);

  const t = LOCALIZED_TEXTS[language];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      setMsgSubmitted(true);
      setFormData({ name: "", email: "", subject: "Grooming Consultation", message: "" });
    }
  };

  const faqItems: FAQItem[] = language === "en" ? [
    {
      question: "Do you use sedation or anesthesia for anxious pets?",
      answer: "Absolutely not! Fur & Co. maintains a strict zero-sedation policy. Our gentle play leaders are fully trained to soothe anxious bunnies, nervous kitties, and high-energy dogs. We use relaxing floral aromatherapy, happy noise-isolating earmuffs, and lots of organic freeze-dried beef liver popsicles so your pet has a stress-free time!"
    },
    {
      question: "Are pets placed in holding cages before or after their session?",
      answer: "No cages here! We're 100% cage-free. Our waiting lounge has soft plush doggy sofas, climbing ladders, and organic treat bars. Pets spend their wait time running around our indoor playground with fellow fluffy classmates under constant eyes."
    },
    {
      question: "What products do you use for coats with allergies?",
      answer: "We wash our guests exclusively with organic botanical shampoos and bubble formulas that are ultra-hypoallergenic, vegan, and free of artificial colors or harsh foaming agents. If your vet has prescribed a special topical treatment, just bring it along and we'll gladly rub those bubbles in!"
    },
    {
      question: "How long does a typical grooming play date last?",
      answer: "A standard happy session takes around 1.5 to 2 hours of gentle brushing, bathing, scissor styling, and rest play. We believe in relaxing, slow-paced care over rushing through, so we incorporate rest breaks with chew toys whenever your baby needs a breather."
    },
    {
      question: "Can I wait in the salon while my pet is styled?",
      answer: "To keep our pets from getting distractedly excited (which makes precision styling tricky!), we highly recommend parents grab an artisan tea or browse the colorful vintage boutiques of Beyoğlu and Galata. But don't worry, we have a big, crystal-clear glass viewing window if you want to wave hello!"
    }
  ] : [
    {
      question: "Endişeli evcil hayvanlar için sakinleştirici veya anestezi kullanıyor musunuz?",
      answer: "Kesinlikle hayır! Fur & Co. katı bir sıfır-sakinleştirici politikasına sahiptir. Nazik oyun liderlerimiz endişeli tavşanları, heyecanlı kedileri ve hareketli köpekleri sakinleştirmek üzere tam eğitimlidir. Dostunuzun stressiz bir zaman geçirmesi için sakinleştirici çiçek aromaterapisi, mutlu gürültü önleyici kulaklıklar ve bol miktarda dondurularak kurutulmuş organik sığır ciğeri ödülleri kullanıyoruz!"
    },
    {
      question: "Seans öncesi veya sonrasında dostlarımız kafeslerde mi tutuluyor?",
      answer: "Asla kafes kullanmıyoruz! %100 kafessiz bir stüdyoyuz. Bekleme alanımızda konforlu pelüş koltuklar, tırmanma merdivenleri ve organik mama barları bulunur. Dostlarımız bekleme saatlerini gözetim altında, oyun bahçesinde diğer arkadaşlarıyla sosyalleşip koşarak geçirirler."
    },
    {
      question: "Alerjik kürk yapıları için hangi şampuanları tercih ediyorsunuz?",
      answer: "Misafirlerimizi yalnızca tamamen hipoalerjenik, vegan ve yapay boya veya sert köpürtücü ajanlar içermeyen organik bitkisel şampuanlar ile yıkıyoruz. Veterinerinizin önerdiği özel bir şampuan varsa, yanınızda getirebilirsiniz; kürk masajını memnuniyetle onunla yaparız!"
    },
    {
      question: "Tipik bir banyo ve kürk tasarım seansı ne kadar sürüyor?",
      answer: "Standart, konforlu bir seans; fırçalama, yıkama, makas stil ayarı ve dinlenme oyunları dahil olmak üzere yaklaşık 1.5 ila 2 saat sürer. Dostlarımızı strese sokmamak adına acele etmek yerine, ihtiyaç duydukları her an eğlenceli çiğneme oyuncaklarıyla dinlenme molaları veriyoruz."
    },
    {
      question: "Şımartılma seansı sürerken stüdyoda bekleyebilir miyim?",
      answer: "Dostlarımızın sahiplerini gördüklerinde sevinçle heyecanlanıp kıpırdanmalarını (bu durum milimetrik hassas kuaför makasımızın ayarını zorlaştırabilir!) önlemek için, evcil hayvan ailelerimizin seans süresince Beyoğlu ve Galata'nın tasarım kafelerini veya vintage butiklerini gezmelerini tavsiye ederiz. Ancak dilediğiniz her an onlara el sallamanız için stüdyomuzu çevreleyen büyük cam pencerelerimiz bulunmaktadır!"
    }
  ];

  return (
    <div className="pt-24 font-sans text-charcoal bg-play-cream font-sans">
      {/* Playful Header */}
      <section className="bg-[#FF9B9B] text-charcoal py-20 px-6 text-center border-b-6 border-charcoal relative">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#3d2c24_2px,transparent_2px)] [background-size:22px_22px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 border-2 border-charcoal bg-play-yellow text-charcoal rounded-full text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#3D2C24]">
            <Sparkles className="w-4 h-4 text-play-orange inline" /> {language === "en" ? "Let's Hang Out Together!" : "Birlikte Zaman Geçirelim!"}
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-black text-charcoal tracking-wide">
            {language === "en" ? "Say Hello & " : "Bize Yazın & "}<span className="text-white drop-shadow-[2.5px_2.5px_0px_rgba(61,44,36,1)]">{language === "en" ? "Find Us!" : "Bizi Bulun!"}</span>
          </h1>
          <div className="w-24 h-1.5 bg-play-mint border-2 border-charcoal rounded-full mx-auto" />
          <p className="text-charcoal-light font-bold text-sm md:text-base leading-relaxed tracking-wide max-w-2xl mx-auto font-sans">
            {language === "en"
              ? "Our cozy pet paradise is located inside a beautiful historic playhouse with a warm garden in Tomtom, Beyoğlu!"
              : "Sımsıcak evcil hayvan cennetimiz, tarihi Tomtom Beyoğlu'nda yemyeşil bahçeli şirin bir konakta yer almaktadır!"}
          </p>
        </div>
      </section>

      {/* Main Grid Contact columns */}
      <section className="bg-play-cream py-16 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Business particulars and Contact Form */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border-3 border-charcoal p-8 rounded-3xl shadow-[5px_5px_0px_0px_#3D2C24] space-y-8">
              <h3 className="font-serif text-3xl font-black text-charcoal">Fur & Co. Clubhouse</h3>
              
              <ul className="space-y-6 text-xs font-bold text-charcoal/80 font-sans">
                <li className="flex gap-4 items-start">
                  <MapPin className="w-5 h-5 text-play-orange shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[10px] uppercase text-gray-400 font-sans">
                      {language === "en" ? "Playhouse Address" : "Stüdyo Konağı Adresi"}
                    </strong>
                    <span className="text-charcoal block mt-1 leading-relaxed font-sans">
                      {t.addressVal}
                    </span>
                  </div>
                </li>
                <li className="flex gap-4 items-center">
                  <Phone className="w-5 h-5 text-play-orange shrink-0" />
                  <div>
                    <strong className="block text-[10px] uppercase text-gray-400 font-sans">
                      {language === "en" ? "Call Our Concierges" : "Danışma Hattımız"}
                    </strong>
                    <span className="text-charcoal block mt-1 font-mono">{t.phoneNum}</span>
                  </div>
                </li>
                <li className="flex gap-4 items-center">
                  <Mail className="w-5 h-5 text-play-orange shrink-0" />
                  <div>
                    <strong className="block text-[10px] uppercase text-gray-400 font-sans">
                      {language === "en" ? "Fuzzy Electronic Mail" : "Sıcak E-Posta Adresimiz"}
                    </strong>
                    <span className="text-charcoal block mt-1">hello@furandco.com</span>
                  </div>
                </li>
                <li className="flex gap-4 items-start">
                  <Clock className="w-5 h-5 text-play-orange shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[10px] uppercase text-gray-400 font-sans">
                      {language === "en" ? "Play Hours" : "Çalışma Saatleri"}
                    </strong>
                    <span className="text-charcoal block mt-1 leading-relaxed font-sans">
                      {t.openHours} <br />
                      <span className="inline-block bg-play-pink/20 px-2.5 py-0.5 mt-1 border border-play-orange/20 rounded-full text-[9px] text-play-orange font-sans">
                        {language === "en"
                          ? "Monday deeply closed for total bubbles deep scrubs!"
                          : "Bahçe derin temizliği ve dezenfeksiyon için Pazartesi günleri kapalıyız!"}
                      </span>
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Contact Form panel */}
            <div className="bg-white border-3 border-charcoal p-8 rounded-3xl shadow-[5px_5px_0px_0px_#3D2C24] space-y-6">
              <h3 className="font-serif text-2xl font-black text-charcoal flex items-center gap-2">
                <Mail className="w-5 h-5 text-play-orange shrink-0" /> {language === "en" ? "Drop Us a Happy Note!" : "Bize Sürpriz Bi' Not Bırakın!"}
              </h3>

              {msgSubmitted ? (
                <div className="p-6 bg-play-mint/20 border-2 border-charcoal rounded-2xl flex items-start gap-4 font-sans">
                  <CheckCircle2 className="w-6 h-6 text-play-mint shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-serif font-black text-charcoal text-sm">
                      {language === "en" ? "Message Sent!" : "Mesajınız Gönderildi!"}
                    </h4>
                    <p className="text-xs text-charcoal-light font-semibold mt-1 leading-relaxed font-sans">
                      {language === "en"
                        ? "We've caught your lovely note! Our fun salon managers will respond to your email in a splash!"
                        : "Tatlı notunuzu kaydettik! Oyun ve rezervasyon koordinatörümüz en kısa sürede sizinle bağlantı kuracak!"}
                    </p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleMessageSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder={language === "en" ? "YOUR CUTE NAME" : "SİZİN ADINIZ"}
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white border-2 border-charcoal rounded-xl text-xs font-black focus:bg-play-sand/15 focus:outline-none font-sans"
                    />
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder={language === "en" ? "YOUR EMAIL" : "E-POSTA ADRESİNİZ"}
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white border-2 border-charcoal rounded-xl text-xs font-black focus:bg-play-sand/15 focus:outline-none font-sans"
                    />
                  </div>

                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white border-2 border-charcoal rounded-xl text-xs font-black focus:bg-play-sand/15 focus:outline-none text-play-orange font-sans"
                  >
                    <option value="Grooming Consultation">
                      {language === "en" ? "Ask About Bubble Grooming" : "Köpüklü Bakımlarımız Hakkında"}
                    </option>
                    <option value="Celebrity Partnerships">
                      {language === "en" ? "Birthday Pet Packages" : "Doğum Günü Parti Sürprizleri"}
                    </option>
                    <option value="Atelier Careers">
                      {language === "en" ? "Work With Our Play Team" : "Oyun Ekibimize Katıl (Kariyer)"}
                    </option>
                  </select>

                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder={
                      language === "en"
                        ? "WRITE US A SWEET STORY OR ASK QUESTIONS..."
                        : "BİZE TATLI BİR SORU SORUN VEYA BURAYA BİR HİKAYE BIRAKIN..."
                    }
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white border-2 border-charcoal rounded-xl text-xs font-black focus:bg-play-sand/15 focus:outline-none font-sans"
                  />

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-play-orange text-white border-2 border-charcoal rounded-xl font-black text-xs uppercase tracking-wider shadow-[3px_3px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[1px] hover:translate-y-[1px] transition-all cursor-pointer font-sans"
                  >
                    {language === "en" ? "Send Message" : "Mesajı Gönder"}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Right Column: FAQs */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Elegant FAQ section with collapse headers */}
            <div className="space-y-6">
              <h3 className="font-serif text-3xl font-black text-charcoal">
                {language === "en" ? "Our Tiny Rules & FAQs" : "Küçük Kurallarımız & SSS"}
              </h3>

              <div className="space-y-3">
                {faqItems.map((faq, idx) => {
                  const isOpen = openFAQIdx === idx;
                  return (
                    <div
                      key={idx}
                      className="border-3 border-charcoal bg-white rounded-2xl overflow-hidden shadow-[3px_3px_0px_0px_#3D2C24] transition-all"
                    >
                      <button
                        onClick={() => setOpenFAQIdx(isOpen ? null : idx)}
                        className="w-full p-5 text-left flex justify-between items-center gap-4 cursor-pointer hover:bg-[#FFFCF6] font-black"
                      >
                        <span className="font-serif text-sm md:text-base font-black text-charcoal leading-snug">
                          {faq.question}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-5 h-5 text-play-orange shrink-0" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                        )}
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.15 }}
                          >
                            <p className="px-5 pb-5 pt-1 text-xs text-charcoal-light font-bold leading-relaxed font-sans max-w-2xl bg-play-cream/20">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};
