export type Language = "en" | "si" | "ta";

export type EconomicCenterId =
  | "dambulla"
  | "peliyagoda"
  | "tambuttegama"
  | "nuwara_eliya";

export type CropId =
  | "green_chili"
  | "tomato"
  | "red_onion"
  | "big_onion"
  | "potato"
  | "brinjal"
  | "nadu_paddy";

export type PriceTrend = "rising" | "falling" | "stable";

export type DemandLevel = "High" | "Moderate" | "Low";

export interface LocalizedText {
  en: string;
  si: string;
  ta: string;
}

export interface EconomicCenter {
  id: EconomicCenterId;
  name: LocalizedText;
  shortName: LocalizedText;
  province: string;
  specialty: LocalizedText;
}

export interface CenterPriceQuote {
  centerId: EconomicCenterId;
  minPriceLkr: number;
  maxPriceLkr: number;
  avgPriceLkr: number;
  trend: PriceTrend;
  changePercent7d: number;
  demand: DemandLevel;
  transportNote: LocalizedText;
  updatedAt: string;
}

export interface CropMarketEntry {
  cropId: CropId;
  name: LocalizedText;
  unit: string;
  standardCrateKg: number;
  aliases: string[];
  harvestAdvice: LocalizedText;
  prices: Record<EconomicCenterId, CenterPriceQuote>;
}

export interface DistrictTransportProfile {
  id: string;
  name: LocalizedText;
  /** Distance in km and estimated small lorry/tempo transport rate per kg in LKR to each economic center */
  routes: Record<
    EconomicCenterId,
    {
      distanceKm: number;
      baseTripLkr: number;
      perKgHandlingLkr: number;
    }
  >;
}

export const ECONOMIC_CENTERS: Record<EconomicCenterId, EconomicCenter> = {
  dambulla: {
    id: "dambulla",
    name: {
      en: "Dambulla Dedicated Economic Centre",
      si: "දඹුල්ල විශේෂිත ආර්ථික මධ්‍යස්ථානය",
      ta: "தம்புள்ளை விசேட பொருளாதார மத்திய நிலையம்",
    },
    shortName: {
      en: "Dambulla",
      si: "දඹුල්ල",
      ta: "தம்புள்ளை",
    },
    province: "Central Province",
    specialty: {
      en: "National vegetable & dry-zone wholesale hub",
      si: "ජාතික එළවළු හා වියළි කලාපීය තොග මධ්‍යස්ථානය",
      ta: "தேசிய காய்கறி மற்றும் உலர் வலய மொத்த சந்தை",
    },
  },
  peliyagoda: {
    id: "peliyagoda",
    name: {
      en: "Peliyagoda Manning Wholesale Market",
      si: "පෑලියගොඩ මැනිං තොග වෙළඳපොළ",
      ta: "பேலியகொடை மெனிங் மொத்த சந்தை",
    },
    shortName: {
      en: "Peliyagoda",
      si: "පෑලියගොඩ",
      ta: "பேலியகொடை",
    },
    province: "Western Province",
    specialty: {
      en: "Colombo metro high-volume retail & export buyers",
      si: "කොළඹ ප්‍රධාන තොග හා අපනයන ගැනුම්කරුවන්",
      ta: "கொழும்பு பெருநகர மொத்த மற்றும் ஏற்றுமதி சந்தை",
    },
  },
  tambuttegama: {
    id: "tambuttegama",
    name: {
      en: "Tambuttegama Economic Centre",
      si: "තඹුත්තේගම ආර්ථික මධ්‍යස්ථානය",
      ta: "தம்புத்தேகம பொருளாதார மத்திய நிலையம்",
    },
    shortName: {
      en: "Tambuttegama",
      si: "තඹුත්තේගම",
      ta: "தம்புத்தேகம",
    },
    province: "North Central Province",
    specialty: {
      en: "Rajarata paddy, chili, onion & highland collector hub",
      si: "රජරට වී, මිරිස්, ලූනු හා එළවළු එකතු කිරීමේ මධ්‍යස්ථානය",
      ta: "ரஜரட்ட நெல், மிளகாய், வெங்காயம் சேகரிப்பு மையம்",
    },
  },
  nuwara_eliya: {
    id: "nuwara_eliya",
    name: {
      en: "Nuwara Eliya Economic Centre",
      si: "නුවරඑළිය ආර්ථික මධ්‍යස්ථානය",
      ta: "நுவரெலியா பொருளாதார மத்திய நிலையம்",
    },
    shortName: {
      en: "Nuwara Eliya",
      si: "නුවරඑළිය",
      ta: "நுவரெலியா",
    },
    province: "Central Province",
    specialty: {
      en: "Up-country potato, tomato & cold-chain produce hub",
      si: "උඩරට අර්තාපල්, තක්කාලි හා ශීතකරණ ප්‍රවාහන මධ්‍යස්ථානය",
      ta: "மலையக உருளைக்கிழங்கு, தக்காளி குளிர்பதன சந்தை",
    },
  },
};

