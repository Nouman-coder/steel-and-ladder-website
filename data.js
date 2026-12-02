// Shared Data & Configuration for Steel & Ladder Real Estate & Construction

const SEARCH_OPTIONS = {
  buy: {
    typeLabel: "Property type",
    budgetLabel: "Budget",
    types: [
      { value: "all", label: "Any property" },
      { value: "residential", label: "Residential" },
      { value: "villa", label: "Villa" },
      { value: "commercial", label: "Commercial" },
      { value: "plot", label: "Land / Plot" },
      { value: "other", label: "Other (Enter Type)" }
    ],
    budgets: [
      { value: "all", label: "Any budget" },
      { value: "under50lac", label: "Under 50 Lac" },
      { value: "under1cr", label: "Under 1 Crore" },
      { value: "1to2cr", label: "1 Crore – 2 Crore" },
      { value: "2to3cr", label: "2 Crore – 3 Crore" },
      { value: "3to6cr", label: "3 Crore – 6 Crore" },
      { value: "6to10cr", label: "6 Crore – 10 Crore" },
      { value: "other", label: "Other (Enter Budget)" }
    ]
  },
  rent: {
    typeLabel: "Rental type",
    budgetLabel: "Monthly Rent",
    types: [
      { value: "all", label: "Any rental property" },
      { value: "residential", label: "Residential" },
      { value: "villa", label: "Villa" },
      { value: "commercial", label: "Commercial" },
      { value: "other", label: "Other (Enter Type)" }
    ],
    budgets: [
      { value: "all", label: "Any rent budget" },
      { value: "under50k", label: "Under 50k / month" },
      { value: "50to100k", label: "50k – 100k / month" },
      { value: "100to150k", label: "100k – 150k / month" },
      { value: "over150k", label: "Above 150k / month" },
      { value: "other", label: "Other (Enter Rent)" }
    ]
  },
  construct: {
    typeLabel: "Construction project",
    budgetLabel: "Construction Budget",
    types: [
      { value: "all", label: "Any construction type" },
      { value: "flat", label: "Flat" },
      { value: "house", label: "House" },
      { value: "villa", label: "Villa" },
      { value: "shops", label: "Shops" },
      { value: "other", label: "Other (Enter Project)" }
    ],
    budgets: [
      { value: "all", label: "Any construction budget" },
      { value: "under50lac", label: "Under 50 Lac" },
      { value: "under1cr", label: "Under 1 Crore" },
      { value: "1to2cr", label: "1 Crore – 2 Crore" },
      { value: "2to3cr", label: "2 Crore – 3 Crore" },
      { value: "other", label: "Other (Enter Budget)" }
    ]
  }
};

