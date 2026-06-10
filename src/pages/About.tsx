import React from "react";
import { getTranslatedTeam, LOCALIZED_TEXTS } from "../translations";
import { useAppNavigation } from "../components/Router";
import { motion } from "motion/react";
import { Award, Scissors, ShieldAlert, Sparkles, HeartHandshake, Eye, Leaf, Home } from "lucide-react";

export const About: React.FC = () => {
  const { navigate, language } = useAppNavigation();

  const t = LOCALIZED_TEXTS[language];
  const translatedTeamState = getTranslatedTeam(language);

  return (
    <div className="pt-24 font-sans text-charcoal bg-play-cream font-sans">
      {/* Cartoon Story Header Section */}
      <section className="bg-play-blue text-charcoal py-20 px-6 relative text-center border-b-6 border-charcoal">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#ffffff_2px,transparent_2px)] [background-size:20px_20px]" />
        
        <div className="relative z-10 max-w-4xl mx-auto space-y-6">
          <span className="inline-block px-4 py-1.5 border-2 border-charcoal bg-play-yellow rounded-full text-xs font-black uppercase tracking-wider shadow-[2px_2px_0px_0px_#3D2C24]">
            {language === "en" ? "EST. 2018 inside Istanbul" : "EST. 2018 İstanbul"}
          </span>
          <h1 className="font-serif text-5xl md:text-7xl font-black text-charcoal tracking-wide">
            {language === "en" ? (
              <>
                Our Happy Story & <span className="text-white drop-shadow-[2px_2px_0px_rgba(61,44,36,1)]">Furry Vibes!</span>
              </>
            ) : (
              <>
                Bizim Mutlu Hikayemiz & <span className="text-white drop-shadow-[2px_2px_0px_rgba(61,44,36,1)]">Pati Ruhumuz!</span>
              </>
            )}
          </h1>
          <div className="w-24 h-1.5 bg-play-orange border-2 border-charcoal rounded-full mx-auto" />
          <p className="text-charcoal font-bold text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-sans">
            {language === "en"
              ? "Step into our magical sanctuary where professional grooming feels like a backyard party! Learn how we transformed the traditional salon concept into a wholesome pet playground."
              : "Profesyonel kürk tasarımının bir arka bahçe oyun partisi gibi hissettirdiği sihirli dünyamıza adım atın! Geleneksel salon anlayışını nasıl sağlıklı bir evcil hayvan oyun alanına dönüştürdüğümüzü keşfedin."}
          </p>
        </div>
      </section>

      {/* 1. Brand Story - Text Left, Image Right */}
      <section className="bg-play-cream py-20 px-6 border-b-6 border-charcoal">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block px-3 py-1 bg-play-pink/20 border-2 border-charcoal/15 rounded-full text-xs font-bold text-charcoal">
              {language === "en" ? "How We Started" : "Nasıl Başladık"}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-charcoal leading-tight">
              {language === "en" ? (
                <>
                  A Fluffy Rebellion <br />
                  <span className="text-play-orange italic">Born in Beyoğlu.</span>
                </>
              ) : (
                <>
                  Beyoğlu'nda Doğan <br />
                  <span className="text-play-orange italic">Yumuşacık Bir İsyan.</span>
                </>
              )}
            </h2>
            <p className="text-charcoal-light text-sm font-bold leading-relaxed font-sans">
              {language === "en"
                ? "In 2018, deep in the artistic colorful streets of Beyoğlu, Istanbul, we realized something major: pets were getting anxious at typical grooming shops. They hated the clanking metal cages, the loud industrial machines, and the scary clinical smells."
                : "2018 yılında, İstanbul Beyoğlu'nun sanat dolu renkli sokaklarında önemli bir şey fark ettik: sevimli dostlarımız standart pet kuaförlerinde ciddi bir stres ve endişe yaşıyorlardı. Paslı metal kafesleri, gürültülü makineleri ve o korkutucu klinik kokuları hiç sevmiyorlardı."}
            </p>
            <p className="text-charcoal-light text-sm font-bold leading-relaxed font-sans">
              {language === "en"
                ? "So, we threw out the textbook and created an open-plan pet retreat! Working alongside pet therapists, we designed a space filled with soothing music, herbal air diffusers, and warm massage showers where cats and dogs can wander around freely and play."
                : "Biz de kuralları baştan yazdık ve açık alanlı bir evcil hayvan dinlenme alanı yarattık! Uzman pet terapistleri ile çalışarak, arka planda dinlendirici müziklerin çaldığı, bitkisel hava difüzörleri kullanılan ve dostlarımızın serbestçe dolaşıp oynayabileceği sıcak masajlı duş sistemleri tasarladık."}
            </p>
            
            {/* Playful Stats Widget */}
            <div className="flex gap-6 pt-4">
              <div className="bg-white border-3 border-charcoal p-4 rounded-2xl shadow-[3px_3px_0px_0px_#3D2C24]">
                <span className="block font-serif text-4xl font-black text-play-orange">14,000+</span>
                <span className="text-[10px] font-black uppercase text-gray-500 font-sans">
                  {language === "en" ? "Happy Tails Groomed" : "Mutlu Pati Tasarımı"}
                </span>
              </div>
              <div className="bg-white border-3 border-charcoal p-4 rounded-2xl shadow-[3px_3px_0px_0px_#3D2C24]">
                <span className="block font-serif text-4xl font-black text-play-mint">100%</span>
                <span className="text-[10px] font-black uppercase text-gray-500 font-sans">
                  {language === "en" ? "Cage-Free Playtime" : "Kafessiz Serbest Oyun"}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-[420px] border-4 border-charcoal rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_#3D2C24] group">
            <img
              src="https://t3.ftcdn.net/jpg/06/92/44/30/360_F_692443053_1keDl4r0mQq9IBoxvWqqq6hutc12Slw0.jpg"
              alt="Artisanal dog grooming"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* 2. Philosophy - Image Left, Text Right */}
      <section className="bg-play-sand py-20 px-6 border-b-6 border-charcoal">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-6 order-last lg:order-first relative h-[420px] border-4 border-charcoal rounded-3xl overflow-hidden shadow-[8px_8px_0px_0px_#3D2C24] group">
            <img
              src="https://img.freepik.com/premium-photo/brown-bengal-cat-border-collie-dog-panting-with-happy-expression-together-yellow_191971-28579.jpg?semt=ais_hybrid&w=740&q=80"
              alt="Relaxing dog beauty therapy"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block px-3 py-1 bg-play-yellow/20 border-2 border-charcoal/15 rounded-full text-xs font-bold text-charcoal">
              {language === "en" ? "Pet Psychology First" : "Önce Evcil Hayvan Psikolojisi"}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-charcoal leading-tight">
              {language === "en" ? (
                <>
                  Friendly Splashes & <br />
                  <span className="text-play-orange italic">Wholesome Mindful Snuggles.</span>
                </>
              ) : (
                <>
                  Dostane Banyolar & <br />
                  <span className="text-play-orange italic">Huzurlu Sevgi Kucaklamaları.</span>
                </>
              )}
            </h2>
            <p className="text-charcoal-light text-sm font-bold leading-relaxed font-sans">
              {language === "en" ? (
                <>
                  We operate on a simple baseline policy: <strong className="text-charcoal">No scary restraints, and absolutely no rush.</strong> We structure all sessions with dynamic calming boundaries, warm joint therapy, and specialized kinesiology movements.
                </>
              ) : (
                <>
                  Çalışma prensibimiz çok basittir: <strong className="text-charcoal">Asla korkutucu tasmalar veya kısıtlamalar kullanmıyoruz ve asla acele etmiyoruz.</strong> Tüm kürk bakım seanslarını sakinleştirici sınırlar, ılık eklem terapileri ve özel fizyolojik hareketlerle tasarlıyoruz.
                </>
              )}
            </p>
            <p className="text-charcoal-light text-sm font-bold leading-relaxed font-sans">
              {language === "en"
                ? "Rather than forcing dry hot air on nervous ears, we wrap our buddies in warm fluffy cotton hoodies, feed them healthy freeze-dried treats, and give them ample playtime stretch-breaks in our secure indoor gardens."
                : "Hassas ve heyecanlı kulaklara zorla sıcak hava üflemek yerine, dostlarımızı özel pamuklu yumuşak havlularla sarıyor, harika dondurularak kurutulmuş organik mamalar yediriyor ve güvenli iç mekan oyun bahçelerimizde bol bol mola veriyoruz."}
            </p>
            <blockquote className="bg-white border-2 border-charcoal p-5 rounded-2xl italic font-serif text-sm font-bold text-charcoal-light shadow-sm">
              {language === "en"
                ? '"We treat grooming like art and play! Our buddies play together, run on organic turf pads, and skip home looking incredibly cute and happy."'
                : '"Bakımı bir sanat ve oyun olarak görüyoruz! Tüm dostlarımız birlikte oynar, organik çim alanlarda koşar ve evlerine inanılmaz derecede sevimli ve mutlu dönerler."'}
            </blockquote>
          </div>
        </div>
      </section>

      {/* 3. Our Mission & Standards - Bento Panels Grid */}
      <section className="bg-play-cream py-24 px-6 border-b-6 border-charcoal">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <div className="flex justify-center gap-1.5 text-play-orange animate-bounce">
              <Sparkles className="w-6 h-6" />
            </div>
            <span className="text-xs uppercase text-play-orange tracking-widest font-black block">
              {language === "en" ? "Our Pinky Promises" : "Sözümüz Söz!"}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-charcoal">
              {language === "en" ? "The Happy" : "Stüdyomuzun"} <span className="text-play-blue">{language === "en" ? "Studio Code!" : "Mutlu Kuralları!"}</span>
            </h2>
            <div className="w-24 h-1.5 bg-play-yellow border-2 border-charcoal rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-play-pink/25 border-3 border-charcoal rounded-3xl p-8 space-y-6 shadow-[5px_5px_0px_0px_#3D2C24] hover:scale-101 transition-transform">
              <div className="w-12 h-12 bg-white border-2 border-charcoal rounded-full flex items-center justify-center shadow-xs">
                <Scissors className="w-6 h-6 text-play-orange" />
              </div>
              <h3 className="font-serif text-2xl font-black text-charcoal">
                {language === "en" ? "Tokyo-鍛 Hand Clipping" : "Tokyo-鍛 El Makası Sunumu"}
              </h3>
              <p className="text-charcoal/80 text-xs font-semibold leading-relaxed font-sans">
                {language === "en"
                  ? "No loud rattling shaving blades! We hand-finish coats with specialized micro-convex shear cutters imported from Japan for fluffy, round cloud cuts."
                  : "Gürültülü, titreyen traş bıçakları yok! İpeksi ve yumuşacık bulut görünümü için seanslarımızı Japonya'dan özel ithal edilmiş mikro kaplama makaslarla tamamlıyoruz."}
              </p>
            </div>

            <div className="bg-play-mint/25 border-3 border-charcoal rounded-3xl p-8 space-y-6 shadow-[5px_5px_0px_0px_#3D2C24] hover:scale-101 transition-transform">
              <div className="w-12 h-12 bg-white border-2 border-charcoal rounded-full flex items-center justify-center shadow-xs">
                <Leaf className="w-6 h-6 text-play-mint" />
              </div>
              <h3 className="font-serif text-2xl font-black text-charcoal">
                {language === "en" ? "100% Organic Recipes" : "%100 Organik Formüller"}
              </h3>
              <p className="text-charcoal/80 text-xs font-semibold leading-relaxed font-sans">
                {language === "en"
                  ? "Zero parabens or synthetic silicones. We utilize premium botanical oat treatments, cold-pressed avocado creams, and organic rosewater to protect sensitive paws and noses."
                  : "Sıfır paraben, sıfır sentetik silikon. Hassas pati ve burunları korumak için premium bitkisel yulaf bakımları, soğuk sıkım avokado kremleri ve organik gül suları kullanıyoruz."}
              </p>
            </div>

            <div className="bg-play-yellow/25 border-3 border-charcoal rounded-3xl p-8 space-y-6 shadow-[5px_5px_0px_0px_#3D2C24] hover:scale-101 transition-transform">
              <div className="w-12 h-12 bg-white border-2 border-charcoal rounded-full flex items-center justify-center shadow-xs">
                <Home className="w-6 h-6 text-play-blue" />
              </div>
              <h3 className="font-serif text-2xl font-black text-charcoal">
                {language === "en" ? "Plush Cushioned Joy" : "Kuş Tüyü Rahatlık"}
              </h3>
              <p className="text-charcoal/80 text-xs font-semibold leading-relaxed font-sans">
                {language === "en"
                  ? "Cages are boring! Our lovely guests lay on fuzzy memory cushions, watch calming pet channels, and play with soft plush toys to remain blissfully relaxed."
                  : "Kafesleri tamamen hayatımızdan çıkardık! Tatlı konuklarımız yumuşacık dolgulu yastıklarda uzanır, dinlendirici televizyon programları seyreder ve peluş oyuncaklarla oynarlar."}
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 4. Meet The Team Section */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center space-y-4">
            <div className="flex justify-center gap-1.5 text-play-orange animate-pulse">
              <Scissors className="w-6 h-6" />
            </div>
            <span className="text-xs uppercase text-play-orange tracking-widest font-black block">
              {language === "en" ? "Fluffy Stylists" : "Kürk Stilistlerimiz"}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-black text-charcoal">
              {language === "en" ? "Meet Our Sparkly" : "Eğlenceli"}{" "}
              <span className="text-play-orange">{language === "en" ? "Pet Buddies!" : "Ekibimiz!"}</span>
            </h2>
            <div className="w-24 h-1.5 bg-play-yellow border-2 border-charcoal rounded-full mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {translatedTeamState.map((member) => (
              <div
                key={member.name}
                className="group border-3 border-charcoal bg-play-cream rounded-3xl overflow-hidden shadow-[6px_6px_0px_0px_#3D2C24] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
              >
                <div className="aspect-[4/5] overflow-hidden border-b-3 border-charcoal relative">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 bg-play-yellow border-2 border-charcoal text-charcoal text-[9px] font-black uppercase px-2.5 py-1 rounded-full shadow-xs font-sans">
                    {language === "en" ? "Certified Legend" : "Sertifikalı Kahraman"}
                  </div>
                </div>
                <div className="p-6 space-y-3 bg-[#FFFCF6]">
                  <div>
                    <h3 className="font-serif text-2xl font-black text-charcoal leading-none pb-1">{member.name}</h3>
                    <span className="text-xs font-extrabold uppercase text-play-orange font-sans">{member.role}</span>
                  </div>
                  <p className="text-charcoal-light text-xs font-bold leading-relaxed font-sans">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-8">
            <button
              onClick={() => navigate("booking")}
              className="px-8 py-4.5 bg-play-orange text-white border-3 border-charcoal rounded-full font-black text-xs uppercase tracking-wider shadow-[4.5px_4.5px_0px_0px_#3D2C24] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
            >
              {language === "en" ? "Secure a Pamper Session!" : "Bir Şımartma Seansı Ayırtın!"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
