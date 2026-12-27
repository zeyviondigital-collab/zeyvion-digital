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
  { id: 1, name: "Arc Desk Lamp", category: "Lighting", price: 189, detail: "Brushed aluminium, warm LED", tag: "Bestseller", image: photo("photo-1513506003901-1e6a229e2d15"), story: "A focused pool of light for reading and late work.", size: "H 48 × W 22 cm", care: "Wipe with a dry cloth.", finishes: [{ name: "Aluminium", colour: "#b9bbb8" }, { name: "Ink", colour: "#23262b" }] },
  { id: 2, name: "Forma Lounge Chair", category: "Furniture", price: 649, detail: "Sculpted oak, natural linen", tag: "Signature", image: photo("photo-1567538096630-e0c55bd6374c"), story: "A low, open frame that holds you without taking over the room.", size: "H 74 × W 70 × D 76 cm", care: "Removable cover, dry clean.", finishes: [{ name: "Linen", colour: "#d9cfbd" }, { name: "Moss", colour: "#5d6650" }, { name: "Clay", colour: "#a9674c" }] },
  { id: 3, name: "Sora Ceramic Vase", category: "Objects", price: 89, detail: "Hand-finished, matte ceramic", tag: "Limited edit", image: photo("photo-1578500494198-246f612d3b3d"), story: "Made for a single branch, and good on its own.", size: "H 26 × W 15 cm", care: "Rinse by hand.", finishes: [{ name: "Chalk", colour: "#e9e4da" }, { name: "Stone", colour: "#a39c8f" }] },
  { id: 4, name: "Line Side Table", category: "Furniture", price: 329, detail: "Solid walnut, satin finish", tag: "", image: photo("photo-1499933374294-4584851497cc"), story: "Just enough surface for a cup, a book and a lamp.", size: "H 50 × W 42 × D 42 cm", care: "Oil twice a year.", finishes: [{ name: "Walnut", colour: "#6b4a34" }, { name: "Oak", colour: "#c39f70" }] },
  { id: 5, name: "Halo Pendant", category: "Lighting", price: 249, detail: "Soft diffusion, dimmable", tag: "New arrival", image: photo("photo-1534073828943-f801091bb18c"), story: "Even, glare-free light above a table.", size: "H 24 × W 40 cm", care: "Dust with a soft brush.", finishes: [{ name: "Brass", colour: "#b28f55" }, { name: "Black", colour: "#23262b" }] },
  { id: 6, name: "Tactile Tray", category: "Objects", price: 59, detail: "Cast stone, organic form", tag: "", image: photo("photo-1603006905003-be475563bc59"), story: "A resting place for keys, candles and small things.", size: "W 28 × D 18 cm", care: "Wipe with a damp cloth.", finishes: [{ name: "Sand", colour: "#cdbfa6" }, { name: "Slate", colour: "#5e6266" }] },
  { id: 7, name: "Morrow Lounge", category: "Furniture", price: 789, detail: "Soft boucle, sculptural profile", tag: "Editor's pick", image: photo("photo-1598300056393-4aac492f4344"), story: "Deep, rounded and made for staying a while.", size: "H 72 × W 88 × D 82 cm", care: "Vacuum on low, spot clean.", finishes: [{ name: "Cream", colour: "#e8dfce" }, { name: "Rust", colour: "#9c5638" }, { name: "Forest", colour: "#39483b" }] },
  { id: 8, name: "Dune Table Light", category: "Lighting", price: 159, detail: "Textured glass, ambient glow", tag: "", image: photo("photo-1543198126-a8ad8e47fb22"), story: "A soft evening glow for a shelf or bedside.", size: "H 30 × W 20 cm", care: "Clean with glass cloth.", finishes: [{ name: "Amber", colour: "#c98f4c" }, { name: "Frost", colour: "#dfe3e2" }] },
];

export const usd = (value: number) => "USD " + value.toLocaleString("en-US");
