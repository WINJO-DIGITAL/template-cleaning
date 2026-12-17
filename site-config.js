/*
 * ============================================================
 *  SITE CONFIG: edit this ONE file to rebrand the template.
 *  Brand, colours, contact details, services, prices, reviews,
 *  areas, FAQs and feature switches all live here.
 * ============================================================
 */
window.SITE_CONFIG = {
  template: {
    isPreview: true, // set false to hide the "Template Preview" banner
    footerNote: "WINJO Digital Template Preview: example business, placeholder contact details and prices.",
    siteUrl: "https://template-cleaning-eight.vercel.app"
  },

  brand: {
    name: "BrightCoast",
    suffix: "Cleaning Co.",
    fullName: "BrightCoast Cleaning Co.",
    tagline: "Reliable domestic and commercial cleaning across the Fylde Coast and Lancashire."
  },

  // Colours are applied as CSS variables on :root
  colors: {
    primary: "#0D7A7A",
    primaryDark: "#095C5C",
    white: "#FFFFFF",
    mint: "#F0FAFA",
    ink: "#0F2929",
    accent: "#F4B740"
  },

  contact: {
    phoneDisplay: "01253 496007",   // Ofcom drama/demo number
    phoneTel: "+441253496007",
    whatsappDisplay: "07700 900107", // Ofcom drama/demo mobile
    whatsappNumber: "447700900107",
    email: "hello@example.com",
    address: "Lytham St Annes, Lancashire",
    hours: [
      ["Monday – Friday", "8:00 – 18:00"],
      ["Saturday", "9:00 – 16:00"],
      ["Sunday", "Closed"]
    ]
  },

  /*
   * PHOTOS: local files in assets/images/. Swap the src for the client's own
   * photos (landscape, at least 800px wide, under 300KB works best).
   */
  images: {
    hero: { src: "/assets/images/hero-kitchen.jpg", alt: "A bright, spotless modern kitchen with white units and a clean island" },
    gallery: [
      { src: "/assets/images/white-kitchen.jpg", alt: "A freshly cleaned open-plan kitchen and dining area", caption: "Kitchens left gleaming" },
      { src: "/assets/images/living-room.jpg", alt: "A tidy, bright living room with a grey sofa and wooden floor", caption: "Living spaces refreshed" },
      { src: "/assets/images/cleaning-windows.jpg", alt: "A cleaner wearing gloves wiping a window", caption: "Careful, detailed cleaning" }
    ]
  },

  hero: {
    eyebrow: "Domestic & Commercial Cleaning · Fylde Coast & Lancashire",
    title: "A spotless home or office, without lifting a finger",
    subtitle: "Friendly, DBS-checked cleaners who turn up on time and leave every room sparkling. Regular cleans, deep cleans, end-of-tenancy and office cleaning.",
    primaryCta: "Get Your Clean Estimate",
    pills: ["DBS-Checked Cleaners", "Fully Insured", "Eco-Friendly Products", "48-Hour Re-Clean Guarantee"]
  },

  trust: [
    { icon: "shield", title: "DBS Checked", text: "Every cleaner is vetted before they visit your home." },
    { icon: "leaf", title: "Eco-Friendly Products", text: "Effective products that are kinder to family and pets." },
    { icon: "person", title: "Same Dedicated Cleaner", text: "A familiar face who knows your home and your preferences." },
    { icon: "refresh", title: "48-Hour Re-Clean Guarantee", text: "Not happy with something? We'll come back and put it right." }
  ],

  services: [
    { icon: "home", title: "Regular Home Cleaning", text: "Weekly or fortnightly cleans that keep your home fresh, with the same cleaner each visit.", link: "regular" },
    { icon: "sparkle", title: "One-Off Deep Clean", text: "A top-to-bottom clean for spring refreshes, special occasions or before guests arrive.", link: "deep" },
    { icon: "key", title: "End-of-Tenancy Cleaning", text: "Thorough move-out cleans for tenants, landlords and letting agents, including inside appliances.", link: "tenancy" },
    { icon: "office", title: "Commercial & Office Cleaning", text: "Flexible out-of-hours cleaning for offices, shops, salons and communal areas.", link: "commercial" },
    { icon: "box", title: "Move-In Cleaning", text: "Start fresh in your new home with a detailed clean before the boxes arrive.", link: "deep" },
    { icon: "building", title: "Holiday Let & Airbnb Turnovers", text: "Reliable changeover cleans and linen changes so every guest walks into a spotless stay.", link: "deep" }
  ],

  /*
   * ESTIMATOR: EXAMPLE RATES ONLY.
   * Estimate = base + (bedrooms × perBedroom) + (bathrooms × perBathroom) + add-ons.
   * Change these to the client's real pricing.
   */
  estimator: {
    disclaimer: "Example rates for this template. Configurable per business. Final price confirmed before booking.",
    currency: "£",
    defaults: { bedrooms: 2, bathrooms: 1 },
    limits: { bedrooms: [0, 8], bathrooms: [1, 6] },
    cleanTypes: [
      { id: "regular", icon: "home", label: "Regular Weekly / Fortnightly", text: "Ongoing cleans to keep things tidy", base: 35, perBedroom: 6, perBathroom: 6, unit: "per visit" },
      { id: "deep", icon: "sparkle", label: "One-Off Deep Clean", text: "Top-to-bottom refresh", base: 90, perBedroom: 20, perBathroom: 20, unit: "one-off" },
      { id: "tenancy", icon: "key", label: "End-of-Tenancy", text: "Move-out clean to a checklist standard", base: 120, perBedroom: 25, perBathroom: 25, unit: "one-off" },
      { id: "commercial", icon: "office", label: "Commercial Office", text: "Offices, shops and workspaces", base: 60, perBedroom: 12, perBathroom: 15, unit: "per visit" }
    ],
    addons: [
      { id: "oven", icon: "oven", label: "Inside Oven", price: 25 },
      { id: "fridge", icon: "fridge", label: "Inside Fridge", price: 15 },
      { id: "windows", icon: "window", label: "Interior Windows", price: 20 },
      { id: "carpet", icon: "carpet", label: "Carpet Steam Clean", price: 35 }
    ],
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Flexible"]
  },

  checklist: [
    { id: "kitchen", label: "Kitchen", items: ["Worktops cleaned and sanitised", "Hob and outside of appliances wiped", "Sink and taps descaled and polished", "Cupboard doors and handles wiped", "Splashbacks and tiles cleaned", "Microwave cleaned inside and out", "Bins emptied and relined", "Floor vacuumed and mopped"] },
    { id: "bathrooms", label: "Bathrooms", items: ["Bath, shower and screen descaled", "Toilet cleaned and disinfected", "Sink, taps and mirrors polished", "Tiles and grout wiped down", "Limescale removed where possible", "Towel rails and surfaces dusted", "Bins emptied", "Floor mopped and disinfected"] },
    { id: "bedrooms", label: "Bedrooms", items: ["Beds made (linen changed on request)", "Surfaces and bedside tables dusted", "Mirrors and glass cleaned", "Skirting boards and door frames wiped", "Wardrobe fronts wiped", "Cobwebs removed", "Carpets vacuumed or floors mopped", "Bins emptied"] },
    { id: "living", label: "Living Areas", items: ["Dusting of all reachable surfaces", "TV screens and electronics dusted", "Sofas and cushions straightened", "Light switches and door handles wiped", "Windowsills cleaned", "Skirting boards dusted", "Cobwebs removed", "Carpets vacuumed or floors mopped"] }
  ],

  how: [
    { title: "Get your estimate", text: "Answer a few quick questions online, or call or WhatsApp us." },
    { title: "We confirm the details", text: "We check your requirements and confirm the final price. No hidden extras." },
    { title: "Your cleaner arrives", text: "A DBS-checked cleaner arrives on time with everything needed." },
    { title: "Enjoy your clean space", text: "Check the results. If anything's missed, our 48-hour re-clean guarantee has you covered." }
  ],

  reviews: [
    { name: "Sarah M.", place: "Lytham", text: "Always on time and so thorough. The kitchen has never looked better and it's lovely having the same cleaner every week.", stars: 5 },
    { name: "James P.", place: "Blackpool", text: "Booked an end-of-tenancy clean and got our full deposit back. Brilliant attention to detail.", stars: 5 },
    { name: "Priya K.", place: "Poulton-le-Fylde", text: "Our office is cleaned twice a week and the team are reliable, friendly and discreet. Highly recommend.", stars: 5 }
  ],

  areas: {
    region: "the Fylde Coast & Lancashire",
    intro: "We clean homes and businesses across the Fylde Coast and Lancashire, including:",
    towns: ["Lytham", "St Annes", "Blackpool", "Bispham", "Marton", "Cleveleys", "Thornton", "Poulton-le-Fylde", "Kirkham", "Wesham", "Freckleton", "Warton", "Fleetwood", "Preston"]
  },

  faqs: [
    { q: "How much does a cleaner cost?", a: "The price depends on the type of clean, the size of your home and any extras. Use our online estimator for a guide price. These are example rates on this template, and we always confirm the final price before booking." },
    { q: "Are your cleaners DBS checked and insured?", a: "Yes. Every cleaner is DBS checked and fully insured, so you can feel comfortable letting them into your home or business." },
    { q: "Do I need to provide cleaning products or equipment?", a: "No. Our cleaners bring their own products and equipment, including eco-friendly options. If you prefer us to use your own products, just let us know." },
    { q: "Will I get the same cleaner each time?", a: "For regular cleans, yes. We aim to send the same dedicated cleaner on every visit so they get to know your home and preferences." },
    { q: "What if I'm not happy with my clean?", a: "Tell us within 48 hours and we'll come back and re-clean the areas you're unhappy with, free of charge." },
    { q: "Do I need to be home during the clean?", a: "Not at all. Many customers leave a key or arrange access with us. We'll agree the best option when we confirm your booking." },
    { q: "Which areas do you cover?", a: "We cover the Fylde Coast and Lancashire, including Lytham, St Annes, Blackpool, Cleveleys, Poulton-le-Fylde, Kirkham, Fleetwood and Preston. Send us your postcode to check." }
  ],

  features: {
    whatsapp: true,
    estimator: true,
    reviews: true,
    stickyMobileBar: true,
    gallery: true
  },

  // Where the estimator sends enquiries (Vercel function in api/enquiry.js)
  enquiry: {
    endpoint: "/api/enquiry"
  }
};
