import { ServiceItem, TeamMember, GalleryItem, TestimonialItem } from "./types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "full-grooming",
    name: "Full Grooming",
    description: "The complete haute-couture care package. Includes double organic botanical bathing, custom face & body scissor-cutting to desired breed status, premium blow-out, hygienic nail grinding, ear plucking/cleaning, and custom aroma misting.",
    duration: "120 mins",
    priceTRY: "2,200 - 3,500 TRY",
    priceEUR: "€60 - €95",
    petType: "both",
    benefits: [
      "Signature double wash with custom breed-specific coat conditioner",
      "Head-to-tail hand scissor cut and styling from elite master stylists",
      "Full blow-out and styling with advanced volume air injectors",
      "Sanitary trim, pads shave, and nail grinding with organic paw balm"
    ]
  },
  {
    id: "bath-blow-dry",
    name: "Bath & Blow Dry",
    description: "Designed for intermediate refreshment. A warm deep-cleaning bath followed by visual styling of feathers and furnishings.",
    duration: "60 mins",
    priceTRY: "1,200 - 1,800 TRY",
    priceEUR: "€32 - €50",
    petType: "both",
    benefits: [
      "Thermal water bubble massage in deep therapeutic sinks",
      "Organic silk protein shampoo matching coat color and requirements",
      "High-velocity safe blow drying and absolute undercoat blowouts",
      "Comprehensive comb-through with premium anti-static grooming glaze"
    ]
  },
  {
    id: "breed-specific-styling",
    name: "Breed-Specific Styling",
    description: "Artistic, highly technical styling for Show Poodles, Bichons, Bedlingtons, Pomeranians, or Yorkies. Tailored strictly to Kennel Club standards or custom teddy-bear modifications.",
    duration: "150 mins",
    priceTRY: "2,800 - 4,500 TRY",
    priceEUR: "€75 - €120",
    petType: "dogs",
    benefits: [
      "Detailed visual assessment based on body skeletal symmetry",
      "Artisanal hand-scissoring exclusively; no rough machine clippers",
      "Fluff drying for ideal styling volume and pristine line-cuts",
      "Show-ring detailing around head, chest, and tail fluff"
    ]
  },
  {
    id: "nail-trimming",
    name: "Nail Trimming & Paw Balm",
    description: "Pain-free professional claw trimming followed by protective diamond nail-grinding for absolute safety. Finished with restorative tea-tree and shea pad butter.",
    duration: "15 mins",
    priceTRY: "500 TRY",
    priceEUR: "€14",
    petType: "both",
    benefits: [
      "Safe nail clipping matching veins height threshold",
      "Precision grinding of edges to prevent flooring floor scrapes",
      "Deep moisture massage with organic Shea paw balm",
      "Tendon checks and light wrist adjustments"
    ]
  },
  {
    id: "ear-cleaning",
    name: "Otic Ear Cleaning & Care",
    description: "Gentle professional ear canal plucking (as required by breed), followed by organic therapeutic botanical washes to dissolve and sanitize wax deposits.",
    duration: "20 mins",
    priceTRY: "550 TRY",
    priceEUR: "€15",
    petType: "both",
    benefits: [
      "Pristine ear-canal visual hygiene checks",
      "Plucking of redundant ear hairs using specialized soothing powder",
      "Organic antiseptic washing of otic cavities with witch hazel",
      "pH-balanced soothing cotton-pad finish"
    ]
  },
  {
    id: "teeth-cleaning",
    name: "Ultrasonic Oral Teeth Cleaning",
    description: "Premium cosmetic scale and brush of visible plaque using state-of-the-art silent ultrasonic water-jets (absolutely non-anesthetic, fully stress-free).",
    duration: "40 mins",
    priceTRY: "1,400 TRY",
    priceEUR: "€38",
    petType: "dogs",
    benefits: [
      "Non-anesthetic advanced plaque removal with silent ultrasonic wave frequencies",
      "Antibacterial enzyme gel brushing to restore gum attachment",
      "Peppermint oil oral mist to neutralize bacterial volatile gases",
      "Detailed report on current oral state and vet consulting needs"
    ]
  },
  {
    id: "puppy-grooming",
    name: "Puppy's First Grooming Ritual",
    description: "A playful, multi-sensory welcome package designed to build lifetime trust for puppies under 6 months. Slow, reassuring, reward-fueled introduction to styling soundscapes.",
    duration: "75 mins",
    priceTRY: "1,100 TRY",
    priceEUR: "€30",
    petType: "dogs",
    benefits: [
      "Playful desensitization to clipper vibrations and warm dryer noises",
      "Soothing chamomile baby-shampoo bath",
      "Extremely gentle tidying up of eyes, feet, and tail sections",
      "Rewards-driven sessions utilizing premium organic bone broth popsicles"
    ]
  },
  {
    id: "cat-grooming",
    name: "Cat Royal Grooming",
    description: "Conducted under absolute tranquility by seasoned feline behavioral whisperers. Designed to groom Persian, British Shorthair, or Maine Coons without water trauma unless requested.",
    duration: "90 mins",
    priceTRY: "2,500 - 3,500 TRY",
    priceEUR: "€68 - €95",
    petType: "cats",
    benefits: [
      "Stress-free environment separated from canine vocalizations",
      "Organic botanical waterless dry-foaming bath options",
      "Precision carding of thick undercoat mats",
      "Professional feline claw trimming and customized eye wipes"
    ]
  },
  {
    id: "de-shedding-treatments",
    name: "Undercoat De-Shedding Treatment",
    description: "The ultimate solution for heavy shedders (Husky, Golden Retriever, Pomeranian, Persian Cats). Releases and sweeps up trapped dead undercoats to restore skin breathing.",
    duration: "100 mins",
    priceTRY: "1,800 - 2,800 TRY",
    priceEUR: "€50 - €75",
    petType: "both",
    benefits: [
      "Warm bath with specialized amino-acid follicle-relaxing shampoo",
      "Intense manual blow-out using compressed warm air jets",
      "Extended carding using specialised shedding rakes & Furminator sweeps",
      "Hair follicle nutrient infusion to lock in healthy roots"
    ]
  },
  {
    id: "spa-wellness-packages",
    name: "Sultan's Spa & Wellness Package",
    description: "An extraordinary sensory sanctuary. A restorative mud mask to reinfuse essential minerals, a thermal hydro-bath massage, and deep conditioning coat glazing.",
    duration: "120 mins",
    priceTRY: "3,000 TRY",
    priceEUR: "€80",
    petType: "both",
    benefits: [
      "Deep Dead Sea botanical mineral mud masque to counter urban pollution",
      "Warmed ozone hydrotherapy massage to relieve skeletal tension",
      "Hydrating botanical aloe paw and nose butter deep treatment",
      "Premium cashmere scarf presentation and customized perfume glazing"
    ]
  }
];

