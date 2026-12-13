// Edit ONLY this file and swap the 6 photos in ./assets/ to customize for any US detailing studio.
window.CLIENT_CONFIG = {
  brandName: "Apex Surface",
  city: "Scottsdale, AZ",
  address: "7420 E Redfield Rd, Suite 104, Scottsdale, AZ",
  hours: "Mon to Sat, 8:00 AM to 6:00 PM",
  phoneDisplay: "(480) 555-0194",
  phoneRaw: "+14805550194",
  email: "bookings@apexsurfaceaz.com",

  heroHeadline: "Mirror depth built for desert roads.",
  heroSubline:
    "Self-healing paint protection film and multi-stage ceramic coatings installed inside a climate-controlled Scottsdale bay.",
  heroCta: "Reserve a bay",
  heroImage: "./assets/hero.webp",
  heroImageAlt: "Satin black Porsche 911 Turbo under studio detailing lights",

  strataHeading: "Four calibrated layers between road grit and factory paint.",
  strataSubline:
    "Scroll to inspect how each stage bonds to your clearcoat before a single mile hits the highway.",
  strataLayers: [
    {
      name: "Factory Base Paint",
      headline: "Decontaminated bare canvas",
      detail:
        "Iron fallout removal, clay treatment, and ultrasonic depth readings establish an exact baseline across every panel."
    },
    {
      name: "Corrected Clearcoat",
      headline: "True optical clarity",
      detail:
        "Rotary and dual-action jewel polishing removes dealer wash swirls and haze so metallic flake reflects sharply."
    },
    {
      name: "8-Mil Urethane PPF",
      headline: "Impact shield against rock chips",
      detail:
        "Custom-plotted 8-mil film wraps edges cleanly with zero blade contact on paint, healing light marks under sunlight."
    },
    {
      name: "Ceramic Topcoat",
      headline: "Locked-in liquid gloss",
      detail:
        "Cures into a slick SiO2 matrix that sheds dust, bug splatter, and hard water spots during routine hand washes."
    }
  ],

  finishHeading: "See what two-stage correction removes before film goes on.",
  finishSubline:
    "Drag across the panel to compare typical dealership wash marring against our finished liquid-black clearcoat.",
  finishBeforeImage: "./assets/finish-before.webp",
  finishBeforeAlt: "Untreated automotive paint showing haze and wash swirls",
  finishBeforeLabel: "Untreated wash swirls",
  finishAfterImage: "./assets/finish-after.webp",
  finishAfterAlt: "Two-stage corrected clearcoat with mirror reflection",
  finishAfterLabel: "Corrected mirror gloss",

  pricingHeading: "Transparent protection packages by vehicle size.",
  pricingSubline:
    "Select your body style to inspect flat bay pricing. Every package includes decontamination, prep, and post-cure inspection.",
  packages: [
    {
      id: "ceramic",
      name: "Ceramic Gloss System",
      summary:
        "Single-stage enhancement polish plus 5-year SiO2 coating on paint, glass, and wheel faces.",
      turnaround: "2 days in bay",
      prices: { coupe: 1450, suv: 1750, truck: 1950 }
    },
    {
      id: "track-ppf",
      name: "Full Front Track PPF",
      summary:
        "Seamless wrapped-edge protection for front bumper, full hood, fenders, mirrors, and headlights.",
      turnaround: "3 days in bay",
      prices: { coupe: 2400, suv: 2750, truck: 3100 }
    },
    {
      id: "concours",
      name: "Complete Concours Shield",
      summary:
        "Two-stage correction, full-body satin or gloss PPF, ceramic topcoat, and interior leather seal.",
      turnaround: "5 days in bay",
      prices: { coupe: 6400, suv: 7200, truck: 7900 }
    }
  ],

  clientsHeading: "Recent deliveries from our Scottsdale bays.",
  deliveries: [
    {
      vehicle: "2025 Porsche 911 GT3",
      work: "Complete Concours Shield in Gloss PPF",
      image: "./assets/car-1.webp",
      imageAlt: "2025 Porsche 911 GT3 finished in gloss paint protection film",
      quote:
        "Every single corner and sensor cutout disappeared completely. Looks wetter than delivery day at the dealer.",
      owner: "Marcus D., Paradise Valley"
    },
    {
      vehicle: "2024 BMW M3 Competition",
      work: "Full Body Stealth Matte Conversion",
      image: "./assets/car-2.webp",
      imageAlt: "2024 BMW M3 Competition finished in stealth matte PPF",
      quote:
        "Booked directly from their Instagram reel and dropped it off Monday. Zero lifted edges after two track weekends.",
      owner: "Devon R., North Scottsdale"
    },
    {
      vehicle: "2025 Rivian R1S Quad",
      work: "Full Front Track PPF + Ceramic System",
      image: "./assets/car-3.webp",
      imageAlt: "2025 Rivian R1S Quad with fresh ceramic coating in dark studio",
      quote:
        "Clear pricing upfront with zero upsell pressure. Desert dust rinses right off the front fascia now.",
      owner: "Elena K., Arcadia"
    }
  ]
};
