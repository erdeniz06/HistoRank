export type DimensionKey =
  | 'military'
  | 'economy'
  | 'societal'
  | 'diplomacy'
  | 'leadership'
  | 'legacy';

export interface DimensionInfo {
  key: DimensionKey;
  label: string;
  shortLabel: string;
  description: string;
  iconName: string;
  color: string;
}

export type EraKey =
  | 'all'
  | 'ancient'        // MÖ 3000 – MS 500
  | 'early-medieval' // MS 5. yy – 10. yy (Erken Orta Çağ)
  | 'medieval'       // 11. yy – 15. yy (Yüksek & Geç Orta Çağ)
  | 'early-modern'   // 16. yy – 18. yy (Yeni Çağ)
  | '19th'           // 19. Yüzyıl (1801 - 1900)
  | '20th'           // 20. Yüzyıl (1901 - 2000)
  | '21st';          // 21. Yüzyıl & Günümüz

export interface EraInfo {
  key: EraKey;
  label: string;
  description: string;
  centuries: string[];
}

export type LeaderCategory =
  | 'all'
  | 'turkey'
  | 'france'
  | 'germany'
  | 'uk'
  | 'usa'
  | 'spain'
  | 'belgium'
  | 'netherlands'
  | 'italy'
  | 'poland'
  | 'russia'
  | 'china'
  | 'japan'
  | 'cuba'
  | 'vietnam'
  | 'north-korea'
  | 'cambodia'
  | 'yugoslavia'
  | 'mongolia'
  | 'egypt'
  | 'iraq'
  | 'libya'
  | 'syria'
  | 'iran'
  | 'palestine'
  | 'israel'
  | 'saudi-arabia'
  | 'ghana'
  | 'burkina-faso'
  | 'tanzania'
  | 'south-africa'
  | 'botswana'
  | 'azerbaijan'
  | 'armenia'
  | 'georgia'
  | 'greece'
  | 'serbia'
  | 'bosnia'
  | 'croatia'
  | 'bulgaria'
  | 'romania'
  | 'albania'
  | 'north-macedonia'
  | 'islamic'
  | 'christianity'
  | 'india'
  | 'brazil'
  | 'ukraine'
  | 'turkmenistan'
  | 'kyrgyzstan'
  | 'kazakhstan'
  | 'ancient';

export type GeographicRegion = 'all' | 'europe' | 'asia' | 'americas' | 'africa';

export type SubCategoryKey =
  | 'all'
  | 'turkic-seljuk'
  | 'ottoman-sultan'
  | 'ottoman-commander'
  | 'tr-president'
  | 'tr-pm'
  | 'tr-minister'
  | 'tr-party'
  | 'tr-actor'
  | 'ottoman-late'
  | 'uk-monarch'
  | 'uk-pm'
  | 'uk-party'
  | 'us-president'
  | 'us-party'
  | 'de-chancellor'
  | 'de-party'
  | 'de-thinker'
  | 'fr-leader'
  | 'fr-party'
  | 'es-monarch'
  | 'es-party'
  | 'be-party'
  | 'nl-party'
  | 'it-party'
  | 'pl-party'
  | 'ru-leader'
  | 'ussr-leader'
  | 'cn-leader'
  | 'jp-meiji'
  | 'jp-modern'
  | 'cu-leader'
  | 'vn-leader'
  | 'kp-leader'
  | 'kh-leader'
  | 'yu-leader'
  | 'mn-leader'
  | 'mn-golden-horde'
  | 'mn-chagatai'
  | 'mn-ilkhanate'
  | 'mn-modern'
  | 'eg-leader'
  | 'eg-pharaoh'
  | 'il-leader'
  | 'ir-commander'
  | 'ps-hamas'
  | 'me-leader'
  | 'af-leader'
  | 'az-leader'
  | 'am-leader'
  | 'ge-leader'
  | 'gr-history'
  | 'gr-current'
  | 'balkan-leader'
  | 'rashidun'
  | 'umayyad'
  | 'abbasid'
  | 'islamic-commander'
  | 'christian-thinker'
  | 'christian-pope'
  | 'in-leader'
  | 'br-leader'
  | 'ua-leader'
  | 'ca-leader'
  | 'ancient-rome'
  | 'ancient-greece';

export interface LeaderScores {
  military: number;
  economy: number;
  societal: number;
  diplomacy: number;
  leadership: number;
  legacy: number;
}

export type PopularityTier = 'global-icon' | 'international' | 'national' | 'niche';

export type AuthorityTier = 'sovereign' | 'cabinet' | 'opposition';

export type LeaderboardScope = 'famous-rulers' | 'lesser-known-rulers' | 'all';

export interface Leader {
  id: string;
  name: string;
  originalName?: string;
  title: string;
  country: string;
  countryCode: string;
  flag: string;
  century: string;
  era: EraKey;
  yearsActive: string;
  category:
    | 'turkey'
    | 'france'
    | 'germany'
    | 'uk'
    | 'usa'
    | 'spain'
    | 'belgium'
    | 'netherlands'
    | 'italy'
    | 'poland'
    | 'russia'
    | 'china'
    | 'japan'
    | 'cuba'
    | 'vietnam'
    | 'north-korea'
    | 'cambodia'
    | 'yugoslavia'
    | 'mongolia'
    | 'egypt'
    | 'iraq'
    | 'libya'
    | 'syria'
    | 'iran'
    | 'palestine'
    | 'israel'
    | 'saudi-arabia'
    | 'ghana'
    | 'burkina-faso'
    | 'tanzania'
    | 'south-africa'
    | 'botswana'
    | 'azerbaijan'
    | 'armenia'
    | 'georgia'
    | 'greece'
    | 'serbia'
    | 'bosnia'
    | 'croatia'
    | 'bulgaria'
    | 'romania'
    | 'albania'
    | 'north-macedonia'
    | 'islamic'
    | 'christianity'
    | 'india'
    | 'brazil'
    | 'ukraine'
    | 'turkmenistan'
    | 'kyrgyzstan'
    | 'kazakhstan'
    | 'ancient'
    | 'custom';
  subCategory?: SubCategoryKey;
  powerRole?: 'ruler' | 'non-ruler';
  popularityScore?: number;
  popularityTier?: PopularityTier;
  region?: GeographicRegion;
  regions?: ('europe' | 'asia' | 'americas' | 'africa')[];
  defaultScores: LeaderScores;
  summary: string;
  keyAchievements: string[];
  controversies: string[];
  scoreRationales?: Partial<Record<DimensionKey, string>>;
  famousQuote?: string;
  isCustom?: boolean;
}

export interface LeaderCommunityStats {
  leaderId: string;
  voteCount: number;
  sums: LeaderScores;
  updatedAtMs: number;
}

export interface LeaderOverride {
  leaderId: string;
  scores: LeaderScores;
  summary?: string;
  scoreRationales?: Partial<Record<DimensionKey, string>>;
  updatedByEmail: string;
  updatedAtMs: number;
}

export interface UserRating {
  leaderId: string;
  scores: LeaderScores;
  notes?: string;
  updatedAt: number;
}

export type TierLevel = 'LEGENDS' | 'S' | 'A' | 'B' | 'C' | 'TRASH';

export interface TierConfig {
  tier: TierLevel;
  label: string;
  rangeLabel?: string;
  minScore: number;
  color: string;
  bgColor: string;
  borderColor: string;
}
