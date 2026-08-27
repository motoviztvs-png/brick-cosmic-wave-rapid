export const hotel = {
  name: "Hotel Krishna Palace",
  shortName: "Krishna Palace",
  place: "Ambernath",
  tagline: "Business-class boutique stay in Ambernath East",
  description:
    "A 58-room boutique hotel in Additional Ambernath M.I.D.C. — built for business travellers, family stays, and celebrations, with in-house dining, a rooftop kitchen-bar, and banquet spaces under one roof.",
  phoneDisplay: "+91 84212 98323",
  phoneTel: "+918421298323",
  whatsapp: "918421298323",
  instagram: "https://www.instagram.com/topintown_ambernath/",
  facebook: "https://www.facebook.com/krishnapalacehotelambernath/",
  addressLines: [
    "Plot No. P-35/36, Anand Nagar",
    "Additional Ambernath M.I.D.C.",
    "Ambernath (East), Thane",
    "Maharashtra 421506",
  ],
  addressOneLine:
    "Plot No. P-35/36, Anand Nagar, Additional Ambernath M.I.D.C., Ambernath (East), Thane, Maharashtra 421506",
  landmark: "Near Anand Nagar Post Office · 3–4 km from Ambernath Railway Station",
  lat: 19.1887936,
  lng: 73.1913143,
  mapsQuery: "Hotel Krishna Palace Ambernath Anand Nagar MIDC",
  mapsEmbed:
    "https://maps.google.com/maps?q=Hotel+Krishna+Palace+Ambernath+Anand+Nagar+MIDC&ll=19.1887936,73.1913143&z=16&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Hotel+Krishna+Palace+Ambernath+Anand+Nagar+MIDC",
  checkIn: "2:00 PM",
  checkOut: "12:00 PM",
  roomsCount: 58,
  floors: 9,
  parking: 60,
  banquetSeated: 400,
  banquetStanding: 600,
  eventAreaSqFt: 5000,
  ratingBooking: "8.4",
  ratingGoogle: "4.2",
  starClass: "3-star boutique",
} as const;

export const nav = [
  { to: "/rooms", label: "Stay" },
  { to: "/dining", label: "Dine" },
  { to: "/events", label: "Events" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "Hotel" },
  { to: "/contact", label: "Contact" },
] as const;

export type RoomSlug = "classic" | "deluxe" | "executive" | "suite";

export type Room = {
  slug: RoomSlug;
  name: string;
  kicker: string;
  summary: string;
  fromPrice: number;
  size: string;
  sleeps: string;
  bed: string;
  image: string;
  highlights: string[];
};

export const rooms: Room[] = [
  {
    slug: "classic",
    name: "Classic Room",
    kicker: "Quiet & considered",
    summary:
      "A compact, well-kept room for overnight business and short family stays — air-conditioned, with a private bath and everything you need after a day in the MIDC.",
    fromPrice: 2100,
    size: "Approx. 150 sq ft",
    sleeps: "2 guests",
    bed: "Queen or twin",
    image: "/images/room-classic.jpg",
    highlights: [
      "Air conditioning",
      "Free Wi-Fi",
      "Private bathroom with shower",
      "Daily housekeeping",
      "Mineral water",
      "24-hour front desk access",
    ],
  },
  {
    slug: "deluxe",
    name: "Deluxe Room",
    kicker: "The house favourite",
    summary:
      "Our most booked room. Soft lighting, a proper work corner, and space for a third guest on the extra bed — suited to couples and small families.",
    fromPrice: 2600,
    size: "Approx. 151 sq ft",
    sleeps: "Up to 3 guests",
    bed: "Queen / twin + extra bed",
    image: "/images/room-deluxe.jpg",
    highlights: [
      "Air conditioning",
      "Free in-room Wi-Fi",
      "Private bathroom with shower",
      "In-room safe",
      "Flat-screen TV",
      "Daily housekeeping",
      "Room service",
      "Mineral water",
    ],
  },
  {
    slug: "executive",
    name: "Executive Room",
    kicker: "For the working stay",
    summary:
      "King bedding, a desk you can actually use, and a calmer finish. Built for longer MIDC assignments and guests who take meetings from the room.",
    fromPrice: 3200,
    size: "Approx. 151 sq ft",
    sleeps: "Up to 3 guests",
    bed: "King + extra bed",
    image: "/images/room-executive.jpg",
    highlights: [
      "King bed",
      "Work desk",
      "Air conditioning",
      "Free in-room Wi-Fi",
      "In-room safe",
      "Flat-screen TV",
      "Private bathroom with shower",
      "Room service",
      "Daily housekeeping",
    ],
  },
  {
    slug: "suite",
    name: "Palace Suite",
    kicker: "Room to receive",
    summary:
      "A sitting room and bedroom in one stay — for family visits, senior guests, and anyone who wants a door between rest and conversation.",
    fromPrice: 4500,
    size: "Suite layout",
    sleeps: "Up to 3–4 guests",
    bed: "King + sitting room",
    image: "/images/room-suite.jpg",
    highlights: [
      "Separate sitting area",
      "King bedroom",
      "Air conditioning",
      "Free Wi-Fi",
      "In-room safe",
      "Flat-screen TV",
      "Private bathroom",
      "Room service",
      "Daily housekeeping",
    ],
  },
];

