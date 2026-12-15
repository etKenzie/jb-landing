export const categories = [
  "Daging Sapi",
  "Ayam",
  "Bebek",
  "Potongan",
  "Kentang",
  "Seafood",
  "Sayuran",
  "Olahan",
] as const;

export type Category = (typeof categories)[number];

export type ProductCopy = {
  name: string;
  summary: string;
  details: string;
  pack: string;
  unit: string;
};

export type Product = {
  slug: string;
  category: Category;
  image: string;
  storage: string;
  featured?: boolean;
  id: ProductCopy;
  en: ProductCopy;
};

export const categoryStyles: Record<Category, { panel: string; chip: string }> = {
  "Daging Sapi": { panel: "bg-rose-100 text-rose-950", chip: "bg-rose-100 text-rose-950" },
  "Ayam": { panel: "bg-orange-100 text-orange-950", chip: "bg-orange-100 text-orange-950" },
  "Bebek": { panel: "bg-amber-100 text-amber-950", chip: "bg-amber-100 text-amber-950" },
  "Potongan": { panel: "bg-red-100 text-red-950", chip: "bg-red-100 text-red-950" },
  "Kentang": { panel: "bg-yellow-100 text-yellow-950", chip: "bg-yellow-100 text-yellow-950" },
  "Seafood": { panel: "bg-sky-100 text-sky-950", chip: "bg-sky-100 text-sky-950" },
  "Sayuran": { panel: "bg-emerald-100 text-emerald-950", chip: "bg-emerald-100 text-emerald-950" },
  "Olahan": { panel: "bg-violet-100 text-violet-950", chip: "bg-violet-100 text-violet-950" },
};

