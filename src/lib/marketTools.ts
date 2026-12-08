import {
  DISTRICT_TRANSPORT_PROFILES,
  ECONOMIC_CENTERS,
  SRI_LANKA_MARKET_DATA,
  type CropMarketEntry,
  type DistrictTransportProfile,
  type EconomicCenterId,
} from "@/data/sriLankaMarketData";

function normalizeToken(value: string): string {
  return value.trim().toLowerCase().replace(/[_-]+/g, " ");
}

export function resolveCropEntry(cropName: string): CropMarketEntry | null {
  const query = normalizeToken(cropName);
  if (!query) return null;

  for (const crop of SRI_LANKA_MARKET_DATA) {
    if (normalizeToken(crop.cropId) === query) return crop;
    if (normalizeToken(crop.name.en) === query) return crop;
    if (normalizeToken(crop.name.si) === query) return crop;
    if (normalizeToken(crop.name.ta) === query) return crop;
    if (crop.aliases.some((alias) => normalizeToken(alias) === query)) return crop;
  }

  // Fuzzy substring fallback so "chilies", "green chillies", "tomatoes", etc. resolve cleanly
  for (const crop of SRI_LANKA_MARKET_DATA) {
    const haystack = [
      crop.cropId,
      crop.name.en,
      crop.name.si,
      crop.name.ta,
      ...crop.aliases,
    ].map(normalizeToken);
    if (haystack.some((item) => item.includes(query) || query.includes(item))) {
      return crop;
    }
  }

  return null;
}

export function resolveEconomicCenterId(
  marketCenter?: string
): EconomicCenterId | null {
  if (!marketCenter || !marketCenter.trim()) return null;
  const query = normalizeToken(marketCenter);
  const centerIds = Object.keys(ECONOMIC_CENTERS) as EconomicCenterId[];

  for (const id of centerIds) {
    const center = ECONOMIC_CENTERS[id];
    const candidates = [
      id,
      center.shortName.en,
      center.shortName.si,
      center.shortName.ta,
      center.name.en,
    ].map(normalizeToken);
    if (
      candidates.some(
        (candidate) => candidate.includes(query) || query.includes(candidate)
      )
    ) {
      return id;
    }
  }
  return null;
}

export function resolveDistrictProfile(
  district: string
): DistrictTransportProfile {
  const query = normalizeToken(district);
  for (const profile of DISTRICT_TRANSPORT_PROFILES) {
    const candidates = [
      profile.id,
      profile.name.en,
      profile.name.si,
      profile.name.ta,
    ].map(normalizeToken);
    if (
      candidates.some(
        (candidate) => candidate.includes(query) || query.includes(candidate)
      )
    ) {
      return profile;
    }
  }

  // Default balanced Sri Lankan mid-country baseline if an unlisted district is given
  return {
    id: query || "sri_lanka_general",
    name: {
      en: district.trim() || "Sri Lanka (General)",
      si: district.trim() || "ශ්‍රී ලංකාව",
      ta: district.trim() || "இலங்கை",
    },
    routes: {
      dambulla: { distanceKm: 110, baseTripLkr: 8800, perKgHandlingLkr: 5 },
      peliyagoda: { distanceKm: 140, baseTripLkr: 11200, perKgHandlingLkr: 5 },
      tambuttegama: { distanceKm: 130, baseTripLkr: 10200, perKgHandlingLkr: 5 },
      nuwara_eliya: { distanceKm: 150, baseTripLkr: 12500, perKgHandlingLkr: 6 },
    },
  };
}

export interface WholesalePriceToolResult {
  found: boolean;
  cropId?: string;
  cropName?: string;
  unit?: string;
  harvestAdvice?: string;
  highestPayingCenter?: {
    centerId: EconomicCenterId;
    centerName: string;
    avgPriceLkr: number;
    minPriceLkr: number;
    maxPriceLkr: number;
    trend: string;
    changePercent7d: number;
  };
  centers: Array<{
    centerId: EconomicCenterId;
    centerName: string;
    minPriceLkr: number;
    maxPriceLkr: number;
    avgPriceLkr: number;
    trend: string;
    changePercent7d: number;
    demand: string;
    transportNote: string;
    updatedAt: string;
  }>;
  availableCrops?: string[];
}

