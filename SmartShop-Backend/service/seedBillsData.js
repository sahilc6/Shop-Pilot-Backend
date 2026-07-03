// seedBillsData.js
// Run with: node seedBillsData.js

const { MongoClient, ObjectId } = require("mongodb");

const MONGO_URL = "mongodb://localhost:27017";
const DB_NAME = "shoppilot";
const COLLECTION_NAME = "bills";

// 🔹 EXISTING USER IDS (add more if needed)
const USER_IDS = [
  new ObjectId("697b9f673401e5d9b2742964"),
  new ObjectId("697af541acc9fbb5b1d90693"),
];

// ---------------- PRODUCTS ----------------
const products = [
  {
    "id": "1",
    "name": "Amul Taaza Milk",
    "price": 66,
    "unit": "1 litre",
    "weight": 1.5,
    "category": "Dairy",
    "brand": "Amul",
    "ingredients": "Toned milk, calcium, vitamin A, vitamin D, riboflavin, potassium, protein",
    "aisle": "A1",
    "keywords": ["milk", "dudh", "doodh", "amul milk", "taaza milk"]
  },
  {
    "id": "2",
    "name": "Fortune Sunflower Oil",
    "price": 155,
    "unit": "1 litre",
    "weight": 1.5,
    "category": "Oils & Ghee",
    "brand": "Fortune",
    "ingredients": "Refined sunflower oil, vitamin A, vitamin D, antioxidants (INS 319)",
    "aisle": "A6",
    "keywords": ["oil", "tel", "sunflower oil", "fortune oil", "cooking oil"]
  },
  {
    "id": "3",
    "name": "Aashirvaad Whole Wheat Atta",
    "price": 320,
    "unit": "5 kg",
    "weight": 5,
    "category": "Flours & Grains",
    "brand": "Aashirvaad",
    "ingredients": "Whole wheat flour, wheat bran, iron, folic acid, dietary fiber",
    "aisle": "A3",
    "keywords": ["atta", "aata", "gehun atta", "wheat flour", "aashirvaad atta"]
  },
  {
    "id": "4",
    "name": "Tata Salt",
    "price": 25,
    "unit": "1 kg",
    "weight": 1,
    "category": "Spices & Condiments",
    "brand": "Tata",
    "ingredients": "Iodized salt, potassium iodate",
    "aisle": "A5",
    "keywords": ["salt", "namak", "tata namak", "iodized salt"]
  },
  {
    "id": "5",
    "name": "Dabur Honey",
    "price": 199,
    "unit": "250 g",
    "weight": 0.25,
    "category": "Breakfast & Spreads",
    "brand": "Dabur",
    "ingredients": "Pure honey, natural enzymes, antioxidants",
    "aisle": "A10",
    "keywords": ["honey", "shahad", "dabur honey", "madhu"]
  },
  {
    "id": "6",
    "name": "Maggi 2-Minute Noodles",
    "price": 14,
    "unit": "1 pack",
    "weight": 0.01,
    "category": "Instant Foods",
    "brand": "Maggi",
    "ingredients": "Wheat flour, palm oil, salt, dehydrated vegetables, spice mix, flavor enhancers (INS 627, 631)",
    "aisle": "A12",
    "keywords": ["maggi", "noodles", "2 minute noodles", "instant noodles"]
  },
  {
    "id": "7",
    "name": "Patanjali Dant Kanti Toothpaste",
    "price": 90,
    "unit": "1 tube",
    "weight": 0.05,
    "category": "Personal Care",
    "brand": "Patanjali",
    "ingredients": "Clove oil, neem extract, babool, turmeric, pudina, pippali, akarkara, majuphal",
    "aisle": "A14",
    "keywords": ["toothpaste", "dant manjan", "patanjali toothpaste", "dant kanti"]
  },
  {
    "id": "8",
    "name": "Colgate MaxFresh Toothpaste",
    "price": 98,
    "unit": "1 tube",
    "weight": 0.05,
    "category": "Personal Care",
    "brand": "Colgate",
    "ingredients": "Sorbitol, hydrated silica, menthol, sodium fluoride, flavoring agents, sodium saccharin",
    "aisle": "A14",
    "keywords": ["toothpaste", "colgate", "maxfresh", "dant manjan"]
  },
  {
    "id": "9",
    "name": "Lifebuoy Total Soap",
    "price": 32,
    "unit": "1 bar",
    "weight": 0.125,
    "category": "Personal Care",
    "brand": "Lifebuoy",
    "ingredients": "Sodium palmate, sodium palm kernelate, glycerin, fragrance, thymol, water",
    "aisle": "A15",
    "keywords": ["soap", "sabun", "lifebuoy soap", "nahane ka sabun"]
  },
  {
  "id": "10",
  "name": "Surf Excel Matic Detergent",
  "price": 210,
  "unit": "1 kg",
  "weight": 1,
  "category": "Cleaning & Household",
  "brand": "Surf Excel",
  "ingredients": "Anionic surfactants, enzymes, sodium carbonate, sodium sulfate, optical brighteners",
  "aisle": "A18",
  "keywords": ["detergent", "washing powder", "surf", "surf excel", "kapde dhone ka powder"]
},
{
  "id": "11",
  "name": "Parle-G Biscuits",
  "price": 10,
  "unit": "1 pack",
  "weight": 0.080,
  "category": "Snacks & Biscuits",
  "brand": "Parle",
  "ingredients": "Wheat flour, sugar, glucose, hydrogenated vegetable oil, milk solids, salt",
  "aisle": "A13",
  "keywords": ["biscuit", "biscuits", "parle", "parle g", "cookie", "snack"]
},
{
  "id": "12",
  "name": "Britannia Chocolate Cake",
  "price": 25,
  "unit": "1 pack",
  "weight": 0.075,
  "category": "Snacks & Biscuits",
  "brand": "Britannia",
  "ingredients": "Wheat flour, cocoa solids, sugar, palm oil, emulsifiers, raising agents, flavoring",
  "aisle": "A13",
  "keywords": ["cake", "chocolate cake", "britannia cake", "sweet snack"]
},
{
  "id": "13",
  "name": "Haldiram's Bhujia Sev",
  "price": 55,
  "unit": "200 g",
  "weight": 0.200,
  "category": "Snacks & Biscuits",
  "brand": "Haldiram's",
  "ingredients": "Besan, rice flour, edible vegetable oil, spices, salt, asafoetida",
  "aisle": "A13",
  "keywords": ["bhujia", "sev", "namkeen", "namkin", "haldiram", "snack"]
},
{
  "id": "14",
  "name": "Nestlé Everyday Whitener",
  "price": 189,
  "unit": "400 g",
  "weight": 0.400,
  "category": "Dairy",
  "brand": "Nestlé",
  "ingredients": "Milk solids, sugar, stabilizers, emulsifiers, vitamins A & D",
  "aisle": "A1",
  "keywords": ["milk powder", "whitener", "coffee milk", "nestle milk"]
},
{
  "id": "15",
  "name": "Cadbury Bournvita",
  "price": 275,
  "unit": "500 g",
  "weight": 0.500,
  "category": "Health Drinks",
  "brand": "Cadbury",
  "ingredients": "Malt extract, cocoa, sugar, milk solids, vitamins, minerals, emulsifiers",
  "aisle": "A9",
  "keywords": ["bournvita", "health drink", "chocolate drink", "energy drink"]
},
{
  "id": "16",
  "name": "Complan Chocolate Drink",
  "price": 295,
  "unit": "500 g",
  "weight": 0.500,
  "category": "Health Drinks",
  "brand": "Complan",
  "ingredients": "Milk solids, cocoa powder, malt extract, sugar, vitamins, minerals",
  "aisle": "A9",
  "keywords": ["complan", "health drink", "chocolate drink", "nutrition drink"]
},
{
  "id": "17",
  "name": "Dettol Antiseptic Liquid",
  "price": 120,
  "unit": "500 ml",
  "weight": 0.500,
  "category": "Personal Care",
  "brand": "Dettol",
  "ingredients": "Chloroxylenol, pine oil, isopropyl alcohol, caramel, castor oil soap, water",
  "aisle": "A15",
  "keywords": ["dettol", "antiseptic", "disinfectant", "liquid", "medicine liquid"]
},
{
  "id": "18",
  "name": "Domex Floor Cleaner",
  "price": 99,
  "unit": "500 ml",
  "weight": 0.500,
  "category": "Cleaning & Household",
  "brand": "Domex",
  "ingredients": "Sodium hypochlorite, fragrance, surfactants, colorants, stabilizers",
  "aisle": "A18",
  "keywords": ["floor cleaner", "domex", "phenyl", "cleaner", "ghar saaf"]
},
{
  "id": "19",
  "name": "Britannia Good Day Butter Cookies",
  "price": 35,
  "unit": "1 pack",
  "weight": 0.100,
  "category": "Snacks & Biscuits",
  "brand": "Britannia",
  "ingredients": "Wheat flour, sugar, butter, milk solids, leavening agents, flavoring",
  "aisle": "A13",
  "keywords": ["good day", "butter cookies", "britannia biscuit", "cookie"]
},
{
  "id": "20",
  "name": "Real Mixed Fruit Juice",
  "price": 110,
  "unit": "1 litre",
  "weight": 1.0,
  "category": "Beverages",
  "brand": "Real",
  "ingredients": "Mixed fruit pulp (apple, orange, pineapple, mango), sugar, water, citric acid, ascorbic acid",
  "aisle": "A11",
  "keywords": ["juice", "real juice", "fruit juice", "mixed fruit", "drink"]
}
,
  {
  "id": "21",
  "name": "Unibic Choco Chip Cookies",
  "price": 45,
  "unit": "75 g",
  "weight": 0.075,
  "category": "Snacks & Branded Foods",
  "brand": "Unibic",
  "ingredients": "Wheat flour, sugar, chocolate chips, butter, leavening agents",
  "aisle": "A5",
  "keywords": ["cookies", "biscuit", "choco chip", "chocolate biscuit", "unibic"]
},
{
  "id": "22",
  "name": "Haldiram's Moong Dal",
  "price": 40,
  "unit": "150 g",
  "weight": 0.150,
  "category": "Snacks & Branded Foods",
  "brand": "Haldiram's",
  "ingredients": "Moong dal, edible oil, salt",
  "aisle": "A5",
  "keywords": ["moong dal", "namkeen", "namkin", "haldiram", "dal snack"]
},
{
  "id": "23",
  "name": "Bikaji Bhujia",
  "price": 30,
  "unit": "100 g",
  "weight": 0.100,
  "category": "Snacks & Branded Foods",
  "brand": "Bikaji",
  "ingredients": "Besan, edible oil, salt, spices",
  "aisle": "A5",
  "keywords": ["bhujia", "sev", "namkeen", "namkin", "bikaji"]
},
{
  "id": "24",
  "name": "Pringles Original Potato Chips",
  "price": 99,
  "unit": "107 g",
  "weight": 0.107,
  "category": "Snacks & Branded Foods",
  "brand": "Pringles",
  "ingredients": "Dehydrated potatoes, vegetable oils, salt",
  "aisle": "A5",
  "keywords": ["chips", "potato chips", "pringles"]
},
{
  "id": "25",
  "name": "Makino Nachos - Jalapeno",
  "price": 50,
  "unit": "60 g",
  "weight": 0.060,
  "category": "Snacks & Branded Foods",
  "brand": "Makino",
  "ingredients": "Corn flour, vegetable oil, jalapeno seasoning",
  "aisle": "A5",
  "keywords": ["nachos", "corn chips", "jalapeno chips", "makino"]
},
{
  "id": "26",
  "name": "Too Yumm Multigrain Chips",
  "price": 35,
  "unit": "40 g",
  "weight": 0.040,
  "category": "Snacks & Branded Foods",
  "brand": "Too Yumm",
  "ingredients": "Multigrain flour, spices, vegetable oil",
  "aisle": "A5",
  "keywords": ["chips", "multigrain chips", "too yumm"]
},
{
  "id": "27",
  "name": "Peppy Cheese Balls",
  "price": 25,
  "unit": "45 g",
  "weight": 0.045,
  "category": "Snacks & Branded Foods",
  "brand": "Peppy",
  "ingredients": "Maize, cheese flavor, edible oil, salt",
  "aisle": "A5",
  "keywords": ["cheese balls", "corn snack", "peppy snack"]
},
{
  "id": "28",
  "name": "Kettle Studio Potato Chips - Sea Salt",
  "price": 60,
  "unit": "125 g",
  "weight": 0.125,
  "category": "Snacks & Branded Foods",
  "brand": "Kettle Studio",
  "ingredients": "Potatoes, sunflower oil, sea salt",
  "aisle": "A5",
  "keywords": ["kettle chips", "sea salt chips", "potato chips"]
},
{
  "id": "29",
  "name": "Paper Boat Aam Papad",
  "price": 30,
  "unit": "36 g",
  "weight": 0.036,
  "category": "Snacks & Branded Foods",
  "brand": "Paper Boat",
  "ingredients": "Mango pulp, sugar, salt, citric acid",
  "aisle": "A5",
  "keywords": ["aam papad", "mango candy", "paper boat"]
},
{
  "id": "30",
  "name": "Munch Nuts Chocolate Bar",
  "price": 25,
  "unit": "32 g",
  "weight": 0.032,
  "category": "Snacks & Branded Foods",
  "brand": "Nestlé",
  "ingredients": "Wafer, chocolate, peanuts, sugar, milk solids",
  "aisle": "A5",
  "keywords": ["munch", "chocolate bar", "wafer chocolate", "nestle chocolate"]
},


{
  "id": "31",
  "name": "Snickers Peanut Bar",
  "price": 40,
  "unit": "42 g",
  "weight": 0.042,
  "category": "Snacks & Branded Foods",
  "brand": "Snickers",
  "ingredients": "Peanuts, caramel, nougat, milk chocolate",
  "aisle": "A5",
  "keywords": ["snickers", "chocolate", "peanut bar", "energy bar", "sweet"]
},
{
  "id": "32",
  "name": "Uncle Chipps Spicy Treat",
  "price": 20,
  "unit": "55 g",
  "weight": 0.055,
  "category": "Snacks & Branded Foods",
  "brand": "Uncle Chipps",
  "ingredients": "Potatoes, spices, edible oil, salt",
  "aisle": "A5",
  "keywords": ["chips", "uncle chipps", "potato chips", "snack", "namkeen" ,"namkin"]
},
{
  "id": "33",
  "name": "Kit Kat Wafer Bar",
  "price": 20,
  "unit": "27 g",
  "weight": 0.027,
  "category": "Snacks & Branded Foods",
  "brand": "Nestlé",
  "ingredients": "Wheat flour, sugar, milk solids, cocoa solids, hydrogenated fat",
  "aisle": "A5",
  "keywords": ["kitkat", "kit kat", "chocolate", "wafer", "sweet"]
},
{
  "id": "34",
  "name": "Little Debbie Swiss Roll",
  "price": 60,
  "unit": "120 g",
  "weight": 0.120,
  "category": "Snacks & Branded Foods",
  "brand": "Little Debbie",
  "ingredients": "Wheat flour, cocoa, eggs, cream, sugar, vegetable oil",
  "aisle": "A5",
  "keywords": ["swiss roll", "cake roll", "chocolate cake", "sweet snack"]
},
{
  "id": "35",
  "name": "Britannia Treat Croissant - Chocolate",
  "price": 25,
  "unit": "45 g",
  "weight": 0.045,
  "category": "Snacks & Branded Foods",
  "brand": "Britannia",
  "ingredients": "Refined wheat flour, cocoa filling, sugar, yeast, milk solids",
  "aisle": "A5",
  "keywords": ["croissant", "britannia treat", "chocolate snack", "bakery"]
},
{
  "id": "36",
  "name": "Epigamia Greek Yogurt - Strawberry",
  "price": 50,
  "unit": "85 g",
  "weight": 0.085,
  "category": "Snacks & Branded Foods",
  "brand": "Epigamia",
  "ingredients": "Skim milk, strawberry pulp, live cultures, sugar",
  "aisle": "A5",
  "keywords": ["yogurt", "greek yogurt", "strawberry yogurt", "curd", "dahi"]
},
{
  "id": "37",
  "name": "Open Secret Choco Almond Nutty Cookies",
  "price": 55,
  "unit": "50 g",
  "weight": 0.050,
  "category": "Snacks & Branded Foods",
  "brand": "Open Secret",
  "ingredients": "Rolled oats, almonds, cocoa powder, jaggery",
  "aisle": "A5",
  "keywords": ["cookies", "almond cookies", "healthy snack", "biscuit"]
},
{
  "id": "38",
  "name": "TagZ Popped Potato Chips - Cream Onion",
  "price": 40,
  "unit": "50 g",
  "weight": 0.050,
  "category": "Snacks & Branded Foods",
  "brand": "TagZ",
  "ingredients": "Potato starch, seasoning, rice flour, edible oil",
  "aisle": "A5",
  "keywords": ["chips", "cream onion", "tagz chips", "snack"]
},
{
  "id": "39",
  "name": "Soya Sticks Masala Twist",
  "price": 20,
  "unit": "60 g",
  "weight": 0.060,
  "category": "Snacks & Branded Foods",
  "brand": "Local Delights",
  "ingredients": "Soy flour, rice flour, salt, spices, edible oil",
  "aisle": "A5",
  "keywords": ["soya sticks", "masala snack", "namkeen", "namkin", "soy snack"]
},
{
  "id": "40",
  "name": "Lotus Biscoff Caramelized Biscuits",
  "price": 99,
  "unit": "125 g",
  "weight": 0.125,
  "category": "Snacks & Branded Foods",
  "brand": "Lotus",
  "ingredients": "Wheat flour, sugar, vegetable oils, soy flour, cinnamon",
  "aisle": "A5",
  "keywords": ["biscoff", "lotus biscuit", "caramel biscuit", "cookie"]
},

{
  "id": "41",
  "name": "Yoga Bar Energy Bar - Almond Fudge",
  "price": 35,
  "unit": "38 g",
  "weight": 0.038,
  "category": "Snacks & Branded Foods",
  "brand": "Yoga Bar",
  "ingredients": "Dates, almonds, cocoa, whey protein, flax seeds",
  "aisle": "A5",
  "keywords": ["yoga bar", "energy bar", "almond bar", "protein bar", "healthy snack"]
},
{
  "id": "42",
  "name": "Kurkure Puffcorn - Yummy Cheese",
  "price": 15,
  "unit": "45 g",
  "weight": 0.045,
  "category": "Snacks & Branded Foods",
  "brand": "Kurkure",
  "ingredients": "Corn grits, cheese flavoring, spices, edible oil",
  "aisle": "A5",
  "keywords": ["kurkure", "puffcorn", "cheese snack", "namkeen", "namkin", "chips"]
},
{
  "id": "43",
  "name": "Walkers Shortbread Fingers",
  "price": 150,
  "unit": "150 g",
  "weight": 0.150,
  "category": "Snacks & Branded Foods",
  "brand": "Walkers",
  "ingredients": "Wheat flour, butter, sugar, salt",
  "aisle": "A5",
  "keywords": ["walkers", "shortbread", "butter biscuit", "cookie", "snack"]
},
{
  "id": "44",
  "name": "Perk Double Chocolate",
  "price": 10,
  "unit": "27 g",
  "weight": 0.027,
  "category": "Snacks & Branded Foods",
  "brand": "Cadbury",
  "ingredients": "Wheat flour, cocoa solids, milk solids, sugar",
  "aisle": "A5",
  "keywords": ["perk", "cadbury perk", "chocolate wafer", "sweet", "chocolate"]
},
{
  "id": "45",
  "name": "Tim Tam Chocolate Biscuits",
  "price": 120,
  "unit": "165 g",
  "weight": 0.165,
  "category": "Snacks & Branded Foods",
  "brand": "Arnott's",
  "ingredients": "Wheat flour, cocoa, milk solids, sugar, palm oil",
  "aisle": "A5",
  "keywords": ["tim tam", "chocolate biscuit", "cookie", "arnotts", "sweet snack"]
},
{
  "id": "46",
  "name": "Paper Boat Aam Panna",
  "price": 35,
  "unit": "250 ml",
  "weight": 0.25,
  "category": "Beverages",
  "brand": "Paper Boat",
  "ingredients": "Raw mango pulp, cumin, mint, sugar, water",
  "aisle": "A3",
  "keywords": ["aam panna", "mango drink", "paper boat", "summer drink", "kaccha aam"]
},
{
  "id": "47",
  "name": "Raw Pressery Cold Pressed Orange Juice",
  "price": 120,
  "unit": "250 ml",
  "weight": 0.25,
  "category": "Beverages",
  "brand": "Raw Pressery",
  "ingredients": "Cold pressed Valencia oranges, no added sugar or water",
  "aisle": "A3",
  "keywords": ["orange juice", "raw pressery", "cold pressed juice", "fresh juice"]
},
{
  "id": "48",
  "name": "Frooti Mango Drink",
  "price": 20,
  "unit": "250 ml",
  "weight": 0.25,
  "category": "Beverages",
  "brand": "Frooti",
  "ingredients": "Mango pulp, sugar, water, citric acid, preservatives",
  "aisle": "A3",
  "keywords": ["frooti", "mango drink", "aam juice", "cold drink", "mango"]
},
{
  "id": "49",
  "name": "Tropicana Mixed Fruit Juice",
  "price": 99,
  "unit": "1 litre",
  "weight": 1.0,
  "category": "Beverages",
  "brand": "Tropicana",
  "ingredients": "Apple, mango, orange, pineapple, banana, sugar, water",
  "aisle": "A3",
  "keywords": ["tropicana", "mixed fruit juice", "fruit juice", "drink"]
},
{
  "id": "50",
  "name": "Bailley Packaged Drinking Water",
  "price": 20,
  "unit": "1 litre",
  "weight": 1.0,
  "category": "Beverages",
  "brand": "Bailley",
  "ingredients": "Purified water, added minerals",
  "aisle": "A3",
  "keywords": ["water", "bailley water", "mineral water", "drinking water"]
}
  ,
{
  "id": "51",
  "name": "Coca-Cola Zero Sugar Can",
  "price": 40,
  "unit": "300 ml",
  "weight": 0.3,
  "category": "Beverages",
  "brand": "Coca-Cola",
  "ingredients": "Carbonated water, aspartame, phosphoric acid, caffeine",
  "aisle": "A3",
  "keywords": ["coke zero", "coca cola zero", "zero sugar coke", "soft drink", "cold drink"]
},
{
  "id": "52",
  "name": "Red Bull Energy Drink",
  "price": 120,
  "unit": "250 ml",
  "weight": 0.25,
  "category": "Beverages",
  "brand": "Red Bull",
  "ingredients": "Caffeine, taurine, B-group vitamins, sugar, carbonated water",
  "aisle": "A3",
  "keywords": ["red bull", "energy drink", "caffeine drink", "power drink"]
},
{
  "id": "53",
  "name": "Amul Kool Kesar Flavoured Milk",
  "price": 25,
  "unit": "200 ml",
  "weight": 0.2,
  "category": "Beverages",
  "brand": "Amul",
  "ingredients": "Toned milk, sugar, saffron extract, cardamom",
  "aisle": "A3",
  "keywords": ["amul kool", "kesar milk", "flavoured milk", "milk drink", "kesar doodh"]
},
{
  "id": "54",
  "name": "Bru Instant Coffee",
  "price": 85,
  "unit": "50 g",
  "weight": 0.05,
  "category": "Beverages",
  "brand": "Bru",
  "ingredients": "Coffee beans, chicory mix",
  "aisle": "A3",
  "keywords": ["bru coffee", "instant coffee", "coffee powder", "coffee"]
},
{
  "id": "55",
  "name": "Tetley Green Tea – Lemon & Honey",
  "price": 170,
  "unit": "25 bags",
  "weight": 0.05,
  "category": "Beverages",
  "brand": "Tetley",
  "ingredients": "Green tea leaves, lemon flavour, honey crystals",
  "aisle": "A3",
  "keywords": ["green tea", "tetley tea", "lemon honey tea", "tea bags"]
},
{
  "id": "56",
  "name": "Amul Taaza Toned Milk",
  "price": 26,
  "unit": "500 ml",
  "weight": 0.5,
  "category": "Dairy",
  "brand": "Amul",
  "ingredients": "Toned milk",
  "aisle": "A4",
  "keywords": ["milk", "amul milk", "taaza milk", "doodh", "dudh"]
},
{
  "id": "57",
  "name": "Mother Dairy Dahi",
  "price": 30,
  "unit": "400 g",
  "weight": 0.4,
  "category": "Dairy",
  "brand": "Mother Dairy",
  "ingredients": "Pasteurized milk, active cultures",
  "aisle": "A4",
  "keywords": ["dahi", "curd", "yogurt", "mother dairy dahi"]
},
{
  "id": "58",
  "name": "Nestle Everyday Dairy Whitener",
  "price": 185,
  "unit": "200 g",
  "weight": 0.2,
  "category": "Dairy",
  "brand": "Nestle",
  "ingredients": "Skimmed milk powder, sugar, stabilizers",
  "aisle": "A4",
  "keywords": ["milk powder", "whitener", "coffee milk", "nestle whitener"]
},
{
  "id": "59",
  "name": "Gowardhan Ghee",
  "price": 110,
  "unit": "200 ml",
  "weight": 0.2,
  "category": "Dairy",
  "brand": "Gowardhan",
  "ingredients": "Pure cow milk fat",
  "aisle": "A4",
  "keywords": ["ghee", "gowardhan ghee", "desi ghee", "clarified butter"]
},
{
  "id": "60",
  "name": "Amul Cheese Cubes",
  "price": 90,
  "unit": "200 g",
  "weight": 0.2,
  "category": "Dairy",
  "brand": "Amul",
  "ingredients": "Processed cheese, milk solids, salt, citric acid",
  "aisle": "A4",
  "keywords": ["cheese", "amul cheese", "cheese cubes", "dairy"]
},
{
  "id": "61",
  "name": "Danone Greek Yogurt – Strawberry",
  "price": 40,
  "unit": "100 g",
  "weight": 0.1,
  "category": "Dairy",
  "brand": "Danone",
  "ingredients": "Pasteurized milk, strawberry puree, live cultures",
  "aisle": "A4",
  "keywords": ["greek yogurt", "danone yogurt", "strawberry yogurt", "dahi"]
},
{
  "id": "62",
  "name": "Britannia Cheese Slices",
  "price": 85,
  "unit": "200 g",
  "weight": 0.2,
  "category": "Dairy",
  "brand": "Britannia",
  "ingredients": "Milk solids, salt, emulsifiers",
  "aisle": "A4",
  "keywords": ["cheese slices", "britannia cheese", "cheese", "sandwich cheese"]
},
{
  "id": "63",
  "name": "Epigamia Smoothie – Mango",
  "price": 35,
  "unit": "180 ml",
  "weight": 0.18,
  "category": "Dairy",
  "brand": "Epigamia",
  "ingredients": "Skimmed milk, mango pulp, probiotics, natural flavors",
  "aisle": "A4",
  "keywords": ["mango smoothie", "epigamia smoothie", "mango drink", "dairy drink"]
},
{
  "id": "64",
  "name": "Nestle Milkmaid",
  "price": 129,
  "unit": "400 g",
  "weight": 0.4,
  "category": "Dairy",
  "brand": "Nestle",
  "ingredients": "Sweetened condensed milk",
  "aisle": "A4",
  "keywords": ["milkmaid", "condensed milk", "sweet milk", "dessert milk"]
},
{
  "id": "65",
  "name": "Amul Masti Buttermilk",
  "price": 10,
  "unit": "250 ml",
  "weight": 0.25,
  "category": "Dairy",
  "brand": "Amul",
  "ingredients": "Cultured toned milk, spices, salt",
  "aisle": "A4",
  "keywords": ["buttermilk", "chaas", "amul masti", "lassi type drink"]
},
{
  "id": "66",
  "name": "Britannia Whole Wheat Bread",
  "price": 40,
  "unit": "400 g",
  "weight": 0.4,
  "category": "Bakery",
  "brand": "Britannia",
  "ingredients": "Whole wheat flour, water, yeast, edible vegetable oil, salt, sugar, preservatives (E282)",
  "aisle": "A5",
  "keywords": ["brown bread", "wheat bread", "britannia bread", "atta bread", "bread"]
},
{
  "id": "67",
  "name": "Modern Milk Bread",
  "price": 38,
  "unit": "400 g",
  "weight": 0.4,
  "category": "Bakery",
  "brand": "Modern",
  "ingredients": "Refined wheat flour (maida), milk solids, sugar, yeast, salt, emulsifiers (E471, E472e), preservatives",
  "aisle": "A5",
  "keywords": ["milk bread", "white bread", "modern bread", "sandwich bread"]
},
{
  "id": "68",
  "name": "Harvest Gold Brown Bread",
  "price": 45,
  "unit": "400 g",
  "weight": 0.4,
  "category": "Bakery",
  "brand": "Harvest Gold",
  "ingredients": "Whole wheat flour, edible vegetable oil, sugar, gluten, yeast, salt, soya flour, preservatives",
  "aisle": "A5",
  "keywords": ["brown bread", "harvest gold bread", "wheat bread", "healthy bread"]
},
{
  "id": "69",
  "name": "Bonn Fruit Bun",
  "price": 25,
  "unit": "250 g",
  "weight": 0.25,
  "category": "Bakery",
  "brand": "Bonn",
  "ingredients": "Wheat flour, sugar, candied fruits (papaya, pineapple), milk solids, yeast, preservatives",
  "aisle": "A5",
  "keywords": ["fruit bun", "sweet bun", "bonn bun", "bakery bun"]
},
{
  "id": "70",
  "name": "Fresho Garlic Bread",
  "price": 75,
  "unit": "200 g",
  "weight": 0.2,
  "category": "Bakery",
  "brand": "Fresho",
  "ingredients": "Refined wheat flour, butter, garlic paste, parsley, yeast, salt, sugar, milk powder",
  "aisle": "A5",
  "keywords": ["garlic bread", "fresho bread", "butter garlic bread", "bakery"]
},
{
  "id": "71",
  "name": "Just Bake Chocolate Muffin",
  "price": 50,
  "unit": "120 g",
  "weight": 0.12,
  "category": "Bakery",
  "brand": "Just Bake",
  "ingredients": "Wheat flour, cocoa solids, sugar, milk solids, eggs, baking powder, butter, chocolate chips",
  "aisle": "A5",
  "keywords": ["chocolate muffin", "cupcake", "just bake", "sweet snack"]
},
{
  "id": "72",
  "name": "OvenFresh Croissant – Butter",
  "price": 60,
  "unit": "100 g",
  "weight": 0.1,
  "category": "Bakery",
  "brand": "OvenFresh",
  "ingredients": "Refined flour, butter, yeast, sugar, salt, milk solids, eggs",
  "aisle": "A5",
  "keywords": ["croissant", "butter croissant", "ovenfresh", "bakery snack"]
},
{
  "id": "73",
  "name": "CakeZone Tea Cake – Vanilla",
  "price": 80,
  "unit": "250 g",
  "weight": 0.25,
  "category": "Bakery",
  "brand": "CakeZone",
  "ingredients": "Wheat flour, vanilla extract, sugar, eggs, butter, baking powder, milk",
  "aisle": "A5",
  "keywords": ["tea cake", "vanilla cake", "cakezone", "bakery cake"]
},
{
  "id": "74",
  "name": "Pillsbury Swiss Roll – Chocolate",
  "price": 45,
  "unit": "120 g",
  "weight": 0.12,
  "category": "Bakery",
  "brand": "Pillsbury",
  "ingredients": "Flour, sugar, cocoa powder, chocolate cream, emulsifiers, eggs, preservatives",
  "aisle": "A5",
  "keywords": ["swiss roll", "chocolate roll", "pillsbury cake", "cream roll"]
},
{
  "id": "75",
  "name": "Britannia Gobbles Marble Cake",
  "price": 55,
  "unit": "175 g",
  "weight": 0.175,
  "category": "Bakery",
  "brand": "Britannia",
  "ingredients": "Wheat flour, sugar, cocoa solids, milk solids, emulsifiers, vanilla extract, raising agents",
  "aisle": "A5",
  "keywords": ["marble cake", "britannia gobbles", "cake", "sweet snack"]
},
{
  "id": "76",
  "name": "Dove Cream Beauty Bathing Bar",
  "price": 67,
  "unit": "100 g",
  "weight": 0.1,
  "category": "Personal Care",
  "brand": "Dove",
  "ingredients": "Sodium Lauroyl Isethionate, Stearic Acid, Lauric Acid, Water, Sodium Isethionate, Perfume",
  "aisle": "A12",
  "keywords": ["dove soap", "bathing bar", "beauty soap", "soap"]
},
{
  "id": "77",
  "name": "Pears Pure & Gentle Soap",
  "price": 55,
  "unit": "125 g",
  "weight": 0.125,
  "category": "Personal Care",
  "brand": "Pears",
  "ingredients": "Glycerin, Sorbitol, Aqua, Sodium Palmate, Sodium Palm Kernelate, Fragrance",
  "aisle": "A12",
  "keywords": ["pears soap", "glycerin soap", "bath soap", "transparent soap"]
},
{
  "id": "78",
  "name": "Lifebuoy Total 10 Handwash",
  "price": 99,
  "unit": "200 ml",
  "weight": 0.2,
  "category": "Personal Care",
  "brand": "Lifebuoy",
  "ingredients": "Active Silver Formula, Glycerin, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Perfume",
  "aisle": "A12",
  "keywords": ["handwash", "lifebuoy handwash", "liquid soap", "hand wash"]
},
{
  "id": "79",
  "name": "Colgate Strong Teeth Toothpaste",
  "price": 65,
  "unit": "150 g",
  "weight": 0.15,
  "category": "Personal Care",
  "brand": "Colgate",
  "ingredients": "Calcium Carbonate, Sorbitol, Sodium Lauryl Sulfate, Silica, Flavor, Sodium Monofluorophosphate",
  "aisle": "A12",
  "keywords": ["colgate", "toothpaste", "strong teeth", "tooth paste"]
},
{
  "id": "80",
  "name": "Sensodyne Fresh Mint Toothpaste",
  "price": 110,
  "unit": "100 g",
  "weight": 0.1,
  "category": "Personal Care",
  "brand": "Sensodyne",
  "ingredients": "Potassium Nitrate, Sodium Fluoride, Sorbitol, Silica, PEG-8, Sodium Saccharin",
  "aisle": "A12",
  "keywords": ["sensodyne", "toothpaste", "sensitive teeth", "mint toothpaste"]
},




{
  "id": "81",
  "name": "Nivea Body Lotion – Aloe Hydration",
  "price": 265,
  "unit": "400 ml",
  "weight": 0.4,
  "category": "Personal Care",
  "brand": "Nivea",
  "ingredients": "Aqua, Glycerin, Isopropyl Palmitate, Aloe Barbadensis Leaf Juice, Alcohol Denat, Perfume",
  "aisle": "A12",
  "keywords": ["nivea", "body lotion", "aloe", "moisturizer", "skin care"]
},


{
    "id": "82",
    "name": "Vaseline Intensive Care Deep Restore",
    "price": 235,
    "unit": "400 ml",
    "weight": 0.4,
    "category": "Personal Care",
    "brand": "Vaseline",
    "ingredients": "Water, Glycerin, Stearic Acid, Isopropyl Myristate, Mineral Oil, Dimethicone",
    "aisle": "A12",
    "keywords": ["vaseline", "body lotion", "deep restore", "dry skin", "moisturizer"]
  },
  {
    "id": "83",
    "name": "Clinic Plus Strong & Long Shampoo",
    "price": 98,
    "unit": "180 ml",
    "weight": 0.18,
    "category": "Personal Care",
    "brand": "Clinic Plus",
    "ingredients": "Sodium Laureth Sulfate, Silicone, Glycerin, Milk Protein, Perfume, Cocamide MEA",
    "aisle": "A12",
    "keywords": ["clinic plus", "shampoo", "strong hair", "long hair", "hair wash"]
  },
  {
    "id": "84",
    "name": "Head & Shoulders Anti Dandruff Shampoo",
    "price": 120,
    "unit": "180 ml",
    "weight": 0.18,
    "category": "Personal Care",
    "brand": "Head & Shoulders",
    "ingredients": "Pyrithione Zinc, Sodium Laureth Sulfate, Cocamidopropyl Betaine, Glycerin, Fragrance",
    "aisle": "A12",
    "keywords": ["head and shoulders", "anti dandruff", "shampoo", "dandruff treatment"]
  },
  {
    "id": "85",
    "name": "Patanjali Herbal Kajal",
    "price": 95,
    "unit": "3 g",
    "weight": 0.003,
    "category": "Personal Care",
    "brand": "Patanjali",
    "ingredients": "Castor Oil, Almond Oil, Camphor, Amla, Harad, Baheda, Beeswax",
    "aisle": "A12",
    "keywords": ["patanjali", "kajal", "herbal kajal", "eye makeup"]
  },
  {
    "id": "86",
    "name": "Lakmé Sun Expert SPF 50 PA+++",
    "price": 325,
    "unit": "100 ml",
    "weight": 0.1,
    "category": "Personal Care",
    "brand": "Lakmé",
    "ingredients": "Homosalate, Octocrylene, Avobenzone, Glycerin, Vitamin B3, Aloe Vera",
    "aisle": "A12",
    "keywords": ["lakme", "sunscreen", "spf 50", "sun protection", "face sunscreen"]
  },
  {
    "id": "87",
    "name": "Biotique Bio Cucumber Face Wash",
    "price": 145,
    "unit": "150 ml",
    "weight": 0.15,
    "category": "Personal Care",
    "brand": "Biotique",
    "ingredients": "Cucumber extract, Neem, Aloe Vera, Himalayan Water, Menthol",
    "aisle": "A12",
    "keywords": ["biotique", "face wash", "cucumber", "skin cleanser"]
  },
  {
    "id": "88",
    "name": "Gillette Mach3 Razor",
    "price": 295,
    "unit": "1 unit",
    "weight": 0.05,
    "category": "Personal Care",
    "brand": "Gillette",
    "ingredients": "Stainless steel blades, Lubricating strip with Aloe and Vitamin E, Plastic handle",
    "aisle": "A12",
    "keywords": ["gillette", "razor", "mach3", "shaving"]
  },
  {
    "id": "89",
    "name": "Dettol Original Soap",
    "price": 32,
    "unit": "125 g",
    "weight": 0.125,
    "category": "Personal Care",
    "brand": "Dettol",
    "ingredients": "Sodium Palmate, Sodium Palm Kernelate, Glycerin, Disinfectant, Fragrance",
    "aisle": "A12",
    "keywords": ["dettol", "soap", "antibacterial soap", "bath soap"]
  },


{
  "id": "90",
  "name": "Himalaya Purifying Neem Face Wash",
  "price": 130,
  "unit": "150 ml",
  "weight": 0.15,
  "category": "Personal Care",
  "brand": "Himalaya",
  "ingredients": "Neem, Turmeric, Vetiver, Lemon, Honey, Aqua, Natural cleansers",
  "aisle": "A12",
  "keywords": ["himalaya", "neem face wash", "face wash", "skin care"]
},
{
  "id": "91",
  "name": "Pampers Active Baby Diapers - L",
  "price": 999,
  "unit": "56 pcs",
  "weight": 1.5,
  "category": "Baby Care",
  "brand": "Pampers",
  "ingredients": "Cotton-like outer cover, absorbent gel material, aloe vera lotion",
  "aisle": "A9",
  "keywords": ["pampers", "diapers", "baby diapers", "large size"]
},
{
  "id": "92",
  "name": "Himalaya Baby Powder",
  "price": 150,
  "unit": "400 g",
  "weight": 0.4,
  "category": "Baby Care",
  "brand": "Himalaya",
  "ingredients": "Talc, olive oil, almond oil, khus grass",
  "aisle": "A9",
  "keywords": ["himalaya", "baby powder", "baby care"]
},
{
  "id": "93",
  "name": "Johnson's Baby Soap",
  "price": 57,
  "unit": "75 g",
  "weight": 0.075,
  "category": "Baby Care",
  "brand": "Johnson's",
  "ingredients": "Glycerin, coconut oil, fragrance, sodium palmate",
  "aisle": "A9",
  "keywords": ["johnsons", "baby soap", "baby care"]
},
{
  "id": "94",
  "name": "Sebamed Baby Lotion",
  "price": 430,
  "unit": "200 ml",
  "weight": 0.2,
  "category": "Baby Care",
  "brand": "Sebamed",
  "ingredients": "Allantoin, chamomile, sweet almond oil, shea butter",
  "aisle": "A9",
  "keywords": ["sebamed", "baby lotion", "baby moisturizer"]
},
{
  "id": "95",
  "name": "Mamaearth Baby Shampoo",
  "price": 199,
  "unit": "200 ml",
  "weight": 0.2,
  "category": "Baby Care",
  "brand": "Mamaearth",
  "ingredients": "Coconut-based cleansers, aloe vera, calendula extract",
  "aisle": "A9",
  "keywords": ["mamaearth", "baby shampoo", "baby hair care"]
},
{
  "id": "96",
  "name": "Mee Mee Baby Wipes",
  "price": 245,
  "unit": "72 pcs",
  "weight": 0.35,
  "category": "Baby Care",
  "brand": "Mee Mee",
  "ingredients": "Aloe vera, vitamin E, purified water, soft fabric",
  "aisle": "A9",
  "keywords": ["mee mee", "baby wipes", "wipes", "baby care"]
},
{
  "id": "97",
  "name": "Johnson's Baby Oil",
  "price": 145,
  "unit": "200 ml",
  "weight": 0.2,
  "category": "Baby Care",
  "brand": "Johnson's",
  "ingredients": "Mineral oil, fragrance, vitamin E",
  "aisle": "A9",
  "keywords": ["johnsons", "baby oil", "baby massage oil"]
},
{
  "id": "98",
  "name": "Chicco Baby Laundry Detergent",
  "price": 379,
  "unit": "1 L",
  "weight": 1.0,
  "category": "Baby Care",
  "brand": "Chicco",
  "ingredients": "Plant-based surfactants, aloe extract, antibacterial agent",
  "aisle": "A9",
  "keywords": ["chicco", "baby detergent", "laundry liquid", "baby clothes wash"]
},
{
  "id": "99",
  "name": "Cerelac Wheat Apple Baby Food",
  "price": 285,
  "unit": "300 g",
  "weight": 0.3,
  "category": "Baby Care",
  "brand": "Nestlé",
  "ingredients": "Wheat flour, apple puree, milk solids, vitamins, iron",
  "aisle": "A9",
  "keywords": ["cerelac", "baby food", "wheat apple", "nestle baby food"]
},
{
  "id": "100",
  "name": "Pigeon Baby Nail Clipper",
  "price": 210,
  "unit": "1 unit",
  "weight": 0.05,
  "category": "Baby Care",
  "brand": "Pigeon",
  "ingredients": "Stainless steel, BPA-free plastic",
  "aisle": "A9",
  "keywords": ["pigeon", "baby nail clipper", "baby grooming"]
},
  {
    "id": "101",
    "name": "Mamaearth Diaper Rash Cream",
    "price": 299,
    "unit": "50 g",
    "weight": 0.05,
    "category": "Baby Care",
    "brand": "Mamaearth",
    "ingredients": "Zinc oxide, calendula, shea butter, almond oil",
    "aisle": "A9",
    "keywords": ["mamaearth", "diaper rash cream", "baby cream", "rash cream"]
  },
  {
    "id": "102",
    "name": "Philips Avent Feeding Bottle",
    "price": 475,
    "unit": "260 ml",
    "weight": 0.26,
    "category": "Baby Care",
    "brand": "Philips Avent",
    "ingredients": "Polypropylene, BPA-free silicone nipple",
    "aisle": "A9",
    "keywords": ["philips avent", "feeding bottle", "baby bottle", "milk bottle"]
  },
  {
    "id": "103",
    "name": "Johnson's Baby Cream",
    "price": 130,
    "unit": "100 g",
    "weight": 0.1,
    "category": "Baby Care",
    "brand": "Johnson's",
    "ingredients": "Glycerin, petroleum jelly, dimethicone",
    "aisle": "A9",
    "keywords": ["johnsons", "baby cream", "moisturizer", "baby lotion"]
  },
  {
    "id": "104",
    "name": "Huggies Ultra Soft Diapers - M",
    "price": 1099,
    "unit": "58 pcs",
    "weight": 1.0,
    "category": "Baby Care",
    "brand": "Huggies",
    "ingredients": "Cottony soft cover, absorbent pad, aloe vera lotion",
    "aisle": "A9",
    "keywords": ["huggies", "diapers", "baby diapers", "ultra soft"]
  },
  {
    "id": "105",
    "name": "Mothercare Baby Bath Tub",
    "price": 1299,
    "unit": "1 unit",
    "weight": 1.5,
    "category": "Baby Care",
    "brand": "Mothercare",
    "ingredients": "Non-toxic plastic, ergonomic design",
    "aisle": "A9",
    "keywords": ["mothercare", "baby bath tub", "baby bathtub", "baby care"]
  },
  {
    "id": "106",
    "name": "Kapiva Amla Juice - Natural Immunity Booster",
    "price": 299,
    "unit": "1 L",
    "weight": 1.0,
    "category": "Health Drinks",
    "brand": "Kapiva",
    "ingredients": "Pure amla juice, citric acid (E330)",
    "aisle": "A9",
    "keywords": ["kapiva", "amla juice", "immunity booster", "health juice"]
  },
  {
    "id": "107",
    "name": "Baidyanath Aloe Vera Juice with Pulp",
    "price": 215,
    "unit": "1 L",
    "weight": 1.0,
    "category": "Health Drinks",
    "brand": "Baidyanath",
    "ingredients": "Aloe vera pulp, citric acid, permitted preservatives",
    "aisle": "A9",
    "keywords": ["baidyanath", "aloe vera juice", "health drink", "herbal juice"]
  },
  {
    "id": "108",
    "name": "Nutriorg Wheatgrass Juice",
    "price": 349,
    "unit": "500 ml",
    "weight": 0.5,
    "category": "Health Drinks",
    "brand": "Nutriorg",
    "ingredients": "Organic wheatgrass extract, lemon juice",
    "aisle": "A9",
    "keywords": ["nutriorg", "wheatgrass juice", "organic juice", "health tonic"]
  },
  {
    "id": "109",
    "name": "Neuherbs Apple Cider Vinegar with Mother",
    "price": 399,
    "unit": "500 ml",
    "weight": 0.5,
    "category": "Health Drinks",
    "brand": "Neuherbs",
    "ingredients": "Raw apple cider vinegar (with mother)",
    "aisle": "A9",
    "keywords": ["neuherbs", "apple cider vinegar", "acv", "weight loss drink"]
  },
  {
    "id": "110",
    "name": "Dabur Glucon-D Instant Energy - Lemon",
    "price": 139,
    "unit": "450 g",
    "weight": 0.45,
    "category": "Health Drinks",
    "brand": "Dabur",
    "ingredients": "Glucose, sucrose, citric acid, vitamin D, minerals",
    "aisle": "A9",
    "keywords": ["dabur", "glucon d", "energy drink", "glucose powder"]
  },
  {
    "id": "111",
    "name": "Fast&Up Reload Electrolyte Drink - Berry",
    "price": 240,
    "unit": "20 tablets",
    "weight": 0.08,
    "category": "Health Drinks",
    "brand": "Fast&Up",
    "ingredients": "Electrolytes, vitamin C, zinc, sodium, potassium",
    "aisle": "A9",
    "keywords": ["fast&up", "electrolyte", "reload drink", "energy tablets"]
  },
  {
    "id": "112",
    "name": "Zandu Nityam Churna Herbal Tonic",
    "price": 155,
    "unit": "100 g",
    "weight": 0.1,
    "category": "Health Drinks",
    "brand": "Zandu",
    "ingredients": "Senna leaves, saunf, haritaki, saindhava lavan",
    "aisle": "A9",
    "keywords": ["zandu", "nityam churna", "herbal tonic", "ayurvedic powder"]
  },
  {
    "id": "113",
    "name": "Organic India Tulsi Green Tea - Lemon Ginger",
    "price": 174,
    "unit": "25 tea bags",
    "weight": 0.05,
    "category": "Health Drinks",
    "brand": "Organic India",
    "ingredients": "Tulsi leaves, green tea, ginger, lemon flavor",
    "aisle": "A9",
    "keywords": ["organic india", "tulsi tea", "green tea", "lemon ginger tea"]
  },
  {
    "id": "114",
    "name": "Tetley Green Tea - Aloe Vera with Lemon & Honey",
    "price": 165,
    "unit": "25 tea bags",
    "weight": 0.05,
    "category": "Health Drinks",
    "brand": "Tetley",
    "ingredients": "Green tea, aloe vera extract, lemon & honey flavor",
    "aisle": "A9",
    "keywords": ["tetley", "green tea", "aloe vera tea", "lemon honey tea"]
  },
  {
    "id": "115",
    "name": "Saffola Immuniveda Kadha Mix",
    "price": 249,
    "unit": "100 g",
    "weight": 0.1,
    "category": "Health Drinks",
    "brand": "Saffola",
    "ingredients": "Tulsi, cinnamon, ginger, black pepper, mulethi",
    "aisle": "A9",
    "keywords": ["saffola", "kadha mix", "immunity drink", "herbal kadha"]
  },
  {
    "id": "116",
    "name": "Amul Butter",
    "price": 58,
    "unit": "100 g",
    "weight": 0.1,
    "category": "Dairy",
    "brand": "Amul",
    "ingredients": "Pasteurized cream, salt",
    "aisle": "A1",
    "keywords": ["amul", "butter", "salted butter", "dairy butter", "makkhan", "loni"]
  }
];