export const SRI_LANKA_MARKET_DATA: CropMarketEntry[] = [
  {
    cropId: "green_chili",
    name: {
      en: "Green Chili",
      si: "අමු මිරිස්",
      ta: "பச்சை மிளகாய்",
    },
    unit: "kg",
    standardCrateKg: 25,
    aliases: ["green chili", "chili", "amu miris", "miris", "අමු මිරිස්", "பச்சை மிளகாய்"],
    harvestAdvice: {
      en: "Demand spikes sharply ahead of weekend markets. Harvest early morning and pack in ventilated crates to avoid moisture rot.",
      si: "සති අන්ත වෙළඳපොළ සඳහා ඉල්ලුම ඉහළ යයි. උදෑසන අස්වැන්න නෙලා වාතාශ්‍රය ඇති කූඩවල ඇසුරුම් කරන්න.",
      ta: "வார இறுதி சந்தைகளில் தேவை அதிகரிக்கிறது. அதிகாலையில் அறுவடை செய்து காற்றோட்டமான கூடைகளில் பொதி செய்யவும்.",
    },
    prices: {
      dambulla: {
        centerId: "dambulla",
        minPriceLkr: 560,
        maxPriceLkr: 640,
        avgPriceLkr: 605,
        trend: "rising",
        changePercent7d: 11.4,
        demand: "High",
        transportNote: {
          en: "Peak buyer arrivals 4:00 AM–8:30 AM. Unloading bay fees LKR 120/bag.",
          si: "ගැනුම්කරුවන් පෙ.ව. 4:00–8:30 අතර බහුලයි. බෑමේ ගාස්තු රු. 120/මල්ල.",
          ta: "காலை 4:00–8:30 மணிக்குள் வியாபாரிகள் அதிகம். இறக்கும் கட்டணம் ரூ. 120/மூட்டை.",
        },
        updatedAt: "Today 06:30 AM",
      },
      peliyagoda: {
        centerId: "peliyagoda",
        minPriceLkr: 610,
        maxPriceLkr: 690,
        avgPriceLkr: 650,
        trend: "rising",
        changePercent7d: 9.8,
        demand: "High",
        transportNote: {
          en: "Higher Colombo price, but expect highway toll & extra broker commission (5%).",
          si: "කොළඹ මිල වැඩි වුවත් අධිවේගී ගාස්තු හා 5% තැරැව්කාර කොමිස් සලකන්න.",
          ta: "கொழும்பு விலை அதிகம்; நெடுஞ்சாலைக் கட்டணம் மற்றும் 5% தரகு கட்டணத்தை கணக்கிடவும்.",
        },
        updatedAt: "Today 06:15 AM",
      },
      tambuttegama: {
        centerId: "tambuttegama",
        minPriceLkr: 530,
        maxPriceLkr: 590,
        avgPriceLkr: 560,
        trend: "rising",
        changePercent7d: 8.1,
        demand: "Moderate",
        transportNote: {
          en: "Fast turnaround for Rajarata farmers; lower transport overhead.",
          si: "රජරට ගොවීන්ට ප්‍රවාහන වියදම අඩු සහ ඉක්මන් අලෙවිය.",
          ta: "ரஜரட்ட விவசாயிகளுக்கு குறைந்த போக்குவரத்து செலவு மற்றும் விரைவான விற்பனை.",
        },
        updatedAt: "Today 06:00 AM",
      },
      nuwara_eliya: {
        centerId: "nuwara_eliya",
        minPriceLkr: 580,
        maxPriceLkr: 650,
        avgPriceLkr: 615,
        trend: "stable",
        changePercent7d: 1.8,
        demand: "Moderate",
        transportNote: {
          en: "Hill-country lorry ascent adds diesel cost; best only for nearby estates.",
          si: "කඳුකර මාර්ගයේ ඩීසල් වියදම වැඩියි; අවට ගොවීන්ට වඩාත් සුදුසුයි.",
          ta: "மலையக பாதையில் எரிபொருள் செலவு அதிகம்; அருகிலுள்ளவர்களுக்கு உகந்தது.",
        },
        updatedAt: "Today 06:20 AM",
      },
    },
  },
  {
    cropId: "tomato",
    name: {
      en: "Tomato",
      si: "තක්කාලි",
      ta: "தக்காளி",
    },
    unit: "kg",
    standardCrateKg: 22,
    aliases: ["tomato", "thakkali", "තක්කාලි", "தக்காளி"],
    harvestAdvice: {
      en: "Prices are softening due to heavy Matale & Hanguranketha arrivals. Pick at breaker-pink stage and use rigid plastic crates to avoid 20% bruising loss.",
      si: "මාතලේ හා හඟුරන්කෙත සැපයුම වැඩි නිසා මිල මඳක් පහළ බසී. තැලීම් වළක්වා ගැනීමට දෘඪ ප්ලාස්ටික් කූඩ භාවිතා කරන්න.",
      ta: "மாத்தளை வரத்து அதிகரிப்பால் விலை சற்று குறைகிறது. நசுங்குவதைத் தடுக்க உறுதியான பிளாஸ்டிக் கூடைகளைப் பயன்படுத்தவும்.",
    },
    prices: {
      dambulla: {
        centerId: "dambulla",
        minPriceLkr: 165,
        maxPriceLkr: 210,
        avgPriceLkr: 185,
        trend: "falling",
        changePercent7d: -7.5,
        demand: "Moderate",
        transportNote: {
          en: "Plastic crate rental available at Gate 2 (LKR 45/crate).",
          si: "2 වන දොරටුවේ ප්ලාස්ටික් කූඩ කුලියට ලබාගත හැක (රු. 45/කූඩය).",
          ta: "வாயில் 2-இல் பிளாஸ்டிக் கூடை வாடகைக்கு கிடைக்கும் (ரூ. 45/கூடை).",
        },
        updatedAt: "Today 06:30 AM",
      },
      peliyagoda: {
        centerId: "peliyagoda",
        minPriceLkr: 215,
        maxPriceLkr: 260,
        avgPriceLkr: 235,
        trend: "falling",
        changePercent7d: -5.2,
        demand: "High",
        transportNote: {
          en: "Supermarket grading buyers pay +LKR 25/kg for firm uniform Grade-A fruit.",
          si: "සුපිරි වෙළඳසැල් ගැනුම්කරුවන් A-ශ්‍රේණියේ තක්කාලි සඳහා රු. 25/kg ක් වැඩිපුර ගෙවයි.",
          ta: "சூப்பர்மார்க்கெட் வியாபாரிகள் தரம்-A தக்காளிக்கு கிலோவுக்கு ரூ. 25 கூடுதலாக வழங்குகின்றனர்.",
        },
        updatedAt: "Today 06:15 AM",
      },
      tambuttegama: {
        centerId: "tambuttegama",
        minPriceLkr: 155,
        maxPriceLkr: 195,
        avgPriceLkr: 175,
        trend: "falling",
        changePercent7d: -8.0,
        demand: "Low",
        transportNote: {
          en: "Oversupply reported; consider selling locally or sending firmer lots to Peliyagoda.",
          si: "සැපයුම අධිකයි; දේශීයව විකිණීම හෝ පෑලියගොඩට යැවීම සලකා බලන්න.",
          ta: "வரத்து அதிகம்; உள்ளூரில் விற்கவும் அல்லது உறுதியானவற்றை பேலியகொடைக்கு அனுப்பவும்.",
        },
        updatedAt: "Today 06:00 AM",
      },
      nuwara_eliya: {
        centerId: "nuwara_eliya",
        minPriceLkr: 190,
        maxPriceLkr: 230,
        avgPriceLkr: 210,
        trend: "stable",
        changePercent7d: -1.4,
        demand: "Moderate",
        transportNote: {
          en: "Cool highland climate keeps transit spoilage under 4%.",
          si: "සිසිල් දේශගුණය නිසා ප්‍රවාහනයේදී නරක් වීම 4% ට අඩුය.",
          ta: "குளிர்ந்த காலநிலை காரணமாக போக்குவரத்து சேதம் 4% க்கும் குறைவு.",
        },
        updatedAt: "Today 06:20 AM",
      },
    },
  },
  {
    cropId: "red_onion",
    name: {
      en: "Red Onion",
      si: "රතු ලූනු",
      ta: "சின்ன வெங்காயம்",
    },
    unit: "kg",
    standardCrateKg: 50,
    aliases: ["red onion", "rathu lunu", "sinnakaram", "රතු ලූනු", "சின்ன வெங்காயம்"],
    harvestAdvice: {
      en: "Strong upward price momentum across Jaffna/Puttalam lots. Cure bulbs in dry shade for 3–5 days if you can hold for higher weekend bids.",
      si: "යාපනය හා පුත්තලම තොග සඳහා මිල ඉහළ යයි. සෙවණේ දින 3–5 ක් වියළා තබාගත හැකි නම් ඉහළ මිලක් ගත හැක.",
      ta: "யாழ்ப்பாணம் மற்றும் புத்தளம் வெங்காயத்திற்கு விலை உயர்ந்துள்ளது. 3–5 நாட்கள் நிழலில் உலர்த்தி விற்றால் அதிக லாபம் பெறலாம்.",
    },
    prices: {
      dambulla: {
        centerId: "dambulla",
        minPriceLkr: 360,
        maxPriceLkr: 410,
        avgPriceLkr: 385,
        trend: "rising",
        changePercent7d: 6.9,
        demand: "High",
        transportNote: {
          en: "Well-cured Jaffna & Kalpitiya Sinnan grade fetches top range.",
          si: "හොඳින් වියළූ යාපනය හා කල්පිටි සින්නන් වර්ගයට ඉහළම මිල.",
          ta: "நன்கு உலர்ந்த யாழ்ப்பாணம் மற்றும் கல்பிட்டி சின்ன வெங்காயத்திற்கு உச்ச விலை.",
        },
        updatedAt: "Today 06:30 AM",
      },
      peliyagoda: {
        centerId: "peliyagoda",
        minPriceLkr: 390,
        maxPriceLkr: 440,
        avgPriceLkr: 415,
        trend: "rising",
        changePercent7d: 7.4,
        demand: "High",
        transportNote: {
          en: "Mesh 50kg sacks preferred by Colombo wholesale distributors.",
          si: "කොළඹ තොග ගැනුම්කරුවන් කි.ග්‍රෑ. 50 දැල් මලු ප්‍රිය කරයි.",
          ta: "கொழும்பு வியாபாரிகள் 50 கிலோ வலைப் பைகளை விரும்புகின்றனர்.",
        },
        updatedAt: "Today 06:15 AM",
      },
      tambuttegama: {
        centerId: "tambuttegama",
        minPriceLkr: 345,
        maxPriceLkr: 390,
        avgPriceLkr: 368,
        trend: "rising",
        changePercent7d: 5.1,
        demand: "Moderate",
        transportNote: {
          en: "Direct collector trucks load daily for southern routes.",
          si: "දකුණු පළාත් බෙදාහැරීම් සඳහා දිනපතා ලොරි පැමිණේ.",
          ta: "தென் மாகாண விநியோகத்திற்காக தினசரி லாரிகள் வருகின்றன.",
        },
        updatedAt: "Today 06:00 AM",
      },
      nuwara_eliya: {
        centerId: "nuwara_eliya",
        minPriceLkr: 375,
        maxPriceLkr: 420,
        avgPriceLkr: 398,
        trend: "stable",
        changePercent7d: 2.0,
        demand: "Moderate",
        transportNote: {
          en: "High humidity requires dry tarpaulin cover during ascent.",
          si: "තෙතමනයෙන් ආරක්ෂා කිරීමට ජල ආරක්ෂිත ටාපෝලින් භාවිතා කරන්න.",
          ta: "ஈரப்பதத்திலிருந்து பாதுகாக்க நீர்ப்புகா தார்பாலின் பயன்படுத்தவும்.",
        },
        updatedAt: "Today 06:20 AM",
      },
    },
  },
  {
    cropId: "big_onion",
    name: {
      en: "Big Onion",
      si: "ලොකු ලූනු",
      ta: "பெரிய வெங்காயம்",
    },
    unit: "kg",
    standardCrateKg: 50,
    aliases: ["big onion", "loku lunu", "bombay onion", "ලොකු ලූනු", "பெரிய வெங்காயம்"],
    harvestAdvice: {
      en: "Local Dambulla harvest faces steady import parity. Grade out split or damp bulbs before transport to avoid LKR 30/kg deductions.",
      si: "ආනයනික ලූනු සමඟ තරඟකාරී බැවින් තෙත හෝ පැලුණු ගෙඩි වෙන් කර ප්‍රවාහනය කරන්න.",
      ta: "இறக்குமதி வெங்காயத்துடன் போட்டி நிலவுவதால் ஈரமான அல்லது உடைந்த வெங்காயத்தை அகற்றி அனுப்பவும்.",
    },
    prices: {
      dambulla: {
        centerId: "dambulla",
        minPriceLkr: 240,
        maxPriceLkr: 280,
        avgPriceLkr: 260,
        trend: "stable",
        changePercent7d: 0.8,
        demand: "High",
        transportNote: {
          en: "Primary national clearing center for local Dambulla/Galewela big onion.",
          si: "දඹුල්ල හා ගලේවෙල දේශීය ලොකු ලූනු ප්‍රධාන වෙළඳපොළයි.",
          ta: "தம்புள்ளை மற்றும் கலேவெல உள்ளூர் பெரிய வெங்காயத்திற்கான முக்கிய சந்தை.",
        },
        updatedAt: "Today 06:30 AM",
      },
      peliyagoda: {
        centerId: "peliyagoda",
        minPriceLkr: 255,
        maxPriceLkr: 295,
        avgPriceLkr: 275,
        trend: "stable",
        changePercent7d: 1.2,
        demand: "High",
        transportNote: {
          en: "Compare closely with imported stock pricing before paying long-haul freight.",
          si: "දුර ප්‍රවාහන ගාස්තු ගෙවීමට පෙර ආනයනික මිල සමඟ සසඳා බලන්න.",
          ta: "நீண்ட தூர போக்குவரத்திற்கு முன் இறக்குமதி விலையுடன் ஒப்பிடவும்.",
        },
        updatedAt: "Today 06:15 AM",
      },
      tambuttegama: {
        centerId: "tambuttegama",
        minPriceLkr: 230,
        maxPriceLkr: 265,
        avgPriceLkr: 248,
        trend: "stable",
        changePercent7d: -0.5,
        demand: "Moderate",
        transportNote: {
          en: "Good local demand for dry-cured medium bulbs (45–60mm).",
          si: "හොඳින් වියළූ මධ්‍යම ප්‍රමාණයේ ගෙඩි සඳහා හොඳ ඉල්ලුමක් පවතී.",
          ta: "நன்கு உலர்ந்த நடுத்தர அளவு வெங்காயத்திற்கு நல்ல தேவை உள்ளது.",
        },
        updatedAt: "Today 06:00 AM",
      },
      nuwara_eliya: {
        centerId: "nuwara_eliya",
        minPriceLkr: 250,
        maxPriceLkr: 285,
        avgPriceLkr: 268,
        trend: "stable",
        changePercent7d: 0.4,
        demand: "Low",
        transportNote: {
          en: "Limited wholesale volume compared to Dambulla.",
          si: "දඹුල්ලට සාපේක්ෂව තොග ඉල්ලුම අඩුය.",
          ta: "தம்புள்ளையுடன் ஒப்பிடும்போது மொத்த தேவை குறைவு.",
        },
        updatedAt: "Today 06:20 AM",
      },
    },
  },
  {
    cropId: "potato",
    name: {
      en: "Potato",
      si: "අර්තාපල්",
      ta: "உருளைக்கிழங்கு",
    },
    unit: "kg",
    standardCrateKg: 50,
    aliases: ["potato", "arthapal", "welimada potato", "nuwara eliya potato", "අර්තාපල්", "உருளைக்கிழங்கு"],
    harvestAdvice: {
      en: "Up-country local Granola/Desiree varieties command a strong premium over imports. Brush off wet soil before sacking.",
      si: "දේශීය නුවරඑළිය හා වැලිමඩ අර්තාපල් සඳහා ඉහළ මිලක් පවතී. මලු ගැසීමට පෙර තෙත පස් ඉවත් කරන්න.",
      ta: "நுவரெலியா மற்றும் வெலிமடை உள்ளூர் உருளைக்கிழங்குக்கு அதிக விலை கிடைக்கிறது. ஈர மண்ணை நீக்கி மூட்டை கட்டவும்.",
    },
    prices: {
      dambulla: {
        centerId: "dambulla",
        minPriceLkr: 310,
        maxPriceLkr: 350,
        avgPriceLkr: 330,
        trend: "rising",
        changePercent7d: 4.5,
        demand: "High",
        transportNote: {
          en: "Mixed local & Welimada arrivals clearing rapidly before 9:00 AM.",
          si: "පෙ.ව. 9:00 ට පෙර තොග වේගයෙන් අලෙවි වේ.",
          ta: "காலை 9:00 மணிக்குள் இருப்பு விரைவாக விற்பனையாகிறது.",
        },
        updatedAt: "Today 06:30 AM",
      },
      peliyagoda: {
        centerId: "peliyagoda",
        minPriceLkr: 340,
        maxPriceLkr: 385,
        avgPriceLkr: 362,
        trend: "rising",
        changePercent7d: 5.6,
        demand: "High",
        transportNote: {
          en: "Clean washed Nuwara Eliya grade clears at LKR 375+.",
          si: "පිරිසිදු නුවරඑළිය අර්තාපල් රු. 375+ මිලකට අලෙවි වේ.",
          ta: "சுத்தமான நுவரெலியா உருளைக்கிழங்கு ரூ. 375+ விலையில் விற்கப்படுகிறது.",
        },
        updatedAt: "Today 06:15 AM",
      },
      tambuttegama: {
        centerId: "tambuttegama",
        minPriceLkr: 300,
        maxPriceLkr: 340,
        avgPriceLkr: 320,
        trend: "stable",
        changePercent7d: 1.5,
        demand: "Moderate",
        transportNote: {
          en: "Steady regional retail demand from Anuradhapura traders.",
          si: "අනුරාධපුර වෙළඳුන්ගෙන් ස්ථාවර ඉල්ලුමක් පවතී.",
          ta: "அனுராதபுரம் வியாபாரிகளிடமிருந்து நிலையான தேவை உள்ளது.",
        },
        updatedAt: "Today 06:00 AM",
      },
      nuwara_eliya: {
        centerId: "nuwara_eliya",
        minPriceLkr: 320,
        maxPriceLkr: 365,
        avgPriceLkr: 342,
        trend: "rising",
        changePercent7d: 6.2,
        demand: "High",
        transportNote: {
          en: "Direct farm-gate collector hub for Nuwara Eliya & Welimada growers.",
          si: "නුවරඑළිය හා වැලිමඩ ගොවීන්ට ප්‍රවාහන වියදම අවම ප්‍රධාන මධ්‍යස්ථානයයි.",
          ta: "நுவரெலியா மற்றும் வெலிமடை விவசாயிகளுக்கு குறைந்த செலவில் நேரடி சந்தை.",
        },
        updatedAt: "Today 06:20 AM",
      },
    },
  },
  {
    cropId: "brinjal",
    name: {
      en: "Brinjal",
      si: "වම්බටු",
      ta: "கத்தரிக்காய்",
    },
    unit: "kg",
    standardCrateKg: 25,
    aliases: ["brinjal", "eggplant", "wambatu", "වම්බටු", "கத்தரிக்காய்"],
    harvestAdvice: {
      en: "Sort out shoot-and-fruit-borer damaged pods separately; clean glossy purple pods fetch a LKR 35–50/kg premium.",
      si: "කරල් විදින පණුවන් හානි කළ ගෙඩි වෙන් කරන්න. දිලිසෙන පිරිසිදු දම් වම්බටු සඳහා රු. 35–50/kg ක් වැඩිපුර ලැබේ.",
      ta: "துளைப்பான் தாக்கிய காய்களைத் தனியாகப் பிரிக்கவும். பளபளப்பான ஊதா கத்தரிக்காய்க்கு ரூ. 35–50/கிலோ கூடுதல் விலை கிடைக்கும்.",
    },
    prices: {
      dambulla: {
        centerId: "dambulla",
        minPriceLkr: 190,
        maxPriceLkr: 240,
        avgPriceLkr: 215,
        trend: "rising",
        changePercent7d: 6.4,
        demand: "High",
        transportNote: {
          en: "High morning demand from islandwide vegetable lorries.",
          si: "දිවයින පුරා යන එළවළු ලොරි වලින් උදෑසන ඉහළ ඉල්ලුමක් ඇත.",
          ta: "நாடெங்கிலும் செல்லும் காய்கறி லாரிகளிடம் காலை தேவை அதிகம்.",
        },
        updatedAt: "Today 06:30 AM",
      },
      peliyagoda: {
        centerId: "peliyagoda",
        minPriceLkr: 225,
        maxPriceLkr: 275,
        avgPriceLkr: 250,
        trend: "rising",
        changePercent7d: 5.9,
        demand: "High",
        transportNote: {
          en: "Pack in breathable poly-sacks with newspaper lining to prevent skin scuffing.",
          si: "පොත්ත සීරීම වැළැක්වීමට පුවත්පත් කඩදාසි අතුරා ඇසුරුම් කරන්න.",
          ta: "தோல் உராய்வைத் தடுக்க செய்தித்தாள் அடுக்கி காற்றோட்டப் பைகளில் பொதி செய்யவும்.",
        },
        updatedAt: "Today 06:15 AM",
      },
      tambuttegama: {
        centerId: "tambuttegama",
        minPriceLkr: 180,
        maxPriceLkr: 225,
        avgPriceLkr: 202,
        trend: "stable",
        changePercent7d: 2.1,
        demand: "Moderate",
        transportNote: {
          en: "Consistent dry-zone collector bidding between 5:30 AM and 9:00 AM.",
          si: "පෙ.ව. 5:30 සිට 9:00 දක්වා ස්ථාවර මිලදී ගැනීම් සිදුවේ.",
          ta: "காலை 5:30 முதல் 9:00 மணி வரை நிலையான கொள்முதல் நடைபெறுகிறது.",
        },
        updatedAt: "Today 06:00 AM",
      },
      nuwara_eliya: {
        centerId: "nuwara_eliya",
        minPriceLkr: 210,
        maxPriceLkr: 255,
        avgPriceLkr: 232,
        trend: "stable",
        changePercent7d: 1.4,
        demand: "Moderate",
        transportNote: {
          en: "Lowland produce sells well to estate-sector wholesale stalls.",
          si: "වතු ආශ්‍රිත තොග කඩ සඳහා හොඳ ඉල්ලුමක් පවතී.",
          ta: "தோட்டப் பகுதி மொத்த விற்பனைக் கடைகளில் நல்ல தேவை உள்ளது.",
        },
        updatedAt: "Today 06:20 AM",
      },
    },
  },
  {
    cropId: "nadu_paddy",
    name: {
      en: "Nadu Paddy",
      si: "නාඩු වී",
      ta: "நாடு நெல்",
    },
    unit: "kg",
    standardCrateKg: 65,
    aliases: ["nadu paddy", "paddy", "nadu", "rice", "vee", "nadu vee", "නාඩු වී", "වී", "நாடு நெல்", "நெல்"],
    harvestAdvice: {
      en: "Dry paddy down to 14% moisture before selling to millers; wet paddy (>18% moisture) gets discounted by LKR 12–18/kg.",
      si: "මෝල් හිමියන්ට විකිණීමට පෙර තෙතමනය 14% දක්වා වියළන්න. තෙත වී සඳහා රු. 12–18/kg ක් අඩු කරනු ලැබේ.",
      ta: "ஆலை உரிமையாளர்களுக்கு விற்பதற்கு முன் 14% ஈரப்பதத்திற்கு உலர்த்தவும்; ஈர நெல்லுக்கு ரூ. 12–18/கிலோ கழிக்கப்படும்.",
    },
    prices: {
      dambulla: {
        centerId: "dambulla",
        minPriceLkr: 118,
        maxPriceLkr: 130,
        avgPriceLkr: 124,
        trend: "rising",
        changePercent7d: 3.3,
        demand: "High",
        transportNote: {
          en: "Millers from Marandagahamula & Polonnaruwa actively sourcing dry Nadu.",
          si: "මරඳගහමුල හා පොළොන්නරුව වී මෝල් හිමියන් වියළි නාඩු වී මිලදී ගනී.",
          ta: "மரந்தகஹமுல மற்றும் பொலன்னறுவை ஆலை உரிமையாளர்கள் உலர் நாடு நெல்லை வாங்குகின்றனர்.",
        },
        updatedAt: "Today 06:30 AM",
      },
      peliyagoda: {
        centerId: "peliyagoda",
        minPriceLkr: 122,
        maxPriceLkr: 134,
        avgPriceLkr: 128,
        trend: "stable",
        changePercent7d: 1.6,
        demand: "Moderate",
        transportNote: {
          en: "Usually milled rice trades here; raw paddy best routed to Marandagahamula/Tambuttegama millers.",
          si: "මෙහි බොහෝ විට සහල් අලෙවි වන බැවින් අමු වී මෝල් වෙත යැවීම වඩාත් ලාභදායී වේ.",
          ta: "இங்கு அரிசி வர்த்தகம் அதிகம்; நெல்லை நேரடியாக ஆலைகளுக்கு அனுப்புவது லாபகரமானது.",
        },
        updatedAt: "Today 06:15 AM",
      },
      tambuttegama: {
        centerId: "tambuttegama",
        minPriceLkr: 120,
        maxPriceLkr: 132,
        avgPriceLkr: 126,
        trend: "rising",
        changePercent7d: 4.1,
        demand: "High",
        transportNote: {
          en: "Direct PMB & private mill collection points near Tambuttegama junction.",
          si: "තඹුත්තේගම අවට වී මෝල් හා රජයේ මිලදී ගැනීමේ මධ්‍යස්ථාන සක්‍රීයයි.",
          ta: "தம்புத்தேகம சந்திப்பு அருகே நேரடி ஆலை மற்றும் அரச கொள்முதல் நிலையங்கள் உள்ளன.",
        },
        updatedAt: "Today 06:00 AM",
      },
      nuwara_eliya: {
        centerId: "nuwara_eliya",
        minPriceLkr: 116,
        maxPriceLkr: 126,
        avgPriceLkr: 121,
        trend: "stable",
        changePercent7d: 0.0,
        demand: "Low",
        transportNote: {
          en: "Not a major paddy hub; avoid hauling raw paddy uphill.",
          si: "ප්‍රධාන වී මධ්‍යස්ථානයක් නොවන බැවින් කඳුකරයට ප්‍රවාහනය නොකරන්න.",
          ta: "முக்கிய நெல் சந்தை அல்ல; மலைப்பகுதிக்கு நெல்லைக் கொண்டு செல்ல வேண்டாம்.",
        },
        updatedAt: "Today 06:20 AM",
      },
    },
  },
];