export function getWholesalePrices(
  cropName: string,
  marketCenter?: string
): WholesalePriceToolResult {
  const crop = resolveCropEntry(cropName);
  if (!crop) {
    return {
      found: false,
      centers: [],
      availableCrops: SRI_LANKA_MARKET_DATA.map((c) => c.name.en),
    };
  }

  const centerFilter = resolveEconomicCenterId(marketCenter);
  const centerIds: EconomicCenterId[] = centerFilter
    ? [centerFilter]
    : ["dambulla", "peliyagoda", "tambuttegama", "nuwara_eliya"];

  const centers = centerIds.map((centerId) => {
    const quote = crop.prices[centerId];
    return {
      centerId,
      centerName: ECONOMIC_CENTERS[centerId].shortName.en,
      minPriceLkr: quote.minPriceLkr,
      maxPriceLkr: quote.maxPriceLkr,
      avgPriceLkr: quote.avgPriceLkr,
      trend: quote.trend,
      changePercent7d: quote.changePercent7d,
      demand: quote.demand,
      transportNote: quote.transportNote.en,
      updatedAt: quote.updatedAt,
    };
  });

  // Always compute highest paying across all 4 economic centers for strategic context
  const allQuotes = (
    ["dambulla", "peliyagoda", "tambuttegama", "nuwara_eliya"] as EconomicCenterId[]
  ).map((id) => ({
    ...crop.prices[id],
    centerName: ECONOMIC_CENTERS[id].shortName.en,
  }));

  allQuotes.sort((a, b) => b.avgPriceLkr - a.avgPriceLkr);
  const top = allQuotes[0];

  return {
    found: true,
    cropId: crop.cropId,
    cropName: `${crop.name.en} (${crop.name.si})`,
    unit: crop.unit,
    harvestAdvice: crop.harvestAdvice.en,
    highestPayingCenter: {
      centerId: top.centerId,
      centerName: top.centerName,
      avgPriceLkr: top.avgPriceLkr,
      minPriceLkr: top.minPriceLkr,
      maxPriceLkr: top.maxPriceLkr,
      trend: top.trend,
      changePercent7d: top.changePercent7d,
    },
    centers,
  };
}

export interface HarvestProfitToolResult {
  found: boolean;
  cropName?: string;
  district?: string;
  estimatedKg?: number;
  bestNetMarket?: {
    centerId: EconomicCenterId;
    centerName: string;
    avgPriceLkrPerKg: number;
    grossRevenueLkr: number;
    estimatedTransportAndHandlingLkr: number;
    estimatedNetRevenueLkr: number;
    netPricePerKgLkr: number;
    distanceKm: number;
    trend: string;
    changePercent7d: number;
  };
  marketComparison: Array<{
    centerId: EconomicCenterId;
    centerName: string;
    avgPriceLkrPerKg: number;
    grossRevenueLkr: number;
    estimatedTransportAndHandlingLkr: number;
    estimatedNetRevenueLkr: number;
    netPricePerKgLkr: number;
    distanceKm: number;
    trend: string;
  }>;
  availableCrops?: string[];
}

export function calculateHarvestProfit(
  cropName: string,
  estimatedKg: number,
  district: string
): HarvestProfitToolResult {
  const crop = resolveCropEntry(cropName);
  if (!crop) {
    return {
      found: false,
      marketComparison: [],
      availableCrops: SRI_LANKA_MARKET_DATA.map((c) => c.name.en),
    };
  }

  const safeKg = Number.isFinite(estimatedKg) && estimatedKg > 0 ? estimatedKg : 100;
  const districtProfile = resolveDistrictProfile(district);
  const centerIds: EconomicCenterId[] = [
    "dambulla",
    "peliyagoda",
    "tambuttegama",
    "nuwara_eliya",
  ];

  const comparison = centerIds.map((centerId) => {
    const quote = crop.prices[centerId];
    const route = districtProfile.routes[centerId];
    // For larger loads (>500kg), a second shared/larger lorry tier increases base transport modestly
    const vehicleFactor = safeKg > 1000 ? 1.45 : safeKg > 500 ? 1.2 : 1;
    const transportCost = Math.round(
      route.baseTripLkr * vehicleFactor + safeKg * route.perKgHandlingLkr
    );
    const grossRevenue = Math.round(safeKg * quote.avgPriceLkr);
    const netRevenue = grossRevenue - transportCost;

    return {
      centerId,
      centerName: ECONOMIC_CENTERS[centerId].shortName.en,
      avgPriceLkrPerKg: quote.avgPriceLkr,
      grossRevenueLkr: grossRevenue,
      estimatedTransportAndHandlingLkr: transportCost,
      estimatedNetRevenueLkr: netRevenue,
      netPricePerKgLkr: Math.round(netRevenue / safeKg),
      distanceKm: route.distanceKm,
      trend: quote.trend,
      changePercent7d: quote.changePercent7d,
    };
  });

  comparison.sort((a, b) => b.estimatedNetRevenueLkr - a.estimatedNetRevenueLkr);
  const best = comparison[0];

  return {
    found: true,
    cropName: `${crop.name.en} (${crop.name.si})`,
    district: districtProfile.name.en,
    estimatedKg: safeKg,
    bestNetMarket: best,
    marketComparison: comparison.map(
      ({
        centerId,
        centerName,
        avgPriceLkrPerKg,
        grossRevenueLkr,
        estimatedTransportAndHandlingLkr,
        estimatedNetRevenueLkr,
        netPricePerKgLkr,
        distanceKm,
        trend,
      }) => ({
        centerId,
        centerName,
        avgPriceLkrPerKg,
        grossRevenueLkr,
        estimatedTransportAndHandlingLkr,
        estimatedNetRevenueLkr,
        netPricePerKgLkr,
        distanceKm,
        trend,
      })
    ),
  };
}
