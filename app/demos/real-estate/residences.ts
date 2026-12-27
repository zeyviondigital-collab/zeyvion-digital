const photo = (id: string, width: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const arrival = "photo-1600596542815-ffad4c1539a9";
const living = "photo-1600607687939-ce8a6c25118c";
const retreat = "photo-1600607687920-4e2a09cf159d";
const lounge = "photo-1600210492486-724fe5c67fb0";
const pool = "photo-1613490493576-7fde63acd811";

export type Residence = {
  id: string;
  name: string;
  location: string;
  type: "Villa" | "Apartment";
  beds: number;
  baths: number;
  area: string;
  price: number;
  tag: string;
  summary: string;
  features: string[];
  gallery: { id: string; label: string }[];
};

export { photo };

export const residences: Residence[] = [
  {
    id: "azure",
    name: "The Azure Residence",
    location: "Emirates Hills, Dubai",
    type: "Villa",
    beds: 5,
    baths: 6,
    area: "5,200 sq ft",
    price: 2450000,
    tag: "Signature residence",
    summary: "Stacked stone volumes around a long pool, with every main room opening to the terrace.",
    features: ["Private pool and terrace", "Double-height living room", "Staff suite", "Parking for four cars"],
    gallery: [{ id: arrival, label: "Arrival" }, { id: lounge, label: "Lounge" }, { id: retreat, label: "Main suite" }],
  },
  {
    id: "palm",
    name: "Palm View Penthouse",
    location: "Palm Jumeirah, Dubai",
    type: "Apartment",
    beds: 3,
    baths: 4,
    area: "2,850 sq ft",
    price: 1180000,
    tag: "New collection",
    summary: "A single-level home with an open living and dining room and quiet bedrooms at the far end.",
    features: ["Open kitchen and dining", "Wraparound balcony", "Concierge building", "Two parking spaces"],
    gallery: [{ id: living, label: "Living room" }, { id: lounge, label: "Lounge" }, { id: retreat, label: "Main suite" }],
  },
  {
    id: "courtyard",
    name: "The Courtyard Estate",
    location: "Saadiyat Island, Abu Dhabi",
    type: "Villa",
    beds: 4,
    baths: 5,
    area: "4,100 sq ft",
    price: 1760000,
    tag: "Private collection",
    summary: "Built around a sheltered pool court, so the rooms stay bright and the garden stays private.",
    features: ["Central pool court", "Garden guest room", "Home office", "Covered outdoor dining"],
    gallery: [{ id: pool, label: "Pool court" }, { id: living, label: "Living room" }, { id: lounge, label: "Lounge" }],
  },
];

export const money = (value: number) => "$" + Math.round(value).toLocaleString("en-US");