export const DISTRICT_TRANSPORT_PROFILES: DistrictTransportProfile[] = [
  {
    id: "kurunegala",
    name: { en: "Kurunegala", si: "කුරුණෑගල", ta: "குருநாகல்" },
    routes: {
      dambulla: { distanceKm: 58, baseTripLkr: 4500, perKgHandlingLkr: 4 },
      peliyagoda: { distanceKm: 92, baseTripLkr: 7200, perKgHandlingLkr: 5 },
      tambuttegama: { distanceKm: 76, baseTripLkr: 5800, perKgHandlingLkr: 4 },
      nuwara_eliya: { distanceKm: 135, baseTripLkr: 11500, perKgHandlingLkr: 6 },
    },
  },
  {
    id: "anuradhapura",
    name: { en: "Anuradhapura", si: "අනුරාධපුරය", ta: "அனுராதபுரம்" },
    routes: {
      dambulla: { distanceKm: 66, baseTripLkr: 5200, perKgHandlingLkr: 4 },
      peliyagoda: { distanceKm: 198, baseTripLkr: 14500, perKgHandlingLkr: 6 },
      tambuttegama: { distanceKm: 24, baseTripLkr: 2400, perKgHandlingLkr: 3 },
      nuwara_eliya: { distanceKm: 185, baseTripLkr: 15200, perKgHandlingLkr: 7 },
    },
  },
  {
    id: "matale",
    name: { en: "Matale", si: "මාතලේ", ta: "மாத்தளை" },
    routes: {
      dambulla: { distanceKm: 46, baseTripLkr: 3800, perKgHandlingLkr: 4 },
      peliyagoda: { distanceKm: 138, baseTripLkr: 10800, perKgHandlingLkr: 5 },
      tambuttegama: { distanceKm: 105, baseTripLkr: 8200, perKgHandlingLkr: 5 },
      nuwara_eliya: { distanceKm: 102, baseTripLkr: 9200, perKgHandlingLkr: 6 },
    },
  },
  {
    id: "polonnaruwa",
    name: { en: "Polonnaruwa", si: "පොළොන්නරුව", ta: "பொலன்னறுவை" },
    routes: {
      dambulla: { distanceKm: 68, baseTripLkr: 5400, perKgHandlingLkr: 4 },
      peliyagoda: { distanceKm: 215, baseTripLkr: 15800, perKgHandlingLkr: 6 },
      tambuttegama: { distanceKm: 108, baseTripLkr: 8400, perKgHandlingLkr: 5 },
      nuwara_eliya: { distanceKm: 175, baseTripLkr: 14800, perKgHandlingLkr: 7 },
    },
  },
  {
    id: "nuwara_eliya",
    name: { en: "Nuwara Eliya", si: "නුවරඑළිය", ta: "நுவரெலியா" },
    routes: {
      dambulla: { distanceKm: 132, baseTripLkr: 10600, perKgHandlingLkr: 6 },
      peliyagoda: { distanceKm: 162, baseTripLkr: 13500, perKgHandlingLkr: 6 },
      tambuttegama: { distanceKm: 195, baseTripLkr: 15500, perKgHandlingLkr: 7 },
      nuwara_eliya: { distanceKm: 12, baseTripLkr: 1800, perKgHandlingLkr: 3 },
    },
  },
  {
    id: "badulla",
    name: { en: "Badulla / Welimada", si: "බදුල්ල / වැලිමඩ", ta: "பதுளை / வெலிமடை" },
    routes: {
      dambulla: { distanceKm: 155, baseTripLkr: 12400, perKgHandlingLkr: 6 },
      peliyagoda: { distanceKm: 210, baseTripLkr: 16500, perKgHandlingLkr: 7 },
      tambuttegama: { distanceKm: 220, baseTripLkr: 17500, perKgHandlingLkr: 7 },
      nuwara_eliya: { distanceKm: 48, baseTripLkr: 4200, perKgHandlingLkr: 4 },
    },
  },
  {
    id: "puttalam",
    name: { en: "Puttalam / Kalpitiya", si: "පුත්තලම / කල්පිටිය", ta: "புத்தளம் / கல்பிட்டி" },
    routes: {
      dambulla: { distanceKm: 118, baseTripLkr: 9200, perKgHandlingLkr: 5 },
      peliyagoda: { distanceKm: 125, baseTripLkr: 9600, perKgHandlingLkr: 5 },
      tambuttegama: { distanceKm: 78, baseTripLkr: 6200, perKgHandlingLkr: 4 },
      nuwara_eliya: { distanceKm: 215, baseTripLkr: 17200, perKgHandlingLkr: 7 },
    },
  },
  {
    id: "jaffna",
    name: { en: "Jaffna", si: "යාපනය", ta: "யாழ்ப்பாணம்" },
    routes: {
      dambulla: { distanceKm: 248, baseTripLkr: 18500, perKgHandlingLkr: 7 },
      peliyagoda: { distanceKm: 385, baseTripLkr: 28000, perKgHandlingLkr: 8 },
      tambuttegama: { distanceKm: 215, baseTripLkr: 16200, perKgHandlingLkr: 6 },
      nuwara_eliya: { distanceKm: 375, baseTripLkr: 29500, perKgHandlingLkr: 9 },
    },
  },
  {
    id: "hambantota",
    name: { en: "Hambantota", si: "හම්බන්තොට", ta: "ஹம்பாந்தோட்டை" },
    routes: {
      dambulla: { distanceKm: 235, baseTripLkr: 17800, perKgHandlingLkr: 7 },
      peliyagoda: { distanceKm: 232, baseTripLkr: 16800, perKgHandlingLkr: 6 },
      tambuttegama: { distanceKm: 295, baseTripLkr: 22500, perKgHandlingLkr: 8 },
      nuwara_eliya: { distanceKm: 195, baseTripLkr: 16200, perKgHandlingLkr: 7 },
    },
  },
  {
    id: "kandy",
    name: { en: "Kandy", si: "මහනුවර", ta: "கண்டி" },
    routes: {
      dambulla: { distanceKm: 72, baseTripLkr: 5800, perKgHandlingLkr: 4 },
      peliyagoda: { distanceKm: 112, baseTripLkr: 9000, perKgHandlingLkr: 5 },
      tambuttegama: { distanceKm: 132, baseTripLkr: 10500, perKgHandlingLkr: 5 },
      nuwara_eliya: { distanceKm: 75, baseTripLkr: 6800, perKgHandlingLkr: 5 },
    },
  },
];