// ---------------- SHOPPING PATTERNS ----------------
const shoppingPatterns = [
  [6, 4, 2],
  [7, 9],
  [8, 9],
  [7, 8, 9],
  [10, 9],
  [1, 2, 3, 4],
  [1, 3, 4, 5],
  [1, 6, 4],
  [2, 3, 10],
  [1, 7, 9],
  [1, 8, 9, 10],
  
  // New patterns for larger product set
  [11, 12, 15],
  [13, 14, 16],
  [17, 18, 19, 20],
  [21, 22, 23],
  [24, 25, 26, 27],
  [28, 29, 30],
  [31, 32, 33, 34],
  [35, 36, 37, 38],
  [39, 40, 41],
  [42, 43, 44, 45],
  [46, 47, 48, 49],
  [50, 51, 52, 53],
  [54, 55, 56],
  [57, 58, 59, 60],
  [61, 62, 63],
  [64, 65, 66, 67],
  [68, 69, 70, 71],
  [72, 73, 74],
  [75, 76, 77, 78],
  [79, 80, 81],
  [82, 83, 84, 85],
  [86, 87, 88],
  [89, 90, 91, 92],
  [93, 94, 95, 96],
  [97, 98, 99, 100],
  [101, 102, 103, 104],
  [105, 106, 107, 108],
  [109, 110, 111, 112],
  [113, 114, 115, 116],
  
  // Mix smaller patterns too
  [5, 12, 20],
  [6, 15, 30],
  [8, 16, 32],
  [10, 18, 36],
  [3, 11, 17, 23],
  [2, 14, 28, 35],
  [7, 19, 37],
  [9, 21, 39, 45],
];


