import type { Language } from "@/data/sriLankaMarketData";

export interface AppTranslations {
  brandTitle: string;
  brandSubtitle: string;
  hackathonBadge: string;
  demoModeOn: string;
  demoModeOff: string;
  demoBannerTitle: string;
  demoBannerText: string;
  demoBannerEnableBtn: string;
  tabs: {
    diagnose: string;
    diagnoseShort: string;
    market: string;
    marketShort: string;
    listing: string;
    listingShort: string;
  };
  diagnose: {
    heroTitle: string;
    heroSubtitle: string;
    uploadCardTitle: string;
    cameraButton: string;
    galleryButton: string;
    changePhoto: string;
    samplesTitle: string;
    samplesHint: string;
    voiceLabel: string;
    voiceStart: string;
    voiceStop: string;
    voiceRecording: string;
    voiceRecorded: string;
    voiceClear: string;
    voiceUnsupported: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    analyzingBtn: string;
    missingImageError: string;
    resultHeader: string;
    cropLabel: string;
    diseaseLabel: string;
    localNameLabel: string;
    severityLabel: string;
    severityLevels: {
      Low: string;
      Moderate: string;
      Critical: string;
    };
    confidenceLabel: string;
    listenBtn: string;
    stopListenBtn: string;
    ttsUnsupported: string;
    immediateStepsTitle: string;
    treatmentTitle: string;
    organicTab: string;
    chemicalTab: string;
    harvestImpactTitle: string;
    createListingCta: string;
    askMarketCta: string;
    emptyStateHint: string;
  };
  market: {
    heroTitle: string;
    heroSubtitle: string;
    priceBoardTitle: string;
    priceBoardSubtitle: string;
    allCenters: string;
    searchPlaceholder: string;
    tableCrop: string;
    tableCenter: string;
    tablePrice: string;
    tableTrend: string;
    tableDemand: string;
    trends: {
      rising: string;
      falling: string;
      stable: string;
    };
    demandLevels: {
      High: string;
      Moderate: string;
      Low: string;
    };
    advisorTitle: string;
    advisorSubtitle: string;
    quickPromptsTitle: string;
    queryPlaceholder: string;
    voiceMicBtn: string;
    voiceMicListening: string;
    askAdvisorBtn: string;
    askingAdvisorBtn: string;
    toolTraceToggle: string;
    toolTraceStep: string;
    toolTraceInput: string;
    toolTraceOutput: string;
    verdicts: {
      SELL_NOW: string;
      HOLD_AND_MONITOR: string;
      TARGET_SPECIFIC_MARKET: string;
    };
    bestCenterLabel: string;
    estNetProfitLabel: string;
    reasoningTitle: string;
    harvestWindowTitle: string;
    riskAlertsTitle: string;
    sellHarvestCta: string;
    quickUseForListing: string;
  };
  listing: {
    heroTitle: string;
    heroSubtitle: string;
    formTitle: string;
    cropNameLabel: string;
    quantityLabel: string;
    qualityGradeLabel: string;
    grades: string[];
    harvestDateLabel: string;
    districtLabel: string;
    villageLabel: string;
    villagePlaceholder: string;
    askingPriceLabel: string;
    marketRefHint: string;
    contactLabel: string;
    contactPlaceholder: string;
    polishBtn: string;
    polishingBtn: string;
    previewTitle: string;
    whatsappTab: string;
    smsTab: string;
    copyBtn: string;
    copiedBtn: string;
    shareWhatsappBtn: string;
    highlightsTitle: string;
    healthBadgePrefix: string;
    validationError: string;
  };
  common: {
    lkr: string;
    perKg: string;
    kg: string;
    liveAiBadge: string;
    demoAiBadge: string;
    errorTitle: string;
    retry: string;
  };
}

