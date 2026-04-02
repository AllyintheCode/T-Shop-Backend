const mongoose = require('mongoose');
const Category = require('./models/Category');
const Product = require('./models/Product');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/trendyol-clone';

const categoriesData = [
  { title: "Elektronika", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?q=80&w=300&h=300&auto=format&fit=crop" },
  { title: "Moda", image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=300&h=300&auto=format&fit=crop" },
  { title: "Ev & Həyat", image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=300&h=300&auto=format&fit=crop" },
  { title: "Gözəllik", image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=300&h=300&auto=format&fit=crop" },
  { title: "İdman", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=300&h=300&auto=format&fit=crop" }
];

const productsData = [
  {
    title: "Apple Watch Series 9",
    description: "Ən yeni nəsil Apple Watch. Həmişə açıq Retina ekran və qabaqcıl sağlamlıq sensorları.",
    image: "https://images.unsplash.com/photo-1434493907317-a46b53b81882?q=80&w=600&h=800&auto=format&fit=crop",
    categories: ["Elektronika"],
    price: 899,
    inStock: true
  },
  {
    title: "Sony WH-1000XM5 ANC",
    description: "Dünyanın ən yaxşı səs kəsən qulaqlıqları. 30 saat batareya ömrü və kristal təmiz səs.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=600&h=800&auto=format&fit=crop",
    categories: ["Elektronika"],
    price: 649,
    inStock: true
  },
  {
    title: "Premium Oversize Hoodie",
    description: "100% pambıq, rahat və dəbli. Hər gün üçün mükəmməl seçim.",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&h=800&auto=format&fit=crop",
    categories: ["Moda"],
    price: 85,
    inStock: true
  },
  {
    title: "Nike Air Max 270",
    description: "Rahatlıq və stil bir arada. Həm idman, həm də gündəlik geyimlər üçün.",
    image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?q=80&w=600&h=800&auto=format&fit=crop",
    categories: ["Moda", "İdman"],
    price: 245,
    inStock: true
  },
  {
    title: "Minimalist Modern Divan",
    description: "Qonaq otağınız üçün zərif və rahat interyer seçimi.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&h=800&auto=format&fit=crop",
    categories: ["Ev & Həyat"],
    price: 1250,
    inStock: true
  },
  {
    title: "Skincare Glow Set",
    description: "Dərinizin parlaması üçün lazım olan bütün orqanik qulluq vasitələri.",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&h=800&auto=format&fit=crop",
    categories: ["Gözəllik"],
    price: 120,
    inStock: true
  },
  {
    title: "Smart Espresso Machine",
    description: "Ev şəraitində barista keyfiyyətində kofe hazırlamaq artıq çox asandır.",
    image: "https://images.unsplash.com/photo-1534131707746-25d604851a1f?q=80&w=600&h=800&auto=format&fit=crop",
    categories: ["Ev & Həyat", "Elektronika"],
    price: 450,
    inStock: true
  },
  {
    title: "Nintendo Switch OLED",
    description: "İstənilən yerdə oynamaq üçün ən yaxşı portativ oyun konsolu.",
    image: "https://images.unsplash.com/photo-1578303321116-b83aba12e804?q=80&w=600&h=800&auto=format&fit=crop",
    categories: ["Elektronika"],
    price: 799,
    inStock: true
  },
  {
    title: "Eco-Friendly Yoga Mat",
    description: "Yüksək keyfiyyətli, sürüşməyən və təbiət dostu yoga matı.",
    image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?q=80&w=600&h=800&auto=format&fit=crop",
    categories: ["İdman"],
    price: 65,
    inStock: true
  },
  {
    title: "Leather Messenger Bag",
    description: "Həm ofis, həm də səyahətlər üçün ideal, davamlı dəri çanta.",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=600&h=800&auto=format&fit=crop",
    categories: ["Moda"],
    price: 180,
    inStock: true
  }
];

const populate = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to DB for population...");

    // Clear existing
    await Category.deleteMany({});
    await Product.deleteMany({});

    // Seed
    await Category.insertMany(categoriesData);
    await Product.insertMany(productsData);

    console.log("Database populated successfully!");
    process.exit();
  } catch (err) {
    console.error("Population error:", err);
    process.exit(1);
  }
};

populate();
