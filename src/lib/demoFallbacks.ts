import type { Language } from "@/data/sriLankaMarketData";
import {
  calculateHarvestProfit,
  getWholesalePrices,
} from "@/lib/marketTools";
import type {
  BuyerListingDraft,
  CropDiagnosisResult,
  GeneratedListingResult,
  MarketAdvisorRecommendation,
  ToolCallTraceEntry,
} from "@/types/govi";

export function buildDemoDiagnosis(
  language: Language,
  sampleHint: string
): CropDiagnosisResult {
  const hint = sampleHint.toLowerCase();

  if (hint.includes("tomato") || hint.includes("blight")) {
    if (language === "si") {
      return {
        cropIdentified: "තක්කාලි (Tomato)",
        diseaseOrPestName: "Early Blight (Alternaria solani)",
        localSriLankanName: "තක්කාලි මුල් අංගමාරය / කොළ පුල්ලි රෝගය",
        severity: "Moderate",
        confidencePercentage: 91,
        immediateActionSteps: [
          "රෝගී පහළ කොළ කඩා වගාවෙන් ඉවත් කර පුළුස්සා දමන්න.",
          "සවස් කාලයේ කොළ මත ජලය ඉසීම නවතා පාදමට පමණක් ජලය දමන්න.",
          "රෝපණ පරතරය වැඩි කර පැල අතර වාතාශ්‍රය වැඩි කරන්න.",
          "දින 7 කට පසු නව කොළවල පුල්ලි පැතිරේදැයි පරීක්ෂා කරන්න.",
        ],
        organicTreatment:
          "කොහොඹ තෙල් මිශ්‍රණය (වතුර ලීටර් 10 කට කොහොඹ තෙල් 30ml + සබන් දියර බිංදු 5) හෝ සුදුළූණු–ඉඟුරු සාරය උදෑසන ඉසින්න.",
        chemicalTreatment:
          "කෘෂිකර්ම දෙපාර්තමේන්තුව නිර්දේශිත Mancozeb 80% WP (ලීටර් 10 කට ග්‍රෑම් 20) හෝ Chlorothalonil ඉසින්න. පූර්ව අස්වනු ආරක්ෂණ කාලය (PHI): දින 7 ක් අස්වැන්න නෙලීමට පෙර රැඳී සිටින්න.",
        harvestImpactAdvice:
          "රෝගය පත්‍රවල පමණක් බැවින් ක්ෂණිකව නෙලීම අවශ්‍ය නැත. ආරක්ෂිත පත්‍ර ප්‍රතිකාරයෙන් පසු ඉදුණු ගෙඩි වෙළඳපොළට යවන්න.",
        spokenSummary:
          "ඔබේ තක්කාලි වගාවේ මුල් අංගමාරය හෙවත් කොළ පුල්ලි රෝගය හඳුනාගෙන ඇත. රෝගී පහළ කොළ ඉවත් කර කොහොඹ තෙල් හෝ නිර්දේශිත දිලීර නාශක යොදන්න.",
      };
    }
    if (language === "ta") {
      return {
        cropIdentified: "தக்காளி (Tomato)",
        diseaseOrPestName: "Early Blight (Alternaria solani)",
        localSriLankanName: "தக்காளி ஆரம்பகால கருகல் நோய்",
        severity: "Moderate",
        confidencePercentage: 91,
        immediateActionSteps: [
          "பாதிக்கப்பட்ட கீழ் இலைகளை உடனடியாக அகற்றி வயலுக்கு வெளியே எரிக்கவும்.",
          "இலைகளின் மீது நீர் தெளிப்பதைத் தவிர்த்து வேர்ப்பகுதிக்கு மட்டும் நீர் பாய்ச்சவும்.",
          "செடிகளுக்கு இடையில் காற்றோட்டத்தை அதிகரிக்க களைகளை அகற்றவும்.",
          "7 நாட்களுக்குப் பிறகு புதிய இலைகளில் புள்ளிகள் உள்ளதா எனப் பரிசோதிக்கவும்.",
        ],
        organicTreatment:
          "10 லிட்டர் தண்ணீரில் 30 மி.லி வேப்ப எண்ணெய் மற்றும் சிறிது சோப்பு கலந்து அதிகாலையில் தெளிக்கவும்.",
        chemicalTreatment:
          "விவசாயத் திணைக்களம் பரிந்துரைத்த Mancozeb 80% WP (10L நீருக்கு 20g) தெளிக்கவும். அறுவடைக்கு முன் பாதுகாப்பு காலம் (PHI): 7 நாட்கள்.",
        harvestImpactAdvice:
          "தற்போது இலைகளில் மட்டுமே பாதிப்பு உள்ளதால், சிகிச்சைக்குப் பிறகு முதிர்ந்த பழங்களை அறுவடை செய்யலாம்.",
        spokenSummary:
          "உங்கள் தக்காளி செடியில் ஆரம்பகால கருகல் நோய் கண்டறியப்பட்டுள்ளது. பாதிக்கப்பட்ட கீழ் இலைகளை அகற்றி வேப்ப எண்ணெய் அல்லது பரிந்துரைக்கப்பட்ட பூஞ்சாணக் கொல்லியைப் பயன்படுத்தவும்.",
      };
    }
    return {
      cropIdentified: "Tomato",
      diseaseOrPestName: "Early Blight (Alternaria solani)",
      localSriLankanName: "Thakkali Kola Pulli / Early Blight",
      severity: "Moderate",
      confidencePercentage: 91,
      immediateActionSteps: [
        "Prune and destroy infected lower leaves away from the field immediately.",
        "Switch from overhead watering to root-zone irrigation in the morning only.",
        "Clear surrounding weeds to improve airflow between tomato stakes.",
        "Re-inspect upper canopy leaves after 7 days for new target-ring spots.",
      ],
      organicTreatment:
        "Spray Neem (Kohomba) oil emulsion (30 ml neem oil + 5 drops mild liquid soap per 10 L water) early morning, or apply Trichoderma bio-fungicide around the root collar.",
      chemicalTreatment:
        "DOA-recommended Mancozeb 80% WP (20 g per 10 L water) or Chlorothalonil 75% WP. Pre-Harvest Interval (PHI): wait at least 7 days after spraying before picking ripe fruit.",
      harvestImpactAdvice:
        "Treat first rather than emergency harvesting—fruit remains marketable once leaf spread is halted and the 7-day safety interval is observed.",
      spokenSummary:
        "Your tomato leaf shows classic concentric rings of Early Blight at moderate risk. Remove affected lower leaves right away and apply Neem oil or DOA-recommended Mancozeb.",
    };
  }

  if (hint.includes("paddy") || hint.includes("rice") || hint.includes("blast")) {
    if (language === "si") {
      return {
        cropIdentified: "වී / නාඩු වී (Paddy Rice)",
        diseaseOrPestName: "Rice Leaf Blast (Magnaporthe oryzae)",
        localSriLankanName: "ගොයම් කොළ පාළුව / බ්ලාස්ට් රෝගය",
        severity: "Critical",
        confidencePercentage: 93,
        immediateActionSteps: [
          "වහාම යූරියා (නයිට්‍රජන්) පොහොර යෙදීම තාවකාලිකව නවතන්න.",
          "ලියැද්දේ ජල මට්ටම සෙන්ටිමීටර 3–5 ක් පමණ ස්ථාවරව පවත්වා ගන්න.",
          "වැඩිපුර ආසාදිත මූලික පඳුරු ඉවත් කර පැතිරීම පාලනය කරන්න.",
          "කරල් පීදෙන අවස්ථාවේ කරල් පාළුව (Neck Blast) ඇතිවේදැයි පරීක්ෂා කරන්න.",
        ],
        organicTreatment:
          "හෙක්ටයාරයකට කොහොඹ පුන්නක්කු හෝ දැව අළු සුළු ප්‍රමාණයක් පොටෑසියම් ශක්තිය සඳහා යොදන්න. Pseudomonas fluorescens ජෛව ඉසිනය භාවිතා කළ හැක.",
        chemicalTreatment:
          "කෘෂිකර්ම දෙපාර්තමේන්තුව නිර්දේශිත Tricyclazole 75% WP (ලීටර් 10 කට ග්‍රෑම් 6) හෝ Isoprothiolane යොදන්න. පූර්ව අස්වනු ආරක්ෂණ කාලය (PHI): දින 21 කි.",
        harvestImpactAdvice:
          "තවමත් පත්‍ර අවස්ථාවේ නම් වහාම ප්‍රතිකාර කර කරල් බේරාගන්න; අස්වැන්න ඉදී ඇත්නම් නෙලීම ඉක්මන් කරන්න.",
        spokenSummary:
          "ඔබේ ගොයම් වගාවේ භයානක කොළ පාළුව හෙවත් බ්ලාස්ට් රෝගය දැඩිව පවතී. යූරියා පොහොර යෙදීම නවතා වහාම නිර්දේශිත දිලීර නාශකයක් ඉසින්න.",
      };
    }
    if (language === "ta") {
      return {
        cropIdentified: "நெல் / நாடு நெல் (Paddy)",
        diseaseOrPestName: "Rice Leaf Blast (Magnaporthe oryzae)",
        localSriLankanName: "நெல் குலை நோய் (Blast)",
        severity: "Critical",
        confidencePercentage: 93,
        immediateActionSteps: [
          "உடனடியாக யூரியா (நைட்ரஜன்) உரமிடுவதை தற்காலிகமாக நிறுத்தவும்.",
          "வயலில் 3–5 செ.மீ நிலையான நீர் மட்டத்தைப் பராமரிக்கவும்.",
          "அதிகம் பாதிக்கப்பட்ட செடிகளை அகற்றி காற்றோட்டத்தை உறுதி செய்யவும்.",
          "கதிர் வரும் பருவத்தில் கழுத்துக் குலை நோய் பரவாமல் கண்காணிக்கவும்.",
        ],
        organicTreatment:
          "சாம்பல் மற்றும் வேப்பம் புண்ணாக்கு இடுவதன் மூலம் செடியின் நோய் எதிர்ப்பு சக்தியை அதிகரிக்கலாம்; Pseudomonas fluorescens உயிர் தெளிப்பு உகந்தது.",
        chemicalTreatment:
          "விவசாயத் திணைக்களம் பரிந்துரைத்த Tricyclazole 75% WP (10L நீருக்கு 6g) உடனடியாக தெளிக்கவும். அறுவடை பாதுகாப்பு காலம் (PHI): 21 நாட்கள்.",
        harvestImpactAdvice:
          "கதிர் பருவத்திற்கு முன் இருந்தால் உடனே சிகிச்சை அளிக்கவும்; முதிர்ந்த நெல்லாயின் உடனடியாக அறுவடை செய்யவும்.",
        spokenSummary:
          "உங்கள் நெற்பயிரில் தீவிர குலை நோய் கண்டறியப்பட்டுள்ளது. யூரியா இடுவதை நிறுத்தி உடனடியாக பரிந்துரைக்கப்பட்ட பூஞ்சாணக் கொல்லியைத் தெளிக்கவும்.",
      };
    }
    return {
      cropIdentified: "Paddy Rice (Nadu)",
      diseaseOrPestName: "Rice Leaf Blast (Magnaporthe oryzae)",
      localSriLankanName: "Goyam Kola Paluwa / Paddy Blast",
      severity: "Critical",
      confidencePercentage: 93,
      immediateActionSteps: [
        "Halt all Urea / nitrogen top-dressing immediately—excess nitrogen accelerates blast spread.",
        "Maintain shallow standing water (3–5 cm) rather than letting the paddy field dry out.",
        "Clear bund weeds that host fungal spores around affected liyaddas.",
        "Monitor panicle initiation closely to prevent destructive Neck Blast.",
      ],
      organicTreatment:
        "Apply wood ash / potash enrichment to strengthen silica in leaf walls, and spray Pseudomonas fluorescens bio-agent where available from Agrarian Service Centres.",
      chemicalTreatment:
        "DOA-recommended Tricyclazole 75% WP (6 g per 10 L water) or Isoprothiolane 40% EC. Pre-Harvest Interval (PHI): 21 days before harvesting.",
      harvestImpactAdvice:
        "If grain is still in vegetative/booting stage, treat immediately to save yield; if >85% golden ripe, harvest early before neck breakage.",
      spokenSummary:
        "Critical Paddy Leaf Blast detected with characteristic diamond lesions. Stop Urea fertilization immediately and apply DOA-recommended Tricyclazole to protect the panicles.",
    };
  }

  // Default: Green Chili Leaf Curl Complex
  if (language === "si") {
    return {
      cropIdentified: "අමු මිරිස් (Green Chili)",
      diseaseOrPestName: "Chili Leaf Curl Complex (Thrips, Mites & Begomovirus)",
      localSriLankanName: "මිරිස් කොළ කොඩවීමේ රෝගය",
      severity: "Critical",
      confidencePercentage: 94,
      immediateActionSteps: [
        "දැඩි ලෙස කොඩවූ පැල ගලවා වගාවෙන් ඉවත් කර විනාශ කරන්න.",
        "සුදු මැස්සන් හා පැලමැක්කන් ආකර්ෂණය කිරීමට කහ හා නිල් ඇලෙන උගුල් සවි කරන්න.",
        "රෝගය පතුරුවන කෘමීන් පාලනය කිරීමට වගාව වටා ඇති වල් පැලෑටි ඉවත් කරන්න.",
        "නයිට්‍රජන් පොහොර අඩු කර පොටෑසියම් සහ ක්ෂුද්‍ර පෝෂක සමබරව යොදන්න.",
      ],
      organicTreatment:
        "සෑම දින 5 කට වරක් කොහොඹ ඇට නිස්සාරකය හෝ කොහොඹ තෙල් (වතුර ලීටර් 10 කට 35ml + සබන් දියර) පත්‍ර යටි පැත්තට හොඳින් ඉසින්න.",
      chemicalTreatment:
        "පැලමැක්කන් හා මයිටාවන් සඳහා කෘෂිකර්ම දෙපාර්තමේන්තුව නිර්දේශිත Abamectin 1.8% EC (ලීටර් 10 කට 6ml) හෝ Imidacloprid ඉසින්න. පූර්ව අස්වනු ආරක්ෂණ කාලය (PHI): දින 7–10 කි.",
      harvestImpactAdvice:
        "වැඩුණු නිරෝගී කරල් දැන් නෙලා වෙළඳපොළට යවන්න (අද අමු මිරිස් මිල ඉහළයි); ඉන්පසු කොඩවීම පාලනයට ප්‍රතිකාර අරඹන්න.",
      spokenSummary:
        "ඔබේ අමු මිරිස් වගාවේ කොළ කොඩවීමේ රෝගය දැඩිව පවතී. දැඩි ලෙස ආසාදිත පැල ඉවත් කර කොහොඹ තෙල් හෝ නිර්දේශිත කෘමිනාශක පත්‍ර යටි පැත්තට ඉසින්න.",
    };
  }
  if (language === "ta") {
    return {
      cropIdentified: "பச்சை மிளகாய் (Green Chili)",
      diseaseOrPestName: "Chili Leaf Curl Complex (Thrips & Mites)",
      localSriLankanName: "மிளகாய் இலை சுருட்டு நோய்",
      severity: "Critical",
      confidencePercentage: 94,
      immediateActionSteps: [
        "மிகவும் சுருண்ட செடிகளைப் பிடுங்கி வயலுக்கு வெளியே அழிக்கவும்.",
        "வெள்ளை ஈ மற்றும் இலைப்பேன்களைக் கட்டுப்படுத்த மஞ்சள், நீல ஒட்டும் பொறிகளை வைக்கவும்.",
        "வயல் வரப்புகளில் உள்ள களைகளை அகற்றி பூச்சிப் பரவலைத் தடுக்கவும்.",
        "யூரியா அளவைக் குறைத்து பொட்டாஷ் மற்றும் நுண்ணூட்டச் சத்துக்களை வழங்கவும்.",
      ],
      organicTreatment:
        "5 நாட்களுக்கு ஒருமுறை 10 லிட்டர் நீரில் 35 மி.லி வேப்ப எண்ணெய் மற்றும் சோப்பு கலந்து இலைகளின் அடிப்பகுதியில் தெளிக்கவும்.",
      chemicalTreatment:
        "விவசாயத் திணைக்களம் பரிந்துரைத்த Abamectin 1.8% EC (10L நீருக்கு 6ml) அல்லது Imidacloprid தெளிக்கவும். அறுவடை பாதுகாப்பு காலம் (PHI): 7–10 நாட்கள்.",
      harvestImpactAdvice:
        "முதிர்ந்த ஆரோக்கியமான மிளகாய்களை இன்று அறுவடை செய்து விற்கவும்; அதன் பிறகு பூச்சி சிகிச்சை அளிக்கவும்.",
      spokenSummary:
        "உங்கள் மிளகாய் செடியில் இலை சுருட்டு நோய் தீவிரமாக உள்ளது. பாதிக்கப்பட்ட செடிகளை அகற்றி இலைகளின் அடிப்பகுதியில் வேப்ப எண்ணெய் தெளிக்கவும்.",
    };
  }
  return {
    cropIdentified: "Green Chili",
    diseaseOrPestName: "Chili Leaf Curl Complex (Thrips, Mites & Virus Vector)",
    localSriLankanName: "Miris Kola Kodawima (Leaf Curl Complex)",
    severity: "Critical",
    confidencePercentage: 94,
    immediateActionSteps: [
      "Rogue out severely stunted, curled plants immediately and bag them before removal.",
      "Install yellow & blue sticky traps (15 per acre) at canopy height for whiteflies and thrips.",
      "Clear alternate weed hosts around field bunds to stop vector re-infestation.",
      "Avoid excess Urea; apply balanced potash + calcium to toughen new leaf flush.",
    ],
    organicTreatment:
      "Spray Sri Lankan Neem (Kohomba) seed kernel extract or Neem oil emulsion (35 ml + mild soap per 10 L water) every 5 days targeting the underside of young leaves.",
    chemicalTreatment:
      "Rotate DOA-recommended Abamectin 1.8% EC (6 ml per 10 L) for mites/thrips or Imidacloprid for whitefly vectors. Pre-Harvest Interval (PHI): wait 7–10 days before picking.",
    harvestImpactAdvice:
      "Pick all mature marketable green pods FIRST while Green Chili wholesale prices are peaking (~LKR 605–650/kg), then spray the crop immediately after harvest.",
    spokenSummary:
      "Critical Chili Leaf Curl Complex detected, driven by thrips and mites. Harvest mature pods today before spraying, remove severely curled plants, and treat leaf undersides with Neem oil or Abamectin.",
  };
}