// Full 15 Verified Property Listings (Each with 4 to 5 multi-angle photos)
const listings = [
  {
    id: 1,
    intent: "buy",
    category: "ready",
    type: "residential",
    status: "Ready to move",
    price: "PKR 2.85 Crore",
    numericPrice: 28500000,
    title: "The Courtyard Residence",
    location: "Qasimabad, Hyderabad",
    area: "240 sq. yds",
    beds: "4 beds",
    baths: "5 baths",
    size: "3,100 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "A contemporary family residence near Wadhu Wah Road, Qasimabad with generous living spaces, imported tile flooring, solid woodwork, and a private courtyard."
  },
  {
    id: 2,
    intent: "buy",
    category: "plot",
    type: "plot",
    status: "Plot for Sale",
    price: "PKR 48 Lac",
    numericPrice: 4800000,
    title: "120 Sq. Yds Residential Plot",
    location: "Naseem Nagar, Qasimabad, Hyderabad",
    area: "120 sq. yds",
    beds: "Residential Plot",
    baths: "40ft Road",
    size: "1,080 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "Clear-title residential plot in Naseem Nagar, Qasimabad under 50 Lac budget, ideal for immediate house construction with wide carpeted road access."
  },
  {
    id: 3,
    intent: "buy",
    category: "commercial",
    type: "commercial",
    status: "Ready to move",
    price: "PKR 3.40 Crore",
    numericPrice: 34000000,
    title: "Vista Business Suites",
    location: "Auto Bhan Road, Hyderabad",
    area: "1,400 sq. ft.",
    beds: "Office suite",
    baths: "2 washrooms",
    size: "1,400 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "High-visibility commercial workspace on Auto Bhan Road, Hyderabad, suited to corporate offices, clinics, and growing businesses."
  },
  {
    id: 4,
    intent: "buy",
    category: "ready",
    type: "residential",
    status: "Ready to move",
    price: "PKR 1.35 Crore",
    numericPrice: 13500000,
    title: "Olive Grove Family Home",
    location: "Latifabad, Hyderabad",
    area: "160 sq. yds",
    beds: "3 beds",
    baths: "4 baths",
    size: "1,950 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "Warm, modern family residence in Latifabad, Hyderabad with balanced architectural proportions and ready utility connections."
  },
  {
    id: 5,
    intent: "buy",
    category: "building",
    type: "residential",
    status: "Under Construction",
    price: "PKR 1.65 Crore",
    numericPrice: 16500000,
    title: "Qasimabad Heights 3-Bed Residency",
    location: "Wadhu Wah Road, Qasimabad, Hyderabad",
    area: "1,800 sq. ft.",
    beds: "3 beds",
    baths: "3 baths",
    size: "1,800 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "Under-construction luxury 3-bed residential floor near Wadhu Wah Road, Qasimabad, Hyderabad with easy milestone installments and A-grade grey structure."
  },
  {
    id: 6,
    intent: "buy",
    category: "ready",
    type: "residential",
    status: "Ready to move",
    price: "PKR 7.80 Crore",
    numericPrice: 78000000,
    title: "The Royal Defence Villa",
    location: "Defence, Hyderabad",
    area: "600 sq. yds",
    beds: "6 beds",
    baths: "7 baths",
    size: "5,400 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "Expansive 600 sq. yds designer residence in Defence (DHA Hyderabad) featuring landscaped lawn, double-height lounge, and servant quarters."
  },
  {
    id: 7,
    intent: "rent",
    category: "rent",
    type: "residential",
    status: "For Rent",
    price: "PKR 50,000 / month",
    numericPrice: 50000,
    title: "3-Bed Upper Portion",
    location: "Citizen Colony, Hyderabad",
    area: "240 sq. yds",
    beds: "3 beds",
    baths: "3 baths",
    size: "1,650 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "Peaceful, well-ventilated 3-bedroom upper residential portion in Citizen Colony, Hyderabad with separate entrance, terrace, and meters."
  },
  {
    id: 8,
    intent: "rent",
    category: "rent",
    type: "residential",
    status: "For Rent",
    price: "PKR 95,000 / month",
    numericPrice: 95000,
    title: "Independent Family Bungalow",
    location: "Qasimabad, Hyderabad",
    area: "400 sq. yds",
    beds: "5 beds",
    baths: "5 baths",
    size: "3,400 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600566753151-384129cf4e3e?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "Spacious independent family house for rent in Qasimabad, Hyderabad with covered 2-car porch, drawing/dining, and modern kitchen."
  },
  {
    id: 9,
    intent: "rent",
    category: "rent",
    type: "commercial",
    status: "Commercial Rent",
    price: "PKR 145,000 / month",
    numericPrice: 145000,
    title: "Corporate Floor & Showroom",
    location: "Thandi Sarak, Hyderabad",
    area: "2,200 sq. ft.",
    beds: "Commercial Hall",
    baths: "2 washrooms",
    size: "2,200 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "Prime main-road commercial space on Thandi Sarak, Hyderabad ideal for corporate branches, retail outlets, or diagnostic centers."
  },
  {
    id: 10,
    intent: "buy",
    category: "ready",
    type: "residential",
    status: "Ready to move",
    price: "PKR 1.85 Crore",
    numericPrice: 18500000,
    title: "Wadhu Wah Executive Villa",
    location: "Wadhu Wah Road, Qasimabad, Hyderabad",
    area: "200 sq. yds",
    beds: "4 beds",
    baths: "4 baths",
    size: "2,650 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "Newly constructed double-story home right off Wadhu Wah Road, Qasimabad, featuring modern false ceilings, granite stairs, and terrace lounge."
  },
  {
    id: 11,
    intent: "buy",
    category: "building",
    type: "residential",
    status: "Under Construction",
    price: "PKR 95 Lac",
    numericPrice: 9500000,
    title: "Al-Noor Luxury 3-Bed Apartment",
    location: "Auto Bhan Road, Hyderabad",
    area: "1,550 sq. ft.",
    beds: "3 beds",
    baths: "3 baths",
    size: "1,550 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "Modern high-rise apartment on Auto Bhan Road with high-speed elevators, standby generator, basement parking, and flexible installment plan."
  },
  {
    id: 12,
    intent: "buy",
    category: "commercial",
    type: "commercial",
    status: "Commercial Plaza",
    price: "PKR 4.60 Crore",
    numericPrice: 46000000,
    title: "Saddar Corner Commercial Plaza",
    location: "Saddar, Hyderabad",
    area: "180 sq. yds",
    beds: "G + 3 Floors",
    baths: "4 washrooms",
    size: "4,500 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "High-yield commercial building in Saddar commercial hub with ground-floor retail shops and three upper office/showroom floors."
  },
  {
    id: 13,
    intent: "buy",
    category: "plot",
    type: "plot",
    status: "Plot for Sale",
    price: "PKR 1.45 Crore",
    numericPrice: 14500000,
    title: "300 Sq. Yds Main Avenue Plot",
    location: "Kohsar, Latifabad, Hyderabad",
    area: "300 sq. yds",
    beds: "Residential Plot",
    baths: "60ft Road",
    size: "2,700 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "Elevated, scenic 300 sq. yds residential plot in Kohsar, Latifabad with underground utilities, park facing, and immediate possession."
  },
  {
    id: 14,
    intent: "rent",
    category: "rent",
    type: "residential",
    status: "For Rent",
    price: "PKR 38,000 / month",
    numericPrice: 38000,
    title: "2-Bed Modern Ground Portion",
    location: "Hussainabad, Hyderabad",
    area: "150 sq. yds",
    beds: "2 beds",
    baths: "2 baths",
    size: "1,150 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "Clean, secure 2-bedroom ground portion near river breeze in Hussainabad, Hyderabad with bike/small-car parking and separate gas/electric meters."
  },
  {
    id: 15,
    intent: "buy",
    category: "ready",
    type: "residential",
    status: "Designer Home",
    price: "PKR 4.25 Crore",
    numericPrice: 42500000,
    title: "The Heritage Courtyard Mansion",
    location: "Hirabad, Hyderabad",
    area: "360 sq. yds",
    beds: "5 beds",
    baths: "6 baths",
    size: "4,100 sq. ft.",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=82"
    ],
    description: "Architectural 360 sq. yds residence in Hirabad blending timeless brickwork, warm teak interiors, double lounge, and rooftop garden."
  }
];

