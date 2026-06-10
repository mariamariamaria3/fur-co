import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini API securely from server-side environment variables.
  // Note: We use lazy integration to avoid crashing if the API key is not set during initial builds.
  let ai: GoogleGenAI | null = null;
  try {
    if (process.env.GEMINI_API_KEY) {
      ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
    }
  } catch (err) {
    console.error("Failed to initialize Gemini Client:", err);
  }

  // API endpoint for FurMatch AI Pet Grooming diagnostic
  app.post("/api/furmatch-ai", async (req, res) => {
    const {
      petName,
      petType,
      breed,
      age,
      furType,
      furCondition,
      personality,
      groomingFrequency,
      language,
    } = req.body;

    if (!petType || !breed) {
      return res.status(400).json({ error: "Pet type and breed are required." });
    }

    const isTurkish = language === "tr";

    const promptText = `
      Create a luxury, premium, personalized grooming recommendation for a pet with the following profile:
      - Name: ${petName || "Sultan"}
      - Type: ${petType} (Dog, Cat, etc.)
      - Breed: ${breed}
      - Age: ${age || "unknown"}
      - Fur Type: ${furType || "standard"}
      - Fur Condition: ${furCondition || "normal"}
      - Personality/Temperament: ${personality || "friendly"}
      - Current Grooming Frequency: ${groomingFrequency || "sporadic"}

      The tone should be extremely high-end, elegant, and professional (like a world-class luxury pet spa in Beyoğlu, Istanbul).
      Formulate a bespoke royal treatment package, curated specifically for this pet.

      CRITICAL LANGUAGE REQUIREMENT:
      You MUST respond with all text properties translated, written, and localized in ${isTurkish ? "TURKISH (TR)" : "ENGLISH (EN)"}.
      - If Turkish: Make sure names (e.g. "Boğaziçi İpek Bakımı", "Galata Özel Makas Tıraşı"), summaries, schedules, and recommended services are in beautiful, flawless, natural Turkish.
    `;

    // Strict schema to ensure pristine parsing on the client
    const outputSchema = {
      type: Type.OBJECT,
      properties: {
        packageName: {
          type: Type.STRING,
          description: "A luxury, custom title for the tailored package, e.g., 'The Ottoman Silk Ritual' or 'Golden Horn Hydration Treatment'."
        },
        packagePrice: {
          type: Type.STRING,
          description: "Premium price in Turkish Lira (TRY) and Euro (€), e.g., '2,400 TRY / €70'."
        },
        treatmentSummary: {
          type: Type.STRING,
          description: "An elegant editorial style paragraph summarizing why this treatment is suggested for their specific profile."
        },
        recommendedServices: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "3 to 4 specific high-end salon treatments included, e.g., ['Dead Sea mud masque', 'Silk protein coat conditioning', 'Hand-scissor styling']."
        },
        careRoutine: {
          type: Type.STRING,
          description: "Bespoke home-grooming recommendations (e.g., daily comb-through using pin brushes, rosewater pet spray)."
        },
        productSuggestions: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "3 top organic or luxury retail products suggested for home use."
        },
        hygieneRecommendations: {
          type: Type.STRING,
          description: "Preventative care advice specifically targeting ears, dental hygiene, and pad relief."
        },
        schedule: {
          type: Type.STRING,
          description: "A solid, professional interval advice for luxury salon grooming, e.g., 'Every 4 weeks for optimal show-ring finish'."
        }
      },
      required: [
        "packageName",
        "packagePrice",
        "treatmentSummary",
        "recommendedServices",
        "careRoutine",
        "productSuggestions",
        "hygieneRecommendations",
        "schedule"
      ]
    };

    if (ai) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: promptText,
          config: {
            systemInstruction: `You are the head feline and canine styling master at 'Fur & Co.', Istanbul's premier luxury pet grooming salon located in Beyoğlu. Your recommendations are extremely sophisticated, detailed, and personalized to show-quality standards. ${isTurkish ? "You MUST write all output fields and text values in TURKISH." : "You MUST write all output fields and text values in ENGLISH."}`,
            responseMimeType: "application/json",
            responseSchema: outputSchema,
            temperature: 0.7,
          },
        });

        const textResponse = response.text?.trim() || "";
        const parsedReport = JSON.parse(textResponse);
        return res.json(parsedReport);
      } catch (error) {
        console.error("Gemini API Error, falling back to rule-based diagnostics:", error);
      }
    }

    // High-quality local fallback in case Gemini Client is not active or fails
    console.log("Using procedural luxury logic fallback.");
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

    return res.json({
      packageName,
      packagePrice,
      treatmentSummary,
      recommendedServices,
      careRoutine,
      productSuggestions,
      hygieneRecommendations,
      schedule
    });
  });

  // Client-side web dev server integration
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve the compiled vite dist directory
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Fur & Co. Server] Running on http://localhost:${PORT} in env: ${process.env.NODE_ENV || "development"}`);
  });
}

startServer().catch((err) => {
  console.error("Critical error starting Fur & Co. Full-Stack server:", err);
});