// ---------------- BILL GENERATOR ----------------

function generateBill(timestamp) {
  const billId = `BILL_${timestamp}_${Math.floor(Math.random() * 1000)}`;

  let selectedProductIds;

  if (Math.random() > 0.25 && shoppingPatterns.length > 0) {
    const pattern =
      shoppingPatterns[Math.floor(Math.random() * shoppingPatterns.length)];
    selectedProductIds = [...pattern];

    if (Math.random() > 0.6) {
      const randomId = products[Math.floor(Math.random() * products.length)].id;
      if (!selectedProductIds.includes(Number(randomId))) {
        selectedProductIds.push(Number(randomId));
      }
    }
  } else {
    const count = Math.floor(Math.random() * 4) + 2;
    selectedProductIds = [];
    while (selectedProductIds.length < count) {
      const randomId = products[Math.floor(Math.random() * products.length)].id;
      if (!selectedProductIds.includes(Number(randomId))) {
        selectedProductIds.push(Number(randomId));
      }
    }
  }

  // Build items safely
  const items = selectedProductIds
    .map((pid) => {
      const product = products.find((p) => String(p.id) === String(pid));
      if (!product) return null; // skip if product not found
      const quantity = Math.random() > 0.8 ? 2 : 1;
      return {
        id: String(product.id),
        name: product.name,
        quantity,
        price: product.price,
        _id: new ObjectId(),
      };
    })
    .filter(Boolean); // remove nulls

  // Calculate subtotal
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  // Calculate total weight
  const totalWeight = items.reduce((sum, i) => {
    const product = products.find((p) => String(p.id) === i.id);
    return sum + ((product?.weight || 0) * i.quantity);
  }, 0);

  // Auto discount
  const autoDiscount = subtotal > 1000 ? 100 : 0;

  // Optional coupon
  let couponDiscount = 0;
  let couponId = null;
  if (Math.random() > 0.85) {
    couponDiscount = Math.floor(subtotal * 0.05);
    couponId = new ObjectId();
  }

  const totalAmount = subtotal - autoDiscount - couponDiscount;

  return {
    billId,
    items,
    totalWeight: Number(totalWeight.toFixed(3)),
    subtotal,
    autoDiscount,
    couponDiscount,
    couponId,
    totalAmount,
    userId: USER_IDS[Math.floor(Math.random() * USER_IDS.length)],
    counterNo: Math.floor(Math.random() * 4) + 1,
    status: "PAID",
    createdAt: new Date(timestamp),
    __v: 0,
  };
}


// ---------------- MAIN SEED FUNCTION ----------------
async function seedBillsData() {
  const client = new MongoClient(MONGO_URL);

  try {
    await client.connect();
    console.log("✅ MongoDB connected");

    const collection = client.db(DB_NAME).collection(COLLECTION_NAME);

    const now = Date.now();
    const thirtyDaysAgo = now - 30 * 24 * 60 * 60 * 1000;

    const bills = [];
    const TOTAL_BILLS = 250;

    console.log(`📦 Generating ${TOTAL_BILLS} bills...`);

    for (let i = 0; i < TOTAL_BILLS; i++) {
      const ts = thirtyDaysAgo + Math.random() * (now - thirtyDaysAgo);
      bills.push(generateBill(ts));
    }

    const result = await collection.insertMany(bills);
    console.log(`✅ Inserted ${result.insertedCount} bills`);
  } catch (err) {
    console.error("❌ Seeding error:", err);
  } finally {
    await client.close();
    console.log("🔒 MongoDB connection closed");
  }
}

seedBillsData();