export const dining = [
  {
    slug: "sudama",
    name: "Sudama",
    kicker: "All-day dining",
    hours: "Breakfast · Lunch · Dinner",
    priceGuide: "₹400–600 per person",
    image: "/images/dine-sudama.jpg",
    summary:
      "The hotel’s signature vegetarian kitchen. A multi-cuisine room for thalis, North Indian plates, and international dishes — open for breakfast, lunch, and dinner, and well known locally as Sudama All Veg.",
    notes: [
      "Vegetarian multi-cuisine kitchen",
      "Breakfast, lunch, and dinner",
      "In-house for hotel guests and walk-ins",
      "Room service from the kitchen",
    ],
  },
  {
    slug: "top-in-town",
    name: "Top In Town",
    kicker: "8th-floor rooftop",
    hours: "Evening kitchen & bar",
    priceGuide: "Kitchen & cocktails",
    image: "/images/dine-rooftop.jpg",
    summary:
      "Rooftop kitchen and bar on the eighth floor — Indian plates, a long drinks list, and the Ambernath lights below. Home of signature pours such as the Pineapple Mai Tai.",
    notes: [
      "Rooftop terrace seating",
      "Kitchen & bar",
      "Skyline views over Ambernath",
      "Reservations: 84212 98323",
    ],
  },
  {
    slug: "island-bar",
    name: "Island Bar",
    kicker: "The in-house lounge",
    hours: "Evening service",
    priceGuide: "Bar & small plates",
    image: "/images/dine-bar.jpg",
    summary:
      "A quieter lounge off the lobby level for a drink after work — whisky, tropical cocktails, and a slower hour before dinner upstairs.",
    notes: [
      "Lounge bar",
      "Cocktails and spirits",
      "Hotel guests and visitors",
      "Pair with dinner at Sudama or the rooftop",
    ],
  },
] as const;

export const amenities = [
  { title: "Complimentary Wi-Fi", detail: "In rooms and public areas" },
  { title: "Free private parking", detail: "Space for about 60 cars" },
  { title: "24-hour front desk", detail: "Check-in, luggage, local help" },
  { title: "Room service", detail: "From the in-house kitchens" },
  { title: "Daily housekeeping", detail: "Every occupied room" },
  { title: "Laundry & dry cleaning", detail: "Same-property garment care" },
  { title: "Conference rooms", detail: "Board meetings and training days" },
  { title: "Banquet hall", detail: "400 seated · 600 standing" },
  { title: "Two restaurants", detail: "Sudama and Top In Town" },
  { title: "Two bars", detail: "Rooftop and Island Bar" },
  { title: "Terrace & garden", detail: "Outdoor pause between meetings" },
  { title: "Smoke-free house", detail: "No smoking on the premises" },
] as const;

