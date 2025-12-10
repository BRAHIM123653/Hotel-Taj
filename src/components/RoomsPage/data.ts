// src/components/Rooms/data.ts
export interface Room {
  id: string;
  number: number,
  title: string;
  type: string;
  price: number;
  capacity: number;
  size: number;
  beds: number;
  image: string;
  amenities: string[];
  rating?: number;
  view?: "sea" | "garden" | "city";

  // ✅ الحقول الإضافية للكود الفاخر
  description?: string;
  desc?: string;
  gallery?: string[];
  videoThumbnail?: string;
}

export const SAMPLE_ROOMS: Room[] = [
  {
    id: "royal-suite",
    number: 52,
    title: "Royal Suite",
    type: "royal",
    price: 980,
    capacity: 3,
    size: 110,
    beds: 2,
    image: "/images/rooms/rooms3.webp",
    amenities: ["King Bed", "Private Terrace", "In-room Dining", "Nespresso"],
    rating: 4.9,
    view: "sea",
    description: "An opulent suite with panoramic sea view and marble interiors.",
    gallery: [
      "/images/rooms/rooms3.webp",
      "/images/rooms/rooms3.webp",
      "/images/rooms/rooms3.webp",
    ],
  },
  {
    id: "deluxe-room",
    number: 65,
    title: "Deluxe Corner",
    type: "deluxe",
    price: 420,
    capacity: 2,
    size: 55,
    beds: 1,
    image: "/images/rooms/rooms.webp",
    amenities: ["Queen Bed", "Rain Shower", "Telescope"],
    rating: 4.7,
    view: "garden",
    description: "Peaceful garden view with refined modern comfort.",
  },
  {
    id: "family-room",
    number: 20,
    title: "Family Retreat",
    type: "family",
    price: 650,
    capacity: 4,
    size: 85,
    beds: 2,
    image: "/images/rooms/rooms2.webp",
    amenities: ["Two Bedrooms", "Living Area", "Kids Kit"],
    rating: 4.8,
    view: "city",
    description: "Spacious retreat for family relaxation with urban charm.",
  },
  {
    id: "standard",
    number: 10,
    title: "Serene Standard",
    type: "standard",
    price: 260,
    capacity: 2,
    size: 38,
    beds: 1,
    image: "/images/rooms/rooms5.webp",
    amenities: ["Smart TV", "Walk-in Shower"],
    rating: 4.5,
    view: "garden",
    description: "Elegant simplicity wrapped in comfort and calm.",
  },
];