// Dedicated "Our Construction Projects" Portfolio (Each with 4 to 5 multi-angle photos)
const constructionPortfolio = [
  {
    id: "c1",
    ctype: "Villa",
    title: "240 Sq. Yds Turnkey Modern Villa",
    location: "Qasimabad, Hyderabad",
    specs: "Complete House · Ground + 1 · Delivered 2026",
    images: [
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=82"
    ],
    summary: "Constructed from foundation to turnkey luxury finishing by the Steel & Ladder engineering team near Wadhu Wah Road."
  },
  {
    id: "c2",
    ctype: "Flat",
    title: "Al-Mizan Residential Apartments",
    location: "Wadhu Wah Road, Hyderabad",
    specs: "Multi-Story Flats · RCC Frame Structure",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1560448075-bb485b067938?auto=format&fit=crop&w=1000&q=82"
    ],
    summary: "Earthquake-resistant RCC residential flats featuring modern elevation, spacious lounges, and dedicated parking."
  },
  {
    id: "c3",
    ctype: "House",
    title: "120 & 200 Sq. Yds Family Houses",
    location: "Latifabad, Hyderabad",
    specs: "Grey Structure & Complete Finishing",
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1000&q=82"
    ],
    summary: "Thoughtfully planned family residences built with A-grade steel, durable masonry, and clean contemporary interiors."
  },
  {
    id: "c4",
    ctype: "Shops",
    title: "Main Boulevard Commercial Shops",
    location: "Auto Bhan Road, Hyderabad",
    specs: "Commercial Retail Units · Wide Frontage",
    images: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=82",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1000&q=82"
    ],
    summary: "Double-height retail shops designed for high commercial visibility, durable flooring, and effortless customer access."
  }
];

const WA_NUMBER = "923199304887";
const EXACT_MAP_URL = "https://www.google.com/maps/place/25%C2%B024'42.0%22N+68%C2%B020'18.8%22E/@25.411668,68.338555,17z/data=!3m1!4b1!4m4!3m3!8m2!3d25.411668!4d68.338555";
