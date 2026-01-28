// Konfigurierbare Preislogik für Fliesenarbeiten

export const ROOM_TYPES = {
  bad: {
    id: "bad",
    label: "Bad",
    icon: "bath",
  },
  wohnbereich: {
    id: "wohnbereich",
    label: "Wohnbereich",
    icon: "sofa",
  },
  aussenbereich: {
    id: "aussenbereich",
    label: "Außenbereich",
    icon: "trees",
  },
} as const;

export type RoomType = keyof typeof ROOM_TYPES;

// Ausstattungslevel
export const QUALITY_LEVELS = {
  comfort: {
    id: "comfort",
    label: "Comfort",
    description: "Hochwertige Standardausführung",
    multiplier: 1.0,
  },
  exklusiv: {
    id: "exklusiv",
    label: "Exklusiv",
    description: "Premium-Ausführung mit hochwertigen Materialien",
    multiplier: 1.5,
  },
} as const;

export type QualityLevel = keyof typeof QUALITY_LEVELS;

// Bodenfliesen-Typen
export const FLOOR_TILE_TYPES = {
  normal: {
    id: "normal",
    label: "Normale Bodenfliesen",
    description: "Standardgröße bis 60x60 cm",
    pricePerSqm: { comfort: 45, exklusiv: 65 },
  },
  gross: {
    id: "gross",
    label: "Große Bodenfliesen",
    description: "XXL-Fliesen ab 60x120 cm",
    pricePerSqm: { comfort: 55, exklusiv: 80 },
  },
  mosaik: {
    id: "mosaik",
    label: "Mosaik",
    description: "Kleine Mosaikfliesen, aufwendige Verlegung",
    pricePerSqm: { comfort: 75, exklusiv: 110 },
  },
} as const;

export type FloorTileType = keyof typeof FLOOR_TILE_TYPES;

// Wandfliesen-Typen
export const WALL_TILE_TYPES = {
  normal: {
    id: "normal",
    label: "30 x 60 cm",
    description: "Normale Wandfliesen",
    pricePerSqm: { comfort: 50, exklusiv: 75 },
  },
  gross: {
    id: "gross",
    label: "60 x 120 cm",
    description: "Große Wandfliesen",
    pricePerSqm: { comfort: 65, exklusiv: 95 },
  },
  mosaik: {
    id: "mosaik",
    label: "Mosaik",
    description: "Mosaikfliesen für die Wand",
    pricePerSqm: { comfort: 85, exklusiv: 125 },
  },
} as const;

export type WallTileType = keyof typeof WALL_TILE_TYPES;

// Verlegemuster
export const PATTERNS = {
  standard: {
    id: "standard",
    label: "Standard",
    description: "Klassische, gerade Verlegung",
    additionalPerSqm: 0,
  },
  diagonal: {
    id: "diagonal",
    label: "Diagonal",
    description: "45° versetzte Verlegung",
    additionalPerSqm: 12,
  },
  fischgraet: {
    id: "fischgraet",
    label: "Fischgrät / Holzoptik",
    description: "Aufwendiges Fischgrätmuster",
    additionalPerSqm: 20,
  },
  versatz: {
    id: "versatz",
    label: "Versatz / Halbverband",
    description: "Versetzte Fugen",
    additionalPerSqm: 8,
  },
} as const;

export type PatternType = keyof typeof PATTERNS;

// Bad-Ausstattung Preise
export const BATHROOM_ITEMS = {
  wc: {
    id: "wc",
    label: "WC",
    price: { comfort: 350, exklusiv: 550 },
  },
  waschbecken: {
    id: "waschbecken",
    label: "Waschbecken",
    price: { comfort: 280, exklusiv: 450 },
  },
  dusche: {
    id: "dusche",
    label: "Dusche",
    price: { comfort: 600, exklusiv: 950 },
  },
  badewanne: {
    id: "badewanne",
    label: "Badewanne",
    price: { comfort: 450, exklusiv: 750 },
  },
} as const;

export type BathroomItem = keyof typeof BATHROOM_ITEMS;

// Duscharten
export const SHOWER_TYPES = {
  duschrinne: {
    id: "duschrinne",
    label: "Duschrinne",
    description: "Bodengleiche Dusche mit Ablaufrinne",
    price: { comfort: 380, exklusiv: 580 },
  },
  duschtasse: {
    id: "duschtasse",
    label: "Duschtasse",
    description: "Klassische Duschwanne",
    price: { comfort: 220, exklusiv: 350 },
  },
} as const;