export const TEAM_DATA: TeamMember[] = [
  {
    name: "Caner Yazıcı",
    role: "Salon Executive & Master Dog Stylist",
    bio: "With over 12 years of grooming expertise in Paris and Milan, Caner founded Fur & Co. in Beyoğlu to introduce elite European couture styling and behavioral-focused stress-free grooming to Istanbul's discerning pet parents.",
    image: "https://plus.unsplash.com/premium_photo-1690407617542-2f210cf20d7e?q=80&w=687&auto=format&fit=crop"
  },
  {
    name: "Elena Petrova",
    role: "Senior Feline Specialist & Cat Whisperer",
    bio: "Elena boasts international certificates in feline grooming and behavior. She is noted for her calming, sedative-free procedures, turning grooming sessions for high-spirited Persian or British Longhair cats into a therapeutic nap.",
    image: "https://images.unsplash.com/photo-1770058443069-e384cd001e9b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    name: "Emre Güler",
    role: "Senior Stylist & Poodle Carving Specialist",
    bio: "Emre's passion lies in structured canine geometric cuts. He has won multiple styling awards in Europe for his intricate hand-scissored continental and teddy-bear poodle designs.",
    image: "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Yuki — Masterful Japanese Breed Cut",
    category: "dogs",
    beforeImage: "https://petapixel.com/assets/uploads/2016/07/1-Yuki-800x400.jpg",
    afterImage: "https://petapixel.com/assets/uploads/2016/07/1-Yuki-800x400.jpg",
    caption: "A flawless, artistic Japanese-style trim highlighting Yuki's delicate expressions and perfectly round contour lines."
  },
  {
    id: "gal-2",
    title: "Athena — Royal Volumizing Treatment",
    category: "dogs",
    beforeImage: "https://petapixel.com/assets/uploads/2016/07/2-Athena-800x400.jpg",
    afterImage: "https://petapixel.com/assets/uploads/2016/07/2-Athena-800x400.jpg",
    caption: "Athena's messy curls sculpted into an impeccable display of high-fashion symmetry, bounce, and definition."
  },
  {
    id: "gal-3",
    title: "Teddy — Signature Teddy Bear Transform",
    category: "dogs",
    beforeImage: "https://petapixel.com/assets/uploads/2016/07/3-Teddy-800x400.jpg",
    afterImage: "https://petapixel.com/assets/uploads/2016/07/3-Teddy-800x400.jpg",
    caption: "Our expert contour-scissor cut transforming wild, shaggy curls into an incredibly polished, neat plush finish."
  },
  {
    id: "gal-4",
    title: "Herman — Luxurious Shag Revitalization",
    category: "dogs",
    beforeImage: "https://petapixel.com/assets/uploads/2016/07/4-Herman-800x400.jpg",
    afterImage: "https://petapixel.com/assets/uploads/2016/07/4-Herman-800x400.jpg",
    caption: "Detailed visual balance adjustments creating soft, geometric contours while protecting Herman's healthy fur density."
  },
  {
    id: "gal-5",
    title: "Raider — Geometric Hand-Scissor Shaping",
    category: "dogs",
    beforeImage: "https://petapixel.com/assets/uploads/2016/07/5-Raider-800x400.jpg",
    afterImage: "https://petapixel.com/assets/uploads/2016/07/5-Raider-800x400.jpg",
    caption: "Surgically transitioning a wild, heavy coat into an elegant, custom-contoured styling frame for absolute comfort."
  },
  {
    id: "gal-6",
    title: "Rocco — Ultimate Face Scissoring & Contour",
    category: "dogs",
    beforeImage: "https://petapixel.com/assets/uploads/2016/07/6-Rocco-800x400.jpg",
    afterImage: "https://petapixel.com/assets/uploads/2016/07/6-Rocco-800x400.jpg",
    caption: "Rocco's delightful face trim which restored clear sight and weightless movement while establishing show-ring elegance."
  },
  {
    id: "gal-7",
    title: "Lana — Graceful Head Sculpting",
    category: "dogs",
    beforeImage: "https://petapixel.com/assets/uploads/2016/07/7-Lana-800x400.jpg",
    afterImage: "https://petapixel.com/assets/uploads/2016/07/7-Lana-800x400.jpg",
    caption: "A magnificent transformation framing Lana's expressive features with customized volume, light-weight layers, and crisp line precision."
  },
  {
    id: "gal-8",
    title: "Biggie Smalls — Deluxe Grooming & Styling",
    category: "dogs",
    beforeImage: "https://petapixel.com/assets/uploads/2016/07/8-BiggieSmalls-800x400.jpg",
    afterImage: "https://petapixel.com/assets/uploads/2016/07/8-BiggieSmalls-800x400.jpg",
    caption: "Crafting a clean, dapper trim that captures the true playful, regal stature of Biggie Smalls with pristine accuracy."
  },
  {
    id: "gal-9",
    title: "Nala — Sculpted Volume Showcase",
    category: "dogs",
    beforeImage: "https://petapixel.com/assets/uploads/2016/07/9-Nala-800x400.jpg",
    afterImage: "https://petapixel.com/assets/uploads/2016/07/9-Nala-800x400.jpg",
    caption: "Premium blow-out dry and detailed hand scissor-cutting that established breathtaking definition, density, and flow."
  },
  {
    id: "gal-10",
    title: "Princess Blue — Persian Detangling Ritual",
    category: "cats",
    beforeImage: "https://thumbs.dreamstime.com/b/grooming-comparison-persian-cats-blue-background-side-portrait-cat-messy-fur-same-both-424495664.jpg",
    afterImage: "https://thumbs.dreamstime.com/b/grooming-comparison-persian-cats-blue-background-side-portrait-cat-messy-fur-same-both-424495664.jpg",
    caption: "A delicate, stress-free undercoat carding and manual de-shedding treatment restoring Princess Blue's cloud-like coat."
  },
  {
    id: "gal-11",
    title: "Emir — Silk Care Dramatic Transformation",
    category: "cats",
    beforeImage: "https://thumbs.dreamstime.com/b/grooming-portrait-long-haired-persian-cat-dramatic-transformation-side-comparison-highlighting-424497132.jpg?w=992",
    afterImage: "https://thumbs.dreamstime.com/b/grooming-portrait-long-haired-persian-cat-dramatic-transformation-side-comparison-highlighting-424497132.jpg?w=992",
    caption: "The ultimate transformation of tangled, dull Persian undercoat fibers into a perfectly flowing, luxurious silk mane."
  },
  {
    id: "gal-12",
    title: "Cleo — Royal Thermal Bathing Sensory",
    category: "cats",
    beforeImage: "https://thumbs.dreamstime.com/b/bath-comparison-grumpy-persian-cats-against-pink-background-side-portrait-two-one-soaking-wet-dry-both-424493542.jpg?w=992",
    afterImage: "https://thumbs.dreamstime.com/b/bath-comparison-grumpy-persian-cats-against-pink-background-side-portrait-two-one-soaking-wet-dry-both-424493542.jpg?w=992",
    caption: "An endearing visual showcase highlighting our complete hydro-therapy soak, organic oat conditioning, and careful blow-drying."
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "t-1",
    petName: "Pasha",
    ownerName: "Leyla Karadeniz",
    petBreed: "Standard Toy Poodle",
    review: "Every session at Fur & Co. feels like a trip to a high-fashion house on Paris's Rue du Faubourg Saint-Honoré. Pasha loves the signature bone broth treats, and Emre's hand-scissoring is unmatched. Simply the finest in Istanbul.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: "t-2",
    petName: "Cleo",
    ownerName: "Alexander Sterling",
    petBreed: "Persian Cat",
    review: "I was extremely anxious about grooming my Persian cat, Cleo, as she gets startled easily. Elena is a true wizard. She was so calming, and did the entire grooming process without water or restraints. Cleo looked absolutely beautiful and stressed-free.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: "t-3",
    petName: "Raki",
    ownerName: "Mert Yılmaz",
    petBreed: "Golden Retriever",
    review: "The heavy de-shedding treatment is phenomenal. Undercoat blow-outs at other groomers left Raki tense. The therapeutic team here used calming aromatherapy and delivered a spectacular result; no stray hair on my couch for weeks!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: "t-4",
    petName: "Bella",
    ownerName: "Ceren Demir",
    petBreed: "Pomeranian Boo",
    review: "Their FurMatch AI predicted exactly what Bella's dry coat needed. We booked the Sultan's Spa package on their suggestion, and her skin redness completely vanished. A brilliant service and the most aesthetic salon I have ever visited.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: "t-5",
    petName: "Puck",
    ownerName: "Jean-Loup Dupont",
    petBreed: "French Bulldog",
    review: "Puck used to get very excited and stubborn during baths, but the cage-free garden layout calmed him down instantly. He socialized with several other happy dogs, drank gourmet bone broth, and got his nails perfectly trimmed without a single complaint. Extremely professional care!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: "t-6",
    petName: "Mimi",
    ownerName: "Selin Kaya",
    petBreed: "British Shorthair",
    review: "Elena Petrova has magic hands! My British Shorthair, Mimi, usually hides under the bed for several days after any grooming session, but she returned home from Fur & Co purring, energetic, and incredibly playful. The private feline-only floor is indeed a calming sanctuary.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=300"
  }
];