export function buildDemoMarketAdvisor(
  query: string,
  language: Language
): {
  recommendation: MarketAdvisorRecommendation;
  toolCalls: ToolCallTraceEntry[];
} {
  const lower = query.toLowerCase();
  const cropGuess = lower.includes("tomato") || lower.includes("තක්කාලි") || lower.includes("தக்காளி")
    ? "Tomato"
    : lower.includes("red onion") || lower.includes("රතු ලූනු") || lower.includes("சின்ன வெங்காயம்")
      ? "Red Onion"
      : lower.includes("big onion") || lower.includes("ලොකු ලූනු") || lower.includes("பெரிய வெங்காயம்")
        ? "Big Onion"
        : lower.includes("potato") || lower.includes("අර්තාපල්") || lower.includes("உருளை")
          ? "Potato"
          : lower.includes("brinjal") || lower.includes("වම්බටු") || lower.includes("கத்தரிக்காய்")
            ? "Brinjal"
            : lower.includes("paddy") || lower.includes("වී") || lower.includes("நெல்")
              ? "Nadu Paddy"
              : "Green Chili";

  const districtGuess = lower.includes("anuradhapura") || lower.includes("අනුරාධපුර")
    ? "Anuradhapura"
    : lower.includes("nuwara") || lower.includes("නුවරඑළිය")
      ? "Nuwara Eliya"
      : lower.includes("matale") || lower.includes("මාතලේ")
        ? "Matale"
        : lower.includes("jaffna") || lower.includes("යාපනය")
          ? "Jaffna"
          : lower.includes("badulla") || lower.includes("welimada")
            ? "Badulla"
            : "Kurunegala";

  const kgMatch = query.match(/(\d+(?:\.\d+)?)\s*(?:kg|කි\.?ග්‍රෑ|கிலோ)/i);
  const estimatedKg = kgMatch ? Math.max(10, Math.round(Number(kgMatch[1]))) : 250;

  const t1Start = Date.now();
  const prices = getWholesalePrices(cropGuess);
  const t1End = Date.now();

  const t2Start = Date.now();
  const profit = calculateHarvestProfit(cropGuess, estimatedKg, districtGuess);
  const t2End = Date.now();

  const best = profit.bestNetMarket!;
  const toolCalls: ToolCallTraceEntry[] = [
    {
      step: 1,
      toolName: "getWholesalePrices",
      args: { cropName: cropGuess },
      result: prices as unknown as Record<string, unknown>,
      durationMs: Math.max(2, t1End - t1Start),
    },
    {
      step: 2,
      toolName: "calculateHarvestProfit",
      args: {
        cropName: cropGuess,
        estimatedKg,
        district: districtGuess,
      },
      result: profit as unknown as Record<string, unknown>,
      durationMs: Math.max(2, t2End - t2Start),
    },
  ];

  const isFalling = best.trend === "falling";
  const verdict = isFalling ? "SELL_NOW" : "TARGET_SPECIFIC_MARKET";

  if (language === "si") {
    return {
      toolCalls,
      recommendation: {
        recommendationHeadline: `${best.centerName} ආර්ථික මධ්‍යස්ථානයේදී ${cropGuess} ${estimatedKg}kg විකිණීම වඩාත් ලාභදායීයි`,
        actionVerdict: verdict,
        bestMarketCenter: best.centerName,
        cropMatched: cropGuess,
        estimatedQuantityKg: estimatedKg,
        expectedNetProfitLkr: best.estimatedNetRevenueLkr,
        summary: `${districtGuess} සිට ප්‍රවාහන හා හැසිරවීමේ ගාස්තු (රු. ${best.estimatedTransportAndHandlingLkr.toLocaleString()}) අඩු කළ පසු, ${best.centerName} හි සාමාන්‍ය මිල රු. ${best.avgPriceLkrPerKg}/kg මගින් රු. ${best.estimatedNetRevenueLkr.toLocaleString()} ක ඉහළම ශුද්ධ ආදායමක් ලැබේ.`,
        reasoningPoints: [
          `දළ ආදායම: රු. ${best.grossRevenueLkr.toLocaleString()} (${estimatedKg}kg × රු. ${best.avgPriceLkrPerKg}/kg)`,
          `ඇස්තමේන්තු ප්‍රවාහන වියදම (${best.distanceKm}km): රු. ${best.estimatedTransportAndHandlingLkr.toLocaleString()}`,
          `7-දින මිල ප්‍රවණතාව: ${best.trend} (${best.changePercent7d >= 0 ? "+" : ""}${best.changePercent7d}%)`,
        ],
        harvestWindowAdvice:
          "හොඳම ගැනුම්කරුවන් හමුවීමට අලුයම 4:00–8:00 අතර මධ්‍යස්ථානයට ළඟා වන සේ අස්වැන්න පටවන්න.",
        riskAlerts: [
          "තැලීම් හා මිල අඩු කිරීම් වළක්වා ගැනීමට වාතාශ්‍රය ඇති කූඩ භාවිතා කරන්න.",
          "ලොරිය පිටත් කිරීමට පෙර ගැනුම්කරු සමඟ මිල තහවුරු කර ගන්න.",
        ],
        spokenSummary: `${districtGuess} සිට ${cropGuess} කිලෝ ${estimatedKg} ක් සඳහා හොඳම වෙළඳපොළ ${best.centerName} වේ. ප්‍රවාහන ගාස්තු අඩු කළ පසු ඇස්තමේන්තු ශුද්ධ ආදායම රුපියල් ${best.estimatedNetRevenueLkr.toLocaleString()} කි.`,
      },
    };
  }

  if (language === "ta") {
    return {
      toolCalls,
      recommendation: {
        recommendationHeadline: `${best.centerName} சந்தையில் ${estimatedKg}kg ${cropGuess} விற்பனை அதிக நிகர இலாபம் தரும்`,
        actionVerdict: verdict,
        bestMarketCenter: best.centerName,
        cropMatched: cropGuess,
        estimatedQuantityKg: estimatedKg,
        expectedNetProfitLkr: best.estimatedNetRevenueLkr,
        summary: `${districtGuess} மாவட்டத்திலிருந்து போக்குவரத்து செலவு (ரூ. ${best.estimatedTransportAndHandlingLkr.toLocaleString()}) கழித்த பிறகு, ${best.centerName} (ரூ. ${best.avgPriceLkrPerKg}/kg) ரூ. ${best.estimatedNetRevenueLkr.toLocaleString()} நிகர வருமானத்தைத் தருகிறது.`,
        reasoningPoints: [
          `மொத்த வருமானம்: ரூ. ${best.grossRevenueLkr.toLocaleString()} (${estimatedKg}kg × ரூ. ${best.avgPriceLkrPerKg}/kg)`,
          `போக்குவரத்து மற்றும் கையாளுதல் செலவு (${best.distanceKm}km): ரூ. ${best.estimatedTransportAndHandlingLkr.toLocaleString()}`,
          `7-நாள் சந்தைப் போக்கு: ${best.trend} (${best.changePercent7d >= 0 ? "+" : ""}${best.changePercent7d}%)`,
        ],
        harvestWindowAdvice:
          "அதிகாலை 4:00–8:00 மணிக்குள் மொத்த வியாபாரிகள் முன்னிலையில் விற்பனை செய்ய அறுவடை செய்யுங்கள்.",
        riskAlerts: [
          "காய்கறிகள் நசுங்காமல் இருக்க காற்றோட்டமான கூடைகளில் அனுப்பவும்.",
          "வாகனத்தை அனுப்புவதற்கு முன் வியாபாரியுடன் விலையை உறுதிப்படுத்தவும்.",
        ],
        spokenSummary: `${districtGuess} பகுதியில் இருந்து ${estimatedKg} கிலோ ${cropGuess} விற்க சிறந்த சந்தை ${best.centerName} ஆகும். போக்குவரத்து செலவுக்குப் பிறகு நிகர வருமானம் ரூ. ${best.estimatedNetRevenueLkr.toLocaleString()} ஆகும்.`,
      },
    };
  }

  return {
    toolCalls,
    recommendation: {
      recommendationHeadline: `Sell ${estimatedKg}kg ${cropGuess} at ${best.centerName} for Top Net Return`,
      actionVerdict: verdict,
      bestMarketCenter: best.centerName,
      cropMatched: cropGuess,
      estimatedQuantityKg: estimatedKg,
      expectedNetProfitLkr: best.estimatedNetRevenueLkr,
      summary: `After deducting LKR ${best.estimatedTransportAndHandlingLkr.toLocaleString()} in transport & handling from ${districtGuess} (${best.distanceKm} km), ${best.centerName} yields the highest estimated net return of LKR ${best.estimatedNetRevenueLkr.toLocaleString()} (~LKR ${best.netPricePerKgLkr}/kg net).`,
      reasoningPoints: [
        `Gross Revenue at ${best.centerName}: LKR ${best.grossRevenueLkr.toLocaleString()} (${estimatedKg} kg × LKR ${best.avgPriceLkrPerKg}/kg)`,
        `Estimated Lorry & Unloading Cost: LKR ${best.estimatedTransportAndHandlingLkr.toLocaleString()}`,
        `7-Day Price Momentum: ${best.trend.toUpperCase()} (${best.changePercent7d >= 0 ? "+" : ""}${best.changePercent7d}%)`,
      ],
      harvestWindowAdvice:
        "Harvest early morning and dispatch to arrive between 4:00 AM and 8:00 AM when major wholesale collectors bid actively.",
      riskAlerts: [
        "Sort out damaged produce separately to prevent full-lot price discounting.",
        "Lock buyer commitment via WhatsApp listing before paying lorry hire.",
      ],
      spokenSummary: `For ${estimatedKg} kilograms of ${cropGuess} from ${districtGuess}, ${best.centerName} delivers the best net profit of ${best.estimatedNetRevenueLkr.toLocaleString()} rupees after transport.`,
    },
  };
}

