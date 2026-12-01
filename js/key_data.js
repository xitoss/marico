/**
 * MARICO KEY DATA
 * Every company fact, contact detail, person and address shown on the website
 * is read from this file. Update it here; no HTML editing is needed.
 *
 * Sources
 *   profileA = "MARICO BUSINESS SERVICES SDN.pdf" (Corporate Business Profile)
 *   profileB = "Company Profile 2026" PDF
 *
 * Empty strings mean "not supplied": the website hides the field.
 */
export const MARICO_DATA = {
    site: {
        // Public address of the website. Used for canonical and Open Graph URLs.
        // See README, "Connect a custom domain", for the matching static values.
        baseUrl: "https://www.maricobusiness.com/"
    },

    // Show or hide whole sections of the Corporate page.
    display: {
        timeline: true,
        leadership: true,
        personnelPhotos: true,
        personnelShareholding: true,
        shareCapital: true,
        shareholding: true,
        governanceStructure: true,
        corporateDocuments: true,
        collaborationPhotos: true
    },

    company: {
        name: "Marico Business Services Sdn. Bhd.",
        shortName: "Marico",
        registrationNo: "202501053357 (1654763-A)",
        incorporationDate: "14 November 2025",
        companyType: "Private limited company, limited by shares",
        country: "Malaysia",
        headquarters: "Kuala Lumpur, Malaysia",
        tagline: "Connecting Markets. Building Opportunities. Delivering Solutions.",
        summary: "A Malaysia-based diversified business services company working across trading, general consultancy and cleaning services.",
        logo: "media/logo/marico-emblem.webp"
    },

    contact: {
        telephone: "+603 6211 5903",
        whatsapp: "+60 11-2447 6789",
        email: "hello@maricobusiness.com",
        website: "www.maricobusiness.com",
        businessHours: "Monday to Friday, 8:00 AM to 5:00 PM",
        businessHoursNote: "Closed on weekends and public holidays",
        whatsappGreeting: "Hello Marico, I would like to make an enquiry."
    },

    /**
     * ADDRESSES: CONFIRMATION REQUIRED
     * The two PDFs disagree, so no full address is published.
     * To publish one: copy the correct wording into `value` and set
     * `confirmed: true`. The page text and (for the business address) the
     * Google Maps directions button then appear automatically.
     */
    addresses: {
        business: {
            label: "Business address",
            confirmed: false,
            value: "",
            mapQuery: "",          // optional Google Maps search text; defaults to `value`
            publicArea: "Solaris Mont Kiara, Kuala Lumpur",   // both PDFs agree on this area
            pendingNote: "Full address provided on enquiry",
            alternatives: [
                { source: "profileB, page 5", value: "Block J-7-13, No. 2, Jalan Solaris, Solaris Mont Kiara, 50480 Kuala Lumpur, Wilayah Persekutuan" },
                { source: "profileB, page 17", value: "Block J-7-13, No. 2, Jalan Solaris, Solaris Mont Kiara, 52500 Kuala Lumpur" },
                { source: "profileA, pages 2 and 16 (there called the registered address)", value: "J-07-13 Solaris Mont Kiara, Jalan Solaris 1, Mont Kiara, 50480 Kuala Lumpur" }
            ]
        },
        registered: {
            label: "Registered address",
            confirmed: false,
            value: "",
            mapQuery: "",
            publicArea: "",
            pendingNote: "Available upon request",
            alternatives: [
                { source: "profileA, pages 2 and 16", value: "J-07-13 Solaris Mont Kiara, Jalan Solaris 1, Mont Kiara, 50480 Kuala Lumpur" },
                { source: "profileB, page 5", value: "No. 35-1, Jalan DD 3A/1, Taman Dato' Demang, Bandar Putra Permai, 43300 Seri Kembangan, Selangor" }
            ]
        }
    },

    // Other differences between the PDFs. For reference; not displayed.
    sourceConflicts: [
        {
            field: "Vision and mission",
            resolution: "profileA wording is published because its scope matches this website.",
            alternative: {
                vision: "To be a trusted and dependable business services partner in Malaysia.",
                mission: "To deliver practical services and solutions with professionalism, responsiveness and integrity."
            }
        },
        { field: "Trading product range", resolution: "profileA food and grocery categories lead; profileB general supplies are listed as additional goods." },
        { field: "Contact details", resolution: "profileA has placeholders only; profileB values are published." },
        { field: "Company charges", resolution: "Not published. profileB only says that none are stated in its source materials." }
    ],

    employees: [
        {
            name: "Md Aminul Islam",
            honorific: "Mr.",
            initials: "AI",
            position: "Founder & Chief Executive Officer",
            secondaryPosition: "Director",
            appointed: "5 January 2026",
            shareholding: "49%",
            description: "Provides the company's vision and strategic direction, with an emphasis on integrity, innovation and service excellence.",
            focus: ["Sustainable growth", "Strategic partnerships", "Customer-centric solutions"],
            photo: "media/corporate/md-aminul-islam.webp",
            featured: true,
            email: "",
            tel: ""
        },
        {
            name: "Shamsul Bahri bin Hj Abd Karim",
            honorific: "",
            initials: "SB",
            position: "Director",
            secondaryPosition: "",
            appointed: "14 November 2025",
            shareholding: "51%",
            description: "Member of the board of directors since the company's incorporation.",
            focus: [],
            photo: "",
            featured: false,
            email: "",
            tel: ""
        },
        {
            name: "Fatin Nurbazilah binti Bahaman",
            honorific: "",
            initials: "FN",
            position: "Company Secretary",
            secondaryPosition: "",
            appointed: "17 July 2026",
            shareholding: "",
            description: "Responsible for statutory and compliance matters.",
            focus: [],
            photo: "",
            featured: false,
            email: "",
            tel: ""
        },
        {
            name: "Rubbeny A/P N Subramaniam",
            honorific: "",
            initials: "RS",
            position: "HR & Administration Manager",
            secondaryPosition: "Authorised company representative",
            appointed: "1 Sept 2026",
            shareholding: "",
            description: "Responsible for day-to-day administration.",
            focus: [],
            photo: "media/corporate/rubby.webp",
            featured: false,
            email: "rubbeny@maricobusiness.com",
            tel: "+60 12-212 3451"
        },
        {
            name: "Ismail Hossain",
            honorific: "",
            initials: "IS",
            position: "Operation Manager",
            secondaryPosition: "",
            appointed: "1 Sept 2026",
            shareholding: "",
            description: "Responsible for day-to-day operations.",
            focus: ["Growth", "Consistency", "Opportunities"],
            photo: "media/corporate/ismail.webp",
            featured: false,
            email: "ismail@maricobusiness.com",
            tel: "+60 12-376 8443"
        },
        {
            name: "Md Muniruzzaman",
            honorific: "",
            initials: "MNR",
            position: "Head of Purchase",
            secondaryPosition: "",
            appointed: "1 Sept 2026",
            shareholding: "",
            description: "Responsible for purchase of goods.",
            focus: [],
            photo: "media/corporate/monir.webp",
            featured: false,
            email: "sales@maricobusiness.com",
            tel: "+60 11-2447 6789"
        },
        {
            name: "Ustad Azmee Abdurrahman",
            honorific: "",
            initials: "AZ",
            position: "Head of Business",
            secondaryPosition: "",
            appointed: "1 Sept 2026",
            shareholding: "",
            description: "Responsible for business and development.",
            focus: [],
            photo: "media/corporate/azmee.webp",
            featured: false,
            email: "sales@maricobusiness.com",
            tel: "+60 19-957 0717"
        }

    ],

    businessPillars: [
        {
            id: "trading",
            title: "Trading",
            msic: "46909",
            icon: "globe",
            description: "Local and international trading, product sourcing, import, export, wholesale distribution, retail and e-commerce.",
            image: "media/trading/container-ship.webp",
            imageAlt: "Loaded container ship under way at sea",
            links: [
                { label: "Local Trade", href: "local-trade.html" },
                { label: "International Trade", href: "international-trade.html" }
            ],
            capabilities: ["Import and export", "Product sourcing and procurement", "Wholesale distribution", "Food, beverage and grocery supply", "Retail and e-commerce"]
        },
        {
            id: "consultancy",
            title: "General Consultancy",
            msic: "70201",
            icon: "compass",
            description: "Business development, management consultancy, technology solutions, digital platforms, strategic partnerships and project coordination.",
            image: "media/consultancy/planning.webp",
            imageAlt: "Colleagues reviewing plans beside laptops at a desk",
            links: [
                { label: "Consultancy", href: "consultancy.html" }
            ],
            capabilities: ["Business and management consultancy", "Market research and market entry", "Software and digital solutions", "Strategic project coordination", "Infrastructure and renewable energy opportunities"]
        },
        {
            id: "cleaning",
            title: "Cleaning / Service Work",
            msic: "81210",
            icon: "sparkle",
            description: "Commercial cleaning, office cleaning, building cleaning, contract cleaning and related service operations.",
            image: "media/cleaning/team-illustration.webp",
            imageAlt: "Illustration from the company profile: uniformed cleaners mopping an office floor",
            links: [
                { label: "Cleaning & Service Work", href: "service-cleaning.html" }
            ],
            capabilities: ["Commercial and office cleaning", "Building and premises cleaning", "Contract cleaning", "Scheduled programmes", "Related service work"]
        }
    ],

    // Add a full URL and the link appears in the footer.
    socialLinks: {
        facebook: "",
        instagram: "",
        linkedin: "",
        tiktok: ""
    },

    // Add a full URL and the channel becomes a link on the Local Trade page.
    salesChannels: [
        { name: "Marico retail outlet", type: "Physical retail", icon: "store", url: "" },
        { name: "Marico retail platform", type: "Own digital channel", icon: "cart", url: "" },
        { name: "Marico wholesale platform", type: "Own digital channel", icon: "boxes", url: "" },
        { name: "Shopee", type: "Online marketplace", icon: "bag", url: "" },
        { name: "Lazada", type: "Online marketplace", icon: "bag", url: "" },
        { name: "TikTok Shop", type: "Online marketplace", icon: "bag", url: "" }
    ],

    companyHistory: [
        { date: "14 November 2025", title: "Company incorporated", text: "Incorporated as a private limited company under the Companies Act 2016." },
        { date: "5 January 2026", title: "Second director and shareholder appointed", text: "Md Aminul Islam joins Shamsul Bahri bin Hj Abd Karim as a director and shareholder." },
        { date: "17 July 2026", title: "Company secretary appointed", text: "Fatin Nurbazilah binti Bahaman is appointed to look after statutory and compliance matters." },
        { date: "3 August 2026", title: "Certificate of Incorporation issued", text: "The Companies Commission of Malaysia issues the certificate." }
    ],

    shareCapital: {
        amount: "RM 500,000",
        shares: "500,000",
        description: "500,000 ordinary shares, fully paid",
        shareholders: [
            { name: "Shamsul Bahri bin Hj Abd Karim", shares: "255,000", percent: 51 },
            { name: "Md Aminul Islam", shares: "245,000", percent: 49 }
        ]
    },

    governance: [
        { title: "Company Secretary", text: "Statutory records and filings." },
        { title: "HR & Administration", text: "Staff matters, administration and authorised representation." },
        { title: "Operations", text: "Service delivery under supervision." }
    ],

    corporateRecords: [
        "Certificate of Incorporation",
        "SSM corporate information",
        "Directors and shareholders records",
        "Share capital records",
        "Company seal and official letterhead"
    ],

    responsiblePractice: [
        "Clear scope and documentation",
        "Supervised service delivery",
        "Practical client communication",
        "Authorised representation where required"
    ],

    // `lon` and `lat` position each marker on the market map.
    markets: [
        {
            id: "malaysia",
            name: "Malaysia",
            role: "Primary operating market",
            flag: "media/icons/flag-my.svg",
            image: "media/markets/malaysia.webp",
            imageAlt: "Kuala Lumpur skyline with the Petronas Twin Towers",
            lon: 101.7, lat: 3.1, label: "right", origin: true,
            text: "Our primary operating market and distribution destination, covering local trading, wholesale distribution, food and beverage supply, retail and e-commerce, consultancy and service operations.",
            focus: ["Wholesale distribution", "Retail and e-commerce", "Consultancy and services"]
        },
        {
            id: "thailand",
            name: "Thailand",
            role: "Product sourcing",
            flag: "media/icons/flag-th.svg",
            image: "media/markets/thailand.webp",
            imageAlt: "Bangkok riverside at night",
            lon: 100.5, lat: 14.5, label: "right",
            text: "Exploring sourcing relationships with Thai manufacturers and suppliers for distribution in Malaysia and other potential markets.",
            focus: ["Food products and beverages", "Sauces and pastes", "Grocery and consumer goods"]
        },
        {
            id: "australia",
            name: "Australia",
            role: "Meat and food sourcing",
            flag: "media/icons/flag-au.svg",
            image: "media/markets/australia.webp",
            imageAlt: "Sydney Opera House and harbour",
            lon: 134, lat: -25, label: "right",
            text: "Exploring the sourcing and importation of selected meat and food products for distribution in the Malaysian market.",
            focus: ["Lamb shoulder", "Lamb chops", "Selected meat and food products"]
        },
        {
            id: "bangladesh",
            name: "Bangladesh",
            role: "Business development",
            flag: "media/icons/flag-bd.svg",
            image: "media/markets/bangladesh.webp",
            imageAlt: "Dhaka city lights in the evening",
            lon: 90.3, lat: 24, label: "top",
            text: "Developing cross-border trading opportunities and commercial partnerships between Malaysia and Bangladesh.",
            focus: ["Malaysian product exports", "Product sourcing", "Commercial partnerships"]
        },
        {
            id: "middle-east",
            name: "Middle East",
            role: "Trading opportunities",
            flag: "",
            image: "media/markets/middle-east.webp",
            imageAlt: "Dubai waterfront towers at dusk",
            lon: 51, lat: 24.5, label: "top",
            text: "Exploring international product sourcing, food trading and commercial distribution opportunities.",
            focus: ["International product sourcing", "Food trading", "Commercial distribution"]
        },
        {
            id: "asia",
            name: "Other Asian Markets",
            role: "Regional opportunities",
            flag: "",
            image: "media/markets/asia.webp",
            imageAlt: "Singapore central business district seen across the water",
            lon: 116, lat: 22, label: "right",
            text: "Identifying potential markets, suppliers and strategic partners to support regional business development.",
            focus: ["Regional business development", "Supplier relationships", "Commercial partnerships"]
        }
    ],

    enquiryCategories: [
        "Local Trading",
        "International Trading",
        "Consultancy",
        "Technology & Digital Solutions",
        "Cleaning Services",
        "Business Partnership",
        "General Enquiry"
    ]
};