export const products: Product[] = [
  {
    "slug": "tenderloin",
    "category": "Daging Sapi",
    "image": "/catalog/X36.jpg",
    "storage": "-18°C",
    "featured": true,
    "id": {
      "name": "Tenderloin (Has Dalam)",
      "summary": "Potongan paling empuk dari punggung belakang sapi, minim lemak, lembut, dan juicy.",
      "details": "Cocok untuk steak kelas atas, seperti tenderloin steak, beef wellington, atau masakan western lainnya.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Tenderloin (Has Dalam)",
      "summary": "The most tender cut from the rear back, with little fat and a juicy texture.",
      "details": "Suited to fine steaks, beef wellington, and other western dishes.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "striploin",
    "category": "Daging Sapi",
    "image": "/catalog/X36.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Striploin (Has Luar)",
      "summary": "Potongan dari bawah punggung hingga luar has dalam, dengan lapisan lemak tipis di satu sisi.",
      "details": "Pas untuk striploin steak, yakiniku, sukiyaki, teriyaki, dan olahan Korea seperti bulgogi.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Striploin (Has Luar)",
      "summary": "A cut from the lower back through the outside of the tenderloin, with a thin fat cap on one side.",
      "details": "Used for striploin steak, yakiniku, sukiyaki, teriyaki, and Korean dishes such as bulgogi.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "cube-roll",
    "category": "Daging Sapi",
    "image": "/catalog/X46.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Cube Roll (Rib Eye)",
      "summary": "Dikenal juga sebagai lamosir, dari atas tulang rusuk hingga luar has dalam, dengan marbling yang merata.",
      "details": "Ideal untuk rib eye steak, rendang premium, empal, atau bistik klasik.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Cube Roll (Rib Eye)",
      "summary": "Also called lamosir. From the upper rib through the outside of the tenderloin, with even marbling.",
      "details": "Ideal for rib eye steak, premium rendang, empal, or a classic steak.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "rump",
    "category": "Daging Sapi",
    "image": "/catalog/X46.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Rump (Sirloin Butt)",
      "summary": "Dikenal sebagai daging tanjung. Teksturnya empuk dan cocok untuk berbagai olahan.",
      "details": "Ideal untuk sate, steak, semur, rendang, atau tumisan.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Rump (Sirloin Butt)",
      "summary": "Also called daging tanjung. A tender cut that works across many dishes.",
      "details": "Ideal for satay, steak, semur, rendang, or stir-fry.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "knuckle",
    "category": "Daging Sapi",
    "image": "/catalog/X48.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Knuckle",
      "summary": "Berada di antara penutup dan pendasar. Cukup lembut dan padat.",
      "details": "Cocok untuk rendang super, semur, dendeng, teriyaki, dan sukiyaki.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Knuckle",
      "summary": "Sits between the topside and the silverside. Fairly tender and dense.",
      "details": "Suited to rendang, semur, dendeng, teriyaki, and sukiyaki.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "topside",
    "category": "Daging Sapi",
    "image": "/catalog/X50.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Topside",
      "summary": "Daging penutup dari paha belakang yang menempel di area bokong. Padat, tetapi empuk jika dimasak dengan tepat.",
      "details": "Cocok untuk rendang, empal, dan dendeng karena menyerap bumbu dengan baik.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Topside",
      "summary": "From the rear leg, against the rump. Firm, and tender when cooked properly.",
      "details": "Works for rendang, empal, and dendeng because it takes on seasoning well.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "blade",
    "category": "Daging Sapi",
    "image": "/catalog/X76.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Blade",
      "summary": "Menyambung dari punuk hingga bagian depan tubuh. Cenderung kenyal, dan lembut jika dimasak lama.",
      "details": "Cocok untuk sup, soto, rendang, dan semur.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Blade",
      "summary": "Runs from the hump to the forequarter. Firm, and tender with a long cook.",
      "details": "Suited to soup, soto, rendang, and semur.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "brisket",
    "category": "Daging Sapi",
    "image": "/catalog/X78.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Brisket",
      "summary": "Dari dada bawah hingga sekitar ketiak, dengan lapisan lemak yang membuatnya juicy saat dimasak perlahan.",
      "details": "Ideal untuk corned beef dan smoked brisket.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Brisket",
      "summary": "From the lower chest toward the foreleg, with a fat layer that stays juicy in a slow cook.",
      "details": "Ideal for corned beef and smoked brisket.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "neck-bone",
    "category": "Daging Sapi",
    "image": "/catalog/X95.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Neck Bone",
      "summary": "Tulang leher sapi dengan daging yang masih melekat.",
      "details": "Dapat diolah menjadi kuah bakso dan sop.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Neck Bone",
      "summary": "Beef neck bone with meat still attached.",
      "details": "Used for bakso broth and soup.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "oxtail",
    "category": "Daging Sapi",
    "image": "/catalog/X106.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Oxtail",
      "summary": "Buntut sapi dengan tekstur empuk dan sedikit kenyal.",
      "details": "Dapat diolah menjadi sop buntut dan tengkleng.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Oxtail",
      "summary": "Beef tail with a tender, slightly firm texture.",
      "details": "Used for oxtail soup and tengkleng.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "short-ribs",
    "category": "Daging Sapi",
    "image": "/catalog/X119.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Short Ribs",
      "summary": "Iga dari tulang rusuk ke-1 sampai ke-7, dengan daging yang ketebalannya bervariasi.",
      "details": "Populer untuk sup iga, iga penyet, iga bakar, dan BBQ kalbi.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Short Ribs",
      "summary": "Ribs from bones 1 to 7, with a varying thickness of meat.",
      "details": "Popular for rib soup, iga penyet, grilled ribs, and Korean BBQ kalbi.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "back-ribs",
    "category": "Daging Sapi",
    "image": "/catalog/X125.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Back Ribs",
      "summary": "Dikenal sebagai konro. Daging di sekitar tulang iga atau rusuk.",
      "details": "Dapat diolah menjadi sop iga, sop konro, dan konro bakar.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Back Ribs",
      "summary": "Also known as konro. Meat from around the rib bones.",
      "details": "Used for rib soup, sop konro, and grilled konro.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "head-meat",
    "category": "Daging Sapi",
    "image": "/catalog/X137.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Head Meat (Daging Kepala)",
      "summary": "Daging yang diambil dari kepala sapi.",
      "details": "Dapat diolah menjadi rawon, soto, tumis, sop, gulai, atau campuran bakso dan sosis.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Head Meat",
      "summary": "Beef taken from the head.",
      "details": "Used for rawon, soto, stir-fry, soup, gulai, or mixed into bakso and sausage.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "dmm-beef",
    "category": "Daging Sapi",
    "image": "/catalog/X139.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Desinewed Minced Beef (DMM)",
      "summary": "Daging cacah dengan 70–80% daging dan 20–30% lemak.",
      "details": "Bahan untuk kebab, patty, sosis, swedish meatballs, dan saus bolognese.",
      "pack": "70–80% daging",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Desinewed Minced Beef (DMM)",
      "summary": "Minced beef specified at 70–80% lean and 20–30% fat.",
      "details": "Used for kebab, patties, sausage, swedish meatballs, and bolognese.",
      "pack": "70–80% lean",
      "unit": "Pack"
    }
  },
  {
    "slug": "fq-65",
    "category": "Daging Sapi",
    "image": "/catalog/X141.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "FQ 65 CL",
      "summary": "Tetelan kecil dengan 65% daging dan 35% lemak.",
      "details": "Bahan olahan bakso dan rawon.",
      "pack": "65% daging, 35% lemak",
      "unit": "Kemasan"
    },
    "en": {
      "name": "FQ 65 CL",
      "summary": "Small trim specified at 65% lean and 35% fat.",
      "details": "Used for bakso and rawon.",
      "pack": "65% lean, 35% fat",
      "unit": "Pack"
    }
  },
  {
    "slug": "whole-chicken",
    "category": "Ayam",
    "image": "/catalog/X204.jpg",
    "storage": "-18°C",
    "featured": true,
    "id": {
      "name": "Ayam Utuh (Whole Chicken)",
      "summary": "Ayam broiler utuh yang sudah dibersihkan, tanpa kaki dan kepala.",
      "details": "Bahan utama ayam goreng, ayam bakar, opor, dan olahan lainnya.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Whole Chicken",
      "summary": "A cleaned whole broiler, without feet or head.",
      "details": "The base for fried chicken, grilled chicken, opor, and similar dishes.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "breast-fillet",
    "category": "Ayam",
    "image": "/catalog/X206.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Dada Ayam Fillet Tanpa Tulang & Kulit",
      "summary": "Dada ayam yang sudah dipisahkan dari tulang dan kulitnya.",
      "details": "Cocok untuk steak, chicken katsu, ayam suwir, dan sate ayam.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Boneless Skinless Chicken Breast",
      "summary": "Chicken breast separated from the bone and skin.",
      "details": "Suited to steak, chicken katsu, shredded chicken, and chicken satay.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "chicken-wing",
    "category": "Ayam",
    "image": "/catalog/X208.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Sayap Ayam (Chicken Wing)",
      "summary": "Sayap ayam dengan kulit yang lembut dan rasa yang gurih.",
      "details": "Dapat diolah sebagai kudapan atau makanan berat, biasanya digoreng.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Chicken Wing",
      "summary": "Chicken wings with a soft skin and a savory taste.",
      "details": "Served as a snack or a main, usually fried.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "drumstick",
    "category": "Ayam",
    "image": "/catalog/X234.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Paha Ayam Bawah (Chicken Drumstick)",
      "summary": "Paha bawah yang sudah dibersihkan, dengan kulit masih menempel.",
      "details": "Dapat diolah menjadi ayam goreng tepung, ayam bakar, ayam rica, dan menu lainnya.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Chicken Drumstick",
      "summary": "A cleaned drumstick with the skin left on.",
      "details": "Used for breaded fried chicken, grilled chicken, ayam rica, and other menus.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "thigh-fillet",
    "category": "Ayam",
    "image": "/catalog/X236.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Paha Ayam Fillet Skin On & Off",
      "summary": "Fillet tanpa tulang. Katalog menyebut potongan ini diambil dari dada, tersedia dengan atau tanpa kulit.",
      "details": "Dapat dibuat fillet berbalut roti, ayam isi krim, atau tikka panggang.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Chicken Fillet, Skin On & Off",
      "summary": "A boneless fillet. The catalog describes this cut as taken from the breast, sold skin on or skin off.",
      "details": "Used for breaded fillets, cream-stuffed chicken, or grilled tikka.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "whole-leg",
    "category": "Ayam",
    "image": "/catalog/X238.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Paha Ayam Utuh (Whole Leg)",
      "summary": "Paha ayam utuh yang sudah dibersihkan dari bulu.",
      "details": "Dapat diolah menjadi ayam goreng tepung, ayam bakar Padang, dan pecel ayam.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Whole Leg",
      "summary": "A whole chicken leg, cleaned of feathers.",
      "details": "Used for breaded fried chicken, Padang grilled chicken, and pecel ayam.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "chicken-feet",
    "category": "Ayam",
    "image": "/catalog/X264.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Kaki Ayam (Chicken Feet)",
      "summary": "Kaki ayam dengan banyak gelatin, teksturnya berbeda dari daging.",
      "details": "Dapat diolah menjadi ceker ayam, seblak, dan menu lain yang memakai kaki ayam.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Chicken Feet",
      "summary": "Chicken feet, rich in gelatin and a different texture from the meat.",
      "details": "Used for ceker, seblak, and other feet dishes.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "chicken-mdm",
    "category": "Ayam",
    "image": "/catalog/X266.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Ayam MDM (Chicken MDM)",
      "summary": "Daging ayam giling hasil pemisahan daging dan tulang dengan mesin.",
      "details": "Bahan baku bakso, sosis, kornet, nuget, dan rolade.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Chicken MDM",
      "summary": "Mechanically deboned chicken, separated from the bone by machine.",
      "details": "A base for bakso, sausage, corned meat, nuggets, and roulade.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "minced-chicken",
    "category": "Ayam",
    "image": "/catalog/X288.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Ayam Giling (Minced Chicken)",
      "summary": "Ayam cincang halus dari paha atau dada tanpa kulit dan tanpa tulang, atau campuran keduanya.",
      "details": "Dipakai untuk isian pangsit, burger, bakso ayam, nuget, dan rolade.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Minced Chicken",
      "summary": "Finely minced thigh or breast, skinless and boneless, or a mix of both.",
      "details": "Used for dumpling filling, burgers, chicken bakso, nuggets, and roulade.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "rooster-whole",
    "category": "Ayam",
    "image": "/catalog/X185.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Ayam Pejantan Utuh",
      "summary": "Ayam pejantan utuh yang sudah dibersihkan, disajikan dengan kaki dan kepala.",
      "details": "Bahan utama ayam goreng, ayam bakar, opor, dan olahan lainnya.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Whole Rooster",
      "summary": "A cleaned whole rooster, sold with the feet and head on.",
      "details": "The base for fried chicken, grilled chicken, opor, and similar dishes.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "chicken-carcass",
    "category": "Ayam",
    "image": "/catalog/X204.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Karkas Ayam",
      "summary": "Ayam pejantan utuh yang sudah dibersihkan, tanpa kaki, kepala, dan jeroan.",
      "details": "Bahan utama ayam goreng, ayam bakar, opor, dan olahan lainnya.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Chicken Carcass",
      "summary": "A cleaned rooster carcass, without feet, head, or innards.",
      "details": "The base for fried chicken, grilled chicken, opor, and similar dishes.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "peking-duck",
    "category": "Bebek",
    "image": "/catalog/X305.jpg",
    "storage": "-18°C",
    "featured": true,
    "id": {
      "name": "Bebek Peking Utuh",
      "summary": "Bebek peking utuh yang sudah dibersihkan dari bulu dan isian. Dagingnya tebal, ukuran 1–2,7 kg.",
      "details": "Cocok untuk bebek goreng, panggang, bakar, dan hidangan bebek peking.",
      "pack": "1–2,7 kg",
      "unit": "Ekor"
    },
    "en": {
      "name": "Whole Peking Duck",
      "summary": "A whole Peking duck, cleaned of feathers and innards. Thick meat, 1–2.7 kg.",
      "details": "Suited to fried, roasted, or grilled duck, and Peking duck service.",
      "pack": "1–2.7 kg",
      "unit": "Bird"
    }
  },
  {
    "slug": "slice-yakiniku",
    "category": "Potongan",
    "image": "/catalog/X356.jpg",
    "storage": "-18°C",
    "featured": true,
    "id": {
      "name": "Slice Yakiniku Beef",
      "summary": "Irisan tipis daging sapi dengan marbling cukup dan tekstur lembut.",
      "details": "Dipanggang cepat di grill atau hotplate. Cocok untuk yakiniku, beef bowl, atau tumisan saus manis gurih.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Yakiniku Beef Slice",
      "summary": "Thin beef slices with moderate marbling and a tender texture.",
      "details": "Grilled quickly on a grill or hotplate. Suited to yakiniku, beef bowl, or a sweet-savory stir-fry.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "slice-yoshinoya",
    "category": "Potongan",
    "image": "/catalog/X357.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Slice Yoshinoya Beef",
      "summary": "Daging sapi iris tipis dengan lemak seimbang dan cepat matang.",
      "details": "Untuk gyudon, tumisan bawang dan saus shoyu, atau sup ala Jepang.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Yoshinoya-Style Beef Slice",
      "summary": "Thin beef with balanced fat that cooks quickly.",
      "details": "For gyudon, onion and shoyu stir-fry, or a Japanese-style soup.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "oxtail-cut",
    "category": "Potongan",
    "image": "/catalog/X363.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Buntut Top / Center / End Cut",
      "summary": "Potongan buntut sapi dengan daging, lemak, dan tulang yang seimbang. Kaya kolagen.",
      "details": "Cocok untuk sup buntut, semur, dan masakan slow cook.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Oxtail, Top / Center / End Cut",
      "summary": "Oxtail pieces with a balance of meat, fat, and bone. Rich in collagen.",
      "details": "Suited to oxtail soup, semur, and other slow cooks.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "saikoro",
    "category": "Potongan",
    "image": "/catalog/X366.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Saikoro Beef",
      "summary": "Daging sapi potong dadu kecil dari bagian yang empuk dan juicy.",
      "details": "Cocok untuk teppan, sate Jepang, atau tumisan saus mentega dan bawang putih.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Saikoro Beef",
      "summary": "Small cubes from a tender, juicy cut.",
      "details": "Suited to teppan, Japanese skewers, or a butter and garlic stir-fry.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "iga-5cm",
    "category": "Potongan",
    "image": "/catalog/X386.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Iga Cut 5–6 cm",
      "summary": "Potongan iga sapi dengan sedikit lemak dan tulang. Rasa dagingnya kuat dan juicy setelah dimasak lama.",
      "details": "Untuk iga bakar, sop iga, iga penyet, dan beef ribs BBQ.",
      "pack": "5–6 cm",
      "unit": "Potongan"
    },
    "en": {
      "name": "Rib Cut, 5–6 cm",
      "summary": "Beef rib pieces with a little fat and bone. Strong flavor, juicy after a long cook.",
      "details": "For grilled ribs, rib soup, iga penyet, and BBQ beef ribs.",
      "pack": "5–6 cm",
      "unit": "Cut"
    }
  },
  {
    "slug": "iga-10cm",
    "category": "Potongan",
    "image": "/catalog/X387.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Iga Cut 10 cm",
      "summary": "Potongan iga sapi yang lebih panjang, dengan sedikit lemak dan tulang.",
      "details": "Untuk iga bakar, sop iga, iga penyet, dan beef ribs BBQ.",
      "pack": "10 cm",
      "unit": "Potongan"
    },
    "en": {
      "name": "Rib Cut, 10 cm",
      "summary": "A longer beef rib piece, with a little fat and bone.",
      "details": "For grilled ribs, rib soup, iga penyet, and BBQ beef ribs.",
      "pack": "10 cm",
      "unit": "Cut"
    }
  },
  {
    "slug": "rendang-cut",
    "category": "Potongan",
    "image": "/catalog/X407.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Daging Rendang / Semur",
      "summary": "Potongan sapi khusus rendang, dari bagian yang sedikit berlemak agar tidak kering saat dimasak lama.",
      "details": "Untuk rendang khas Minang, semur, atau gulai.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Rendang / Semur Beef",
      "summary": "A beef cut for rendang, with a little fat so it does not dry out in a long cook.",
      "details": "For Minang rendang, semur, or gulai.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "rawon-cut",
    "category": "Potongan",
    "image": "/catalog/X408.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Daging Rawon",
      "summary": "Potongan sedang, biasanya dari sandung lamur atau paha belakang, untuk masakan berkuah.",
      "details": "Utamanya untuk rawon khas Jawa Timur. Bisa juga untuk sup daging atau asem-asem.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Rawon Beef",
      "summary": "A medium cut, usually brisket or hind leg, for broth dishes.",
      "details": "Mainly for East Java rawon. Also used for beef soup or asem-asem.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "meltiq-tenderloin",
    "category": "Potongan",
    "image": "/catalog/X439.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Tenderloin Meltiq",
      "summary": "Has dalam merek Meltiq, empuk dan minim lemak, dengan proses pengempukan alami.",
      "details": "Cocok untuk steak premium, beef wellington, atau sous vide.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Meltiq Tenderloin",
      "summary": "Meltiq tenderloin, tender and lean, with a natural tenderizing process.",
      "details": "Suited to premium steak, beef wellington, or sous vide.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "meltiq-sirloin",
    "category": "Potongan",
    "image": "/catalog/X440.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Sirloin Meltiq",
      "summary": "Has luar merek Meltiq, lebih berlemak daripada tenderloin dan tetap empuk.",
      "details": "Pas untuk steak, yakiniku, BBQ, atau daging bakar.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Meltiq Sirloin",
      "summary": "Meltiq sirloin, fattier than the tenderloin and still tender.",
      "details": "Suited to steak, yakiniku, BBQ, or grilled beef.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "shoestring",
    "category": "Kentang",
    "image": "/catalog/X444.jpg",
    "storage": "-18°C",
    "featured": true,
    "id": {
      "name": "Shoestring",
      "summary": "Kentang goreng premium Aviko, potongan lurus lebih tipis, ukuran 7 mm.",
      "details": "Kudapan atau pelengkap steak dan fish & chips.",
      "pack": "Potongan 7 mm",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Shoestring Fries",
      "summary": "Premium Aviko fries in a thin straight cut, 7 mm.",
      "details": "A snack or a side for steak and fish & chips.",
      "pack": "7 mm cut",
      "unit": "Pack"
    }
  },
  {
    "slug": "crinkle-cut",
    "category": "Kentang",
    "image": "/catalog/X456.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Crinkle Cut",
      "summary": "Kentang goreng premium Aviko dengan potongan bergelombang dan tebal.",
      "details": "Kudapan atau pelengkap steak dan fish & chips.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Crinkle Cut Fries",
      "summary": "Premium Aviko fries in a thick crinkle cut.",
      "details": "A snack or a side for steak and fish & chips.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "straight-cut",
    "category": "Kentang",
    "image": "/catalog/X457.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Straight Cut",
      "summary": "Kentang goreng premium Aviko, potongan lurus ukuran 9 mm.",
      "details": "Kudapan atau pelengkap steak dan fish & chips.",
      "pack": "Potongan 9 mm",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Straight Cut Fries",
      "summary": "Premium Aviko fries in a straight 9 mm cut.",
      "details": "A snack or a side for steak and fish & chips.",
      "pack": "9 mm cut",
      "unit": "Pack"
    }
  },
  {
    "slug": "mega-wedges",
    "category": "Kentang",
    "image": "/catalog/X477.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Mega Wedges",
      "summary": "Kentang goreng premium Aviko berukuran besar, dengan kulit yang masih menempel.",
      "details": "Kudapan atau pelengkap steak dan fish & chips.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Mega Wedges",
      "summary": "Large premium Aviko wedges, skin left on.",
      "details": "A snack or a side for steak and fish & chips.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "sweet-potato",
    "category": "Kentang",
    "image": "/catalog/X498.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Harvest Time Sweet Potato",
      "summary": "Ubi jalar dengan rasa manis alami dan tekstur lembut.",
      "details": "Dapat digoreng, dikukus, dipanggang, atau dibuat pure.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Harvest Time Sweet Potato",
      "summary": "Sweet potato with a natural sweetness and a soft texture.",
      "details": "Fry, steam, roast, or mash it.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "salmon-head-on",
    "category": "Seafood",
    "image": "/catalog/X519.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Salmon Head-on",
      "summary": "Ikan salmon utuh dengan kepala, sudah dibersihkan tanpa isi perut.",
      "details": "Untuk salmon bakar, salmon teriyaki, dan steak salmon.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Salmon Head-on",
      "summary": "A whole salmon with the head on, gutted and cleaned.",
      "details": "For grilled salmon, salmon teriyaki, and salmon steak.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "tuna-saku",
    "category": "Seafood",
    "image": "/catalog/X520.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Tuna Saku",
      "summary": "Potongan daging tuna berbentuk balok, biasanya tanpa tulang dan kulit.",
      "details": "Untuk sashimi, sushi, steak tuna, dan olahan lain yang membutuhkan tuna berkualitas.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Tuna Saku",
      "summary": "A tuna block, usually boneless and skinless.",
      "details": "For sashimi, sushi, tuna steak, and other dishes that need a quality tuna cut.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "vaname-tiger",
    "category": "Seafood",
    "image": "/catalog/X521.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Udang Vaname Tiger",
      "summary": "Udang yang sudah dikupas dan dibuang uratnya, siap masak.",
      "details": "Cocok untuk tumisan, sup, pasta, salad, goreng, atau bakar.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Vaname Tiger Shrimp",
      "summary": "Shrimp that is peeled and deveined, ready to cook.",
      "details": "Suited to stir-fry, soup, pasta, salad, frying, or grilling.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "salmon-portion",
    "category": "Seafood",
    "image": "/catalog/X549.jpg",
    "storage": "-18°C",
    "featured": true,
    "id": {
      "name": "Salmon Portion Fillet",
      "summary": "Salmon yang sudah di-trim dan hanya diambil dagingnya.",
      "details": "Bahan steak salmon, salmon teriyaki, dan salmon mentai.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Salmon Portion Fillet",
      "summary": "Trimmed salmon, the meat only.",
      "details": "A base for salmon steak, salmon teriyaki, and salmon mentai.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "salmon-skin-on",
    "category": "Seafood",
    "image": "/catalog/X562.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Salmon Lempeng Skin On",
      "summary": "Fillet salmon berbentuk lempeng yang masih memiliki kulit.",
      "details": "Kulitnya bisa diolah menjadi camilan renyah.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Salmon Fillet, Skin On",
      "summary": "A salmon fillet slab with the skin left on.",
      "details": "The skin can be cooked into a crisp garnish.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "dory-fillet",
    "category": "Seafood",
    "image": "/catalog/X570.jpg",
    "storage": "-18°C",
    "featured": true,
    "id": {
      "name": "Dory Fillet",
      "summary": "Ikan dory yang sudah dibersihkan dari kulit dan dipotong fillet tanpa tulang.",
      "details": "Cocok digoreng menjadi fish and chips dan crispy dory steak.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Dory Fillet",
      "summary": "Skinless, boneless dory fillet.",
      "details": "Fried for fish and chips and crispy dory steak.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "cucut-fillet",
    "category": "Seafood",
    "image": "/catalog/X570.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Cucut Fillet",
      "summary": "Fillet ikan cucut yang sudah dipisahkan dari tulang dan kulit.",
      "details": "Dapat diolah menjadi sup, panggang, goreng, atau bahan sushi dan sashimi.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Shark Fillet",
      "summary": "Shark fillet separated from the bone and skin.",
      "details": "Used for soup, roasting, frying, or as a sushi and sashimi ingredient.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "cumi-kembang",
    "category": "Seafood",
    "image": "/catalog/X571.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Cumi Kembang",
      "summary": "Cumi yang sudah dibersihkan dari kulit dan isi perut.",
      "details": "Untuk calamari, cumi saus tiram, cumi saus Padang, cumi bakar, atau campuran nasi goreng.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Scored Squid",
      "summary": "Squid cleaned of skin and innards.",
      "details": "For calamari, oyster-sauce squid, Padang squid, grilled squid, or fried rice.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "cumi-ring",
    "category": "Seafood",
    "image": "/catalog/X600.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Cumi Ring",
      "summary": "Cumi yang sudah dibersihkan dari kulit dan dipotong berbentuk cincin.",
      "details": "Untuk cumi goreng crispy, cumi saus tiram, cumi saus Padang, atau campuran nasi goreng.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Squid Rings",
      "summary": "Squid cleaned of the skin and cut into rings.",
      "details": "For crisp fried squid, oyster-sauce squid, Padang squid, or fried rice.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "cumi-tube",
    "category": "Seafood",
    "image": "/catalog/X601.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Cumi Kupas / Tube",
      "summary": "Cumi tube yang sudah dibersihkan dari kulit dan isi perut.",
      "details": "Untuk calamari, cumi saus tiram, cumi saus Padang, cumi bakar, atau campuran nasi goreng.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Squid Tube",
      "summary": "A squid tube cleaned of skin and innards.",
      "details": "For calamari, oyster-sauce squid, Padang squid, grilled squid, or fried rice.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "udang-kupas",
    "category": "Seafood",
    "image": "/catalog/X602.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Udang Kupas",
      "summary": "Udang yang sudah dikupas dan dibersihkan. Teksturnya lembut dan gurih.",
      "details": "Untuk nasi goreng, mie goreng, kwetiau, bakso udang, dan hidangan lainnya.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Peeled Shrimp",
      "summary": "Shrimp that is peeled and cleaned, with a soft savory texture.",
      "details": "For fried rice, fried noodles, kwetiau, shrimp bakso, and other dishes.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "jagung-manis",
    "category": "Sayuran",
    "image": "/catalog/X637.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Jagung Manis",
      "summary": "Jagung manis premium merek Hebei Deli Food.",
      "details": "Untuk corn soup, isian sup, jagung susu keju, gorengan, dan rebusan.",
      "pack": "1 kg per kemasan",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Sweet Corn",
      "summary": "Premium sweet corn from Hebei Deli Food.",
      "details": "For corn soup, soup filling, cheese corn, fritters, and boiling.",
      "pack": "1 kg pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "sayuran-4",
    "category": "Sayuran",
    "image": "/catalog/X638.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Sayuran 4 Jenis",
      "summary": "Campuran 35% kacang polong, 35% jagung manis, 15% wortel slice, dan 15% green bean.",
      "details": "Untuk isian sop, cream soup, dan sayuran pendamping steak.",
      "pack": "1 kg per kemasan",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Four-Vegetable Mix",
      "summary": "A mix of 35% peas, 35% sweet corn, 15% sliced carrot, and 15% green beans.",
      "details": "For soup filling, cream soup, and a steak side.",
      "pack": "1 kg pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "brokoli",
    "category": "Sayuran",
    "image": "/catalog/X639.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Brokoli",
      "summary": "Brokoli beku premium yang dibekukan di bawah -20°C.",
      "details": "Untuk capcay, sup brokoli, pendamping steak, dan tumisan.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Broccoli",
      "summary": "Premium broccoli frozen below -20°C.",
      "details": "For capcay, broccoli soup, a steak side, and stir-fry.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "kacang-polong",
    "category": "Sayuran",
    "image": "/catalog/X667.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Kacang Polong",
      "summary": "Kacang polong beku kualitas reguler dan premium.",
      "details": "Pendamping steak salmon, sup, dan berbagai tumisan.",
      "pack": "1 kg per kemasan",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Peas",
      "summary": "Frozen peas in regular and premium grades.",
      "details": "A side for salmon steak, plus soups and stir-fries.",
      "pack": "1 kg pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "mix-berry",
    "category": "Sayuran",
    "image": "/catalog/X685.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Mix Berry",
      "summary": "Campuran stroberi, blueberry, raspberry, dan blackberry.",
      "details": "Untuk smoothie, topping dessert, salad, atau bahan kue.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Mixed Berries",
      "summary": "A mix of strawberry, blueberry, raspberry, and blackberry.",
      "details": "For smoothies, dessert toppings, salad, or baking.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "bakso-sapi",
    "category": "Olahan",
    "image": "/catalog/X710.jpg",
    "storage": "-18°C",
    "featured": true,
    "id": {
      "name": "Bakso Sapi",
      "summary": "Bola daging sapi dari daging giling, tepung tapioka, dan bumbu.",
      "details": "Disajikan dalam kuah kaldu dengan mie atau bihun, sawi, seledri, sambal, dan kecap.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Beef Meatballs",
      "summary": "Beef balls made from minced beef, tapioca flour, and seasoning.",
      "details": "Served in broth with noodles, greens, celery, sambal, and kecap.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "smoked-beef",
    "category": "Olahan",
    "image": "/catalog/X723.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Smoked Beef",
      "summary": "Daging sapi yang diasapi sehingga punya aroma khas dan masa simpan yang lebih panjang.",
      "details": "Dipakai sebagai bahan utama atau tambahan, bisa dikonsumsi langsung atau diolah lagi.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Smoked Beef",
      "summary": "Beef preserved by smoking, with a distinct aroma and a longer shelf life.",
      "details": "Used as a main or a garnish, eaten as is or cooked further.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "sosis-cocktail",
    "category": "Olahan",
    "image": "/catalog/X731.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Sosis Cocktail",
      "summary": "Sosis kecil dan pendek dengan cita rasa daging sapi.",
      "details": "Kudapan, hidangan pembuka, atau pelengkap steak.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Cocktail Sausage",
      "summary": "A short, small sausage dominated by beef.",
      "details": "A snack, a starter, or a steak side.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "sosis-horeca",
    "category": "Olahan",
    "image": "/catalog/X732.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Sosis Horeca",
      "summary": "Sosis sapi atau kombinasi sapi dan ayam untuk hotel, restoran, dan kafe.",
      "details": "Ditujukan untuk kebutuhan industri makanan dan perhotelan.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Horeca Sausage",
      "summary": "A beef sausage, or a beef and chicken blend, made for hotels, restaurants, and cafes.",
      "details": "Made for foodservice and hospitality.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "nuget-ayam",
    "category": "Olahan",
    "image": "/catalog/X752.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Nuget Ayam",
      "summary": "Olahan daging ayam yang dicetak dan dilapisi tepung.",
      "details": "Lauk atau camilan yang digoreng atau dipanggang.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Chicken Nuggets",
      "summary": "Formed chicken, coated in breading.",
      "details": "A side or a snack, fried or baked.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "sosis-ayam",
    "category": "Olahan",
    "image": "/catalog/X753.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Sosis Ayam",
      "summary": "Sosis dari daging ayam pilihan, juicy dan gurih, dengan tekstur yang lebih kasar.",
      "details": "Untuk hidangan utama, isi roti, dan cemilan.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Chicken Sausage",
      "summary": "A sausage of selected chicken, juicy and savory, with a coarser texture.",
      "details": "For a main, a sandwich filling, or a snack.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "dumpling-cheese",
    "category": "Olahan",
    "image": "/catalog/X772.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Dumpling Cheese",
      "summary": "Dumpling isi keju dari rangkaian olahan seafood beku.",
      "details": "Siap masak untuk layanan dim sum dan menu berbagi.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Cheese Dumpling",
      "summary": "A cheese dumpling from the frozen seafood range.",
      "details": "Ready to cook for dim sum service and sharing plates.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "dumpling-chicken",
    "category": "Olahan",
    "image": "/catalog/X771.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Dumpling Chicken",
      "summary": "Dumpling isi ayam dari rangkaian olahan seafood beku.",
      "details": "Siap masak untuk layanan dim sum dan menu berbagi.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Chicken Dumpling",
      "summary": "A chicken dumpling from the frozen seafood range.",
      "details": "Ready to cook for dim sum service and sharing plates.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "chikuwa",
    "category": "Olahan",
    "image": "/catalog/X772.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Chikuwa",
      "summary": "Olahan ikan berbentuk tabung, bagian dari rangkaian seafood beku.",
      "details": "Siap masak untuk sup, tumisan, atau kudapan.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Chikuwa",
      "summary": "A tube-shaped fish cake from the frozen seafood range.",
      "details": "Ready to cook for soup, stir-fry, or a snack.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "mini-crab-stick",
    "category": "Olahan",
    "image": "/catalog/X773.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Mini Crab Stick",
      "summary": "Stik rajungan mini dari rangkaian olahan seafood beku.",
      "details": "Siap masak untuk salad, sushi, atau kudapan.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Mini Crab Stick",
      "summary": "A mini crab stick from the frozen seafood range.",
      "details": "Ready to cook for salad, sushi, or a snack.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "ekor-udang",
    "category": "Olahan",
    "image": "/catalog/X774.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Ekor Udang",
      "summary": "Olahan seafood berbentuk ekor udang.",
      "details": "Siap goreng atau panggang sebagai kudapan.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Shrimp Tails",
      "summary": "A prepared seafood item shaped as shrimp tails.",
      "details": "Ready to fry or bake as a snack.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "baso-kepiting",
    "category": "Olahan",
    "image": "/catalog/X785.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Baso Kepiting",
      "summary": "Bakso berbahan kepiting dari rangkaian olahan seafood.",
      "details": "Disajikan dalam kuah atau sebagai kudapan.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Crab Balls",
      "summary": "Crab balls from the prepared seafood range.",
      "details": "Served in broth or as a snack.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "baso-lobster",
    "category": "Olahan",
    "image": "/catalog/X786.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Baso Lobster",
      "summary": "Bakso berbahan lobster dari rangkaian olahan seafood.",
      "details": "Disajikan dalam kuah atau sebagai kudapan.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Lobster Balls",
      "summary": "Lobster balls from the prepared seafood range.",
      "details": "Served in broth or as a snack.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "baso-salmon",
    "category": "Olahan",
    "image": "/catalog/X787.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Baso Salmon",
      "summary": "Bakso berbahan salmon dari rangkaian olahan seafood.",
      "details": "Disajikan dalam kuah atau sebagai kudapan.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Salmon Balls",
      "summary": "Salmon balls from the prepared seafood range.",
      "details": "Served in broth or as a snack.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "fish-roll",
    "category": "Olahan",
    "image": "/catalog/X788.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Fish Roll",
      "summary": "Rol ikan dari rangkaian olahan seafood beku.",
      "details": "Siap masak untuk digoreng, dikukus, atau disajikan sebagai kudapan.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Fish Roll",
      "summary": "A fish roll from the frozen seafood range.",
      "details": "Ready to fry, steam, or serve as a snack.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  },
  {
    "slug": "kue-ikan-pedas",
    "category": "Olahan",
    "image": "/catalog/X789.jpg",
    "storage": "-18°C",
    "featured": false,
    "id": {
      "name": "Kue Ikan Pedas",
      "summary": "Kue ikan dengan rasa pedas dari rangkaian olahan seafood.",
      "details": "Siap goreng atau kukus sebagai lauk dan kudapan.",
      "pack": "Kemasan grosir",
      "unit": "Kemasan"
    },
    "en": {
      "name": "Spicy Fish Cake",
      "summary": "A spicy fish cake from the prepared seafood range.",
      "details": "Ready to fry or steam as a side or a snack.",
      "pack": "Wholesale pack",
      "unit": "Pack"
    }
  }
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}

export function getRelatedProducts(product: Product, limit = 3) {
  return products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, limit);
}
