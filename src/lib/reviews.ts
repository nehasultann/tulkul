// Customer reviews shown on the home page and on each product page.
// SAMPLE TEXT: replace the names and words with real reviews from your
// customers (WhatsApp / Instagram messages, with their permission).
export type Review = {
  name: string;
  city: string;
  rating: 1 | 2 | 3 | 4 | 5;
  product: string; // product slug, or "" for hampers / mixed orders
  label: string; // what they bought, shown on the card
  photo: string; // real Tul Kul photo shown with the review
  text: string;
  date: string; // YYYY-MM
};

export const reviews: Review[] = [
  {
    name: "Ayesha R.",
    city: "Delhi",
    rating: 5,
    product: "saffron",
    label: "Saffron",
    photo: "/images/real/saffron-boxes.jpg",
    text: "A few strands turned the whole pot of biryani golden. The aroma when I opened the box — you can tell it's the real thing.",
    date: "2026-10",
  },
  {
    name: "Mehvish K.",
    city: "Hyderabad",
    rating: 5,
    product: "",
    label: "Festive gift hamper",
    photo: "/images/real/gift-potli.jpg",
    text: "Ordered hampers for Eid — the potlis looked so pretty that nobody wanted to open them. Everyone asked where they were from.",
    date: "2026-11",
  },
  {
    name: "Fatima S.",
    city: "Mumbai",
    rating: 5,
    product: "black-forest-honey",
    label: "Black Forest Honey",
    photo: "/images/real/picnic-honey-jam.jpg",
    text: "Dark, thick and almost smoky. My kids eat it straight off the spoon. Packed beautifully too.",
    date: "2026-11",
  },
  {
    name: "Rohan M.",
    city: "Bengaluru",
    rating: 5,
    product: "almonds",
    label: "Mamra Almonds",
    photo: "/images/real/almond-potlis.jpg",
    text: "Small, dense mamra almonds — sweet with no bitterness at all. Ordered on WhatsApp and they replied within minutes.",
    date: "2026-10",
  },
  {
    name: "Arjun T.",
    city: "Chennai",
    rating: 5,
    product: "red-chilli-powder",
    label: "Red Chilli Powder",
    photo: "/images/real/red-chilli-powder.jpg",
    text: "The colour this gives rogan josh is unreal, and it's not too hot. Finally found the real Kashmiri mirch.",
    date: "2026-11",
  },
  {
    name: "Neel D.",
    city: "Kolkata",
    rating: 4,
    product: "snow-mountain-garlic",
    label: "Snow Mountain Garlic",
    photo: "/images/real/snow-mountain-garlic.jpg",
    text: "Tiny single cloves but so much flavour. A little goes a long way.",
    date: "2026-09",
  },
  {
    name: "Sana Q.",
    city: "Lucknow",
    rating: 5,
    product: "dried-black-berries",
    label: "Black Berries",
    photo: "/images/real/blackberries-jar.jpg",
    text: "Love the glass jar — it's sitting on my kitchen shelf now. The berries are rich and not overly sweet.",
    date: "2026-10",
  },
  {
    name: "Karan & Priya",
    city: "Pune",
    rating: 5,
    product: "acacia-honey",
    label: "Acacia Honey",
    photo: "/images/real/acacia-honey.jpg",
    text: "Light, floral and so clean — we use it in our morning tea now. You can taste that it hasn't been heated.",
    date: "2026-08",
  },
];

export function getReviewsForProduct(slug: string): Review[] {
  return reviews.filter((r) => r.product === slug);
}

export function averageRating(list: Review[] = reviews): number {
  if (list.length === 0) return 0;
  return list.reduce((n, r) => n + r.rating, 0) / list.length;
}
