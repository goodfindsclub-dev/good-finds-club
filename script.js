const products = [
  {
    "id": 1,
    "name": "COSRX Advanced Snail 96 Mucin Essence",
    "category": "Beauty",
    "tag": "BEAUTY FIND",
    "description": "Hydrating facial essence.",
    "descriptions": {
      "en": "Hydrating facial essence.",
      "es": "Esencia facial hidratante.",
      "ro": "Esență facială hidratantă."
    },
    "affiliateUrl": "https://link.amazon/B0aeB0bxv",
    "featured": true
  },
  {
    "id": 2,
    "name": "LANEIGE Lip Sleeping Mask",
    "category": "Beauty",
    "tag": "BEAUTY FIND",
    "description": "Overnight lip care.",
    "descriptions": {
      "en": "Overnight lip care.",
      "es": "Cuidado labial nocturno.",
      "ro": "Îngrijire nocturnă pentru buze."
    },
    "affiliateUrl": "https://link.amazon/B04NM8G0v",
    "featured": true
  },
  {
    "id": 3,
    "name": "e.l.f. Halo Glow Liquid Filter",
    "category": "Beauty",
    "tag": "BEAUTY FIND",
    "description": "Luminous makeup base.",
    "descriptions": {
      "en": "Luminous makeup base.",
      "es": "Base de maquillaje luminosa.",
      "ro": "Bază de machiaj luminoasă."
    },
    "affiliateUrl": "https://link.amazon/B09koVwpS",
    "featured": true
  },
  {
    "id": 4,
    "name": "NYX Professional Makeup",
    "category": "Beauty",
    "tag": "BEAUTY FIND",
    "description": "Makeup find for your routine.",
    "descriptions": {
      "en": "Makeup find for your routine.",
      "es": "Maquillaje para tu rutina.",
      "ro": "Machiaj pentru rutina ta."
    },
    "affiliateUrl": "https://link.amazon/B0jhtjq65",
    "featured": true
  },
  {
    "id": 5,
    "name": "CeraVe Hydrating Cleanser",
    "category": "Beauty",
    "tag": "BEAUTY FIND",
    "description": "Gentle facial cleansing.",
    "descriptions": {
      "en": "Gentle facial cleansing.",
      "es": "Limpieza facial suave.",
      "ro": "Curățare facială delicată."
    },
    "affiliateUrl": "https://link.amazon/B0gGMOFvx",
    "featured": true
  },
  {
    "id": 6,
    "name": "medicube Booster Pro",
    "category": "Beauty",
    "tag": "BEAUTY FIND",
    "description": "Facial skincare device.",
    "descriptions": {
      "en": "Facial skincare device.",
      "es": "Dispositivo de cuidado facial.",
      "ro": "Dispozitiv de îngrijire facială."
    },
    "affiliateUrl": "https://link.amazon/B0ieWTz9c",
    "featured": true
  },
  {
    "id": 7,
    "name": "Beauty of Joseon Relief Sun SPF50+",
    "category": "Beauty",
    "tag": "BEAUTY FIND",
    "description": "Daily facial sunscreen.",
    "descriptions": {
      "en": "Daily facial sunscreen.",
      "es": "Protector solar facial diario.",
      "ro": "Protecție solară facială zilnică."
    },
    "affiliateUrl": "https://link.amazon/B0a2tcHBI",
    "featured": true
  },
  {
    "id": 8,
    "name": "Tree Hut Moroccan Rose Sugar Scrub",
    "category": "Beauty",
    "tag": "BEAUTY FIND",
    "description": "Rose-scented body scrub.",
    "descriptions": {
      "en": "Rose-scented body scrub.",
      "es": "Exfoliante corporal con aroma a rosa.",
      "ro": "Exfoliant corporal cu parfum de trandafir."
    },
    "affiliateUrl": "https://link.amazon/B08RgkxS3",
    "featured": true
  },
  {
    "id": 9,
    "name": "Kitsch Satin Heatless Curling Set",
    "category": "Beauty",
    "tag": "BEAUTY FIND",
    "description": "Curls without heated styling tools.",
    "descriptions": {
      "en": "Curls without heated styling tools.",
      "es": "Rizos sin herramientas de calor.",
      "ro": "Bucle fără aparate cu căldură."
    },
    "affiliateUrl": "https://link.amazon/B0dYmO1SO",
    "featured": true
  },
  {
    "id": 10,
    "name": "Real Techniques Everyday Essentials",
    "category": "Beauty",
    "tag": "BEAUTY FIND",
    "description": "Makeup application tools.",
    "descriptions": {
      "en": "Makeup application tools.",
      "es": "Accesorios para aplicar maquillaje.",
      "ro": "Accesorii pentru aplicarea machiajului."
    },
    "affiliateUrl": "https://link.amazon/B07Kc3E6V",
    "featured": true
  },
  {
    "id": 11,
    "name": "Joseph Joseph DrawerStore",
    "category": "Home",
    "tag": "HOME FIND",
    "description": "Compact drawer organisation.",
    "descriptions": {
      "en": "Compact drawer organisation.",
      "es": "Organización compacta de cajones.",
      "ro": "Organizare compactă a sertarelor."
    },
    "affiliateUrl": "https://link.amazon/B012oMfpm",
    "featured": true
  },
  {
    "id": 12,
    "name": "Xiaomi Motion-Activated Night Light 2",
    "category": "Home",
    "tag": "HOME FIND",
    "description": "Motion-activated lighting.",
    "descriptions": {
      "en": "Motion-activated lighting.",
      "es": "Luz con sensor de movimiento.",
      "ro": "Lumină cu senzor de mișcare."
    },
    "affiliateUrl": "https://link.amazon/B055eFpQu",
    "featured": true
  },
  {
    "id": 13,
    "name": "Bodum Bistro Milk Frother",
    "category": "Home",
    "tag": "HOME FIND",
    "description": "Milk foam for coffee at home.",
    "descriptions": {
      "en": "Milk foam for coffee at home.",
      "es": "Espuma de leche para café en casa.",
      "ro": "Spumă de lapte pentru cafeaua de acasă."
    },
    "affiliateUrl": "https://link.amazon/B0ccggvMz",
    "featured": true
  },
  {
    "id": 14,
    "name": "Yankee Candle Clean Cotton",
    "category": "Home",
    "tag": "HOME FIND",
    "description": "Freshly scented candle.",
    "descriptions": {
      "en": "Freshly scented candle.",
      "es": "Vela de aroma fresco.",
      "ro": "Lumânare cu parfum proaspăt."
    },
    "affiliateUrl": "https://link.amazon/B0h8T4cRk",
    "featured": true
  },
  {
    "id": 15,
    "name": "GoMaihe Food Storage Containers",
    "category": "Home",
    "tag": "HOME FIND",
    "description": "Pantry organisation set.",
    "descriptions": {
      "en": "Pantry organisation set.",
      "es": "Set para organizar la despensa.",
      "ro": "Set pentru organizarea cămării."
    },
    "affiliateUrl": "https://link.amazon/B0701VOF9",
    "featured": true
  },
  {
    "id": 16,
    "name": "Philips Fabric Shaver GC026/80",
    "category": "Home",
    "tag": "HOME FIND",
    "description": "Remove lint from fabrics.",
    "descriptions": {
      "en": "Remove lint from fabrics.",
      "es": "Elimina bolitas de los tejidos.",
      "ro": "Îndepărtează scamele de pe textile."
    },
    "affiliateUrl": "https://link.amazon/B0fbXPvj5",
    "featured": true
  },
  {
    "id": 17,
    "name": "Umbra Trigg Wall Planters",
    "category": "Home",
    "tag": "HOME FIND",
    "description": "Decorative wall planters.",
    "descriptions": {
      "en": "Decorative wall planters.",
      "es": "Maceteros decorativos de pared.",
      "ro": "Ghivece decorative de perete."
    },
    "affiliateUrl": "https://link.amazon/B0eoDi7Gw",
    "featured": true
  },
  {
    "id": 18,
    "name": "Philips 3000 Series Handheld Steamer",
    "category": "Home",
    "tag": "HOME FIND",
    "description": "Handheld garment steamer.",
    "descriptions": {
      "en": "Handheld garment steamer.",
      "es": "Vaporizador de ropa portátil.",
      "ro": "Aparat portabil de călcat cu abur."
    },
    "affiliateUrl": "https://link.amazon/B08sLDPzt",
    "featured": true
  },
  {
    "id": 19,
    "name": "Levoit Dual 150 Humidifier",
    "category": "Home",
    "tag": "HOME FIND",
    "description": "Humidifier for indoor spaces.",
    "descriptions": {
      "en": "Humidifier for indoor spaces.",
      "es": "Humidificador para interiores.",
      "ro": "Umidificator pentru interior."
    },
    "affiliateUrl": "https://link.amazon/B0d1CVcUV",
    "featured": true
  },
  {
    "id": 20,
    "name": "Stanley Quencher H2.0",
    "category": "Home",
    "tag": "HOME FIND",
    "description": "Reusable drink tumbler.",
    "descriptions": {
      "en": "Reusable drink tumbler.",
      "es": "Vaso reutilizable para bebidas.",
      "ro": "Pahar reutilizabil pentru băuturi."
    },
    "affiliateUrl": "https://link.amazon/B017U3qtu",
    "featured": true
  },
  {
    "id": 21,
    "name": "JW PEI Gabbi",
    "category": "Style",
    "tag": "STYLE FIND",
    "description": "Statement handbag.",
    "descriptions": {
      "en": "Statement handbag.",
      "es": "Bolso con personalidad.",
      "ro": "Geantă cu personalitate."
    },
    "affiliateUrl": "https://link.amazon/B0iyhu3aW",
    "featured": true
  },
  {
    "id": 22,
    "name": "Casio Vintage Mini LA670WEGA",
    "category": "Style",
    "tag": "STYLE FIND",
    "description": "Retro digital watch.",
    "descriptions": {
      "en": "Retro digital watch.",
      "es": "Reloj digital retro.",
      "ro": "Ceas digital retro."
    },
    "affiliateUrl": "https://link.amazon/B0a6iUQOo",
    "featured": true
  },
  {
    "id": 23,
    "name": "PAVOI Chunky Gold Hoops",
    "category": "Style",
    "tag": "STYLE FIND",
    "description": "Gold-tone statement earrings.",
    "descriptions": {
      "en": "Gold-tone statement earrings.",
      "es": "Pendientes llamativos de tono dorado.",
      "ro": "Cercei statement în nuanță aurie."
    },
    "affiliateUrl": "https://link.amazon/B03MfVsEi",
    "featured": true
  },
  {
    "id": 24,
    "name": "Ray-Ban Erika RB4171",
    "category": "Style",
    "tag": "STYLE FIND",
    "description": "Everyday sunglasses.",
    "descriptions": {
      "en": "Everyday sunglasses.",
      "es": "Gafas de sol para diario.",
      "ro": "Ochelari de soare pentru fiecare zi."
    },
    "affiliateUrl": "https://link.amazon/B0d7VUccQ",
    "featured": true
  },
  {
    "id": 25,
    "name": "BOSTANTEN Slim Wallet",
    "category": "Style",
    "tag": "STYLE FIND",
    "description": "Compact everyday wallet.",
    "descriptions": {
      "en": "Compact everyday wallet.",
      "es": "Cartera compacta para diario.",
      "ro": "Portofel compact pentru zi cu zi."
    },
    "affiliateUrl": "https://link.amazon/B001xjCh6",
    "featured": true
  },
  {
    "id": 26,
    "name": "LILYSILK Silk Scrunchie",
    "category": "Style",
    "tag": "STYLE FIND",
    "description": "Silk hair accessory.",
    "descriptions": {
      "en": "Silk hair accessory.",
      "es": "Coletero de seda.",
      "ro": "Elastic de păr din mătase."
    },
    "affiliateUrl": "https://link.amazon/B0hXISAho",
    "featured": true
  },
  {
    "id": 27,
    "name": "SONGMICS Travel Jewelry Box",
    "category": "Style",
    "tag": "STYLE FIND",
    "description": "Jewellery storage for travel.",
    "descriptions": {
      "en": "Jewellery storage for travel.",
      "es": "Joyero para viajes.",
      "ro": "Cutie de bijuterii pentru călătorii."
    },
    "affiliateUrl": "https://link.amazon/B013LUPZe",
    "featured": true
  },
  {
    "id": 28,
    "name": "Levi’s Hermosilla Belt",
    "category": "Style",
    "tag": "STYLE FIND",
    "description": "Everyday outfit accessory.",
    "descriptions": {
      "en": "Everyday outfit accessory.",
      "es": "Accesorio para conjuntos diarios.",
      "ro": "Accesoriu pentru ținute zilnice."
    },
    "affiliateUrl": "https://link.amazon/B020NRyK6",
    "featured": true
  },
  {
    "id": 29,
    "name": "Reisenthel Mini Maxi Shopper",
    "category": "Style",
    "tag": "STYLE FIND",
    "description": "Foldable shopping bag.",
    "descriptions": {
      "en": "Foldable shopping bag.",
      "es": "Bolsa de compra plegable.",
      "ro": "Geantă de cumpărături pliabilă."
    },
    "affiliateUrl": "https://link.amazon/B0bCrKcLL",
    "featured": true
  },
  {
    "id": 30,
    "name": "Fossil Logan RFID Card Case",
    "category": "Style",
    "tag": "STYLE FIND",
    "description": "Compact card holder.",
    "descriptions": {
      "en": "Compact card holder.",
      "es": "Tarjetero compacto.",
      "ro": "Suport compact pentru carduri."
    },
    "affiliateUrl": "https://link.amazon/B06wTjLyl",
    "featured": true
  },
  {
    "id": 31,
    "name": "Anker Nano Power Bank",
    "category": "Tech",
    "tag": "TECH FIND",
    "description": "Portable charging accessory.",
    "descriptions": {
      "en": "Portable charging accessory.",
      "es": "Accesorio de carga portátil.",
      "ro": "Accesoriu portabil de încărcare."
    },
    "affiliateUrl": "https://link.amazon/B00f8iN0z",
    "featured": true
  },
  {
    "id": 32,
    "name": "Logitech Pebble Mouse 2 M350s",
    "category": "Tech",
    "tag": "TECH FIND",
    "description": "Compact wireless mouse.",
    "descriptions": {
      "en": "Compact wireless mouse.",
      "es": "Ratón inalámbrico compacto.",
      "ro": "Mouse wireless compact."
    },
    "affiliateUrl": "https://link.amazon/B03n0YeyE",
    "featured": true
  },
  {
    "id": 33,
    "name": "UGREEN Foldable Phone Stand",
    "category": "Tech",
    "tag": "TECH FIND",
    "description": "Foldable desk phone stand.",
    "descriptions": {
      "en": "Foldable desk phone stand.",
      "es": "Soporte plegable para móvil.",
      "ro": "Suport pliabil pentru telefon."
    },
    "affiliateUrl": "https://link.amazon/B00fFRNzZ",
    "featured": true
  },
  {
    "id": 34,
    "name": "Soundcore Select 4 Go",
    "category": "Tech",
    "tag": "TECH FIND",
    "description": "Portable speaker.",
    "descriptions": {
      "en": "Portable speaker.",
      "es": "Altavoz portátil.",
      "ro": "Boxă portabilă."
    },
    "affiliateUrl": "https://link.amazon/B0clGB0mA",
    "featured": true
  },
  {
    "id": 35,
    "name": "Soundcore P20i",
    "category": "Tech",
    "tag": "TECH FIND",
    "description": "Wireless earbuds.",
    "descriptions": {
      "en": "Wireless earbuds.",
      "es": "Auriculares inalámbricos.",
      "ro": "Căști wireless."
    },
    "affiliateUrl": "https://link.amazon/B0j7Or2fK",
    "featured": true
  },
  {
    "id": 36,
    "name": "Fujifilm Instax Mini Link 3",
    "category": "Tech",
    "tag": "TECH FIND",
    "description": "Print photos from your phone.",
    "descriptions": {
      "en": "Print photos from your phone.",
      "es": "Imprime fotos desde tu móvil.",
      "ro": "Imprimă fotografii de pe telefon."
    },
    "affiliateUrl": "https://link.amazon/B01eYkFvZ",
    "featured": true
  },
  {
    "id": 37,
    "name": "Logitech Pebble Keys 2 K380s",
    "category": "Tech",
    "tag": "TECH FIND",
    "description": "Compact wireless keyboard.",
    "descriptions": {
      "en": "Compact wireless keyboard.",
      "es": "Teclado inalámbrico compacto.",
      "ro": "Tastatură wireless compactă."
    },
    "affiliateUrl": "https://link.amazon/B01FVj4Wj",
    "featured": true
  },
  {
    "id": 38,
    "name": "Samsung Galaxy SmartTag2",
    "category": "Tech",
    "tag": "TECH FIND",
    "description": "Item tracking accessory for compatible devices.",
    "descriptions": {
      "en": "Item tracking accessory for compatible devices.",
      "es": "Localizador para dispositivos compatibles.",
      "ro": "Accesoriu de localizare pentru dispozitive compatibile."
    },
    "affiliateUrl": "https://link.amazon/B0bHs5lT4",
    "featured": true
  },
  {
    "id": 39,
    "name": "Xiaomi Mi LCD Writing Tablet",
    "category": "Tech",
    "tag": "TECH FIND",
    "description": "Reusable writing tablet.",
    "descriptions": {
      "en": "Reusable writing tablet.",
      "es": "Tableta de escritura reutilizable.",
      "ro": "Tabletă reutilizabilă pentru notițe."
    },
    "affiliateUrl": "https://link.amazon/B0823526O",
    "featured": true
  },
  {
    "id": 40,
    "name": "UGREEN USB Hub",
    "category": "Tech",
    "tag": "TECH FIND",
    "description": "Connect USB accessories.",
    "descriptions": {
      "en": "Connect USB accessories.",
      "es": "Conecta accesorios USB.",
      "ro": "Conectează accesorii USB."
    },
    "affiliateUrl": "https://link.amazon/B06wecmZ1",
    "featured": true
  },
  {
    "id": 41,
    "name": "LEGO Botanicals Mini Orchid",
    "category": "Gifts",
    "tag": "GIFT IDEA",
    "description": "Buildable decorative orchid.",
    "descriptions": {
      "en": "Buildable decorative orchid.",
      "es": "Orquídea decorativa para montar.",
      "ro": "Orhidee decorativă de construit."
    },
    "affiliateUrl": "https://link.amazon/B0hSGkiKa",
    "featured": true
  },
  {
    "id": 42,
    "name": "Rituals Homme Small Gift Set",
    "category": "Gifts",
    "tag": "GIFT IDEA",
    "description": "Men’s grooming gift set.",
    "descriptions": {
      "en": "Men’s grooming gift set.",
      "es": "Set de cuidado masculino.",
      "ro": "Set cadou de îngrijire pentru bărbați."
    },
    "affiliateUrl": "https://link.amazon/B0d0FDROO",
    "featured": true
  },
  {
    "id": 43,
    "name": "Fujifilm Instax Mini 12",
    "category": "Gifts",
    "tag": "GIFT IDEA",
    "description": "Instant camera; film required.",
    "descriptions": {
      "en": "Instant camera; film required.",
      "es": "Cámara instantánea; necesita película.",
      "ro": "Aparat foto instant; necesită film."
    },
    "affiliateUrl": "https://link.amazon/B0iAyC5Lp",
    "featured": true
  },
  {
    "id": 44,
    "name": "Fujifilm Instax Mini Film – 40 Sheets",
    "category": "Gifts",
    "tag": "GIFT IDEA",
    "description": "40 photos for Instax Mini cameras and printers.",
    "descriptions": {
      "en": "40 photos for Instax Mini cameras and printers.",
      "es": "40 fotos para cámaras e impresoras Instax Mini.",
      "ro": "40 de fotografii pentru aparate și imprimante Instax Mini."
    },
    "affiliateUrl": "https://link.amazon/B0927n9qp",
    "featured": true
  },
  {
    "id": 45,
    "name": "LEGO Speed Champions Ferrari SF-24",
    "category": "Gifts",
    "tag": "GIFT IDEA",
    "description": "Buildable Formula 1 car.",
    "descriptions": {
      "en": "Buildable Formula 1 car.",
      "es": "Coche de Fórmula 1 para montar.",
      "ro": "Mașină de Formula 1 de construit."
    },
    "affiliateUrl": "https://link.amazon/B08TrGcA2",
    "featured": true
  },
  {
    "id": 46,
    "name": "Cocktail Bar Set",
    "category": "Gifts",
    "tag": "GIFT IDEA",
    "description": "Accessories for making cocktails at home.",
    "descriptions": {
      "en": "Accessories for making cocktails at home.",
      "es": "Accesorios para preparar cócteles en casa.",
      "ro": "Accesorii pentru cocktailuri acasă."
    },
    "affiliateUrl": "https://link.amazon/B0bdmATs1",
    "featured": true
  },
  {
    "id": 47,
    "name": "LEUCHTTURM1917 A5 Notebook",
    "category": "Gifts",
    "tag": "GIFT IDEA",
    "description": "Notebook for ideas and planning.",
    "descriptions": {
      "en": "Notebook for ideas and planning.",
      "es": "Cuaderno para ideas y planificación.",
      "ro": "Caiet pentru idei și planificare."
    },
    "affiliateUrl": "https://link.amazon/B09C7CTBh",
    "featured": true
  },
  {
    "id": 48,
    "name": "Candle Warmer Lamp",
    "category": "Gifts",
    "tag": "GIFT IDEA",
    "description": "Lamp for warming scented candles.",
    "descriptions": {
      "en": "Lamp for warming scented candles.",
      "es": "Lámpara para calentar velas aromáticas.",
      "ro": "Lampă pentru încălzirea lumânărilor parfumate."
    },
    "affiliateUrl": "https://link.amazon/B0faESDnW",
    "featured": true
  },
  {
    "id": 49,
    "name": "Parker Jotter Gift Set",
    "category": "Gifts",
    "tag": "GIFT IDEA",
    "description": "Elegant writing gift set.",
    "descriptions": {
      "en": "Elegant writing gift set.",
      "es": "Set de escritura elegante.",
      "ro": "Set elegant de scris."
    },
    "affiliateUrl": "https://link.amazon/B0797vM4a",
    "featured": true
  },
  {
    "id": 50,
    "name": "Moleskine Passion Recipe Journal",
    "category": "Gifts",
    "tag": "GIFT IDEA",
    "description": "Journal for favourite recipes.",
    "descriptions": {
      "en": "Journal for favourite recipes.",
      "es": "Cuaderno para recetas favoritas.",
      "ro": "Jurnal pentru rețetele preferate."
    },
    "affiliateUrl": "https://link.amazon/B0bPWQx5G",
    "featured": true
  }
];
const favorites = new Set(JSON.parse(localStorage.getItem("gfc-favorites-v2") || "[]"));
const grid = document.getElementById("productGrid");
const search = document.getElementById("searchInput");
const category = document.getElementById("categoryFilter");
const price = document.getElementById("priceFilter");
const sort = document.getElementById("sortFilter");
const dialog = document.getElementById("productDialog");
let lang = localStorage.getItem("gfc-language") || "en"; if(!["en","es","ro"].includes(lang)) lang="en";
let savedOnly=false;
const dictionary={"GOOD FINDS, BETTER EVERYDAY LIVING": ["BUENOS HALLAZGOS, MEJOR VIDA DIARIA", "DESCOPERIRI BUNE, ZILE MAI FRUMOASE"], "CURATED WITH CARE": ["SELECCIONADO CON CUIDADO", "ALES CU GRIJĂ"], "DISCOVER": ["DESCUBRIR", "DESCOPERĂ"], "CATEGORIES": ["CATEGORÍAS", "CATEGORII"], "THE EDIT": ["LA SELECCIÓN", "SELECȚIA"], "OUR STORY": ["NUESTRA HISTORIA", "POVESTEA NOASTRĂ"], "THE EVERYDAY DISCOVERY CLUB": ["EL CLUB DE LOS DESCUBRIMIENTOS", "CLUBUL DESCOPERIRILOR ZILNICE"], "Good things.": ["Buenas cosas.", "Lucruri frumoase."], "Better finds.": ["Mejores hallazgos.", "Descoperiri inspirate."], "Little luxuries, smart buys and lovely things that make everyday life feel a little more special.": ["Pequeños lujos, compras inteligentes y detalles especiales para cada día.", "Mici luxuri, cumpărături inteligente și detalii speciale pentru fiecare zi."], "EXPLORE THE FINDS": ["EXPLORA LOS HALLAZGOS", "EXPLOREAZĂ PRODUSELE"], "Thoughtful finds for real life.": ["Hallazgos pensados para la vida real.", "Descoperiri alese pentru viața reală."], "A LITTLE": ["UN POCO", "PUȚIN"], "OF THE": ["DE LA", "DIN"], "GOOD LIFE": ["BUENA VIDA", "VIAȚA FRUMOASĂ"], "THE GOOD EDIT — VOL. 01": ["LA SELECCIÓN — VOL. 01", "SELECȚIA — VOL. 01"], "BEAUTY FINDS": ["BELLEZA", "FRUMUSEȚE"], "HOME & LIVING": ["HOGAR", "CASĂ ȘI LIFESTYLE"], "STYLE": ["ESTILO", "STIL"], "TECH & GADGETS": ["TECNOLOGÍA", "TEHNOLOGIE"], "GIFT GUIDES": ["GUÍAS DE REGALOS", "IDEI DE CADOURI"], "A GOOD PLACE TO START": ["UN BUEN COMIENZO", "UN ÎNCEPUT BUN"], "Find your kind of good.": ["Encuentra lo que te gusta.", "Descoperă ce ți se potrivește."], "From everyday essentials to little treats, explore what you love.": ["Desde básicos hasta pequeños caprichos, explora lo que te gusta.", "De la lucruri esențiale la mici răsfățuri, explorează ce îți place."], "01 / BEAUTY": ["01 / BELLEZA", "01 / FRUMUSEȚE"], "A little glow.": ["Un poco de brillo.", "Un strop de strălucire."], "02 / HOME": ["02 / HOGAR", "02 / CASĂ"], "Make room for good.": ["Haz espacio para lo bueno.", "Fă loc lucrurilor frumoase."], "03 / STYLE": ["03 / ESTILO", "03 / STIL"], "The finishing touch.": ["El toque final.", "Atingerea finală."], "04 / TECH": ["04 / TECNOLOGÍA", "04 / TEHNOLOGIE"], "Clever little things.": ["Pequeñas cosas inteligentes.", "Mici lucruri ingenioase."], "05 / GIFTS": ["05 / REGALOS", "05 / CADOURI"], "Good to give.": ["El placer de regalar.", "Bucuria de a dărui."], "CURATED FOR YOU": ["SELECCIONADO PARA TI", "ALES PENTRU TINE"], "The latest good finds.": ["Los últimos hallazgos.", "Cele mai noi descoperiri."], "Considered picks, useful details and a little inspiration for your next find.": ["Selecciones cuidadas, detalles útiles e inspiración para tu próxima compra.", "Alegeri atent făcute, detalii utile și inspirație pentru următoarea cumpărătură."], "All categories": ["Todas las categorías", "Toate categoriile"], "Beauty": ["Belleza", "Frumusețe"], "Home": ["Hogar", "Casă"], "Style": ["Estilo", "Stil"], "Tech": ["Tecnología", "Tehnologie"], "Gifts": ["Regalos", "Cadouri"], "Any price": ["Cualquier precio", "Orice preț"], "Under €20": ["Menos de 20 €", "Sub 20 €"], "€20–€50": ["20–50 €", "20–50 €"], "Over €50": ["Más de 50 €", "Peste 50 €"], "Featured": ["Destacados", "Recomandate"], "Price: low to high": ["Precio: de menor a mayor", "Preț crescător"], "Price: high to low": ["Precio: de mayor a menor", "Preț descrescător"], "6 FINDS": ["6 HALLAZGOS", "6 DESCOPERIRI"], "CLEAR FILTERS ↗": ["BORRAR FILTROS ↗", "ȘTERGE FILTRELE ↗"], "No finds just yet.": ["Aún no hay resultados.", "Niciun rezultat momentan."], "Try another search or clear your filters.": ["Prueba otra búsqueda o borra los filtros.", "Încearcă altă căutare sau șterge filtrele."], "A preview of our product collection. Prices and availability are illustrative until verified against the retailer.": ["Vista previa de la colección. Los precios y la disponibilidad son ilustrativos hasta su verificación.", "Previzualizarea colecției. Prețurile și disponibilitatea sunt demonstrative până la verificare."], "THE GOOD EDIT / 001": ["LA SELECCIÓN / 001", "SELECȚIA / 001"], "Small upgrades.": ["Pequeñas mejoras.", "Mici îmbunătățiri."], "Lovely everyday.": ["Un día a día bonito.", "Zile mai frumoase."], "We believe the best finds aren't always the most expensive. They're the pieces that make your routine easier, your space warmer or your day brighter.": ["Los mejores hallazgos no siempre son los más caros. Son los que facilitan tu rutina, hacen tu hogar más acogedor o alegran tu día.", "Cele mai bune descoperiri nu sunt mereu cele mai scumpe. Sunt cele care îți simplifică rutina, îți fac casa mai primitoare sau îți luminează ziua."], "SHOP THE DISCOVERIES": ["EXPLORA LOS PRODUCTOS", "EXPLOREAZĂ PRODUSELE"], "A CLUB FOR THE CURIOUS": ["UN CLUB PARA CURIOSOS", "UN CLUB PENTRU CURIOȘI"], "Less scrolling.": ["Menos tiempo buscando.", "Mai puțin timp căutând."], "Better discovering.": ["Mejores descubrimientos.", "Mai multe descoperiri bune."], "GOOD FINDS CLUB is an independent discovery space for thoughtful shopping. We bring together useful products, everyday favourites and little luxuries — with honest notes to help you decide what is worth a closer look.": ["GOOD FINDS CLUB es un espacio independiente para comprar con criterio. Reunimos productos útiles, favoritos cotidianos y pequeños lujos con notas honestas para ayudarte a elegir.", "GOOD FINDS CLUB este un spațiu independent pentru cumpărături inspirate. Reunim produse utile, favorite zilnice și mici luxuri, cu informații sincere pentru a te ajuta să alegi."], "USEFUL OVER HYPE": ["UTILIDAD ANTES QUE MODAS", "UTILITATE ÎNAINTEA TRENDELOR"], "STYLE MEETS VALUE": ["ESTILO Y VALOR", "STIL ȘI VALOARE"], "A NOTE FROM THE CLUB": ["UNA NOTA DEL CLUB", "UN MESAJ DE LA CLUB"], "Good finds, in your inbox.": ["Hallazgos en tu bandeja de entrada.", "Descoperiri în inboxul tău."], "Our newsletter sign-up is coming soon. For now, come say hello on social.": ["La suscripción al boletín estará disponible pronto.", "Abonarea la newsletter va fi disponibilă în curând."], "SAY HELLO": ["SALUDA", "SALUTĂ-NE"], "Good things. Better finds.": ["Buenas cosas. Mejores hallazgos.", "Lucruri frumoase. Descoperiri inspirate."], "BACK TO TOP ↑": ["VOLVER ARRIBA ↑", "ÎNAPOI SUS ↑"], "©": ["©", "©"], "GOOD FINDS CLUB": ["GOOD FINDS CLUB", "GOOD FINDS CLUB"], "AFFILIATE DISCLOSURE": ["AVISO DE AFILIACIÓN", "INFORMARE AFILIERE"], "PRIVACY": ["PRIVACIDAD", "CONFIDENȚIALITATE"], "CONTACT": ["CONTACTO", "CONTACT"], "INDEPENDENTLY CURATED ✳": ["SELECCIÓN INDEPENDIENTE ✳", "SELECȚIE INDEPENDENTĂ ✳"], "Affiliate disclosure:": ["Aviso de afiliación:", "Informare afiliere:"], "Some links on this website may be affiliate links. If you buy through them, we may earn a commission at no additional cost to you. As an Amazon Associate, we may earn from qualifying purchases once enrolled and approved. Product prices and availability can change; always check the retailer's page before purchasing.": ["Algunos enlaces pueden ser de afiliación. Podemos recibir una comisión sin coste adicional para ti. Consulta siempre el precio y la disponibilidad en la tienda.", "Unele linkuri pot fi afiliate. Putem primi un comision fără cost suplimentar pentru tine. Verifică întotdeauna prețul și disponibilitatea la comerciant."], "Privacy:": ["Privacidad:", "Confidențialitate:"], "This starter website does not currently collect personal information, run analytics or use a newsletter form. Add an appropriate privacy and cookie notice before enabling forms, analytics or advertising technologies.": ["Sitio de demostración. Guarda tus preferencias y favoritos en el navegador. El aviso de privacidad completo está pendiente.", "Site demonstrativ. Salvează preferințele și favoritele în browser. Informarea completă de confidențialitate este în pregătire."], "Demo listing. Replace with a verified product, current price and your approved affiliate link before publishing.": ["Producto de demostración. No es una oferta real.", "Produs demonstrativ. Nu este o ofertă reală."], "VIEW PRODUCT": ["VER PRODUCTO", "VEZI PRODUSUL"]};
const tr=(en,es,ro)=>lang==="es"?es:lang==="ro"?ro:en;
const tx=k=>lang==="en"?k:(dictionary[k]?.[lang==="es"?0:1]||k);
const money = n => new Intl.NumberFormat(({en:"en-GB",es:"es-ES",ro:"ro-RO"}[lang]),{style:"currency",currency:"EUR"}).format(n);
const pname=p=>p.name;
const pdesc=p=>p.descriptions[lang] || p.description;
const checkPrice=()=>tr("Check price on Amazon","Consultar precio en Amazon","Vezi prețul pe Amazon");
const placeholder=p=>`<div style="height:100%;min-height:160px;display:grid;place-items:center;background:#eee9e1;color:#514b43;padding:24px;text-align:center;">${pname(p)}</div>`;
price.disabled=true;
sort.disabled=true;
price.value="all";
sort.value="featured";
function render(){
 let list = products.filter(p=>{
  const q=search.value.trim().toLowerCase();
  const matchesText=(pname(p)+" "+tx(p.category)+" "+pdesc(p)).toLowerCase().includes(q);
  const matchesCat=category.value==="All"||p.category===category.value;
  const matchesPrice=true;
  return matchesText&&matchesCat&&matchesPrice&&(!savedOnly||favorites.has(p.id));
 });
 if(sort.value==="low") list.sort((a,b)=>a.price-b.price);
 if(sort.value==="high") list.sort((a,b)=>b.price-a.price);
 grid.innerHTML=list.map(p=>`
  <article class="product-card">
   <div class="product-visual" data-open="${p.id}" tabindex="0" role="button" aria-label="View ${pname(p)}">
     ${placeholder(p)}
    <span class="product-tag">${tr(p.tag, "SELECCIÓN", "RECOMANDARE")}</span>
    <button class="save-button ${favorites.has(p.id)?"saved":""}" data-save="${p.id}" aria-label="${favorites.has(p.id)?"Remove from":"Save to"} favourites">${favorites.has(p.id)?"♥":"♡"}</button>
   </div>
   <div class="product-info">
    <div class="product-meta"><span>${tx(p.category)}</span><span>GOOD FIND Nº ${String(p.id).padStart(2,"0")}</span></div>
    <h3>${pname(p)}</h3><p>${pdesc(p)}</p>
    <div class="product-bottom"><span class="product-price">${checkPrice()}</span><button class="view-link" data-open="${p.id}">${tr("DISCOVER","DESCUBRIR","DESCOPERĂ")} ↗</button></div>
   </div>
  </article>`).join("");
 document.getElementById("resultCount").textContent=`${list.length} ${savedOnly?tr("SAVED","GUARDADOS","SALVATE"):tr("FINDS","HALLAZGOS","DESCOPERIRI")}`;
 document.getElementById("emptyState").hidden=list.length!==0;
 document.getElementById("favoriteCount").textContent=favorites.size;
}
function showProduct(id){
 const p=products.find(x=>x.id===Number(id)); if(!p)return;
 document.getElementById("dialogImage").style.backgroundImage="none";
 document.getElementById("dialogCategory").textContent=tx(p.category)+" / GOOD FIND Nº "+String(p.id).padStart(2,"0");
 document.getElementById("dialogTitle").textContent=pname(p);
 document.getElementById("dialogDescription").textContent=pdesc(p);
 document.getElementById("dialogPrice").textContent=checkPrice();
 // Placeholder destination: replace with your own approved affiliate URL.
 document.getElementById("dialogLink").href=p.affiliateUrl || "#";
 document.getElementById("dialogLink").onclick=e=>{if(!p.affiliateUrl){e.preventDefault();alert(tr("Demo product.","Producto de demostración.","Produs demonstrativ."));}};
 const link=document.getElementById("dialogLink"); link.target="_blank"; link.rel="sponsored noopener noreferrer"; link.textContent=checkPrice();
 dialog.showModal();
}
grid.addEventListener("click",e=>{
 const save=e.target.closest("[data-save]");
 if(save){const id=Number(save.dataset.save);favorites.has(id)?favorites.delete(id):favorites.add(id);localStorage.setItem("gfc-favorites-v2",JSON.stringify([...favorites]));render();return;}
 const open=e.target.closest("[data-open]");if(open)showProduct(open.dataset.open);
});
grid.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches("[data-open]")){e.preventDefault();showProduct(e.target.dataset.open);}});
[search,category,price,sort].forEach(el=>el.addEventListener(el===search?"input":"change",render));
document.getElementById("clearFilters").addEventListener("click",()=>{savedOnly=false;search.value="";category.value="All";price.value="all";sort.value="featured";render();});
document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{savedOnly=false;category.value=btn.dataset.category;document.getElementById("discover").scrollIntoView();render();}));
document.getElementById("favoritesShortcut").addEventListener("click",()=>{savedOnly=!savedOnly;search.value="";category.value="All";price.value="all";sort.value="featured";render();document.getElementById("discover").scrollIntoView();});
document.getElementById("dialogClose").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
const menu=document.getElementById("mainNav"),toggle=document.getElementById("menuToggle");
toggle.addEventListener("click",()=>{const open=menu.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.classList.remove("open");toggle.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
render();

const languageSelect=document.getElementById("languageSelect");
const originalText=new Map([...document.querySelectorAll("[data-i18n]")].map(el=>[el,el.textContent]));
function applyLanguage(){document.documentElement.lang=lang;languageSelect.value=lang;originalText.forEach((original,el)=>{el.textContent=lang==="en"?original:tx(el.dataset.i18n); if(el.dataset.i18n?.startsWith("A preview of our product collection")) el.textContent=tr("Prices and availability may change. Check Amazon before buying.","Los precios y la disponibilidad pueden cambiar. Consulta Amazon antes de comprar.","Prețurile și disponibilitatea se pot schimba. Verifică Amazon înainte de cumpărare.");});search.placeholder=tr("Search the good stuff…","Busca productos…","Caută produse…");if(dialog.open)dialog.close();render();}
languageSelect.addEventListener("change",()=>{lang=languageSelect.value;localStorage.setItem("gfc-language",lang);applyLanguage();});applyLanguage();
