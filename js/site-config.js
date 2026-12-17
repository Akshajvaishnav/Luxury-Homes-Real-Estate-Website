/**
 * LUXURY HOMES — CENTRAL EDITABLE SITE CONFIGURATION
 * ===================================================
 * Updated with visuals, floor plans, connectivity map, RERA IDs, and QR code
 * from the uploaded Eros Sampoornam 3 brochure. All fields remain editable.
 */

window.LUXURY_HOMES_CONFIG = {
  brand: {
    name: "LUXURY HOMES",
    label: "AUTHORIZED CHANNEL PARTNER",
    legalRole: "Independent Authorized Channel Partner",
    phoneDisplay: "+91 98XXX XXXXX",
    phoneHref: "tel:+919800000000",
    whatsappNumber: "919800000000", // Country code + digits only
    whatsappDefaultMsg:
      "Hello Luxury Homes Team, I would like to receive the Eros Sampoornam 3 brochure, floor plans, price list, and schedule a site visit in Greater Noida West.",
    email: "enquiries@luxuryhomes-ncr.example",
    officeAddress:
      "Sector-2, Greater Noida (West) / Noida, NCR (Editable Channel Partner Office)",
    workingHours: "Mon – Sun: 9:30 AM – 7:30 PM (Site Visits Available Daily)",
    brochurePdfUrl: "assets/eros-sampoornam-3-brochure.pdf"
  },

  /**
   * SECTION 1: MANDATORY HEADER RERA DETAILS & QR CODE
   * Sourced from uploaded brochure (editable placeholders remain clearly marked).
   */
  rera: {
    projectReraLabel: "Project RERA Reg. No.",
    projectReraNumber: "UPRERAPRJ512436/07/2024",
    projectReraQrImage: "assets/brochure/rera-qr.png",
    projectReraQrAlt: "Official Project RERA QR Code",
    projectReraVerifyUrl: "https://www.up-rera.in/projects",
    channelPartnerReraNumber: "UPRERAAGTXXXXX (Channel Partner RERA Placeholder)"
  },

  /**
   * SECTION 4: FEATURED PROJECTS / PHASES (ALL FIELDS EDITABLE)
   */
  projects: [
    {
      id: "project-1",
      badge: "Phase 3 • Brochure Showcase",
      name: "Eros Sampoornam 3 — Yamunotri & Himgiri",
      location: "Plot No. GH-01, Sector-2, Greater Noida (West)",
      configurations: "2 BHK + 2T & 2 BHK + 2T + Study",
      highlights: [
        "Carpet Area: 531.63 – 667.69 Sq. Ft.",
        "Smart Lock 8 Ft. Entrance & Vitrified Tiles",
        "Landscaped Greens & Pergola Sit-Outs"
      ],
      reraNumber: "UPRERAPRJ512436/07/2024",
      image: "assets/brochure/front-elevation.jpg",
      overviewSummary:
        "Neo-classical inspired 2 BHK and 2 BHK + Study residences in Towers Yamunotri & Himgiri at Eros Sampoornam 3, Sector-2, Greater Noida West. Marketed by Luxury Homes (Independent Authorized Channel Partner).",
      priceHint: "Price on Request (Editable)",
      possessionNote: "Under Construction • Check RERA Portal"
    },
    {
      id: "project-2",
      badge: "Spacious Family Homes",
      name: "Eros Sampoornam 3 — Gangotri & Brahmgiri",
      location: "Plot No. GH-01, Sector-2, Greater Noida (West)",
      configurations: "3 BHK + 2T & 3 BHK + 3T Residences",
      highlights: [
        "Carpet Area: 789.54 – 924.63 Sq. Ft.",
        "Modular Kitchen with Granite Counter & R.O.",
        "Wide Balconies & Central Park Views"
      ],
      reraNumber: "UPRERAPRJ301564 / UPRERAPRJ512436/07/2024",
      image: "assets/brochure/dusk-towers.jpg",
      overviewSummary:
        "Well-proportioned 3 BHK + 2T and 3 BHK + 3T layouts in Towers Gangotri & Brahmgiri featuring cross-ventilated rooms, UPVC windows, and lush courtyard vistas.",
      priceHint: "Price on Request (Editable)",
      possessionNote: "Multi-Phase Development"
    },
    {
      id: "project-3",
      badge: "Grand Suites & Club Zone",
      name: "Eros Sampoornam 3 — Aravali Residences",
      location: "Plot No. GH-01, Sector-2, Greater Noida (West)",
      configurations: "3 BHK + 4T + Servant Suite",
      highlights: [
        "Carpet Area: 1,044.22 – 1,068.87 Sq. Ft.",
        "Dedicated Servant Room, Utility & Foyer",
        "Access to Swimming Pool, Club & Sports Courts"
      ],
      reraNumber: "UPRERAPRJ512436/07/2024",
      image: "assets/brochure/aerial-3d-complex.jpg",
      overviewSummary:
        "Signature Tower Aravali residences offering expansive living/dining lounges, four toilets, dedicated servant quarters, and immediate proximity to the central clubhouse and pool deck.",
      priceHint: "Price on Request (Editable)",
      possessionNote: "Marketed by Luxury Homes (Channel Partner)"
    }
  ],

  /**
   * SECTION 5: PROJECT OVERVIEW (SOURCED FROM BROCHURE + EDITABLE FIELDS)
   */
  projectOverview: {
    sectionTag: "Brochure Project Overview • Master Layout",
    title: "Holistic Residential Living at Sector-2, Greater Noida (West)",
    introduction:
      "Set within a sprawling group housing master plan at Plot No. GH-01, Sector-2, Greater Noida (West), Eros Sampoornam 3 blends neo-classical architectural elegance with landscaped green sanctuaries, sports courts, and modern clubhouse amenities. Presented by Luxury Homes (Independent Authorized Channel Partner).",
    image: "assets/brochure/master-plan.jpg",
    imageCaption: "Official Master Site Plan (Click to Enlarge)",
    specs: [
      { label: "Site Location", value: "Plot No. GH-01, Sector-2, Greater Noida (West) - 201306" },
      { label: "Total Master Land Area", value: "98,373.75 Sq. Mtrs. (Part of Group Housing Project)" },
      { label: "Configurations", value: "2 BHK + 2T, 2 BHK + Study, 3 BHK + 2T/3T & 3 BHK + 4T + Servant" },
      { label: "RERA Registrations", value: "UPRERAPRJ512436/07/2024 • UPRERAPRJ301564 • UPRERAPRJ972907" }
    ],
    highlights: [
      "Neo-classical tower elevations with landscaped podium courts",
      "8 Ft. high laminated entrance doors with smart lock & video door phone",
      "Modular kitchen with soft-close shutters, granite counter & R.O. unit",
      "22 curated outdoor & community zones across the master plan"
    ],
    lifestyleFeatures: [
      "Serene Main Pool, Community Center & Party Hall",
      "Lawn Tennis, Badminton, Half Basketball & Cricket Practice Net",
      "Pavilion Yoga/Meditation, Amphitheater & Fragrance Garden",
      "Defined Jogging Track, Skating Rink & Children's Play Area"
    ]
  },

  /**
   * SECTION 6: FLOOR PLANS AND CONFIGURATIONS (FROM BROCHURE + 4 BHK EDITABLE)
   */
  floorPlans: [
    {
      id: "2bhk-2t",
      category: "2bhk",
      title: "2 BHK + 2T Apartments",
      subtitle: "Tower Yamunotri / Himgiri • Brochure Plan",
      area: "531.63 – 531.74 Sq. Ft. (Carpet)",
      price: "Price on Request (Editable)",
      image: "assets/brochure/fp-2bhk-2t.jpg",
      highlights: [
        "Carpet Area: 49.40 Sqm (531.74 Sq. Ft.)",
        "Balcony: 6.30–6.98 Sqm • Outer Wall: 7.72 Sqm",
        "2 Bedrooms, 2 Toilets, Living/Dining & 3 Balconies"
      ]
    },
    {
      id: "2bhk-study",
      category: "2bhk",
      title: "2 BHK + 2T + Study Apartments",
      subtitle: "Tower Yamunotri / Himgiri • Brochure Plan",
      area: "664.68 – 667.69 Sq. Ft. (Carpet)",
      price: "Price on Request (Editable)",
      image: "assets/brochure/fp-2bhk-study.jpg",
      highlights: [
        "Carpet Area: 61.75 – 62.03 Sqm (664.68 – 667.69 Sq. Ft.)",
        "Dedicated Study Room (9'-0\" × 7'-6\") + Utility Balcony",
        "Spacious 17'-0\" × 10'-6\" Living & Dining Area"
      ]
    },
    {
      id: "3bhk-2t",
      category: "3bhk",
      title: "3 BHK + 2T Apartments",
      subtitle: "Tower Gangotri • Brochure Plan",
      area: "789.54 – 853.48 Sq. Ft. (Carpet)",
      price: "Price on Request (Editable)",
      image: "assets/brochure/fp-3bhk-2t.jpg",
      highlights: [
        "Carpet Area: 73.35 – 79.29 Sqm (789.54 – 853.48 Sq. Ft.)",
        "Balcony Area: 17.48 – 17.73 Sqm (188 – 191 Sq. Ft.)",
        "3 Bedrooms, 2 Toilets, Utility & Wide Sit-Out Balconies"
      ]
    },
    {
      id: "3bhk-3t",
      category: "3bhk",
      title: "3 BHK + 3T Apartments",
      subtitle: "Tower Brahmgiri • Brochure Plan",
      area: "924.41 – 924.63 Sq. Ft. (Carpet)",
      price: "Price on Request (Editable)",
      image: "assets/brochure/fp-3bhk-3t.jpg",
      highlights: [
        "Carpet Area: 85.88 – 85.90 Sqm (924.41 – 924.63 Sq. Ft.)",
        "Balcony Area: 18.21 – 19.55 Sqm (196 – 210 Sq. Ft.)",
        "3 Bedrooms, 3 Toilets, Separate Living & Dining Zones"
      ]
    },
    {
      id: "3bhk-servant",
      category: "3bhk",
      title: "3 BHK + 4T + Servant Suite",
      subtitle: "Tower Aravali • Brochure Plan",
      area: "1,044.22 – 1,068.87 Sq. Ft. (Carpet)",
      price: "Price on Request (Editable)",
      image: "assets/brochure/fp-3bhk-4t-servant.jpg",
      highlights: [
        "Carpet Area: 97.01 – 99.30 Sqm (1,044.22 – 1,068.87 Sq. Ft.)",
        "Balcony Area: 21.49 Sqm (231.32 Sq. Ft.)",
        "3 Bedrooms, 4 Toilets, Foyer, Utility & Servant Room"
      ]
    },
    {
      id: "4bhk-editable",
      category: "4bhk",
      title: "4 BHK Apartments",
      subtitle: "Other NCR Featured Projects • Editable",
      area: "[XXXX Sq. Ft.] (Editable Placeholder)",
      price: "Price on Request (Editable)",
      image: "assets/floorplan-4bhk.svg",
      highlights: [
        "Available across partner NCR luxury developments",
        "Expansive 4-Bedroom layouts & wrap-around decks",
        "Enquire for current 4 BHK inventory in Noida / Noida Ext."
      ]
    }
  ],

  /**
   * SECTION 7: PRICE LIST (CARPET AREAS FROM BROCHURE; PRICES KEPT EDITABLE)
   */
  priceList: [
    {
      configuration: "2 BHK + 2T Apartments",
      typeNote: "Tower Yamunotri & Himgiri",
      area: "531.63 – 531.74 Sq. Ft. (Carpet)",
      startingPrice: "Price on Request (Editable)",
      paymentPlan: "Request Official Payment Plan"
    },
    {
      configuration: "2 BHK + 2T + Study Apartments",
      typeNote: "Tower Yamunotri & Himgiri",
      area: "664.68 – 667.69 Sq. Ft. (Carpet)",
      startingPrice: "Price on Request (Editable)",
      paymentPlan: "Request Official Payment Plan"
    },
    {
      configuration: "3 BHK + 2T / 3T Apartments",
      typeNote: "Tower Gangotri & Brahmgiri",
      area: "789.54 – 924.63 Sq. Ft. (Carpet)",
      startingPrice: "Price on Request (Editable)",
      paymentPlan: "Request Official Payment Plan"
    },
    {
      configuration: "3 BHK + 4T + Servant Suite",
      typeNote: "Tower Aravali",
      area: "1,044.22 – 1,068.87 Sq. Ft. (Carpet)",
      startingPrice: "Price on Request (Editable)",
      paymentPlan: "Request Official Payment Plan"
    },
    {
      configuration: "4 BHK Apartments (Partner Projects)",
      typeNote: "Noida & Greater Noida West (Editable)",
      area: "[Editable Sq. Ft. Placeholder]",
      startingPrice: "Price on Request (Editable)",
      paymentPlan: "Flexible / CLP Plan (On Request)"
    }
  ],

  /**
   * SECTION 9: GALLERY IMAGES (ALL SOURCED FROM UPLOADED BROCHURE)
   */
  gallery: [
    {
      src: "assets/brochure/hero-twilight-towers.jpg",
      title: "Twilight Architectural Elevation",
      category: "Exterior",
      caption: "Artistic impression of the illuminated residential towers at dusk"
    },
    {
      src: "assets/brochure/daylight-towers.jpg",
      title: "Daylight Neo-Classical Facade",
      category: "Exterior",
      caption: "Corner view of residential towers surrounded by manicured avenue greens"
    },
    {
      src: "assets/brochure/aerial-3d-complex.jpg",
      title: "3D Aerial Complex Overview",
      category: "Exterior",
      caption: "Aerial perspective showing residential clusters, arrival plaza & pool deck"
    },
    {
      src: "assets/brochure/swimming-pool.jpg",
      title: "Serene Main Swimming Pool",
      category: "Amenities",
      caption: "Resort-style swimming pool and sunlit deck for residents"
    },
    {
      src: "assets/brochure/sports-basketball.jpg",
      title: "Half Basketball & Sports Courts",
      category: "Amenities",
      caption: "Dedicated outdoor courts including basketball, tennis & cricket practice net"
    },
    {
      src: "assets/brochure/gymnasium.jpg",
      title: "Modern Fitness Studio & Gym",
      category: "Amenities",
      caption: "Fully equipped indoor fitness centre & yoga arena"
    },
    {
      src: "assets/brochure/indoor-games.jpg",
      title: "Clubhouse Indoor Games & Lounge",
      category: "Amenities",
      caption: "Billiards, table tennis, creche & community celebration spaces"
    },
    {
      src: "assets/brochure/courtyard-evening.jpg",
      title: "Evening Palm Courtyard",
      category: "Greens",
      caption: "Illuminated palm-lined central seating & landscaped pathways"
    },
    {
      src: "assets/brochure/garden-pergola.jpg",
      title: "Garden Pergola & Nature Sanctuary",
      category: "Greens",
      caption: "Shaded outdoor pergola sit-outs amidst lush greenery"
    },
    {
      src: "assets/brochure/jogging-track.jpg",
      title: "Defined Jogging Track",
      category: "Greens",
      caption: "Dedicated green perimeter walking & jogging trail"
    },
    {
      src: "assets/brochure/park-evening.jpg",
      title: "Central Park & Walkway",
      category: "Greens",
      caption: "Pedestrian-friendly landscaped lawn & seating avenues"
    },
    {
      src: "assets/brochure/master-plan.jpg",
      title: "22-Point Master Site Plan",
      category: "Exterior",
      caption: "Complete master layout depicting Phases 1–4, pool, clubhouse & greens"
    }
  ],

  /**
   * SECTION 10: LOCATION & CONNECTIVITY HIGHLIGHTS (FROM BROCHURE MAP)
   */
  locationAdvantages: [
    {
      title: "130 Mtr. Wide Road & Gaur City Mall",
      distance: "Direct Corridor Access",
      detail: "Seamless connectivity along the 130m wide Greater Noida West road near Gaur City Mall & D-Mart."
    },
    {
      title: "Noida Sector 51 / 52 & 61 Metro",
      distance: "Metro Link Axis",
      detail: "Direct connection toward Noida Sector 51, Sector 52, Sector 61, and Sector 62 Electronic City Metro."
    },
    {
      title: "NH-24, FNG Corridor & DND Flyway",
      distance: "Expressway Network",
      detail: "Rapid multi-lane road access connecting Delhi, Noida, Indirapuram, and Greater Noida."
    },
    {
      title: "Aster Public School & Education Hub",
      distance: "Immediate Vicinity",
      detail: "Close to Aster Public School and prominent educational campuses in Greater Noida West."
    },
    {
      title: "Yatharth & Fortis Healthcare",
      distance: "Healthcare Access",
      detail: "Well-connected to Yatharth Hospital in Greater Noida West and Fortis Hospital in Noida Sector 62."
    },
    {
      title: "Retail, IT Parks & Airport Corridor",
      distance: "NCR Growth Zone",
      detail: "Convenient access to Tech Mahindra / Sector 62 IT hub, Logix City Center, and regional airport links."
    }
  ]
};
