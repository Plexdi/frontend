export interface Artwork {
  id: string;
  title: string;
  category: "Character" | "Moodboard" | "Fan Art" | "Sketch";
  imageUrl: string;
  year: string;
}

export const artworks: Artwork[] = [
  {
    id: "1",
    title: "Neon Fanart",
    category: "Fan Art",
    imageUrl: "/Miana-Neon.png",
    year: "2025"
  },
  {
    id: "2",
    title: "Isha Fanart",
    category: "Fan Art",
    imageUrl: "/miana_isha.png",
    year: "2025"
  },
  {
    id: "3",
    title: "Moodboard",
    category: "Moodboard",
    imageUrl: "/miana-aaa.png",
    year: "2025"
  },
  {
    id: "4",
    title: "Jett Fanart",
    category: "Fan Art",
    imageUrl: "/Miana-Jett.png",
    year: "2025"
  },
  {
    id: "5",
    title: "Warrior Princess",
    category: "Character",
    imageUrl: "/miana-background.png",
    year: "2025"
  },
  {
    id: "6",
    title: "Sunset Sketch",
    category: "Sketch",
    imageUrl: "/miana-night-bridges.png",
    year: "2025"
  },
];