export const TRANSLATIONS: Record<Language, AppTranslations> = {
  en: {
    brandTitle: "Govi Mithuru",
    brandSubtitle: "Sri Lankan Agri-AI Field & Market Companion",
    hackathonBadge: "DevFest SL 2026 • AI Kasthiram",
    demoModeOn: "Demo Mode Active",
    demoModeOff: "Live Gemini AI",
    demoBannerTitle: "Gemini API Key Not Configured",
    demoBannerText:
      "Add your GEMINI_API_KEY in .env.local for live Gemini 2.5 Flash inference, or enable Hackathon Demo Mode to preview all workflows.",
    demoBannerEnableBtn: "Enable Demo Mode",
    tabs: {
      diagnose: "Scan & Diagnose",
      diagnoseShort: "Diagnose",
      market: "Market & Harvest Advisor",
      marketShort: "Market AI",
      listing: "Buyer Listing",
      listingShort: "Sell Crop",
    },
    diagnose: {
      heroTitle: "Multimodal Crop Doctor",
      heroSubtitle:
        "Snap a leaf photo and record symptoms in Sinhala, Tamil, or English for instant DOA-aligned field advice.",
      uploadCardTitle: "1. Capture or Select Leaf Photo",
      cameraButton: "Take Leaf Photo",
      galleryButton: "Upload Image",
      changePhoto: "Change Photo",
      samplesTitle: "Quick Test Samples (1-Click for Judges):",
      samplesHint: "Tap a sample leaf below if you don't have a photo handy",
      voiceLabel: "2. Voice Symptoms (Optional — Sinhala / Tamil / English)",
      voiceStart: "Record Voice Note",
      voiceStop: "Stop Recording",
      voiceRecording: "Recording...",
      voiceRecorded: "Voice note ready",
      voiceClear: "Remove",
      voiceUnsupported:
        "Microphone recording is unavailable in this browser. You can type your symptoms below.",
      notesLabel: "3. Additional Field Notes (Optional)",
      notesPlaceholder:
        "E.g., Yellow curling started 4 days ago after rain in Kurunegala...",
      submitBtn: "Analyze Leaf & Diagnose",
      analyzingBtn: "Inspecting with Gemini 2.5 Flash...",
      missingImageError: "Please capture, upload, or select a sample crop photo first.",
      resultHeader: "Diagnostic Assessment",
      cropLabel: "Crop Identified",
      diseaseLabel: "Condition / Pest",
      localNameLabel: "Local Sri Lankan Name",
      severityLabel: "Severity",
      severityLevels: {
        Low: "Low Risk",
        Moderate: "Moderate Risk",
        Critical: "Critical Action Needed",
      },
      confidenceLabel: "AI Confidence",
      listenBtn: "Listen / අහන්න",
      stopListenBtn: "Stop Audio",
      ttsUnsupported: "Speech playback is not supported in this browser.",
      immediateStepsTitle: "Immediate Action Checklist",
      treatmentTitle: "Recommended Treatment Options",
      organicTab: "Local Organic (Kohomba / Bio)",
      chemicalTab: "DOA Chemical & Safety",
      harvestImpactTitle: "Harvest Timing Impact",
      createListingCta: "Create Buyer Listing from this Crop",
      askMarketCta: "Check Best Market Price",
      emptyStateHint:
        "Your structured diagnosis cards, treatment tabs, and voice playback will appear here.",
    },
    market: {
      heroTitle: "Agentic Market & Harvest Advisor",
      heroSubtitle:
        "Live Sri Lankan Economic Center wholesale board + tool-calling profit advisor.",
      priceBoardTitle: "Economic Center Wholesale Prices",
      priceBoardSubtitle: "Updated daily wholesale LKR/kg across major hubs",
      allCenters: "All Centers",
      searchPlaceholder: "Filter crop (e.g. Chili, Tomato, Paddy)...",
      tableCrop: "Crop",
      tableCenter: "Center",
      tablePrice: "Wholesale (LKR/kg)",
      tableTrend: "7-Day Trend",
      tableDemand: "Demand",
      trends: {
        rising: "Rising",
        falling: "Falling",
        stable: "Stable",
      },
      demandLevels: {
        High: "High Demand",
        Moderate: "Moderate",
        Low: "Low Demand",
      },
      advisorTitle: "Ask Harvest & Profit Advisor",
      advisorSubtitle:
        "Gemini dynamically runs wholesale lookup and district lorry-cost calculations.",
      quickPromptsTitle: "Quick Sri Lankan Farmer Questions:",
      queryPlaceholder:
        "E.g., I have 250kg of Green Chili in Kurunegala. Should I harvest and sell at Dambulla today or wait?",
      voiceMicBtn: "Speak Question",
      voiceMicListening: "Listening / Recording...",
      askAdvisorBtn: "Run Market Profit Analysis",
      askingAdvisorBtn: "Running Agent Tools...",
      toolTraceToggle: "Agent Tool Execution Trace",
      toolTraceStep: "Step",
      toolTraceInput: "Arguments",
      toolTraceOutput: "Tool Output",
      verdicts: {
        SELL_NOW: "Sell Now",
        HOLD_AND_MONITOR: "Hold & Monitor",
        TARGET_SPECIFIC_MARKET: "Target Optimal Center",
      },
      bestCenterLabel: "Best Net Market",
      estNetProfitLabel: "Est. Net Revenue",
      reasoningTitle: "Commercial Decision Breakdown",
      harvestWindowTitle: "Harvest & Logistics Window",
      riskAlertsTitle: "Market & Post-Harvest Alerts",
      sellHarvestCta: "Create Buyer Listing at Recommended Price",
      quickUseForListing: "Sell",
    },
    listing: {
      heroTitle: "Direct Wholesale Buyer Listing",
      heroSubtitle:
        "Generate a ready-to-send bilingual WhatsApp & SMS card to reach Sri Lankan wholesale buyers directly.",
      formTitle: "Harvest Lot Details",
      cropNameLabel: "Crop Name",
      quantityLabel: "Available Quantity (kg)",
      qualityGradeLabel: "Quality Grade",
      grades: [
        "Grade A / Export Quality",
        "Grade A / Wholesale",
        "Standard Wholesale",
        "Mixed / Processing Grade",
      ],
      harvestDateLabel: "Harvest Date",
      districtLabel: "District",
      villageLabel: "Village / Town (Optional)",
      villagePlaceholder: "E.g., Galewela / Wariyapola",
      askingPriceLabel: "Asking Price (LKR/kg)",
      marketRefHint: "Today's top DEC avg:",
      contactLabel: "Farmer Mobile / WhatsApp",
      contactPlaceholder: "077 123 4567",
      polishBtn: "Polish Listing with Gemini AI",
      polishingBtn: "Crafting Bilingual Post...",
      previewTitle: "Live Buyer Message Preview",
      whatsappTab: "WhatsApp Card",
      smsTab: "SMS Short Format",
      copyBtn: "Copy Message",
      copiedBtn: "Copied to Clipboard!",
      shareWhatsappBtn: "Share via WhatsApp",
      highlightsTitle: "Buyer Selling Highlights",
      healthBadgePrefix: "Field Note:",
      validationError: "Please enter crop name, quantity, district, and price.",
    },
    common: {
      lkr: "LKR",
      perKg: "/kg",
      kg: "kg",
      liveAiBadge: "Gemini 2.5 Flash",
      demoAiBadge: "Demo Preview",
      errorTitle: "Could Not Complete Request",
      retry: "Try Again",
    },
  },
  si: {
    brandTitle: "ගොවි මිතුරු",
    brandSubtitle: "ශ්‍රී ලාංකික කෘෂි-AI ක්ෂේත්‍ර හා වෙළඳපොළ සහායකයා",
    hackathonBadge: "DevFest SL 2026 • AI කස්තිරම්",
    demoModeOn: "ආදර්ශන ප්‍රකාරය සක්‍රීයයි",
    demoModeOff: "සජීවී Gemini AI",
    demoBannerTitle: "Gemini API යතුර සකසා නොමැත",
    demoBannerText:
      "සජීවී Gemini 2.5 Flash භාවිතයට .env.local හි GEMINI_API_KEY එක් කරන්න, නැතහොත් සියලු විශේෂාංග පරීක්ෂා කිරීමට ආදර්ශන ප්‍රකාරය (Demo Mode) සක්‍රීය කරන්න.",
    demoBannerEnableBtn: "ආදර්ශන ප්‍රකාරය සක්‍රීය කරන්න",
    tabs: {
      diagnose: "භෝග පරීක්ෂාව",
      diagnoseShort: "පරීක්ෂාව",
      market: "වෙළඳපොළ උපදෙස්",
      marketShort: "වෙළඳපොළ",
      listing: "ගැනුම්කරු දැන්වීම",
      listingShort: "විකිණීම",
    },
    diagnose: {
      heroTitle: "බහු-මාධ්‍ය භෝග වෛද්‍යවරයා",
      heroSubtitle:
        "රෝගී පත්‍රයක ඡායාරූපයක් ගෙන සිංහල, දෙමළ හෝ ඉංග්‍රීසි හඬින් විස්තර කර ක්ෂණික කෘෂි උපදෙස් ලබාගන්න.",
      uploadCardTitle: "1. පත්‍රයේ ඡායාරූපයක් ගන්න හෝ තෝරන්න",
      cameraButton: "කැමරාවෙන් ගන්න",
      galleryButton: "ඡායාරූපයක් එක් කරන්න",
      changePhoto: "ඡායාරූපය මාරු කරන්න",
      samplesTitle: "ක්ෂණික පරීක්ෂණ නියැදි (1-ක්ලික්):",
      samplesHint: "ඡායාරූපයක් නොමැති නම් පහත නියැදියක් තෝරන්න",
      voiceLabel: "2. හඬ විස්තරය (විකල්ප — සිංහල / දෙමළ / ඉංග්‍රීසි)",
      voiceStart: "හඬ පටිගත කරන්න",
      voiceStop: "පටිගත කිරීම නවතන්න",
      voiceRecording: "පටිගත වෙමින් පවතී...",
      voiceRecorded: "හඬ පණිවිඩය සූදානම්",
      voiceClear: "ඉවත් කරන්න",
      voiceUnsupported:
        "මෙම බ්‍රවුසරයේ මයික්‍රෆෝන පටිගත කිරීම ලබාගත නොහැක. පහතින් විස්තර ටයිප් කරන්න.",
      notesLabel: "3. අමතර ක්ෂේත්‍ර සටහන් (විකල්ප)",
      notesPlaceholder:
        "උදා: වැස්සෙන් පසු කුරුණෑගල වගාවේ පත්‍ර කහ වී හැකිලීම ආරම්භ වුණා...",
      submitBtn: "පත්‍රය පරීක්ෂා කර උපදෙස් ගන්න",
      analyzingBtn: "Gemini 2.5 Flash මගින් පරීක්ෂා කරයි...",
      missingImageError: "කරුණාකර පළමුව භෝග පත්‍ර ඡායාරූපයක් හෝ නියැදියක් තෝරන්න.",
      resultHeader: "රෝග විනිශ්චය වාර්තාව",
      cropLabel: "හඳුනාගත් භෝගය",
      diseaseLabel: "රෝගය / පළිබෝධය",
      localNameLabel: "ශ්‍රී ලාංකික ප්‍රාදේශීය නාමය",
      severityLabel: "බරපතලකම",
      severityLevels: {
        Low: "අඩු අවදානම",
        Moderate: "මධ්‍යම අවදානම",
        Critical: "හදිසි පියවර අවශ්‍යයි",
      },
      confidenceLabel: "AI විශ්වාසනීයත්වය",
      listenBtn: "අහන්න / Listen",
      stopListenBtn: "හඬ නවතන්න",
      ttsUnsupported: "මෙම බ්‍රවුසරයේ හඬ කියවීමේ පහසුකම නොමැත.",
      immediateStepsTitle: "වහාම ගත යුතු පියවර",
      treatmentTitle: "නිර්දේශිත ප්‍රතිකාර ක්‍රම",
      organicTab: "දේශීය කාබනික (කොහොඹ / ජෛව)",
      chemicalTab: "කෘෂිකර්ම රසායනික හා ආරක්ෂාව",
      harvestImpactTitle: "අස්වැන්න නෙලීමට ඇති බලපෑම",
      createListingCta: "මෙම භෝගය සඳහා ගැනුම්කරු දැන්වීමක් සාදන්න",
      askMarketCta: "හොඳම වෙළඳපොළ මිල බලන්න",
      emptyStateHint:
        "පරීක්ෂා කිරීමෙන් පසු ප්‍රතිඵල කාඩ්පත්, ප්‍රතිකාර ක්‍රම සහ හඬ විස්තරය මෙහි දිස්වනු ඇත.",
    },
    market: {
      heroTitle: "AI වෙළඳපොළ හා අස්වනු උපදේශක",
      heroSubtitle:
        "ශ්‍රී ලංකාවේ ආර්ථික මධ්‍යස්ථාන තොග මිල පුවරුව සහ ලාභ ගණනය කිරීමේ AI නියෝජිතයා.",
      priceBoardTitle: "ආර්ථික මධ්‍යස්ථාන තොග මිල ගණන්",
      priceBoardSubtitle: "ප්‍රධාන මධ්‍යස්ථානවල දෛනික කිලෝ 1 ක තොග මිල (රු.)",
      allCenters: "සියලු මධ්‍යස්ථාන",
      searchPlaceholder: "භෝගය සොයන්න (උදා: මිරිස්, තක්කාලි, වී)...",
      tableCrop: "භෝගය",
      tableCenter: "මධ්‍යස්ථානය",
      tablePrice: "තොග මිල (රු./kg)",
      tableTrend: "දින 7 ප්‍රවණතාව",
      tableDemand: "ඉල්ලුම",
      trends: {
        rising: "ඉහළ යයි",
        falling: "පහළ බසී",
        stable: "ස්ථාවරයි",
      },
      demandLevels: {
        High: "ඉහළ ඉල්ලුම",
        Moderate: "මධ්‍යම ඉල්ලුම",
        Low: "අඩු ඉල්ලුම",
      },
      advisorTitle: "අස්වනු හා ලාභ උපදේශකගෙන් අසන්න",
      advisorSubtitle:
        "Gemini මගින් සජීවී තොග මිල සහ දිස්ත්‍රික් ප්‍රවාහන වියදම් ස්වයංක්‍රීයව ගණනය කරයි.",
      quickPromptsTitle: "ගොවීන් බහුලව අසන ප්‍රශ්න:",
      queryPlaceholder:
        "උදා: මගේ කුරුණෑගල ඉඩමේ අමු මිරිස් 250kg ක් තියෙනවා. අද දඹුල්ලට ගෙනියන එකද ලාභදායී නැත්නම් ඉන්නද?",
      voiceMicBtn: "හඬින් අසන්න",
      voiceMicListening: "සවන් දෙමින් පවතී...",
      askAdvisorBtn: "වෙළඳපොළ ලාභය ගණනය කරන්න",
      askingAdvisorBtn: "AI මෙවලම් ක්‍රියාත්මක වේ...",
      toolTraceToggle: "AI නියෝජිත මෙවලම් ක්‍රියාකාරී සටහන (Tool Trace)",
      toolTraceStep: "පියවර",
      toolTraceInput: "ආදාන",
      toolTraceOutput: "ප්‍රතිදානය",
      verdicts: {
        SELL_NOW: "දැන්ම විකුණන්න",
        HOLD_AND_MONITOR: "මදක් රැඳී සිටින්න",
        TARGET_SPECIFIC_MARKET: "සුදුසුම මධ්‍යස්ථානය තෝරන්න",
      },
      bestCenterLabel: "වඩාත් ලාභදායී වෙළඳපොළ",
      estNetProfitLabel: "ඇස්තමේන්තු ශුද්ධ ආදායම",
      reasoningTitle: "වෙළඳපොළ තීරණ විශ්ලේෂණය",
      harvestWindowTitle: "අස්වැන්න හා ප්‍රවාහන උපදෙස්",
      riskAlertsTitle: "අවදානම් හා සැලකිලිමත් විය යුතු කරුණු",
      sellHarvestCta: "නිර්දේශිත මිලට ගැනුම්කරු දැන්වීම සාදන්න",
      quickUseForListing: "විකුණන්න",
    },
    listing: {
      heroTitle: "සෘජු තොග ගැනුම්කරු දැන්වීම",
      heroSubtitle:
        "තොග ගැනුම්කරුවන්ට WhatsApp හා SMS හරහා යැවීමට සිංහල + ඉංග්‍රීසි වෙළඳ දැන්වීමක් ක්ෂණිකව සාදන්න.",
      formTitle: "අස්වනු තොග විස්තර",
      cropNameLabel: "භෝගයේ නම",
      quantityLabel: "ප්‍රමාණය (kg)",
      qualityGradeLabel: "ගුණාත්මක ශ්‍රේණිය",
      grades: [
        "Grade A / අපනයන තත්ත්වය",
        "Grade A / උසස් තොග",
        "සාමාන්‍ය තොග (Standard)",
        "මිශ්‍ර / සැකසුම් ශ්‍රේණිය",
      ],
      harvestDateLabel: "අස්වැන්න නෙලන දිනය",
      districtLabel: "දිස්ත්‍රික්කය",
      villageLabel: "ගම / නගරය (විකල්ප)",
      villagePlaceholder: "උදා: ගලේවෙල / වාරියපොළ",
      askingPriceLabel: "අපේක්ෂිත මිල (රු./kg)",
      marketRefHint: "අද ඉහළම ආර්ථික මධ්‍යස්ථාන සාමාන්‍යය:",
      contactLabel: "දුරකථන / WhatsApp අංකය",
      contactPlaceholder: "077 123 4567",
      polishBtn: "Gemini AI මගින් දැන්වීම සකසන්න",
      polishingBtn: "ද්විභාෂා දැන්වීම සකසමින්...",
      previewTitle: "සජීවී ගැනුම්කරු පණිවිඩ පෙරදසුන",
      whatsappTab: "WhatsApp පණිවිඩය",
      smsTab: "SMS කෙටි පණිවිඩය",
      copyBtn: "පිටපත් කරන්න",
      copiedBtn: "පිටපත් විය!",
      shareWhatsappBtn: "WhatsApp හරහා යවන්න",
      highlightsTitle: "ගැනුම්කරුවන් ආකර්ෂණය වන කරුණු",
      healthBadgePrefix: "ක්ෂේත්‍ර සටහන:",
      validationError: "කරුණාකර භෝගයේ නම, ප්‍රමාණය, දිස්ත්‍රික්කය සහ මිල ඇතුළත් කරන්න.",
    },
    common: {
      lkr: "රු.",
      perKg: "/kg",
      kg: "kg",
      liveAiBadge: "Gemini 2.5 Flash",
      demoAiBadge: "ආදර්ශන පෙරදසුන",
      errorTitle: "ඉල්ලීම සම්පූර්ණ කළ නොහැක",
      retry: "නැවත උත්සාහ කරන්න",
    },
  },
  ta: {
    brandTitle: "கொவி மித்துரு",
    brandSubtitle: "இலங்கை விவசாய-AI கள மற்றும் சந்தை உதவியாளர்",
    hackathonBadge: "DevFest SL 2026 • AI கஸ்திரம்",
    demoModeOn: "மாதிரி பயன்முறை இயக்கத்தில்",
    demoModeOff: "நேரடி Gemini AI",
    demoBannerTitle: "Gemini API திறவுகோல் அமைக்கப்படவில்லை",
    demoBannerText:
      "நேரடி Gemini 2.5 Flash பயன்பாட்டிற்கு .env.local கோப்பில் GEMINI_API_KEY சேர்க்கவும், அல்லது முழு செயலியையும் சோதிக்க மாதிரி பயன்முறையை (Demo Mode) இயக்கவும்.",
    demoBannerEnableBtn: "மாதிரி பயன்முறையை இயக்கு",
    tabs: {
      diagnose: "பயிர் பரிசோதனை",
      diagnoseShort: "பரிசோதனை",
      market: "சந்தை ஆலோசகர்",
      marketShort: "சந்தை AI",
      listing: "வாங்குபவர் விளம்பரம்",
      listingShort: "விற்பனை",
    },
    diagnose: {
      heroTitle: "பல்-ஊடக பயிர் மருத்துவர்",
      heroSubtitle:
        "பாதிக்கப்பட்ட இலையின் புகைப்படம் எடுத்து தமிழ், சிங்களம் அல்லது ஆங்கிலத்தில் குரல் பதிவு செய்து உடனடி ஆலோசனை பெறுங்கள்.",
      uploadCardTitle: "1. இலைப் புகைப்படத்தை எடுக்கவும் அல்லது தேர்ந்தெடுக்கவும்",
      cameraButton: "புகைப்படம் எடு",
      galleryButton: "படத்தை பதிவேற்று",
      changePhoto: "படத்தை மாற்று",
      samplesTitle: "விரைவு சோதனை மாதிரிகள் (1-கிளிக்):",
      samplesHint: "புகைப்படம் இல்லையெனில் கீழுள்ள மாதிரியைத் தேர்ந்தெடுக்கவும்",
      voiceLabel: "2. குரல் விவரம் (விருப்பம் — தமிழ் / சிங்களம் / ஆங்கிலம்)",
      voiceStart: "குரலை பதிவு செய்",
      voiceStop: "பதிவை நிறுத்து",
      voiceRecording: "பதிவாகிறது...",
      voiceRecorded: "குரல் பதிவு தயார்",
      voiceClear: "நீக்கு",
      voiceUnsupported:
        "இந்த உலாவியில் குரல் பதிவு வசதி இல்லை. கீழே அறிகுறிகளை தட்டச்சு செய்யவும்.",
      notesLabel: "3. கூடுதல் களக் குறிப்புகள் (விருப்பம்)",
      notesPlaceholder:
        "எ.கா: மழைக்குப் பிறகு குருநாகலில் இலைகள் மஞ்சளாகி சுருங்கத் தொடங்கின...",
      submitBtn: "இலையை ஆய்வு செய்து ஆலோசனை பெறு",
      analyzingBtn: "Gemini 2.5 Flash ஆய்வு செய்கிறது...",
      missingImageError: "முதலில் ஒரு பயிர் இலைப் புகைப்படம் அல்லது மாதிரியைத் தேர்ந்தெடுக்கவும்.",
      resultHeader: "நோய் கண்டறிதல் அறிக்கை",
      cropLabel: "கண்டறியப்பட்ட பயிர்",
      diseaseLabel: "நோய் / பூச்சி",
      localNameLabel: "இலங்கை உள்ளூர் பெயர்",
      severityLabel: "தீவிரம்",
      severityLevels: {
        Low: "குறைந்த ஆபத்து",
        Moderate: "நடுத்தர ஆபத்து",
        Critical: "அவசர நடவடிக்கை தேவை",
      },
      confidenceLabel: "AI நம்பகத்தன்மை",
      listenBtn: "கேளுங்கள் / Listen",
      stopListenBtn: "ஒலியை நிறுத்து",
      ttsUnsupported: "இந்த உலாவியில் பேச்சு வாசிப்பு ஆதரிக்கப்படவில்லை.",
      immediateStepsTitle: "உடனடி நடவடிக்கை பட்டியல்",
      treatmentTitle: "பரிந்துரைக்கப்பட்ட சிகிச்சைகள்",
      organicTab: "உள்ளூர் இயற்கை (வேம்பு / உயிர்)",
      chemicalTab: "விவசாயத் திணைக்கள இரசாயனம்",
      harvestImpactTitle: "அறுவடை நேர தாக்கம்",
      createListingCta: "இந்த பயிருக்கு வாங்குபவர் விளம்பரம் உருவாக்கு",
      askMarketCta: "சிறந்த சந்தை விலையைப் பார்",
      emptyStateHint:
        "ஆய்வுக்குப் பிறகு நோய் விவர அட்டைகள், சிகிச்சை முறைகள் மற்றும் குரல் சுருக்கம் இங்கே தோன்றும்.",
    },
    market: {
      heroTitle: "AI சந்தை மற்றும் அறுவடை ஆலோசகர்",
      heroSubtitle:
        "இலங்கை பொருளாதார மத்திய நிலைய மொத்த விலை பலகை + இலாபக் கணிப்பு AI முகவர்.",
      priceBoardTitle: "பொருளாதார மத்திய நிலைய மொத்த விலைகள்",
      priceBoardSubtitle: "முக்கிய சந்தைகளில் இன்றைய கிலோ மொத்த விலை (ரூ.)",
      allCenters: "அனைத்து நிலையங்கள்",
      searchPlaceholder: "பயிரைத் தேடு (எ.கா: மிளகாய், தக்காளி, நெல்)...",
      tableCrop: "பயிர்",
      tableCenter: "நிலையம்",
      tablePrice: "மொத்த விலை (ரூ./kg)",
      tableTrend: "7-நாள் போக்கு",
      tableDemand: "தேவை",
      trends: {
        rising: "உயர்கிறது",
        falling: "குறைகிறது",
        stable: "நிலையானது",
      },
      demandLevels: {
        High: "அதிக தேவை",
        Moderate: "மிதமான தேவை",
        Low: "குறைந்த தேவை",
      },
      advisorTitle: "அறுவடை மற்றும் இலாப ஆலோசகரிடம் கேளுங்கள்",
      advisorSubtitle:
        "Gemini நேரடி மொத்த விலை மற்றும் மாவட்ட போக்குவரத்து செலவுகளை தானாகக் கணக்கிடுகிறது.",
      quickPromptsTitle: "விவசாயிகளின் பொதுவான கேள்விகள்:",
      queryPlaceholder:
        "எ.கா: குருநாகலில் 250 கிலோ பச்சை மிளகாய் உள்ளது. இன்று தம்புள்ளையில் விற்கலாமா அல்லது காத்திருக்கலாமா?",
      voiceMicBtn: "குரலில் கேள்",
      voiceMicListening: "கேட்கிறது / பதிவாகிறது...",
      askAdvisorBtn: "சந்தை இலாபத்தைக் கணக்கிடு",
      askingAdvisorBtn: "AI கருவிகள் இயங்குகின்றன...",
      toolTraceToggle: "AI முகவர் கருவி செயல்பாட்டு சுவடு (Tool Trace)",
      toolTraceStep: "படி",
      toolTraceInput: "உள்ளீடு",
      toolTraceOutput: "வெளியீடு",
      verdicts: {
        SELL_NOW: "இப்போது விற்கவும்",
        HOLD_AND_MONITOR: "சிறிது காத்திருக்கவும்",
        TARGET_SPECIFIC_MARKET: "சிறந்த சந்தையைத் தேர்ந்தெடுக்கவும்",
      },
      bestCenterLabel: "சிறந்த நிகர சந்தை",
      estNetProfitLabel: "மதிப்பீட்டு நிகர வருமானம்",
      reasoningTitle: "வணிக முடிவு விளக்கம்",
      harvestWindowTitle: "அறுவடை மற்றும் போக்குவரத்து ஆலோசனை",
      riskAlertsTitle: "சந்தை மற்றும் அறுவடைக்குப் பிந்தைய எச்சரிக்கைகள்",
      sellHarvestCta: "பரிந்துரைக்கப்பட்ட விலையில் விளம்பரம் உருவாக்கு",
      quickUseForListing: "விற்கவும்",
    },
    listing: {
      heroTitle: "நேரடி மொத்த வாங்குபவர் விளம்பரம்",
      heroSubtitle:
        "இலங்கை மொத்த வியாபாரிகளுக்கு WhatsApp மற்றும் SMS மூலம் அனுப்ப இருமொழி விற்பனை அட்டையை உடனடியாக உருவாக்கவும்.",
      formTitle: "அறுவடை விவரங்கள்",
      cropNameLabel: "பயிர் பெயர்",
      quantityLabel: "அளவு (kg)",
      qualityGradeLabel: "தர நிலை",
      grades: [
        "Grade A / ஏற்றுமதி தரம்",
        "Grade A / உயர் மொத்த தரம்",
        "சாதாரண மொத்த தரம்",
        "கலப்பு / பதப்படுத்தும் தரம்",
      ],
      harvestDateLabel: "அறுவடை திகதி",
      districtLabel: "மாவட்டம்",
      villageLabel: "கிராமம் / நகரம் (விருப்பம்)",
      villagePlaceholder: "எ.கா: கலேவெல / வாரியபொல",
      askingPriceLabel: "கேட்கும் விலை (ரூ./kg)",
      marketRefHint: "இன்றைய உயர் பொருளாதார நிலைய சராசரி:",
      contactLabel: "கைபேசி / WhatsApp எண்",
      contactPlaceholder: "077 123 4567",
      polishBtn: "Gemini AI மூலம் விளம்பரத்தை மேம்படுத்து",
      polishingBtn: "இருமொழி செய்தி தயாராகிறது...",
      previewTitle: "நேரடி வாங்குபவர் செய்தி முன்னோட்டம்",
      whatsappTab: "WhatsApp அட்டை",
      smsTab: "SMS குறுஞ்செய்தி",
      copyBtn: "செய்தியை நகலெடு",
      copiedBtn: "நகலெடுக்கப்பட்டது!",
      shareWhatsappBtn: "WhatsApp மூலம் பகிர்",
      highlightsTitle: "வாங்குபவர் சிறப்பம்சங்கள்",
      healthBadgePrefix: "களக் குறிப்பு:",
      validationError: "பயிர் பெயர், அளவு, மாவட்டம் மற்றும் விலையை உள்ளிடவும்.",
    },
    common: {
      lkr: "ரூ.",
      perKg: "/kg",
      kg: "kg",
      liveAiBadge: "Gemini 2.5 Flash",
      demoAiBadge: "மாதிரி முன்னோட்டம்",
      errorTitle: "கோரிக்கையை முடிக்க முடியவில்லை",
      retry: "மீண்டும் முயற்சி",
    },
  },
};

export function getBcp47Locale(language: Language): string {
  switch (language) {
    case "si":
      return "si-LK";
    case "ta":
      return "ta-LK";
    case "en":
    default:
      return "en-LK";
  }
}