export type ShowerType = keyof typeof SHOWER_TYPES;

// Duschabtrennungen
export const SHOWER_ENCLOSURES = {
  keine: {
    id: "keine",
    label: "Keine Duschabtrennung",
    price: { comfort: 0, exklusiv: 0 },
  },
  einseitig: {
    id: "einseitig",
    label: "Einseitige Duschabtrennung",
    description: "Eine Glaswand",
    price: { comfort: 450, exklusiv: 750 },
  },
  zweiseitig: {
    id: "zweiseitig",
    label: "Zweiseitige Duschabtrennung",
    description: "Eck-Lösung mit zwei Glaswänden",
    price: { comfort: 750, exklusiv: 1200 },
  },
  dreiseitig: {
    id: "dreiseitig",
    label: "Dreiseitige Duschabtrennung",
    description: "U-Form mit drei Glaswänden",
    price: { comfort: 1100, exklusiv: 1800 },
  },
} as const;

export type ShowerEnclosure = keyof typeof SHOWER_ENCLOSURES;

// Abrissarbeiten Fixkosten
export const DEMOLITION_COST = {
  comfort: 800,
  exklusiv: 1200,
};

// Poolbau Fixkosten
export const POOL_COST = {
  comfort: 2500,
  exklusiv: 4500,
};

// Varianz für Preisanzeige (±)
export const PRICE_VARIANCE_PERCENT = 0.15; // 15% Varianz

export interface RoomConfig {
  id: string;
  roomType: RoomType;
  qualityLevel: QualityLevel;
  
  // Abrissarbeiten
  hasDemolition: boolean;
  
  // Bodenfliesen
  floorArea: number;
  floorTileType: FloorTileType;
  floorPattern: PatternType;
  
  // Wandfliesen
  hasWallTiles: boolean;
  wallArea?: number;
  wallTileType?: WallTileType;
  wallPattern?: PatternType;
  
  // Bad-spezifisch
  bathroomItems?: BathroomItem[];
  showerType?: ShowerType;
  showerEnclosure?: ShowerEnclosure;
  
  // Außenbereich-spezifisch
  hasPool?: boolean;
}

export function calculateRoomPrice(config: RoomConfig): number {
  const quality = config.qualityLevel;
  let total = 0;

  // Abrissarbeiten
  if (config.hasDemolition) {
    total += DEMOLITION_COST[quality];
  }

  // Bodenfliesen
  const floorTile = FLOOR_TILE_TYPES[config.floorTileType];
  const floorPattern = PATTERNS[config.floorPattern];
  total += config.floorArea * (floorTile.pricePerSqm[quality] + floorPattern.additionalPerSqm);

  // Wandfliesen
  if (config.hasWallTiles && config.wallArea && config.wallArea > 0 && config.wallTileType) {
    const wallTile = WALL_TILE_TYPES[config.wallTileType];
    const wallPattern = PATTERNS[config.wallPattern || "standard"];
    total += config.wallArea * (wallTile.pricePerSqm[quality] + wallPattern.additionalPerSqm);
  }

  // Bad-Ausstattung
  if (config.roomType === "bad" && config.bathroomItems) {
    for (const item of config.bathroomItems) {
      total += BATHROOM_ITEMS[item].price[quality];
      
      // Dusch-Zusatzoptionen
      if (item === "dusche") {
        if (config.showerType) {
          total += SHOWER_TYPES[config.showerType].price[quality];
        }
        if (config.showerEnclosure) {
          total += SHOWER_ENCLOSURES[config.showerEnclosure].price[quality];
        }
      }
    }
  }

  // Pool
  if (config.roomType === "aussenbereich" && config.hasPool) {
    total += POOL_COST[quality];
  }

  return Math.round(total);
}

export function calculateTotalPrice(rooms: RoomConfig[]): { min: number; max: number; average: number } {
  const total = rooms.reduce((sum, room) => sum + calculateRoomPrice(room), 0);
  const variance = total * PRICE_VARIANCE_PERCENT;

  return {
    min: Math.round(total - variance),
    max: Math.round(total + variance),
    average: Math.round(total),
  };
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}
