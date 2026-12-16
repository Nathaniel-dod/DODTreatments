// Property photo links and rental details: BHNU's Where to Stay in Ixtapa guide.
export type Stay = {
  name: string;
  area: string;
  photo: string;
  closest?: boolean;
  website?: string;
  phone?: string;
  host?: string;
};

export const hotels: Stay[] = [
  {
    "name": "IXZI Plus Hotel & Villas",
    "area": "Paseo de las Golondrinas 37 · Palma Real",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/676e7351799f62fef991fa82_Hotel%20IXZI%20Plus%20Main.jpg",
    "closest": true,
    "website": "https://www.ixziplushotel.com/en/"
  },
  {
    "name": "Coral Ixtapa",
    "area": "Paseo de las Golondrinas 17 · Palma Real",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/67f8ef28662662256bef55d3_24675939.jpg",
    "phone": "+52 755 553 1146"
  },
  {
    "name": "Las Brisas Ixtapa",
    "area": "Paseo Playa Hermosa · Southern Ixtapa",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/6780337e8c99c9452d3eeffa_Las%20Brisas%202.png",
    "website": "https://www.lasbrisashotels.com.mx/en/ixtapa"
  },
  {
    "name": "Emporio Ixtapa",
    "area": "Boulevard Ixtapa · Hotel Zone",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/67f8ed62b88f557b59c3b686_194152383.jpg",
    "website": "https://emporiohotels.com/hotels/emporio-ixtapa/"
  },
  {
    "name": "Hotel Fontán Ixtapa",
    "area": "Boulevard Paseo de Ixtapa · Hotel Zone",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/67f8ef849d9d006696db9254_322999589.jpg",
    "website": "https://en.hotelfontanixtapa.com/"
  },
  {
    "name": "Krystal Ixtapa",
    "area": "Boulevard Ixtapa 4 & 4A · Hotel Zone",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/67f8edc42a6e705835451422_417529590.jpg",
    "website": "https://www.krystal-ixtapa.com/"
  },
  {
    "name": "Hotel Suites Ixtapa Plaza",
    "area": "Boulevard Ixtapa · Block 1, Lot 8",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/67f8ee1b50ec817292b4f72e_22839413.jpg",
    "website": "https://www.hotelsuitesixtapaplaza.com/"
  },
  {
    "name": "La Loma Suites",
    "area": "Paseo Playa Hermosa G1 · Contra Mar",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/67f8ec326f3f626abe201e33_321976552.jpg",
    "phone": "+52 755 688 5925"
  }
];

// Confirm the country code with the apartment host before listing a phone number.
export const rentals: Stay[] = [
  {
    "name": "Casa Nanche",
    "area": "Condominio 24 Joyas · House 16",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/6b16fba4d018bd88da62acbe_WhatsApp%20Image%202026-11-30%20at%201.38.39%20PM.jpeg",
    "phone": "+52 755 102 4055",
    "host": "Adam"
  },
  {
    "name": "Casa Juan",
    "area": "Condominio 3, Morrocoy · House 20",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/6b16fc27dd687364f44e684a_WhatsApp%20Image%202026-11-30%20at%201.55.25%20PM.jpeg",
    "phone": "+52 755 102 4055",
    "host": "Adam"
  },
  {
    "name": "Casa Madera",
    "area": "Condominio 24 Joyas · House 3",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/6b16fd0dcb7fee93f650e7a9_WhatsApp%20Image%202026-11-30%20at%2011.54.50%20AM%20(2).jpeg",
    "phone": "+52 755 102 4055",
    "host": "Adam"
  },
  {
    "name": "Casa Golondrinas",
    "area": "Golondrinas 183 · Ixtapa",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/6b16fc875607944640ad2411_WhatsApp%20Image%202026-11-30%20at%2010.42.09%20AM%20(2).jpeg",
    "phone": "+52 755 102 4055",
    "host": "Adam"
  },
  {
    "name": "Casa Palmeras",
    "area": "Condominio 24 Joyas · House 5",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/6b16fee3d2ed8dbc7242a368_WhatsApp%20Image%202026-11-30%20at%2012.08.41%20PM.jpeg",
    "phone": "+52 755 102 4055",
    "host": "Adam"
  },
  {
    "name": "Villa Susi",
    "area": "Paseo del Coacoyul · Ixtapa",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/6b16f8afcac7917e44059317_WhatsApp%20Image%202026-11-30%20at%2010.54.29%20AM.jpeg",
    "phone": "+52 755 102 4055",
    "host": "Adam"
  },
  {
    "name": "Villa Marcos",
    "area": "Paseo del Coacoyul · Ixtapa",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/6b16fa7e2c4fac6e62893db9_WhatsApp%20Image%202026-11-30%20at%2011.45.05%20AM%20(1).jpeg",
    "phone": "+52 755 102 4055",
    "host": "Adam"
  },
  {
    "name": "Apartment Entronque",
    "area": "El Entronque de Ixtapa · Zihuatanejo de Azueta",
    "photo": "https://cdn.prod.website-files.com/671bb57082012a8603a71e2d/6b16fcc27c5e8e547b1c2c12_WhatsApp%20Image%202026-12-01%20at%2011.33.31%20AM%20(3).jpeg"
  }
];
