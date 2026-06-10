import React, { useState, useEffect } from "react";
import { useAppNavigation } from "../components/Router";
import { getTranslatedServices, LOCALIZED_TEXTS } from "../translations";
import { BookingSubmission } from "../types";
import { motion } from "motion/react";
import { Ticket, Calendar, Clock, User, Phone, Mail, FileText, CheckCircle, ArrowLeft, ArrowRight, Printer, Sparkles, AlertTriangle } from "lucide-react";

export const Booking: React.FC = () => {
  const { bookingPreFill, setBookingPreFill, language } = useAppNavigation();

  const [formData, setFormData] = useState<BookingSubmission>({
    ownerName: "",
    phoneNumber: "",
    email: "",
    petName: "",
    petType: "dog",
    serviceId: "full-grooming",
    preferredDate: "",
    preferredTime: "11:30 AM",
    notes: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [reservationNum, setReservationNum] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const t = LOCALIZED_TEXTS[language];
  const servicesList = getTranslatedServices(language);

  // Process prefilled parameters from state context
  useEffect(() => {
    if (bookingPreFill) {
      setFormData((prev) => ({
        ...prev,
        serviceId: bookingPreFill.serviceId || prev.serviceId,
        packageName: bookingPreFill.packageName || "",
        petType: bookingPreFill.petType || prev.petType,
        petName: bookingPreFill.petName || prev.petName,
        notes: bookingPreFill.notes || prev.notes || ""
      }));
      // Clear out the prefill once consumed
      setBookingPreFill(null);
    }
  }, [bookingPreFill, setBookingPreFill]);

  const availableSlots = [
    { time: "09:30 AM", status: "Available" },
    { time: "11:30 AM", status: "Available" },
    { time: "02:00 PM", status: "Limited" },
    { time: "04:00 PM", status: "Available" },
    { time: "05:30 PM", status: "Fully Booked" },
  ];

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.ownerName || !formData.phoneNumber || !formData.preferredDate) {
      setErrorMessage(
        language === "en"
          ? "Oops! Please remember to specify your parent name, phone number, and preferred date!"
          : "Hay aksi! Lütfen adınızı, telefon numaranızı ve tercih ettiğiniz randevu tarihini belirtmeyi unutmayın!"
      );
      return;
    }
    setErrorMessage("");

    // Generate random luxury booking tracking number
    const randomHex = Math.random().toString(36).substring(2, 6).toUpperCase();
    const generatedNum = `FUR-2026-${randomHex}`;
    setReservationNum(generatedNum);
    setSubmitted(true);
  };

  const selectedService = servicesList.find((s) => s.id === formData.serviceId);

  return (
    <div className="pt-24 font-sans text-charcoal bg-play-cream font-sans">
      {/* Playful Header */}
      <section className="bg-play-yellow text-charcoal py-20 px-6 text-center border-b-6 border-charcoal relative">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#3d2c24_2px,transparent_2px)] [background-size:22px_22px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="inline-block px-4 py-1.5 border-2 border-charcoal bg-play-orange text-white rounded-full text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#3D2C24]">
            {language === "en" ? "Playful Concierge Desk" : "Eğlenceli Rezervasyon Masası"}
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-black text-charcoal tracking-wide">
            {language === "en" ? "Book Your Pet's " : "Dostunuz İçin Spa "}<span className="text-play-orange drop-shadow-[2.5px_2.5px_0px_rgba(255,255,255,1)]">{language === "en" ? "Spa Ticket!" : "Bileti Alın!"}</span>
          </h1>
          <div className="w-24 h-1.5 bg-play-mint border-2 border-charcoal rounded-full mx-auto" />
          <p className="text-charcoal-light font-bold text-sm md:text-base leading-relaxed tracking-wide max-w-2xl mx-auto font-sans">
            {language === "en"
              ? "Reserve a shiny bubble bath, master scissor trim, or organic berry berry wash down in Beyoğlu in just under two minutes!"
              : "İki dakikadan kısa sürede Beyoğlu'ndaki konağımızda sıcacık köpüklü banyo, makas tıraşı veya organik meyve karışımlı yıkama için yerinizi ayırtın!"}
          </p>
        </div>
      </section>

      {/* Booking Form Interface */}
      <section className="bg-play-cream py-16 px-6">
        <div className="max-w-4xl mx-auto">
          {errorMessage && (
            <div className="mb-8 p-4 bg-play-pink/20 border-2 border-charcoal text-charcoal rounded-2xl flex items-center gap-3 font-semibold text-xs shadow-xs font-sans">
              <AlertTriangle className="w-5 h-5 text-play-orange" />
              <span>{errorMessage}</span>
            </div>
          )}

          {!submitted ? (
            <div className="bg-white border-3 border-charcoal p-8 md:p-12 rounded-3xl shadow-[6px_6px_0px_0px_#3D2C24]">
              <form onSubmit={handleBookingSubmit} className="space-y-10">
                {/* 1. Owner Details Section */}
                <div className="space-y-6">
                  <div className="border-b-2 border-charcoal/10 pb-3 flex items-center gap-2">
                    <User className="w-5 h-5 text-play-orange" />
                    <h3 className="font-serif text-lg font-black tracking-wide uppercase text-charcoal">
                      {language === "en" ? "1. Parent Information" : "1. Evcil Dost Sahibi Bilgileri"}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-black text-charcoal/60 font-sans">
                        {language === "en" ? "Your Name *" : "Adınız *"}
                      </label>
                      <input
                        type="text"
                        name="ownerName"
                        required
                        placeholder={language === "en" ? "e.g. Maria Cloud" : "örn. Esra Güneş"}
                        value={formData.ownerName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border-2 border-charcoal text-xs font-black rounded-xl focus:bg-play-sand/15 focus:outline-none font-sans"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-black text-charcoal/60 font-sans">
                        {language === "en" ? "Phone Contact *" : "Telefon Numaranız *"}
                      </label>
                      <input
                        type="tel"
                        name="phoneNumber"
                        required
                        placeholder={language === "en" ? "e.g. +90 (555) 123 4567" : "örn. +90 (532) 123 4567"}
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border-2 border-charcoal text-xs font-black rounded-xl focus:bg-play-sand/15 focus:outline-none font-sans"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-black text-charcoal/60 font-sans">
                        {language === "en" ? "Email Address *" : "E-Posta Adresiniz *"}
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. esra@gmail.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border-2 border-charcoal text-xs font-black rounded-xl focus:bg-play-sand/15 focus:outline-none font-sans"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Pet details and selected treatment */}
                <div className="space-y-6 pt-2">
                  <div className="border-b-2 border-charcoal/10 pb-3 flex items-center gap-2">
                    <Ticket className="w-5 h-5 text-play-orange" />
                    <h3 className="font-serif text-lg font-black tracking-wide uppercase text-charcoal">
                      {language === "en" ? "2. Pet Guest & Salon Treatments" : "2. Şanslı Pati & Salon Seans Seçimi"}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-black text-charcoal/60 font-sans">
                        {language === "en" ? "Pet's Name" : "Dostumuzun Adı"}
                      </label>
                      <input
                        type="text"
                        name="petName"
                        placeholder={language === "en" ? "e.g. Sultan, Mavi" : "örn. Lokum, Pamuk"}
                        value={formData.petName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border-2 border-charcoal text-xs font-black rounded-xl focus:bg-play-sand/15 focus:outline-none font-sans"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-black text-charcoal/60 font-sans">
                        {language === "en" ? "Animal Species" : "Hayvan Türü"}
                      </label>
                      <select
                        name="petType"
                        value={formData.petType}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border-2 border-charcoal text-xs font-black rounded-xl focus:bg-play-sand/15 focus:outline-none font-sans"
                      >
                        <option value="dog">{language === "en" ? "Doggy Bestie" : "Köpek Dostum"}</option>
                        <option value="cat">{language === "en" ? "Kitty Bestie" : "Kedi Dostum"}</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-black text-charcoal/60 font-sans">
                        {language === "en" ? "Desired Spa Menu" : "Bakım Menü Başlığı"}
                      </label>
                      <select
                        name="serviceId"
                        value={formData.serviceId}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 bg-white border-2 border-charcoal text-xs font-black rounded-xl focus:bg-play-sand/15 focus:outline-none text-play-orange font-sans"
                      >
                        {servicesList.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.name} ({service.priceEUR})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* 3. Availability and scheduling */}
                <div className="space-y-6 pt-2">
                  <div className="border-b-2 border-charcoal/10 pb-3 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-play-orange" />
                    <h3 className="font-serif text-lg font-black tracking-wide uppercase text-charcoal">
                      {language === "en" ? "3. Choose Date & Time Slots" : "3. Tarih & Saat Dilimi Seçimi"}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                    {/* Date picker */}
                    <div className="md:col-span-4 space-y-1.5">
                      <label className="text-[10px] uppercase font-black text-charcoal/60 font-sans">
                        {language === "en" ? "Preferred Date *" : "Tercih Edilen Tarih *"}
                      </label>
                      <input
                        type="date"
                        name="preferredDate"
                        required
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                        min="2026-06-08"
                        className="w-full px-4 py-3 bg-white border-2 border-charcoal text-xs font-black rounded-xl focus:bg-play-sand/15 focus:outline-none h-[46px] font-sans"
                      />
                    </div>

                    {/* Available slot cards */}
                    <div className="md:col-span-8 space-y-1.5">
                      <label className="text-[10px] uppercase font-black text-charcoal/60 block font-sans">
                        {language === "en" ? "Available Hour Windows" : "Müsait Çalışma Saatleri"}
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
                        {availableSlots.map((slot) => {
                          const isFullyBooked = slot.status === "Fully Booked";
                          const isSelected = formData.preferredTime === slot.time;
                          return (
                            <button
                              key={slot.time}
                              type="button"
                              disabled={isFullyBooked}
                              onClick={() => setFormData((prev) => ({ ...prev, preferredTime: slot.time }))}
                              className={`p-2.5 text-[11px] font-black text-center border-2 rounded-xl transition-all cursor-pointer flex flex-col items-center justify-center h-[54px] font-sans ${
                                isFullyBooked
                                  ? "bg-slate-100 border-slate-200 text-slate-300 cursor-not-allowed"
                                  : isSelected
                                  ? "border-charcoal bg-play-orange text-white shadow-[2px_2px_0px_0px_#3D2C24]"
                                  : "border-charcoal bg-white text-charcoal hover:bg-play-yellow shadow-[2.5px_2.5px_0px_0px_#3D2C24] active:shadow-none"
                              }`}
                            >
                              <span>{slot.time}</span>
                              <span className={`text-[8px] mt-0.5 uppercase tracking-wider font-extrabold ${
                                isSelected ? "text-play-yellow" : isFullyBooked ? "text-slate-300" : "text-play-orange"
                              }`}>
                                {slot.status === "Available"
                                  ? (language === "en" ? "Open" : "Uygun")
                                  : slot.status === "Limited"
                                  ? (language === "en" ? "Hurry!" : "Acele Et")
                                  : (language === "en" ? "Locked" : "Dolu")}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Notes and submit */}
                <div className="space-y-6 pt-2">
                  <div className="border-b-2 border-charcoal/10 pb-3 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-play-orange" />
                    <h3 className="font-serif text-lg font-black tracking-wide uppercase text-charcoal">
                      {language === "en" ? "4. Cute Styling Notes" : "4. Tasarım & Stil Notlarınız"}
                    </h3>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-black text-charcoal/60 font-sans">
                      {language === "en" ? "Share your special instructions" : "Bizimle özel talimatları veya hassasiyetleri paylaşın"}
                    </label>
                    <textarea
                      name="notes"
                      rows={3}
                      placeholder={
                        language === "en"
                          ? "e.g. hates heavy blower noise, prefers organic lavender shampoo, loves tiny blue ribbons in her ears!..."
                          : "örn. fön makinesi gürültüsünden hoşlanmaz, hassas kürk yapısı için lavantalı şampuan ister, kulaklarına kurdele takılsın!..."
                      }
                      value={formData.notes}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-white border-2 border-charcoal text-xs font-black rounded-xl focus:bg-play-sand/15 focus:outline-none font-sans"
                    />
                  </div>
                </div>

                <div className="pt-6 border-t-2 border-charcoal/10">
                  <button
                    type="submit"
                    className="w-full py-4.5 bg-play-orange text-white border-2 border-charcoal rounded-xl font-black text-xs uppercase tracking-wider shadow-[3.5px_3.5px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[1.5px] hover:translate-y-[1.5px] transition-all cursor-pointer font-sans"
                  >
                    {language === "en" ? "Submit Booking Request" : "Rezervasyon Kaydını Gönder"}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            // Success Receipt ticket with cute dash borders
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-xl mx-auto bg-white border-3 border-dashed border-charcoal p-8 md:p-12 rounded-3xl shadow-[6px_6px_0px_0px_#3D2C24] relative space-y-8"
            >
              {/* Conf stamps circular stamp */}
              <div className="absolute top-8 right-8 w-16 h-16 rounded-full border-2 border-dashed border-play-orange flex items-center justify-center text-[10px] uppercase tracking-widest text-play-orange font-black transform rotate-12 select-none font-sans">
                {language === "en" ? "OK" : "TAMAM"}
              </div>

              {/* Icon success and headers */}
              <div className="text-center space-y-3 pt-4 font-sans">
                <CheckCircle className="w-12 h-12 text-play-mint mx-auto" />
                <span className="text-[11px] uppercase tracking-wider text-play-orange font-black block font-sans">
                  {language === "en" ? "SPA TICKET GENERATED!" : "SPA BİLETİNİZ OLUŞTURULDU!"}
                </span>
                <h3 className="font-serif text-3xl font-black text-charcoal">
                  {language === "en" ? "Furry Spa Ticket" : "Sevimli Spa Biletiniz"}
                </h3>
                <div className="font-mono text-center text-xs text-charcoal bg-play-yellow border-2 border-charcoal py-1.5 px-4 inline-block rounded-xl mt-2 shadow-[2px_2px_0px_0px_#3D2C24]">
                  {language === "en" ? "RESERVATION CODE:" : "REZERVASYON KODU:"} <strong className="text-charcoal font-black font-mono">{reservationNum}</strong>
                </div>
              </div>

              {/* Receipt Body items list */}
              <div className="border-y-2 border-dashed border-charcoal/10 py-6 text-xs space-y-4 font-bold text-charcoal-light font-sans">
                <div className="flex justify-between">
                  <span className="text-gray-400 uppercase tracking-widest text-[10px] font-sans">
                    {language === "en" ? "Pet Owner Parent" : "Evcil Dost Sahibi"}
                  </span>
                  <span className="text-charcoal uppercase font-sans">{formData.ownerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 uppercase tracking-widest text-[10px] font-sans">
                    {language === "en" ? "Animal Guest" : "Sevimli Misafirimiz"}
                  </span>
                  <span className="text-charcoal uppercase font-sans">
                    {formData.petName || (language === "en" ? "Buddy" : "Pati")} ({formData.petType === "dog" ? (language === "en" ? "Dog" : "Köpek") : (language === "en" ? "Cat" : "Kedi")})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 uppercase tracking-widest text-[10px] font-sans">
                    {language === "en" ? "Chosen Treatment" : "Tercih Edilen Bakım"}
                  </span>
                  <span className="text-play-orange font-sans">{selectedService?.name || "Premium Full Grooming"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 uppercase tracking-widest text-[10px] font-sans">
                    {language === "en" ? "Reserved Time Slot" : "Randevu Planı"}
                  </span>
                  <span className="text-charcoal uppercase font-sans">
                    {formData.preferredDate} @ {formData.preferredTime}
                  </span>
                </div>
                {formData.notes && (
                  <div className="pt-3 border-t-2 border-charcoal/10">
                    <span className="text-gray-400 uppercase tracking-widest text-[9px] block mb-1 font-sans">
                      {language === "en" ? "Styling Notes" : "Tasarım & Stil Notları"}
                    </span>
                    <p className="text-charcoal-light italic font-mono text-[10px] leading-relaxed bg-play-sand/10 border border-charcoal/15 p-3 rounded-lg">
                      {formData.notes}
                    </p>
                  </div>
                )}
              </div>

              <div className="text-xs text-center text-charcoal-light font-bold leading-relaxed max-w-sm mx-auto font-sans">
                {language === "en"
                  ? "Please bring your pet 10 minutes before their appointment so they can drink delicious bone-broth soup and run under the sprinklers before grooming!"
                  : "Lütfen seans öncesinde dostumuzu randevu saatinden 10 dakika önce getirin; böylece organik sığır kemik suyu çorbamızı içip diğer arkadaşlarıyla deşarj olabilir!"}
              </div>

              {/* Print and Schedule action triggers */}
              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="w-full py-3.5 border-2 border-charcoal rounded-xl text-charcoal font-black text-xs uppercase bg-white hover:bg-slate-100 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[2px_2px_0px_0px_#3D2C24] active:shadow-none font-sans"
                >
                  <Printer className="w-3.5 h-3.5" /> {language === "en" ? "Print Ticket" : "Bileti Yazdır"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      ownerName: "",
                      phoneNumber: "",
                      email: "",
                      petName: "",
                      petType: "dog",
                      serviceId: "full-grooming",
                      preferredDate: "",
                      preferredTime: "11:30 AM",
                      notes: "",
                    });
                  }}
                  className="w-full py-3.5 bg-play-orange text-white border-2 border-charcoal rounded-xl font-black text-xs uppercase hover:bg-orange-600 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_#3D2C24] active:shadow-none font-sans"
                >
                  <Sparkles className="w-3.5 h-3.5" /> {language === "en" ? "Plan Another Visit" : "Yeni Bir Seans Planla"}
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};