export const events = {
  summary:
    "Air-conditioned halls, in-house catering, and 58 rooms upstairs — a practical address for weddings, receptions, and corporate days in Ambernath East.",
  capacities: [
    { label: "Seated banquet", value: "400" },
    { label: "Standing reception", value: "600" },
    { label: "Event floor", value: "5,000 sq ft" },
    { label: "Parking", value: "60 cars" },
  ],
  plates: [
    { label: "Vegetarian", value: "From ₹675 / plate" },
    { label: "Non-vegetarian", value: "From ₹725 / plate" },
    { label: "Décor", value: "From ₹35,000" },
    { label: "Advance", value: "₹10,000 to hold a date" },
  ],
  includes: [
    "In-house catering — outside food is not permitted",
    "Air-conditioned halls",
    "Two complimentary air-conditioned changing rooms",
    "Alcohol permitted; corkage applies for outside bottles",
    "Havan and baarat permitted; firecrackers and overnight weddings are not",
    "Lodging on the same property",
  ],
  occasions: [
    "Weddings & receptions",
    "Engagement & sangeet",
    "Mehndi & baby shower",
    "Corporate conferences",
    "Training & dealer meets",
    "Family functions",
  ],
};

export const nearby = [
  {
    name: "Ambernath Railway Station",
    detail: "About 3–4 km · Central & Harbour line access",
  },
  {
    name: "Ambreshwar Shiv Mandir",
    detail: "11th-century stone temple, a short drive from the hotel",
  },
  {
    name: "Anand Nagar & Additional MIDC",
    detail: "On the doorstep — built for industrial and corporate visits",
  },
  {
    name: "Chhatrapati Shivaji Maharaj International Airport",
    detail: "About 46 km · allow 90 minutes in traffic",
  },
] as const;

export const policies = [
  { label: "Check-in", value: "From 2:00 PM" },
  { label: "Check-out", value: "Until 12:00 PM" },
  { label: "Front desk", value: "Open 24 hours" },
  { label: "Smoking", value: "Not permitted on the premises" },
  { label: "Parking", value: "Free, private, subject to availability" },
  { label: "Children", value: "Family rooms available; extra bed on request" },
] as const;

export const gallery = [
  { src: "/images/hero-exterior.jpg", alt: "Hotel Krishna Palace at dusk", caption: "The house at blue hour" },
  { src: "/images/lobby.jpg", alt: "Hotel lobby and reception", caption: "Reception" },
  { src: "/images/room-deluxe.jpg", alt: "Deluxe guest room", caption: "Deluxe Room" },
  { src: "/images/room-executive.jpg", alt: "Executive guest room", caption: "Executive Room" },
  { src: "/images/room-suite.jpg", alt: "Palace Suite sitting room", caption: "Palace Suite" },
  { src: "/images/room-classic.jpg", alt: "Classic guest room", caption: "Classic Room" },
  { src: "/images/dine-sudama.jpg", alt: "Sudama vegetarian restaurant", caption: "Sudama" },
  { src: "/images/dine-rooftop.jpg", alt: "Top In Town rooftop bar", caption: "Top In Town" },
  { src: "/images/dine-bar.jpg", alt: "Island Bar", caption: "Island Bar" },
  { src: "/images/banquet.jpg", alt: "Banquet hall set for a celebration", caption: "Banquet hall" },
] as const;

export function formatInr(n: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
}

export function roomBySlug(slug: string) {
  return rooms.find((room) => room.slug === slug);
}

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: "Hotel Krishna Palace Ambernath",
  description: hotel.description,
  telephone: hotel.phoneTel,
  starRating: { "@type": "Rating", ratingValue: "3" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Plot No. P-35/36, Anand Nagar, Additional Ambernath M.I.D.C.",
    addressLocality: "Ambernath",
    addressRegion: "Maharashtra",
    postalCode: "421506",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: hotel.lat, longitude: hotel.lng },
  checkinTime: "14:00",
  checkoutTime: "12:00",
  numberOfRooms: 58,
  amenityFeature: amenities.map((item) => ({
    "@type": "LocationFeatureSpecification",
    name: item.title,
  })),
};
