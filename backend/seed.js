import dotenv from "dotenv";
import connectDB from "./config/db.js";
import Product from "./models/Product.js";

dotenv.config();
await connectDB();

await Product.deleteMany({});

await Product.insertMany([
 
  {
    name: "Adidas Ultraboost",
    description: "Premium comfort for everyday running.",
    price: 8999,
    category: "Running",
    image: "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800",
    stock: 18,
  },
  {
    name: "Puma RS-X",
    description: "Bold sneakers with modern street style.",
    price: 6499,
    category: "Sneakers",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800",
    stock: 20,
  },
  {
    name: "Converse Chuck 70",
    description: "Classic canvas sneakers.",
    price: 4999,
    category: "Casual",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800",
    stock: 15,
  },
  {
    name: "New Balance 574",
    description: "Comfortable lifestyle sneakers.",
    price: 7499,
    category: "Lifestyle",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800",
    stock: 12,
  },
  {
    name: "Vans Old Skool",
    description: "Iconic skate shoes with timeless style.",
    price: 4599,
    category: "Skate",
    image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800",
    stock: 22,
  },
 
  {
    name: "Adidas Ultraboost Light",
    description:
      "Responsive Boost cushioning built for daily runs and comfort.",
    price: 14999,
    category: "Running",
    stock: 20,
    image:
      "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&q=80",
  },
  {
    name: "Puma RS-X",
    description: "Bold retro-inspired sneakers with superior cushioning.",
    price: 9999,
    category: "Sneakers",
    stock: 15,
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=800&q=80",
  },
  {
    name: "Nike Revolution 7",
    description: "Comfortable running shoes for daily workouts.",
    price: 6999,
    category: "Running",
    stock: 30,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80",
  },
  {
    name: "Adidas Forum Low",
    description: "Classic streetwear sneaker with premium leather finish.",
    price: 10999,
    category: "Casual",
    stock: 14,
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80",
  },
  {
    name: "Puma Future Rider",
    description: "Retro running-inspired sneaker for everyday wear.",
    price: 8999,
    category: "Casual",
    stock: 25,
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80",
  },
  {
    name: "New Balance 574",
    description: "Iconic lifestyle sneaker with premium suede finish.",
    price: 11999,
    category: "Lifestyle",
    stock: 18,
    image:
      "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=800&q=80",
  },
  {
    name: "ASICS Gel-Kayano 30",
    description: "Advanced stability and cushioning for long-distance running.",
    price: 16999,
    category: "Running",
    stock: 10,
    image:
      "https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800&q=80",
  },
  {
    name: "Reebok Nano X4",
    description: "Training shoes built for gym and functional workouts.",
    price: 11499,
    category: "Training",
    stock: 17,
    image:
      "https://media.sketchfab.com/models/9ee6fe35786b4a6fa66e50495fe259ce/thumbnails/ca5bf3370f004b6f901342d44c818124/077af408c6ab4b9ca14874a702e99ebd.jpeg",
  },
  {
    name: "Under Armour HOVR Phantom",
    description: "Soft HOVR cushioning for maximum comfort.",
    price: 13999,
    category: "Running",
    stock: 16,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
  },
  {
    name: "Converse Chuck Taylor",
    description: "Timeless canvas sneaker with iconic design.",
    price: 5999,
    category: "Casual",
    stock: 40,
    image:
      "https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=800&q=80",
  },
  {
    name: "Vans Old Skool",
    description: "Classic skate shoes with durable suede panels.",
    price: 6499,
    category: "Skate",
    stock: 22,
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80",
  },
  {
    name: "Nike Pegasus 41",
    description: "Reliable running shoes with responsive cushioning.",
    price: 13499,
    category: "Running",
    stock: 19,
    image:
      "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?cs=srgb&dl=pexels-mnzoutfits-1598505.jpg&fm=jpg",
  },
  {
    name: "Adidas Samba OG",
    description: "Legendary indoor football-inspired sneaker.",
    price: 9999,
    category: "Lifestyle",
    stock: 21,
    image:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80",
  },
  {
    name: "Puma Suede Classic",
    description: "Classic suede sneaker with timeless appeal.",
    price: 7499,
    category: "Casual",
    stock: 24,
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&q=80",
  },
  {
    name: "New Balance Fresh Foam X",
    description: "Soft Fresh Foam cushioning for all-day comfort.",
    price: 13999,
    category: "Running",
    stock: 12,
    image:
      "https://assets.adidas.com/images/w_1880,f_auto,q_auto/6e8801647b9f4ead8519afd2010a8463_9366/IF0642_04_standard.jpg",
  },
  {
    name: "ASICS Gel-Nimbus 26",
    description: "Premium long-distance running shoe with plush cushioning.",
    price: 17999,
    category: "Running",
    stock: 11,
    image:
      "https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=800&q=80",
  },
  {
    name: "Jordan Max Aura 5",
    description: "Basketball-inspired sneakers with premium style.",
    price: 15499,
    category: "Basketball",
    stock: 13,
    image:
      "https://down-ph.img.susercontent.com/file/ph-11134201-23030-492dvubj6qov48",
  },
  {
    name: "Skechers Go Walk 7",
    description: "Ultra-light walking shoes with cushioned comfort.",
    price: 6999,
    category: "Walking",
    stock: 28,
    image:
      "https://image.made-in-china.com/2f0j00TSeqaGQcsDob/Branded-High-Quality-Boy-and-Girl-Fashion-Sports-Shoes-Children-Casual-Sneakers.jpg",
  },
  {
    name: "Fila Disruptor II",
    description: "Chunky lifestyle sneakers with bold retro design.",
    price: 7999,
    category: "Lifestyle",
    stock: 20,
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=800&q=80",
  },
]);

console.log("Products seeded");
process.exit();
