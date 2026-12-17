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
    "featured": true,
    "details": {
      "en": "Hydrating facial essence. A lightweight step after cleansing, ideal for a routine focused on hydration and a supple-looking complexion.",
      "es": "Esencia facial hidratante. Un paso ligero después de la limpieza, ideal para una rutina centrada en la hidratación y una piel de aspecto flexible.",
      "ro": "Esență facială hidratantă. Un pas lejer după curățare, ideal pentru o rutină axată pe hidratare și un aspect suplu al pielii."
    }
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
    "featured": true,
    "details": {
      "en": "Overnight lip care. Apply before bed as part of your evening routine to help keep lips feeling soft and comfortable.",
      "es": "Cuidado labial nocturno. Aplícala antes de dormir para ayudar a mantener los labios suaves y confortables.",
      "ro": "Îngrijire nocturnă pentru buze. Aplică înainte de culcare pentru a ajuta la menținerea buzelor moi și confortabile."
    }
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
    "featured": true,
    "details": {
      "en": "Luminous makeup base. Wear alone or combine with foundation for a luminous finish; choose the shade that suits your complexion.",
      "es": "Base de maquillaje luminosa. Úsalo solo o con base para un acabado luminoso; elige el tono adecuado.",
      "ro": "Bază de machiaj luminoasă. Folosește-l singur sau cu fond de ten pentru un finisaj luminos; alege nuanța potrivită."
    }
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
    "featured": true,
    "details": {
      "en": "Makeup find for your routine. Explore the retailer listing for the exact formula, shade and application instructions before choosing.",
      "es": "Maquillaje para tu rutina. Consulta la ficha para conocer la fórmula, el tono y las instrucciones exactas.",
      "ro": "Machiaj pentru rutina ta. Consultă pagina comerciantului pentru formula, nuanța și instrucțiunile exacte."
    }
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
    "featured": true,
    "details": {
      "en": "Gentle facial cleansing. A practical first step for removing everyday impurities without adding complexity to your skincare routine.",
      "es": "Limpieza facial suave. Un primer paso práctico para retirar las impurezas diarias sin complicar tu rutina facial.",
      "ro": "Curățare facială delicată. Un prim pas practic pentru îndepărtarea impurităților zilnice, fără a complica rutina facială."
    }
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
    "featured": true,
    "details": {
      "en": "Facial skincare device. Designed for at-home facial care; check the exact model, modes and safety instructions before use.",
      "es": "Dispositivo de cuidado facial. Diseñado para el cuidado facial en casa; comprueba el modelo, los modos y las instrucciones de seguridad.",
      "ro": "Dispozitiv de îngrijire facială. Conceput pentru îngrijire facială acasă; verifică modelul, modurile și instrucțiunile de siguranță."
    }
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
    "featured": true,
    "details": {
      "en": "Daily facial sunscreen. Use as the final morning skincare step and reapply according to the label, especially during outdoor activities.",
      "es": "Protector solar facial diario. Úsalo al final de la rutina de mañana y reaplica según la etiqueta, especialmente al aire libre.",
      "ro": "Protecție solară facială zilnică. Folosește-l la finalul rutinei de dimineață și reaplică potrivit etichetei, mai ales în aer liber."
    }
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
    "featured": true,
    "details": {
      "en": "Rose-scented body scrub. A fragrant addition to a shower routine, suited to occasional body exfoliation and a pampering evening.",
      "es": "Exfoliante corporal con aroma a rosa. Un complemento aromático para la ducha, ideal para la exfoliación corporal ocasional.",
      "ro": "Exfoliant corporal cu parfum de trandafir. Un răsfăț parfumat pentru duș, potrivit exfolierii corporale ocazionale."
    }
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
    "featured": true,
    "details": {
      "en": "Curls without heated styling tools. Wrap hair around the curling accessory to create waves without a hot curling iron; results depend on hair type.",
      "es": "Rizos sin herramientas de calor. Enrolla el cabello alrededor del accesorio para crear ondas sin tenacillas calientes; el resultado depende del cabello.",
      "ro": "Bucle fără aparate cu căldură. Înfășoară părul în jurul accesoriului pentru a crea bucle fără ondulator fierbinte; rezultatul depinde de tipul părului."
    }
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
    "featured": true,
    "details": {
      "en": "Makeup application tools. A versatile collection for blending complexion products and creating everyday makeup looks.",
      "es": "Accesorios para aplicar maquillaje. Una colección versátil para difuminar productos de rostro y crear maquillajes diarios.",
      "ro": "Accesorii pentru aplicarea machiajului. O colecție versatilă pentru estomparea produselor de ten și realizarea machiajului zilnic."
    }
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
    "featured": true,
    "details": {
      "en": "Compact drawer organisation. Make better use of kitchen drawer space by keeping utensils grouped and easy to reach; measure your drawer first.",
      "es": "Organización compacta de cajones. Aprovecha el espacio del cajón agrupando los utensilios; mide el cajón antes de comprar.",
      "ro": "Organizare compactă a sertarelor. Valorifică spațiul sertarului grupând ustensilele; măsoară sertarul înainte de cumpărare."
    }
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
    "featured": true,
    "details": {
      "en": "Motion-activated lighting. Useful in hallways or beside the bed when you need gentle light without reaching for a switch.",
      "es": "Luz con sensor de movimiento. Útil en pasillos o junto a la cama cuando necesitas luz sin buscar el interruptor.",
      "ro": "Lumină cu senzor de mișcare. Utilă pe hol sau lângă pat când ai nevoie de lumină fără să cauți întrerupătorul."
    }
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
    "featured": true,
    "details": {
      "en": "Milk foam for coffee at home. Create a café-inspired routine with milk foam for homemade cappuccinos and lattes.",
      "es": "Espuma de leche para café en casa. Crea una rutina de cafetería con espuma de leche para capuchinos y lattes caseros.",
      "ro": "Spumă de lapte pentru cafeaua de acasă. Creează o rutină de cafenea cu spumă de lapte pentru cappuccino și latte acasă."
    }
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
    "featured": true,
    "details": {
      "en": "Freshly scented candle. A clean-laundry-inspired fragrance for a cosy living room or a quiet evening; follow candle safety instructions.",
      "es": "Vela de aroma fresco. Una fragancia inspirada en ropa limpia para una tarde tranquila; sigue las instrucciones de seguridad.",
      "ro": "Lumânare cu parfum proaspăt. Un parfum inspirat de rufele curate, pentru seri liniștite; respectă instrucțiunile de siguranță."
    }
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
    "featured": true,
    "details": {
      "en": "Pantry organisation set. Keep dry ingredients grouped and visible for easier meal planning and a tidier pantry.",
      "es": "Set para organizar la despensa. Mantén los ingredientes secos agrupados y visibles para organizar mejor la despensa.",
      "ro": "Set pentru organizarea cămării. Păstrează ingredientele uscate grupate și vizibile pentru o cămară mai ordonată."
    }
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
    "featured": true,
    "details": {
      "en": "Remove lint from fabrics. Refresh the appearance of suitable knitwear and textiles by removing surface pilling.",
      "es": "Elimina bolitas de los tejidos. Renueva el aspecto de prendas de punto y tejidos adecuados eliminando las bolitas superficiales.",
      "ro": "Îndepărtează scamele de pe textile. Împrospătează aspectul tricotajelor și textilelor potrivite prin eliminarea scamelor superficiale."
    }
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
    "featured": true,
    "details": {
      "en": "Decorative wall planters. Add a decorative touch to a small wall with plants or lightweight decorative arrangements.",
      "es": "Maceteros decorativos de pared. Añade un detalle decorativo a una pared pequeña con plantas o arreglos ligeros.",
      "ro": "Ghivece decorative de perete. Adaugă un accent decorativ unui perete mic cu plante sau aranjamente ușoare."
    }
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
    "featured": true,
    "details": {
      "en": "Handheld garment steamer. Useful for smoothing creases before work or travel without setting up a full ironing board.",
      "es": "Vaporizador de ropa portátil. Útil para alisar arrugas antes del trabajo o un viaje sin montar una tabla de planchar.",
      "ro": "Aparat portabil de călcat cu abur. Util pentru netezirea cutelor înainte de muncă sau călătorii, fără masa de călcat."
    }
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
    "featured": true,
    "details": {
      "en": "Humidifier for indoor spaces. An option for adding moisture to dry indoor air; clean and maintain it according to the manual.",
      "es": "Humidificador para interiores. Una opción para aportar humedad al aire seco; límpialo según el manual.",
      "ro": "Umidificator pentru interior. O opțiune pentru umidificarea aerului uscat; curăță și întreține aparatul conform manualului."
    }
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
    "featured": true,
    "details": {
      "en": "Reusable drink tumbler. Keep a drink within reach at your desk or on the go; check the selected capacity and lid design.",
      "es": "Vaso reutilizable para bebidas. Ten tu bebida a mano en el escritorio o fuera de casa; comprueba capacidad y tapa.",
      "ro": "Pahar reutilizabil pentru băuturi. Ține băutura la îndemână la birou sau în deplasare; verifică volumul și capacul."
    }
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
    "featured": true,
    "details": {
      "en": "Statement handbag. A sculptural accessory that adds interest to simple outfits, from casual denim to evening looks.",
      "es": "Bolso con personalidad. Un accesorio escultórico que aporta personalidad a conjuntos sencillos, del vaquero al look de noche.",
      "ro": "Geantă cu personalitate. Un accesoriu sculptural care completează ținutele simple, de la blugi la ținute de seară."
    }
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
    "featured": true,
    "details": {
      "en": "Retro digital watch. A vintage-inspired finishing touch for everyday outfits with a compact digital display.",
      "es": "Reloj digital retro. Un toque de inspiración vintage para el día a día con pantalla digital compacta.",
      "ro": "Ceas digital retro. Un accent vintage pentru ținutele zilnice, cu afișaj digital compact."
    }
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
    "featured": true,
    "details": {
      "en": "Gold-tone statement earrings. Bold hoops that can dress up a simple shirt or complement an evening outfit; check the material listing.",
      "es": "Pendientes llamativos de tono dorado. Aros llamativos para elevar una camisa sencilla o un look de noche; comprueba el material.",
      "ro": "Cercei statement în nuanță aurie. Cercei rotunzi îndrăzneți pentru o cămașă simplă sau o ținută de seară; verifică materialul."
    }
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
    "featured": true,
    "details": {
      "en": "Everyday sunglasses. A versatile frame for sunny days; check lens colour, fit and protection details on the listing.",
      "es": "Gafas de sol para diario. Una montura versátil para días soleados; comprueba color, ajuste y protección de las lentes.",
      "ro": "Ochelari de soare pentru fiecare zi. O ramă versatilă pentru zile însorite; verifică nuanța, potrivirea și protecția lentilelor."
    }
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
    "featured": true,
    "details": {
      "en": "Compact everyday wallet. Keep everyday cards and essentials together without carrying an oversized wallet.",
      "es": "Cartera compacta para diario. Organiza tarjetas y básicos sin llevar una cartera voluminosa.",
      "ro": "Portofel compact pentru zi cu zi. Organizează cardurile și lucrurile esențiale fără un portofel voluminos."
    }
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
    "featured": true,
    "details": {
      "en": "Silk hair accessory. A soft finishing touch for ponytails and casual updos, suited to everyday styling.",
      "es": "Coletero de seda. Un detalle suave para coletas y recogidos informales, ideal para el día a día.",
      "ro": "Elastic de păr din mătase. Un accesoriu delicat pentru cozi și cocuri lejere, potrivit zilnic."
    }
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
    "featured": true,
    "details": {
      "en": "Jewellery storage for travel. Keep rings, earrings and other small accessories organised while packing for a trip.",
      "es": "Joyero para viajes. Organiza anillos, pendientes y otros accesorios pequeños al preparar un viaje.",
      "ro": "Cutie de bijuterii pentru călătorii. Organizează inelele, cerceii și accesoriile mici când pregătești bagajul."
    }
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
    "featured": true,
    "details": {
      "en": "Everyday outfit accessory. A simple finishing touch for jeans or trousers; consult the sizing guide before ordering.",
      "es": "Accesorio para conjuntos diarios. Un toque final sencillo para vaqueros o pantalones; consulta la guía de tallas.",
      "ro": "Accesoriu pentru ținute zilnice. Un accent simplu pentru blugi sau pantaloni; consultă ghidul de mărimi."
    }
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
    "featured": true,
    "details": {
      "en": "Foldable shopping bag. Keep it folded in your everyday bag for spontaneous errands and shopping trips.",
      "es": "Bolsa de compra plegable. Llévala plegada en tu bolso para recados y compras imprevistas.",
      "ro": "Geantă de cumpărături pliabilă. Păstreaz-o pliată în geantă pentru cumpărături neprevăzute."
    }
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
    "featured": true,
    "details": {
      "en": "Compact card holder. A streamlined way to carry essential cards when you prefer a smaller everyday bag.",
      "es": "Tarjetero compacto. Una forma compacta de llevar las tarjetas esenciales en un bolso pequeño.",
      "ro": "Suport compact pentru carduri. O modalitate compactă de a transporta cardurile esențiale într-o geantă mică."
    }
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
    "featured": true,
    "details": {
      "en": "Portable charging accessory. A useful backup for commuting and travel; check charging compatibility with your phone.",
      "es": "Accesorio de carga portátil. Una reserva útil para desplazamientos y viajes; comprueba la compatibilidad con tu móvil.",
      "ro": "Accesoriu portabil de încărcare. O rezervă utilă pentru navetă și călătorii; verifică compatibilitatea cu telefonul."
    }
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
    "featured": true,
    "details": {
      "en": "Compact wireless mouse. A minimalist desk accessory for working in cafés, at home or on the move.",
      "es": "Ratón inalámbrico compacto. Un accesorio minimalista para trabajar en cafeterías, en casa o fuera.",
      "ro": "Mouse wireless compact. Un accesoriu minimalist pentru lucrul în cafenele, acasă sau în deplasare."
    }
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
    "featured": true,
    "details": {
      "en": "Foldable desk phone stand. Prop up your phone for recipes, video viewing or a more organised desk setup.",
      "es": "Soporte plegable para móvil. Coloca el móvil para consultar recetas, ver vídeos u organizar el escritorio.",
      "ro": "Suport pliabil pentru telefon. Așază telefonul pentru rețete, videoclipuri sau un birou mai organizat."
    }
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
    "featured": true,
    "details": {
      "en": "Portable speaker. Bring music to a small gathering or a relaxed afternoon; check battery and water-resistance details.",
      "es": "Altavoz portátil. Lleva música a una reunión pequeña o una tarde tranquila; comprueba autonomía y resistencia al agua.",
      "ro": "Boxă portabilă. Ia muzica la o întâlnire cu prietenii sau într-o după-amiază relaxantă; verifică autonomia și rezistența la apă."
    }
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
    "featured": true,
    "details": {
      "en": "Wireless earbuds. A compact option for listening to music and podcasts during everyday commutes.",
      "es": "Auriculares inalámbricos. Una opción compacta para escuchar música y pódcast durante los desplazamientos.",
      "ro": "Căști wireless. O opțiune compactă pentru muzică și podcasturi în deplasările zilnice."
    }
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
    "featured": true,
    "details": {
      "en": "Print photos from your phone. Turn digital memories into small physical prints; compatible Instax Mini film is required.",
      "es": "Imprime fotos desde tu móvil. Convierte recuerdos digitales en pequeñas fotos físicas; necesita película Instax Mini compatible.",
      "ro": "Imprimă fotografii de pe telefon. Transformă amintirile digitale în fotografii fizice mici; necesită film Instax Mini compatibil."
    }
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
    "featured": true,
    "details": {
      "en": "Compact wireless keyboard. A space-saving typing accessory for a flexible desk setup; check layout and device compatibility.",
      "es": "Teclado inalámbrico compacto. Un teclado que ahorra espacio; comprueba la distribución y la compatibilidad.",
      "ro": "Tastatură wireless compactă. O tastatură care economisește spațiu; verifică dispunerea tastelor și compatibilitatea."
    }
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
    "featured": true,
    "details": {
      "en": "Item tracking accessory for compatible devices. Attach it to keys or a bag to help locate belongings using a compatible Samsung Galaxy device.",
      "es": "Localizador para dispositivos compatibles. Colócalo en llaves o bolsos para localizar objetos con un Samsung Galaxy compatible.",
      "ro": "Accesoriu de localizare pentru dispozitive compatibile. Atașează-l la chei sau geantă pentru localizarea obiectelor cu un Samsung Galaxy compatibil."
    }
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
    "featured": true,
    "details": {
      "en": "Reusable writing tablet. A reusable surface for quick notes, lists and sketches without using paper each time.",
      "es": "Tableta de escritura reutilizable. Una superficie reutilizable para notas, listas y dibujos sin gastar papel cada vez.",
      "ro": "Tabletă reutilizabilă pentru notițe. O suprafață reutilizabilă pentru notițe, liste și schițe fără consum repetat de hârtie."
    }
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
    "featured": true,
    "details": {
      "en": "Connect USB accessories. Expand your desk connectivity for peripherals; check connector type and supported functions.",
      "es": "Conecta accesorios USB. Amplía la conectividad del escritorio; comprueba el conector y las funciones compatibles.",
      "ro": "Conectează accesorii USB. Extinde conectivitatea biroului pentru periferice; verifică tipul conectorului și funcțiile acceptate."
    }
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
    "featured": true,
    "details": {
      "en": "Buildable decorative orchid. A creative building activity that becomes a decorative piece for a shelf or desk.",
      "es": "Orquídea decorativa para montar. Una actividad creativa de montaje que se convierte en decoración para una estantería.",
      "ro": "Orhidee decorativă de construit. O activitate creativă de construcție care devine decor pentru raft sau birou."
    }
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
    "featured": true,
    "details": {
      "en": "Men’s grooming gift set. A thoughtful option for someone who enjoys a grooming routine; check the exact contents of the set.",
      "es": "Set de cuidado masculino. Una opción para quien disfruta de su rutina de cuidado; comprueba el contenido exacto.",
      "ro": "Set cadou de îngrijire pentru bărbați. O opțiune pentru cineva care apreciază rutina de îngrijire; verifică conținutul exact."
    }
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
    "featured": true,
    "details": {
      "en": "Instant camera; film required. Capture birthdays, trips and spontaneous moments as physical photographs; add compatible Mini film.",
      "es": "Cámara instantánea; necesita película. Captura cumpleaños, viajes y momentos espontáneos en fotos físicas; añade película Mini compatible.",
      "ro": "Aparat foto instant; necesită film. Surprinde aniversări, călătorii și momente spontane în fotografii fizice; adaugă film Mini compatibil."
    }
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
    "featured": true,
    "details": {
      "en": "40 photos for Instax Mini cameras and printers. A practical companion to the Mini 12 camera and Mini Link 3 printer, with 40 exposures in the selected pack.",
      "es": "40 fotos para cámaras e impresoras Instax Mini. Un complemento para la cámara Mini 12 y la impresora Mini Link 3, con 40 exposiciones.",
      "ro": "40 de fotografii pentru aparate și imprimante Instax Mini. Un accesoriu pentru aparatul Mini 12 și imprimanta Mini Link 3, cu 40 de fotografii în pachet."
    }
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
    "featured": true,
    "details": {
      "en": "Buildable Formula 1 car. A creative gift for motorsport enthusiasts who enjoy assembling and displaying model cars.",
      "es": "Coche de Fórmula 1 para montar. Un regalo creativo para aficionados al motor que disfrutan montando y exponiendo coches en miniatura.",
      "ro": "Mașină de Formula 1 de construit. Un cadou creativ pentru pasionații de motorsport care apreciază asamblarea și expunerea machetelor."
    }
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
    "featured": true,
    "details": {
      "en": "Accessories for making cocktails at home. Create a home bar corner for entertaining guests and experimenting with mixed drinks; check included tools.",
      "es": "Accesorios para preparar cócteles en casa. Crea un rincón de bar para recibir invitados y preparar bebidas; comprueba los utensilios incluidos.",
      "ro": "Accesorii pentru cocktailuri acasă. Creează un colț de bar pentru invitați și băuturi mixte; verifică accesoriile incluse."
    }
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
    "featured": true,
    "details": {
      "en": "Notebook for ideas and planning. A versatile place for journaling, daily priorities and creative projects; check the paper ruling.",
      "es": "Cuaderno para ideas y planificación. Un espacio versátil para escribir, planificar y crear; comprueba el tipo de pautado.",
      "ro": "Caiet pentru idei și planificare. Un spațiu versatil pentru journaling, priorități zilnice și proiecte creative; verifică tipul paginilor."
    }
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
    "featured": true,
    "details": {
      "en": "Lamp for warming scented candles. Enjoy the fragrance of a suitable candle without lighting its wick; follow the lamp and candle instructions.",
      "es": "Lámpara para calentar velas aromáticas. Disfruta del aroma de una vela adecuada sin encender la mecha; sigue las instrucciones de ambos productos.",
      "ro": "Lampă pentru încălzirea lumânărilor parfumate. Bucură-te de parfumul unei lumânări potrivite fără a aprinde fitilul; respectă instrucțiunile ambelor produse."
    }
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
    "featured": true,
    "details": {
      "en": "Elegant writing gift set. A classic desk gift for someone who enjoys handwritten notes, planning or stationery.",
      "es": "Set de escritura elegante. Un regalo clásico de escritorio para quien disfruta de escribir a mano y planificar.",
      "ro": "Set elegant de scris. Un cadou clasic de birou pentru cineva care apreciază notițele scrise de mână și planificarea."
    }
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
    "featured": true,
    "details": {
      "en": "Journal for favourite recipes. Collect family favourites, new discoveries and cooking notes in one dedicated keepsake.",
      "es": "Cuaderno para recetas favoritas. Reúne recetas familiares, nuevos descubrimientos y notas de cocina en un solo recuerdo.",
      "ro": "Jurnal pentru rețetele preferate. Adună rețetele familiei, descoperirile noi și notițele culinare într-un singur jurnal."
    }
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
const dictionary={"GOOD FINDS, BETTER EVERYDAY LIVING": ["BUENOS HALLAZGOS, MEJOR VIDA DIARIA", "DESCOPERIRI BUNE, ZILE MAI FRUMOASE"], "CURATED WITH CARE": ["SELECCIONADO CON CUIDADO", "ALES CU GRIJĂ"], "DISCOVER": ["DESCUBRIR", "DESCOPERĂ"], "CATEGORIES": ["CATEGORÍAS", "CATEGORII"], "THE EDIT": ["LA SELECCIÓN", "SELECȚIA"], "OUR STORY": ["NUESTRA HISTORIA", "POVESTEA NOASTRĂ"], "THE EVERYDAY DISCOVERY CLUB": ["EL CLUB DE LOS DESCUBRIMIENTOS", "CLUBUL DESCOPERIRILOR ZILNICE"], "Good things.": ["Buenas cosas.", "Lucruri frumoase."], "Better finds.": ["Mejores hallazgos.", "Descoperiri inspirate."], "Little luxuries, smart buys and lovely things that make everyday life feel a little more special.": ["Pequeños lujos, compras inteligentes y detalles especiales para cada día.", "Mici luxuri, cumpărături inteligente și detalii speciale pentru fiecare zi."], "EXPLORE THE FINDS": ["EXPLORA LOS HALLAZGOS", "EXPLOREAZĂ PRODUSELE"], "Thoughtful finds for real life.": ["Hallazgos pensados para la vida real.", "Descoperiri alese pentru viața reală."], "A LITTLE": ["UN POCO", "PUȚIN"], "OF THE": ["DE LA", "DIN"], "GOOD LIFE": ["BUENA VIDA", "VIAȚA FRUMOASĂ"], "THE GOOD EDIT — VOL. 01": ["LA SELECCIÓN — VOL. 01", "SELECȚIA — VOL. 01"], "BEAUTY FINDS": ["BELLEZA", "FRUMUSEȚE"], "HOME & LIVING": ["HOGAR", "CASĂ ȘI LIFESTYLE"], "STYLE": ["ESTILO", "STIL"], "TECH & GADGETS": ["TECNOLOGÍA", "TEHNOLOGIE"], "GIFT GUIDES": ["GUÍAS DE REGALOS", "IDEI DE CADOURI"], "A GOOD PLACE TO START": ["UN BUEN COMIENZO", "UN ÎNCEPUT BUN"], "Find your kind of good.": ["Encuentra lo que te gusta.", "Descoperă ce ți se potrivește."], "From everyday essentials to little treats, explore what you love.": ["Desde básicos hasta pequeños caprichos, explora lo que te gusta.", "De la lucruri esențiale la mici răsfățuri, explorează ce îți place."], "01 / BEAUTY": ["01 / BELLEZA", "01 / FRUMUSEȚE"], "A little glow.": ["Un poco de brillo.", "Un strop de strălucire."], "02 / HOME": ["02 / HOGAR", "02 / CASĂ"], "Make room for good.": ["Haz espacio para lo bueno.", "Fă loc lucrurilor frumoase."], "03 / STYLE": ["03 / ESTILO", "03 / STIL"], "The finishing touch.": ["El toque final.", "Atingerea finală."], "04 / TECH": ["04 / TECNOLOGÍA", "04 / TEHNOLOGIE"], "Clever little things.": ["Pequeñas cosas inteligentes.", "Mici lucruri ingenioase."], "05 / GIFTS": ["05 / REGALOS", "05 / CADOURI"], "Good to give.": ["El placer de regalar.", "Bucuria de a dărui."], "CURATED FOR YOU": ["SELECCIONADO PARA TI", "ALES PENTRU TINE"], "The latest good finds.": ["Los últimos hallazgos.", "Cele mai noi descoperiri."], "Considered picks, useful details and a little inspiration for your next find.": ["Selecciones cuidadas, detalles útiles e inspiración para tu próxima compra.", "Alegeri atent făcute, detalii utile și inspirație pentru următoarea cumpărătură."], "All categories": ["Todas las categorías", "Toate categoriile"], "Beauty": ["Belleza", "Frumusețe"], "Home": ["Hogar", "Casă"], "Style": ["Estilo", "Stil"], "Tech": ["Tecnología", "Tehnologie"], "Gifts": ["Regalos", "Cadouri"], "Any price": ["Cualquier precio", "Orice preț"], "Under €20": ["Menos de 20 €", "Sub 20 €"], "€20–€50": ["20–50 €", "20–50 €"], "Over €50": ["Más de 50 €", "Peste 50 €"], "Featured": ["Destacados", "Recomandate"], "Price: low to high": ["Precio: de menor a mayor", "Preț crescător"], "Price: high to low": ["Precio: de mayor a menor", "Preț descrescător"], "6 FINDS": ["6 HALLAZGOS", "6 DESCOPERIRI"], "CLEAR FILTERS ↗": ["BORRAR FILTROS ↗", "ȘTERGE FILTRELE ↗"], "No finds just yet.": ["Aún no hay resultados.", "Niciun rezultat momentan."], "Try another search or clear your filters.": ["Prueba otra búsqueda o borra los filtros.", "Încearcă altă căutare sau șterge filtrele."], "A preview of our product collection. Prices and availability are illustrative until verified against the retailer.": ["Vista previa de la colección. Los precios y la disponibilidad son ilustrativos hasta su verificación.", "Previzualizarea colecției. Prețurile și disponibilitatea sunt demonstrative până la verificare."], "THE GOOD EDIT / 001": ["LA SELECCIÓN / 001", "SELECȚIA / 001"], "Small upgrades.": ["Pequeñas mejoras.", "Mici îmbunătățiri."], "Lovely everyday.": ["Un día a día bonito.", "Zile mai frumoase."], "We believe the best finds aren't always the most expensive. They're the pieces that make your routine easier, your space warmer or your day brighter.": ["Los mejores hallazgos no siempre son los más caros. Son los que facilitan tu rutina, hacen tu hogar más acogedor o alegran tu día.", "Cele mai bune descoperiri nu sunt mereu cele mai scumpe. Sunt cele care îți simplifică rutina, îți fac casa mai primitoare sau îți luminează ziua."], "SHOP THE DISCOVERIES": ["EXPLORA LOS PRODUCTOS", "EXPLOREAZĂ PRODUSELE"], "A CLUB FOR THE CURIOUS": ["UN CLUB PARA CURIOSOS", "UN CLUB PENTRU CURIOȘI"], "Less scrolling.": ["Menos tiempo buscando.", "Mai puțin timp căutând."], "Better discovering.": ["Mejores descubrimientos.", "Mai multe descoperiri bune."], "GOOD FINDS CLUB is an independent discovery space for thoughtful shopping. We bring together useful products, everyday favourites and little luxuries — with honest notes to help you decide what is worth a closer look.": ["GOOD FINDS CLUB es un espacio independiente para comprar con criterio. Reunimos productos útiles, favoritos cotidianos y pequeños lujos con notas honestas para ayudarte a elegir.", "GOOD FINDS CLUB este un spațiu independent pentru cumpărături inspirate. Reunim produse utile, favorite zilnice și mici luxuri, cu informații sincere pentru a te ajuta să alegi."], "USEFUL OVER HYPE": ["UTILIDAD ANTES QUE MODAS", "UTILITATE ÎNAINTEA TRENDELOR"], "STYLE MEETS VALUE": ["ESTILO Y VALOR", "STIL ȘI VALOARE"], "A NOTE FROM THE CLUB": ["UNA NOTA DEL CLUB", "UN MESAJ DE LA CLUB"], "Good finds, in your inbox.": ["Hallazgos en tu bandeja de entrada.", "Descoperiri în inboxul tău."], "Our newsletter sign-up is coming soon. For now, come say hello on social.": ["La suscripción al boletín estará disponible pronto.", "Abonarea la newsletter va fi disponibilă în curând."], "SAY HELLO": ["SALUDA", "SALUTĂ-NE"], "Good things. Better finds.": ["Buenas cosas. Mejores hallazgos.", "Lucruri frumoase. Descoperiri inspirate."], "BACK TO TOP ↑": ["VOLVER ARRIBA ↑", "ÎNAPOI SUS ↑"], "©": ["©", "©"], "GOOD FINDS CLUB": ["GOOD FINDS CLUB", "GOOD FINDS CLUB"], "AFFILIATE DISCLOSURE": ["AVISO DE AFILIACIÓN", "INFORMARE AFILIERE"], "PRIVACY": ["PRIVACIDAD", "CONFIDENȚIALITATE"], "CONTACT": ["CONTACTO", "CONTACT"], "INDEPENDENTLY CURATED ✳": ["SELECCIÓN INDEPENDIENTE ✳", "SELECȚIE INDEPENDENTĂ ✳"], "Affiliate disclosure:": ["Aviso de afiliación:", "Informare afiliere:"], "As an Amazon Associate I earn from qualifying purchases. Prices and availability may change.": ["Como afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables. Los precios y la disponibilidad pueden cambiar.", "În calitate de afiliat Amazon, câștig din achizițiile eligibile. Prețurile și disponibilitatea se pot schimba."], "Privacy:": ["Privacidad:", "Confidențialitate:"], "This starter website does not currently collect personal information, run analytics or use a newsletter form. Add an appropriate privacy and cookie notice before enabling forms, analytics or advertising technologies.": ["Guarda tus preferencias y favoritos en el navegador. El aviso de privacidad completo está pendiente.", "Salvează preferințele și favoritele în browser. Informarea completă de confidențialitate este în pregătire."], "Affiliate link: we may earn a commission at no extra cost to you.": ["Enlace de afiliación: podemos recibir una comisión sin coste adicional para ti.", "Link de afiliere: putem primi un comision fără cost suplimentar pentru tine."], "VIEW PRODUCT": ["VER PRODUCTO", "VEZI PRODUSUL"]};
const tr=(en,es,ro)=>lang==="es"?es:lang==="ro"?ro:en;
const tx=k=>lang==="en"?k:(dictionary[k]?.[lang==="es"?0:1]||k);
const money = n => new Intl.NumberFormat(({en:"en-GB",es:"es-ES",ro:"ro-RO"}[lang]),{style:"currency",currency:"EUR"}).format(n);
const pname=p=>p.name;
const pdesc=p=>p.descriptions[lang] || p.description;
const checkPrice=()=>tr("Check price on Amazon","Consultar precio en Amazon","Vezi prețul pe Amazon");
const placeholder=p=>`<div style="height:100%;min-height:160px;display:grid;place-items:center;background:#eee9e1;color:#514b43;padding:24px;text-align:center;">${pname(p)}</div>`;
price.disabled=true; price.hidden=true;
sort.disabled=true; sort.hidden=true;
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
    <div class="product-bottom"><button class="view-link" data-open="${p.id}">${tr("DISCOVER","DESCUBRIR","DESCOPERĂ")} ↗</button></div>
   </div>
  </article>`).join("");
 document.getElementById("resultCount").textContent=`${list.length} ${savedOnly?tr("SAVED","GUARDADOS","SALVATE"):tr("FINDS","HALLAZGOS","DESCOPERIRI")}`;
 document.getElementById("emptyState").hidden=list.length!==0;
 document.getElementById("favoriteCount").textContent=favorites.size;
}
function showProduct(id){
 const p=products.find(x=>x.id===Number(id)); if(!p)return;
 
 document.getElementById("dialogCategory").textContent=tx(p.category)+" / GOOD FIND Nº "+String(p.id).padStart(2,"0");
 document.getElementById("dialogTitle").textContent=pname(p);
 document.getElementById("dialogDescription").textContent=p.details[lang];
 
 // Placeholder destination: replace with your own approved affiliate URL.
 document.getElementById("dialogLink").href=p.affiliateUrl || "#";
 document.getElementById("dialogLink").onclick=e=>{if(!p.affiliateUrl){e.preventDefault();alert(tr("Link unavailable.","Enlace no disponible.","Link indisponibil."));}};
 const link=document.getElementById("dialogLink"); link.target="_blank"; link.rel="sponsored nofollow noopener noreferrer"; link.textContent=checkPrice();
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
Object.assign(dictionary,{"JOURNAL": ["REVISTA", "JURNAL"], "Good reads. Better choices.": ["Buenas lecturas. Mejores decisiones.", "Lecturi bune. Alegeri inspirate."], "Practical guides for thoughtful shopping.": ["Guías prácticas para comprar con criterio.", "Ghiduri practice pentru cumpărături inspirate."], "Affiliate links: we may earn a commission from qualifying purchases.": ["Enlaces de afiliación: podemos recibir una comisión por compras que cumplan los requisitos.", "Linkuri afiliate: putem primi un comision pentru cumpărăturile eligibile."], "The Everyday Glow Edit": ["Una rutina para el día a día", "Rutina zilnică pentru luminozitate"], "Start with the essentials. A gentle cleanser, moisturiser and broad-spectrum sunscreen make a practical foundation for a morning routine. CeraVe Hydrating Cleanser is an option to explore if you prefer a gentle cleansing step. Apply sunscreen generously as directed on its label and reapply when needed.": ["Empieza por lo esencial: limpiador suave, hidratante y protector solar de amplio espectro. CeraVe Hydrating Cleanser es una opción de limpieza suave. Aplica el protector según las instrucciones y reaplica cuando sea necesario.", "Începe cu esențialul: un produs de curățare delicat, cremă hidratantă și protecție solară cu spectru larg. CeraVe Hydrating Cleanser este o opțiune pentru curățare. Aplică protecția solară conform etichetei și reaplică atunci când este necesar."], "Add one product at a time. COSRX Snail 96 Essence is an optional hydration step before moisturiser, not a replacement for it. Patch-test new products and avoid ingredients you know you react to. Beauty of Joseon Relief Sun is another sunscreen option to compare.": ["Introduce un producto cada vez. La esencia COSRX Snail 96 es un paso hidratante opcional antes de la crema, no un sustituto. Prueba los productos nuevos en una zona pequeña y evita ingredientes que te causen reacciones. Compara también Beauty of Joseon Relief Sun.", "Introdu câte un produs nou. Esența COSRX Snail 96 este un pas opțional de hidratare înaintea cremei, nu un înlocuitor. Testează produsele noi pe o zonă mică și evită ingredientele la care reacționezi. Compară și Beauty of Joseon Relief Sun."], "Before buying, check the ingredient list, size and suitability for your skin. A routine you can maintain is more useful than a shelf full of products.": ["Antes de comprar, revisa los ingredientes, el tamaño y la compatibilidad con tu piel. Una rutina constante vale más que una estantería llena.", "Înainte să cumperi, verifică ingredientele, cantitatea și compatibilitatea cu pielea ta. O rutină constantă este mai utilă decât un raft plin."], "Small Home Upgrades That Make a Big Difference": ["Pequeños cambios para mejorar tu hogar", "Mici schimbări care îți transformă casa"], "Start with the drawer you open most often. Measure its internal dimensions before choosing an organiser such as Joseph Joseph DrawerStore. Keep frequently used utensils within reach and donate duplicates you no longer need.": ["Empieza por el cajón que más utilizas. Mide su interior antes de elegir un organizador como Joseph Joseph DrawerStore. Deja los utensilios habituales a mano y dona los duplicados.", "Începe cu sertarul pe care îl deschizi cel mai des. Măsoară interiorul înainte să alegi un organizator precum Joseph Joseph DrawerStore. Păstrează ustensilele folosite frecvent la îndemână și donează dublurile."], "For the pantry, GoMaihe storage containers can help group dry ingredients. Check capacity and food-contact instructions before buying. Label contents and dates rather than decanting everything at once.": ["En la despensa, los recipientes GoMaihe pueden ayudarte a agrupar alimentos secos. Comprueba capacidad e instrucciones de contacto alimentario. Etiqueta el contenido y las fechas.", "În cămară, recipientele GoMaihe pot ajuta la gruparea alimentelor uscate. Verifică volumul și instrucțiunile pentru contact alimentar. Etichetează conținutul și datele."], "Maintain what you already own: a Philips fabric shaver may help refresh suitable pilled textiles; follow the fabric and device instructions. A motion-activated Xiaomi night light is worth considering for dark corridors. Check mounting and power requirements. Prioritise the upgrade that solves a daily annoyance.": ["Cuida lo que ya tienes: un quitapelusas Philips puede renovar tejidos adecuados siguiendo las instrucciones. Una luz Xiaomi con sensor puede resultar útil en pasillos oscuros. Comprueba la instalación y alimentación. Prioriza el cambio que resuelva una molestia diaria.", "Îngrijește lucrurile pe care le ai deja: un aparat Philips de îndepărtat scame poate reîmprospăta textilele compatibile, conform instrucțiunilor. O lumină Xiaomi cu senzor poate fi utilă pe holurile întunecate. Verifică montajul și alimentarea. Alege schimbarea care rezolvă o problemă zilnică."], "Thoughtful Gifts People Will Actually Use": ["Regalos que realmente se aprovechan", "Cadouri pe care oamenii chiar le folosesc"], "Think about the recipient’s habits before setting a budget. For someone who enjoys quiet creative activities, the LEGO Mini Orchid combines a building activity with a decorative object. Check the recommended age and whether they enjoy assembling sets.": ["Piensa en los hábitos de la persona antes de fijar un presupuesto. Para quien disfruta de actividades creativas tranquilas, LEGO Mini Orchid combina montaje y decoración. Comprueba la edad recomendada y sus gustos.", "Gândește-te la obiceiurile persoanei înainte să stabilești bugetul. Pentru cineva care iubește activitățile creative liniștite, LEGO Mini Orchid combină construcția cu decorul. Verifică vârsta recomandată și preferințele persoanei."], "For someone who loves capturing memories, the Instax Mini 12 offers instant photography. Remember to budget for compatible Instax Mini film: the 40-sheet pack is a practical companion. Consider the ongoing cost per photo before choosing.": ["Para quien disfruta capturando recuerdos, Instax Mini 12 permite hacer fotografías instantáneas. Reserva presupuesto para película Instax Mini compatible: el paquete de 40 hojas es un complemento práctico. Ten en cuenta el coste por foto.", "Pentru iubitorii de amintiri fotografice, Instax Mini 12 oferă fotografii instant. Include în buget filmul Instax Mini compatibil: pachetul de 40 de fotografii este un accesoriu practic. Ia în calcul costul fiecărei fotografii."], "For a student, planner or stationery lover, pair a LEUCHTTURM1917 notebook with a Parker Jotter gift set. Check paper layout and pen type. A handwritten note can make even a modest gift personal. Choose one useful item rather than several things that may go unused.": ["Para estudiantes o amantes de la papelería, combina un cuaderno LEUCHTTURM1917 con un set Parker Jotter. Revisa el formato del papel y el tipo de bolígrafo. Una nota escrita a mano personaliza incluso un regalo sencillo. Elige algo útil antes que varios objetos innecesarios.", "Pentru studenți sau iubitorii de papetărie, combină un caiet LEUCHTTURM1917 cu un set Parker Jotter. Verifică liniatura și tipul instrumentului de scris. Un mesaj scris de mână personalizează chiar și un cadou modest. Alege un obiect util în locul mai multor lucruri inutile."]});
Object.assign(dictionary,{"A capsule wardrobe without starting over": ["Un armario cápsula sin empezar de cero", "O garderobă capsulă fără să o iei de la zero"], "Photograph five outfits you already wear. Identify the missing detail rather than buying a whole new look. A belt can change the proportions of a loose shirt, while a compact bag works best when it fits your actual daily essentials.": ["Fotografía cinco conjuntos que ya utilizas. Identifica el detalle que falta en vez de comprar un conjunto entero. Un cinturón cambia las proporciones de una camisa holgada; un bolso compacto debe admitir tus objetos diarios.", "Fotografiază cinci ținute pe care le porți deja. Identifică detaliul lipsă în loc să cumperi o ținută întreagă. O curea schimbă proporțiile unei cămăși largi, iar o geantă compactă trebuie să încapă lucrurile tale zilnice."], "Compare the Levi’s belt with your existing trousers and measure the waist where you wear it. For the JW PEI Gabbi, check the opening, strap and dimensions. Gold-tone PAVOI earrings can add contrast, but check materials if your ears are sensitive.": ["Compara el cinturón Levi’s con tus pantalones y mide la cintura donde lo llevarás. Para el JW PEI Gabbi, revisa apertura, asa y medidas. Los pendientes PAVOI dorados aportan contraste; comprueba los materiales si tienes sensibilidad.", "Compară cureaua Levi’s cu pantalonii și măsoară talia unde o vei purta. Pentru JW PEI Gabbi, verifică deschiderea, mânerul și dimensiunile. Cerceii PAVOI aurii pot adăuga contrast; verifică materialele dacă ai sensibilități."], "Use a three-outfit rule: an accessory should work with at least three combinations you own. If it only suits an imaginary future outfit, leave it on the wish list.": ["Aplica la regla de tres conjuntos: un accesorio debería combinar con tres prendas o conjuntos que ya tienes. Si solo encaja con un conjunto imaginario, déjalo en la lista de deseos.", "Aplică regula celor trei ținute: accesoriul ar trebui să se potrivească în cel puțin trei combinații existente. Dacă merge doar cu o ținută imaginară, lasă-l pe lista de dorințe."], "A calmer desk for work and study": ["Un escritorio más tranquilo para trabajar y estudiar", "Un birou mai ordonat pentru muncă și studiu"], "Clear your desk and put back only what you use every day. Place the screen at a comfortable height and leave enough space for your hands. A phone stand is useful when you consult notes, but not if it encourages constant notifications.": ["Despeja el escritorio y devuelve solo lo que usas a diario. Coloca la pantalla a una altura cómoda y deja espacio para las manos. Un soporte de móvil ayuda a consultar notas, pero no si fomenta las notificaciones constantes.", "Eliberează biroul și pune înapoi doar ce folosești zilnic. Așază ecranul la o înălțime confortabilă și lasă spațiu pentru mâini. Un suport de telefon ajută la consultarea notițelor, dar nu dacă încurajează notificările constante."], "The Logitech Pebble keyboard and mouse are candidates for a compact setup. Check keyboard layout, operating system support and whether the mouse feels comfortable for long sessions. A UGREEN hub is worth considering only after counting the ports you actually need.": ["El teclado y ratón Logitech Pebble son opciones para un espacio compacto. Revisa distribución, compatibilidad y comodidad del ratón. Considera un hub UGREEN solo después de contar los puertos necesarios.", "Tastatura și mouse-ul Logitech Pebble sunt opțiuni pentru un spațiu compact. Verifică layout-ul, compatibilitatea și confortul mouse-ului. Ia în calcul un hub UGREEN doar după ce numeri porturile necesare."], "Before ordering, test your current setup for a week. Write down the interruptions that cost you time. Solve the most frequent one first; a tidy desk does not require matching accessories.": ["Antes de comprar, prueba tu configuración durante una semana. Anota las interrupciones que te hacen perder tiempo. Resuelve primero la más frecuente; un escritorio ordenado no exige accesorios a juego.", "Înainte de comandă, testează configurația actuală o săptămână. Notează întreruperile care îți consumă timpul. Rezolvă mai întâi problema cea mai frecventă; un birou ordonat nu cere accesorii asortate."], "Pack lighter for a weekend away": ["Cómo viajar ligero un fin de semana", "Cum să împachetezi mai puțin pentru un weekend"], "Plan outfits around the weather and one pair of shoes. Pack items that can be worn twice and keep liquids separate from electronics. Check your carrier’s current baggage and liquid rules before leaving.": ["Planifica conjuntos según el tiempo y un par de zapatos. Lleva prendas reutilizables y separa líquidos de electrónica. Consulta las normas vigentes de equipaje y líquidos de tu transportista.", "Planifică ținutele după vreme și o pereche de pantofi. Ia haine care pot fi purtate de două ori și separă lichidele de electronice. Verifică regulile actuale ale transportatorului pentru bagaje și lichide."], "A SONGMICS travel jewellery box may prevent pieces from tangling; choose compartments for what you own. A Reisenthel folding shopper is useful for unexpected purchases. A compact Fossil card case can reduce bulk if you rarely carry cash.": ["Un joyero de viaje SONGMICS puede evitar enredos; elige compartimentos adecuados. Una bolsa plegable Reisenthel sirve para compras imprevistas. Un tarjetero Fossil reduce volumen si apenas llevas efectivo.", "O cutie SONGMICS de călătorie poate preveni încurcarea bijuteriilor; alege compartimente potrivite. O sacoșă pliabilă Reisenthel ajută la cumpărături neprevăzute. Un portcard Fossil reduce volumul dacă folosești rar numerar."], "Lay everything out before packing. Remove duplicates and weigh the bag. The best travel accessory is often the one that replaces two existing items rather than adding another pouch.": ["Coloca todo a la vista antes de guardar. Elimina duplicados y pesa la bolsa. El mejor accesorio suele sustituir dos objetos existentes en vez de añadir otra funda.", "Așază totul la vedere înainte de împachetare. Elimină dublurile și cântărește bagajul. Cel mai bun accesoriu înlocuiește adesea două obiecte existente, în loc să adauge încă o husă."], "Make a coffee corner you will actually use": ["Un rincón de café que realmente utilizarás", "Un colț de cafea pe care chiar îl vei folosi"], "Start with your usual drink, not a picture of a café. If you drink black coffee, a milk frother may be unnecessary. If you enjoy milk drinks, reserve a small washable area near the sink and keep ingredients together.": ["Empieza por tu bebida habitual, no por una foto de cafetería. Si tomas café solo, quizá no necesites espumador. Si prefieres bebidas con leche, reserva una zona lavable cerca del fregadero.", "Pornește de la băutura obișnuită, nu de la o fotografie de cafenea. Dacă bei cafea neagră, poate nu ai nevoie de spumator. Pentru băuturi cu lapte, rezervă o zonă ușor de curățat lângă chiuvetă."], "Compare the Bodum Bistro frother with your preferred milk and cleaning routine. A Stanley tumbler makes more sense for drinks away from home; check capacity, lid design and whether it fits your bag or cup holder.": ["Compara el espumador Bodum Bistro con tu leche preferida y rutina de limpieza. Un vaso Stanley tiene más sentido fuera de casa; revisa capacidad, tapa y si cabe en tu bolso o portavasos.", "Compară spumatorul Bodum Bistro cu laptele preferat și rutina de curățare. Un pahar Stanley are mai mult sens pentru băuturi în deplasare; verifică volumul, capacul și dacă încape în geantă sau suport."], "Calculate how often you would use each item and include cleaning time. Try your new routine with existing cups for several days before investing in accessories.": ["Calcula la frecuencia de uso e incluye el tiempo de limpieza. Prueba la rutina con tus tazas actuales varios días antes de invertir en accesorios.", "Calculează frecvența utilizării și include timpul de curățare. Încearcă rutina cu cănile existente câteva zile înainte de a investi în accesorii."], "A low-effort hair and makeup routine": ["Una rutina sencilla de pelo y maquillaje", "O rutină simplă de păr și machiaj"], "Choose a routine based on the time you have in the morning. Heatless styling may suit people who prefer preparing their hair the evening before, but results vary with hair texture and moisture. Avoid pulling hair tightly.": ["Elige una rutina según tu tiempo por la mañana. El peinado sin calor puede servir si preparas el pelo la noche anterior, pero los resultados varían según textura y humedad. Evita tirar demasiado del cabello.", "Alege rutina după timpul disponibil dimineața. Coafarea fără căldură poate fi potrivită dacă pregătești părul seara, dar rezultatele variază după textură și umiditate. Evită să strângi părul prea tare."], "Consider the Kitsch curling set and a silk scrunchie if they fit your hair length and habits. For makeup, the e.l.f. Halo Glow is an option for a luminous finish; compare shades and remember that a glow product is not necessarily a foundation.": ["Considera el set Kitsch y un coletero de seda si encajan con tu longitud de pelo y hábitos. Para maquillaje, e.l.f. Halo Glow ofrece una opción luminosa; compara tonos y recuerda que no necesariamente sustituye una base.", "Ia în calcul setul Kitsch și un elastic de mătase dacă se potrivesc lungimii părului și obiceiurilor tale. Pentru machiaj, e.l.f. Halo Glow este o opțiune luminoasă; compară nuanțele și nu presupune că înlocuiește fondul de ten."], "A Real Techniques brush set may be useful if you lack basic tools. Check which brushes you already own and clean them regularly. Buy for the steps you repeat, not for a routine you never have time to finish.": ["Un set Real Techniques puede servir si te faltan herramientas básicas. Revisa las brochas que ya tienes y límpialas regularmente. Compra para los pasos que repites, no para una rutina que nunca terminas.", "Un set Real Techniques poate fi util dacă îți lipsesc instrumentele de bază. Verifică pensulele existente și curăță-le regulat. Cumpără pentru pașii pe care îi repeți, nu pentru o rutină pe care nu ai timp să o termini."], "Choose everyday tech without the clutter": ["Tecnología diaria sin acumular accesorios", "Tehnologie utilă fără accesorii inutile"], "List your devices, charging connectors and the places where batteries run low. A power bank solves a different problem from a wall charger. Check airline rules for portable batteries if you travel.": ["Enumera tus dispositivos, conectores y lugares donde se agota la batería. Una batería externa resuelve un problema distinto al de un cargador de pared. Consulta las normas aéreas si viajas.", "Enumeră dispozitivele, conectorii și locurile unde rămâi fără baterie. O baterie externă rezolvă altă problemă decât un încărcător de priză. Verifică regulile aeriene dacă vei călători."], "Compare the Anker Nano power bank with your device’s charging requirements and cable type. For Soundcore earbuds, prioritise fit and microphone needs; for a portable speaker, consider where you can use it without disturbing others.": ["Compara la batería Anker Nano con los requisitos de carga y cable de tu dispositivo. Para auriculares Soundcore, prioriza ajuste y micrófono; para un altavoz portátil, piensa dónde usarlo sin molestar.", "Compară bateria Anker Nano cu cerințele de încărcare și cablul dispozitivului. Pentru căștile Soundcore, prioritizează potrivirea și microfonul; pentru o boxă portabilă, gândește-te unde o poți folosi fără să deranjezi."], "A Galaxy SmartTag2 is worth exploring for compatible Galaxy users who misplace keys. Check compatibility and tracking limitations; it is not a guaranteed theft recovery system. Choose one accessory that solves a recurring problem.": ["Galaxy SmartTag2 puede interesar a usuarios Galaxy compatibles que pierden las llaves. Comprueba compatibilidad y límites de localización; no garantiza recuperar objetos robados. Elige un accesorio que resuelva un problema recurrente.", "Galaxy SmartTag2 poate interesa utilizatorii Galaxy compatibili care își rătăcesc cheile. Verifică compatibilitatea și limitele localizării; nu garantează recuperarea obiectelor furate. Alege un accesoriu care rezolvă o problemă repetată."], "Give an experience, not just another object": ["Regala una experiencia, no solo otro objeto", "Dăruiește o experiență, nu doar încă un obiect"], "Think of an activity the recipient would enjoy on a free afternoon. A building set, photo project or recipe journal can become a shared activity rather than another item on a shelf. Choose based on their interests, not yours.": ["Piensa en una actividad que disfrutaría en una tarde libre. Un set de construcción, proyecto fotográfico o diario de recetas puede convertirse en una actividad compartida. Elige según sus intereses, no los tuyos.", "Gândește-te la o activitate de care s-ar bucura într-o după-amiază liberă. Un set de construcție, proiect foto sau jurnal de rețete poate deveni o activitate comună. Alege după interesele persoanei, nu ale tale."], "For a motorsport fan, the LEGO Ferrari SF-24 is a building option; check age guidance and available display space. For someone who already takes phone photos, an Instax Mini Link 3 printer may be more practical than another camera, provided they want physical prints.": ["Para un aficionado al motor, LEGO Ferrari SF-24 es una opción de construcción; revisa edad y espacio de exposición. Para quien ya fotografía con el móvil, una impresora Instax Mini Link 3 puede ser más práctica que otra cámara si desea copias físicas.", "Pentru un fan al motorsportului, LEGO Ferrari SF-24 este o opțiune de construcție; verifică vârsta recomandată și spațiul de expunere. Pentru cine fotografiază deja cu telefonul, o imprimantă Instax Mini Link 3 poate fi mai practică decât alt aparat, dacă dorește fotografii fizice."], "A Moleskine recipe journal becomes more personal when you include a family recipe on the first page. With photo gifts, include compatible film in the budget. The thoughtful part is making the first use easy.": ["Un diario de recetas Moleskine resulta más personal si incluyes una receta familiar en la primera página. En regalos fotográficos, incluye película compatible en el presupuesto. El detalle está en facilitar el primer uso.", "Un jurnal Moleskine de rețete devine mai personal dacă incluzi o rețetă de familie pe prima pagină. Pentru cadouri foto, include filmul compatibil în buget. Gestul atent este să faci prima utilizare ușoară."], "As an Amazon Associate I earn from qualifying purchases.": ["En calidad de Afiliado de Amazon, obtengo ingresos por las compras adscritas que cumplen los requisitos aplicables.", "În calitate de afiliat Amazon, obțin venituri din achizițiile eligibile."], "Affiliate links are paid links. We may receive a commission at no additional cost to you. This is an independent editorial website, not an Amazon store. Prices, availability, delivery and returns are determined by the seller. Check the listing before purchasing.": ["Los enlaces de afiliación son enlaces pagados. Podemos recibir una comisión sin coste adicional. Este sitio editorial es independiente, no una tienda de Amazon. El vendedor determina precios, disponibilidad, entrega y devoluciones. Consulta la ficha antes de comprar.", "Linkurile afiliate sunt linkuri remunerate. Putem primi un comision fără cost suplimentar. Acesta este un site editorial independent, nu un magazin Amazon. Vânzătorul stabilește prețurile, disponibilitatea, livrarea și retururile. Verifică oferta înainte de cumpărare."], "This site stores language preferences and saved product IDs locally in your browser. You can remove these through your browser settings or the button below. No analytics, advertising pixels or newsletter forms are included in this version. Hosting by Cloudflare may process connection data such as IP addresses for delivery and security. When you follow an Amazon link, Amazon may use cookies and other tracking technologies under its own privacy notice.": ["Este sitio guarda el idioma y los identificadores de productos favoritos en tu navegador. Puedes borrarlos desde los ajustes o el botón inferior. Esta versión no incluye analítica, píxeles publicitarios ni formularios de boletín. Cloudflare puede tratar datos de conexión como la IP para prestar y proteger el servicio. Al seguir un enlace a Amazon, Amazon puede usar cookies y otras tecnologías según su aviso de privacidad.", "Site-ul stochează limba și identificatorii produselor favorite în browser. Le poți șterge din setări sau prin butonul de mai jos. Versiunea nu include analiză de trafic, pixeli publicitari sau formulare de newsletter. Cloudflare poate prelucra date de conexiune, precum IP-ul, pentru furnizare și securitate. Când urmezi un link Amazon, Amazon poate utiliza cookie-uri și alte tehnologii conform informării proprii."], "Privacy and local storage": ["Privacidad y almacenamiento local", "Confidențialitate și stocare locală"], "Clear local preferences": ["Borrar preferencias locales", "Șterge preferințele locale"]});
const originalText=new Map([...document.querySelectorAll("[data-i18n]")].map(el=>[el,el.textContent]));
function applyLanguage(){document.documentElement.lang=lang;languageSelect.value=lang;originalText.forEach((original,el)=>{el.textContent=lang==="en"?original:tx(el.dataset.i18n); if(el.dataset.i18n?.startsWith("A preview of our product collection")) el.textContent=tr("Prices and availability may change. Check Amazon before buying.","Los precios y la disponibilidad pueden cambiar. Consulta Amazon antes de comprar.","Prețurile și disponibilitatea se pot schimba. Verifică Amazon înainte de cumpărare.");});search.placeholder=tr("Search the good stuff…","Busca productos…","Caută produse…");if(dialog.open)dialog.close();render();}
languageSelect.addEventListener("change",()=>{lang=languageSelect.value;localStorage.setItem("gfc-language",lang);applyLanguage();});applyLanguage();

function renderJournal(){document.querySelectorAll("[data-journal-products]").forEach(el=>{el.replaceChildren();el.dataset.journalProducts.split(",").forEach(id=>{const p=products.find(x=>x.id===Number(id));if(!p)return;const a=document.createElement("a");a.href=p.affiliateUrl;a.target="_blank";a.rel="sponsored nofollow noopener noreferrer";a.textContent=p.name+" — "+tr("Amazon (paid link)","Amazon (enlace pagado)","Amazon (link remunerat)")+" ↗";el.append(a);});});}
renderJournal();
languageSelect.addEventListener("change",renderJournal);
document.getElementById("resetPreferences").addEventListener("click",()=>{localStorage.removeItem("gfc-language");localStorage.removeItem("gfc-favorites-v2");favorites.clear();lang="en";savedOnly=false;applyLanguage();renderJournal();});
