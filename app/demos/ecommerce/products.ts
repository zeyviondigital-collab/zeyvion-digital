export type Product = {
  id: number;
  name: string;
  category: "Furniture" | "Lighting" | "Objects";
  price: number;
  detail: string;
  tag: string;
  image: string;
  story: string;
  size: string;
  care: string;
  /** The first finish is the one photographed. */
  finishes: { name: string; colour: string }[];
};

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1100&q=85`;

export const products: Product[] = [
  { id: 1, name: "Arc Pendant", category: "Lighting", price: 189, detail: "Matte shade, wide warm light", tag: "Bestseller", image: photo("photo-1513506003901-1e6a229e2d15"), story: "A generous shade that throws an even pool of light over a table.", size: "H 30 × W 42 cm", care: "Dust with a soft brush.", finishes: [{ name: "Pale grey", colour: "#c9c8c6" }, { name: "Ink", colour: "#23262b" }] },
  { id: 2, name: "Forma Accent Chair", category: "Furniture", price: 649, detail: "Buttoned back, turned legs", tag: "Signature", image: photo("photo-1567538096630-e0c55bd6374c"), story: "A small, upright chair with a soft buttoned back. Good in a bedroom or hallway.", size: "H 74 × W 60 × D 58 cm", care: "Spot clean with a damp cloth.", finishes: [{ name: "Ivory", colour: "#ece8de" }, { name: "Moss", colour: "#5d6650" }, { name: "Clay", colour: "#a9674c" }] },
  { id: 3, name: "Sora Leather Sofa", category: "Furniture", price: 1290, detail: "Soft tan leather, loose cushions", tag: "Limited edit", image: photo("photo-1578500494198-246f612d3b3d"), story: "Low, deep and better with age.", size: "H 78 × W 190 × D 92 cm", care: "Condition the leather twice a year.", finishes: [{ name: "Tan", colour: "#a9764f" }, { name: "Espresso", colour: "#4a3428" }] },
  { id: 4, name: "Line Side Table", category: "Furniture", price: 229, detail: "Round white top, dipped wood legs", tag: "", image: photo("photo-1499933374294-4584851497cc"), story: "Just enough surface for a clock, a plant and a book.", size: "H 50 × W 42 cm", care: "Wipe with a dry cloth.", finishes: [{ name: "White", colour: "#f3f1ec" }, { name: "Oak", colour: "#c39f70" }] },
  { id: 5, name: "Halo Rotary Phone", category: "Objects", price: 129, detail: "Black body, brass details", tag: "New arrival", image: photo("photo-1534073828943-f801091bb18c"), story: "A vintage-style desk piece with a proper dial and a coiled cord.", size: "H 22 × W 18 cm", care: "Dust with a soft brush.", finishes: [{ name: "Black", colour: "#23262b" }, { name: "Cream", colour: "#e8dfce" }] },
  { id: 6, name: "Ember Candle", category: "Objects", price: 39, detail: "Poured wax in smoked glass", tag: "", image: photo("photo-1603006905003-be475563bc59"), story: "A slow, steady glow for the end of the day.", size: "H 10 × W 9 cm", care: "Trim the wick before each use.", finishes: [{ name: "Smoke", colour: "#6d6a68" }, { name: "Clear", colour: "#dfe3e2" }] },
  { id: 7, name: "Morrow Dining Chair", category: "Furniture", price: 349, detail: "Olive upholstery, tapered wood legs", tag: "Editor's pick", image: photo("photo-1598300056393-4aac492f4344"), story: "A curved back and a wide seat, made for long dinners.", size: "H 82 × W 50 × D 54 cm", care: "Vacuum on low, spot clean.", finishes: [{ name: "Olive", colour: "#5c5740" }, { name: "Rust", colour: "#9c5638" }, { name: "Cream", colour: "#e8dfce" }] },
  { id: 8, name: "Dune Desk Lamp", category: "Lighting", price: 159, detail: "Tilting head, warm light", tag: "", image: photo("photo-1543198126-a8ad8e47fb22"), story: "Focused light for reading and late work.", size: "H 44 × W 18 cm", care: "Wipe with a dry cloth.", finishes: [{ name: "Steel", colour: "#8c8f94" }, { name: "Ink", colour: "#23262b" }] },
];

export const usd = (value: number) => "USD " + value.toLocaleString("en-US");