export function buildDemoListing(
  draft: BuyerListingDraft,
  language: Language
): GeneratedListingResult {
  const qty = draft.quantityKg || "250";
  const crop = draft.cropName || "Green Chili";
  const price = draft.askingPriceLkr || "600";
  const district = draft.district || "Kurunegala";
  const location = draft.village ? `${draft.village}, ${district}` : district;
  const phone = draft.contactNumber || "077 123 4567";
  const date = draft.harvestDate || new Date().toISOString().slice(0, 10);

  const tamilLine =
    language === "ta"
      ? `\n🌿 *நேரடி விவசாயி விற்பனை:* ${crop} (${qty} kg) - ரூ. ${price}/kg | ${location}`
      : "";

  const whatsappMessage = `🌾 *GOVI MITHURU — DIRECT FARM HARVEST / සෘජු ගොවි අස්වැන්න* 🌾

✅ *Crop / භෝගය:* ${crop}
📦 *Quantity / ප්‍රමාණය:* ${qty} kg (${draft.qualityGrade || "Grade A Wholesale"})
💰 *Asking Price / මිල:* LKR ${price}/kg (Negotiable for full lot / තොග සඳහා සාකච්ඡා කළ හැක)
📍 *Location / ප්‍රදේශය:* ${location}
📅 *Harvest Date / නෙලන දිනය:* ${date}${
    draft.healthNote
      ? `\n🛡️ *Quality Note / තත්ත්ව සටහන:* ${draft.healthNote}`
      : ""
  }${tamilLine}

📞 *Call / WhatsApp Farmer:* ${phone}
_Fresh farm-gate stock — zero middleman delay! / අතරමැදියන් නොමැති නැවුම් ගොවි අස්වැන්න!_`;

  const smsMessage = `GOVI MITHURU HARVEST: ${qty}kg ${crop} (${draft.qualityGrade || "Grade A"}) @ LKR ${price}/kg from ${location}. Harvest: ${date}. Call/WA: ${phone}`;

  const buyerHighlights =
    language === "si"
      ? [
          "අතරමැදියන් නොමැති සෘජු ගොවිපළ තොගය",
          `${location} සිට නැවුම් අස්වැන්න (${date})`,
          "තොග මිලදී ගැනීම් සඳහා වහාම පැටවීමට සූදානම්",
        ]
      : language === "ta"
        ? [
            "இடைத்தரகர் இல்லாத நேரடி விவசாயி விளைபொருள்",
            `${location} இலிருந்து புதிய அறுவடை (${date})`,
            "மொத்த கொள்முதலுக்கு உடனடியாக ஏற்றத் தயார்",
          ]
        : [
            "Direct farm-gate supply with zero middleman markup",
            `Freshly harvested in ${location} (${date})`,
            "Graded wholesale lot ready for early-morning lorry pickup",
          ];

  return {
    whatsappMessage,
    smsMessage,
    buyerHighlights,
  };
}
