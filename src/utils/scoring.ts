import {
  AuthorityTier,
  Leader,
  LeaderboardScope,
  LeaderCommunityStats,
  LeaderOverride,
  LeaderScores,
  TierConfig,
  TierLevel,
  UserRating,
} from '../types';
import { TIERS } from '../data/leaders';
import { getLeaderPopularityScore } from './popularity';
export { getLeaderTierSubtitle } from './leaderEpithets';
export {
  POPULARITY_LEAGUES,
  getLeaderPopularityScore,
  getLeaderPopularityTier,
  getPopularityLeagueInfo,
} from './popularity';
export { GIANTS_IDS, GIANTS_ID_SET, isGiantLeader } from './communityScoring';
export { getDimensionScoreRationale } from './scoreRationales';

const RATINGS_STORAGE_KEY = 'pantheon_user_ratings_v1';
const CUSTOM_LEADERS_KEY = 'pantheon_custom_leaders_v1';

export function roundScore1(value: number): number {
  return Math.round(value * 10) / 10;
}

export function formatOverallScore(score: number): string {
  return roundScore1(score).toFixed(1);
}

export function formatDimensionScore(score: number): string {
  const rounded = roundScore1(score);
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export function calculateOverallScore(scores: LeaderScores): number {
  const sum =
    scores.military +
    scores.economy +
    scores.societal +
    scores.diplomacy +
    scores.leadership +
    scores.legacy;
  return roundScore1(sum / 6);
}

export function getTierForScore(score: number): TierConfig {
  for (const tier of TIERS) {
    if (score >= tier.minScore) {
      return tier;
    }
  }
  return TIERS[TIERS.length - 1];
}

export function formatTierBadge(tier: TierLevel, compact = false): string {
  if (tier === 'LEGENDS') return compact ? '👑 LGD' : '👑 LEGENDS';
  if (tier === 'TRASH') return compact ? '🗑️ TRASH' : '🗑️ TRASH';
  return compact ? tier : `${tier} TIER`;
}

export function getInitialAiScores(leader: Leader): LeaderScores {
  return leader.defaultScores;
}

export function getInitialAiOverallScore(leader: Leader): number {
  return calculateOverallScore(leader.defaultScores);
}

export const COMMUNITY_SCORE_THRESHOLD = 20;

export function getCommunityUserWeight(voteCount: number): number {
  if (!Number.isFinite(voteCount) || voteCount <= 0) return 0;
  // AI remains dominant (75%-100%); community scales smoothly from 5% (1 vote) toward a 25% cap.
  return Math.min(0.25, (0.25 * voteCount) / (voteCount + 4));
}

export interface BlendedScoreBreakdown {
  scores: LeaderScores;
  overall: number;
  initialAiScores: LeaderScores;
  initialAiOverall: number;
  officialBaseScores: LeaderScores;
  officialBaseOverall: number;
  communityAvgScores: LeaderScores | null;
  communityOverall: number | null;
  communityDirection: 'up' | 'down' | 'flat';
  showCommunityBadge: boolean;
  voteCount: number;
  aiWeightPct: number;
  communityWeightPct: number;
  hasFounderOverride: boolean;
  isPureAi: boolean;
  sourceBadgeText: string;
}

export function getBlendedScoreBreakdown(
  leader: Leader,
  stats?: LeaderCommunityStats,
  override?: LeaderOverride
): BlendedScoreBreakdown {
  const initialAiScores = leader.defaultScores;
  const initialAiOverall = calculateOverallScore(initialAiScores);
  const officialBaseScores = override ? override.scores : initialAiScores;
  const officialBaseOverall = calculateOverallScore(officialBaseScores);
  const voteCount = stats && stats.voteCount > 0 ? stats.voteCount : 0;
  const userWeight = getCommunityUserWeight(voteCount);
  const aiWeight = 1 - userWeight;
  const aiWeightPct = Math.round(aiWeight * 100);
  const communityWeightPct = 100 - aiWeightPct;

  let communityAvgScores: LeaderScores | null = null;
  let scores: LeaderScores = officialBaseScores;

  if (voteCount > 0 && stats) {
    communityAvgScores = {
      military: roundScore1(stats.sums.military / voteCount),
      economy: roundScore1(stats.sums.economy / voteCount),
      societal: roundScore1(stats.sums.societal / voteCount),
      diplomacy: roundScore1(stats.sums.diplomacy / voteCount),
      leadership: roundScore1(stats.sums.leadership / voteCount),
      legacy: roundScore1(stats.sums.legacy / voteCount),
    };
    scores = {
      military: roundScore1(officialBaseScores.military * aiWeight + (stats.sums.military / voteCount) * userWeight),
      economy: roundScore1(officialBaseScores.economy * aiWeight + (stats.sums.economy / voteCount) * userWeight),
      societal: roundScore1(officialBaseScores.societal * aiWeight + (stats.sums.societal / voteCount) * userWeight),
      diplomacy: roundScore1(officialBaseScores.diplomacy * aiWeight + (stats.sums.diplomacy / voteCount) * userWeight),
      leadership: roundScore1(officialBaseScores.leadership * aiWeight + (stats.sums.leadership / voteCount) * userWeight),
      legacy: roundScore1(officialBaseScores.legacy * aiWeight + (stats.sums.legacy / voteCount) * userWeight),
    };
  }

  const overall = calculateOverallScore(scores);
  const communityOverall = communityAvgScores ? calculateOverallScore(communityAvgScores) : null;
  const showCommunityBadge = voteCount >= COMMUNITY_SCORE_THRESHOLD && communityOverall !== null;
  const delta = communityOverall !== null ? roundScore1(communityOverall - officialBaseOverall) : 0;
  const communityDirection: 'up' | 'down' | 'flat' =
    delta > 0 ? 'up' : delta < 0 ? 'down' : 'flat';

  const hasFounderOverride = Boolean(override);
  const isPureAi = voteCount === 0 && !hasFounderOverride;

  const sourceBadgeText =
    voteCount === 0
      ? hasFounderOverride
        ? 'Curated Official Baseline'
        : 'Historical Baseline Score'
      : `${aiWeightPct}% Baseline · ${communityWeightPct}% Community (${voteCount} ${voteCount === 1 ? 'vote' : 'votes'})`;

  return {
    scores,
    overall,
    initialAiScores,
    initialAiOverall,
    officialBaseScores,
    officialBaseOverall,
    communityAvgScores,
    communityOverall,
    communityDirection,
    showCommunityBadge,
    voteCount,
    aiWeightPct,
    communityWeightPct,
    hasFounderOverride,
    isPureAi,
    sourceBadgeText,
  };
}

export function getEffectiveScores(
  leader: Leader,
  userRatings: Record<string, UserRating>,
  preferUser = true,
  stats?: LeaderCommunityStats,
  override?: LeaderOverride
): LeaderScores {
  if (preferUser && userRatings[leader.id]) {
    return userRatings[leader.id].scores;
  }
  return getBlendedScoreBreakdown(leader, stats, override).scores;
}

export function loadUserRatings(): Record<string, UserRating> {
  try {
    const raw = localStorage.getItem(RATINGS_STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load user ratings', e);
    return {};
  }
}

export function saveUserRating(rating: UserRating): void {
  try {
    const current = loadUserRatings();
    current[rating.leaderId] = rating;
    localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(current));
  } catch (e) {
    console.error('Failed to save user rating', e);
  }
}

export function removeUserRating(leaderId: string): void {
  try {
    const current = loadUserRatings();
    delete current[leaderId];
    localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(current));
  } catch (e) {
    console.error('Failed to remove rating', e);
  }
}

export function loadCustomLeaders(): Leader[] {
  try {
    const raw = localStorage.getItem(CUSTOM_LEADERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load custom leaders', e);
    return [];
  }
}

export function saveCustomLeader(leader: Leader): void {
  try {
    const current = loadCustomLeaders();
    const updated = [leader, ...current.filter((l) => l.id !== leader.id)];
    localStorage.setItem(CUSTOM_LEADERS_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save custom leader', e);
  }
}

/**
 * İktidara / egemen devlet yürütmesine (hükümdar, devlet başkanı, başbakan, bakan,
 * başkan yardımcısı, ordu/donanma başkomutanı) hiç geçememiş olan muhalefet liderleri,
 * düşünürler, azizler/teologlar ve parti/belediye/meclis figürleri.
 */
export const NON_RULER_IDS = new Set<string>([
  // Türkiye muhalefet / parti / belediye / örgüt
  'kemal-kilicdaroglu',
  'ozgur-ozel',
  'umit-ozdag',
  'muharrem-ince',
  'fatih-erbakan',
  'erkan-bas',
  'musavat-dervisoglu',
  'dem-parti-liderleri',
  'selahattin-demirtas',
  'figen-yuksekdag',
  'leyla-zana',
  'sirri-sureyya-onder',
  'pervin-buldan',
  'mithat-sancar',
  'abdullah-ocalan',
  'ahmet-turk',
  'ekrem-imamoglu',
  'mansur-yavas',
  'yakup-cemil',
  'kuscubasi-esref',
  'ahmet-riza-bey',
  'cem-uzan',
  'kemal-okuyan',
  'yavuz-agiralioglu',
  'deniz-gezmis',
  'mahir-cayan',
  'ibrahim-kaypakkaya',
  'huseyin-inan',

  // Fransa muhalefet
  'marine-le-pen',
  'jordan-bardella',
  'jean-luc-melenchon',
  'eric-zemmour',
  'jean-jaures',

  // Almanya muhalefet & Marksist / SPD düşünürler
  'alice-weidel',
  'sahra-wagenknecht',
  'heidi-reichinnek',
  'karl-marx',
  'friedrich-engels',
  'rosa-luxemburg',
  'karl-liebknecht',
  'august-bebel',
  'karl-kautsky',
  'eduard-bernstein',
  'clara-zetkin',
  'bertolt-brecht',
  'adolf-eichmann',

  // İngiltere muhalefet
  'kemi-badenoch',
  'nigel-farage',
  'ed-davey',
  'jeremy-corbyn',

  // ABD Kongre / Vali / Muhalefet (Başkan / VP / Kabine olmamış isimler)
  'hakeem-jeffries',
  'mike-johnson',
  'paul-ryan',
  'gavin-newsom',
  'bernie-sanders',
  'alexandria-ocasio-cortez',
  'rand-paul',
  'nikki-haley',
  'ron-desantis',

  // Avrupa diğer muhalefet / belediye / meclis
  'alberto-feijoo',
  'santiago-abascal',
  'isabel-diaz-ayuso',
  'elly-schlein',
  'nikos-androulakis',
  'bart-de-wever',
  'paul-magnette',
  'georges-louis-bouchez',
  'geert-wilders',
  'pieter-omtzigt',
  'rafal-trzaskowski',
  'szymon-holownia',
  // Greece, France, Germany, UK, Italy, Netherlands & Belgium non-rulers / party / resistance / enlightenment
  'rigas-feraios',
  'manto-mavrogenous',
  'aris-velouchiotis',
  'queen-frederica-greece',
  'dimitris-koutsoumbas',
  'zoe-konstantopoulou',
  'kyriakos-velopoulos',
  'stefanos-kasselakis',
  'harilaos-florakis',
  'nikos-zachariadis',
  'emmanouil-benakis',
  'adamantios-korais',
  'foivos-gennimata',
  'kostas-bakoyannis',
  'olympe-de-gouges',
  'jean-paul-marat',
  'louise-michel',
  'jean-moulin',
  'jean-marie-le-pen',
  'marion-marechal',
  'fabien-roussel',
  'camille-desmoulins',
  'wolfgang-kubicki',
  'katrin-goring-eckardt',
  'dietmar-bartsch',
  'michael-foot',
  'neil-kinnock',
  'john-smith-uk',
  'richard-tice',
  'giacomo-matteotti',
  'marco-pannella',
  'giorgio-almirante',
  'beppe-grillo',
  'carlo-calenda',
  'luigi-sturzo',
  'nicola-zingaretti',
  'pier-ferdinando-casini',
  'filippo-turati',
  'mario-segni',
  'pim-fortuyn',
  'caroline-van-der-plas',
  'henri-bontenbal',
  'jesse-klaver',
  'femke-halsema',
  'alexander-pechtold',
  'jan-marijnissen',
  'pieter-jelles-troelstra',
  'esther-ouwehand',
  'henri-la-fontaine',
  'julien-lahaut',
  'tom-van-grieken',
  'raoul-hedebouw',
  'conner-rousseau',

  // Hristiyanlık Tarihi düşünür/azizler & diğer bağımsızlık önderleri / devlet-dışı aktörler
  'st-paul',
  'st-augustine',
  'st-benedict',
  'st-francis-assisi',
  'st-thomas-aquinas',
  'martin-luther',
  'john-calvin',
  'sakamoto-ryoma',
  'zeki-velidi-togan',
  'mahatma-gandhi',
  'jose-marti',
  'vasil-levski',
  'sheikh-ahmed-yassin',
  'abdel-aziz-al-rantisi',
  'khaled-mashal',
  'mohammed-deif',
  'andrei-sakharov',
  'mahtumkulu-firaki',
  'dede-korkut',
  // Cultural icons, industrialists, explorers & notorious figures (non-rulers)
  'richard-wagner',
  'lord-byron',
  'oscar-wilde',
  'howard-hughes',
  'cornelius-vanderbilt',
  'al-capone',
  'pablo-escobar',
  'christopher-columbus',
]);

/**
 * Cabinet ministers, grand viziers/chief ministers serving under a monarch,
 * vice presidents, judges, central bank chairs, and field commanders/admirals
 * who held high executive or military office below the sovereign Head of State/Government.
 */
export const CABINET_OR_COMMANDER_IDS = new Set<string>([
  // Turkey — Pure Republican Cabinet Ministers & Party Coalition Deputies
  'hasan-ali-yucel',
  'mahmut-esat-bozkurt',
  'tevfik-rustu-aras',
  'numan-menemencioglu',
  'sukru-kaya',
  'fatin-rustu-zorlu',
  'kemal-dervis',
  'ismail-cem',
  'ali-babacan',
  'meral-aksener',
  'devlet-bahceli',
  'alparslan-turkes',
  'erkan-mumcu',
  'mehmet-agar',
  'suleyman-soylu',
  // Turkey — War of Independence Pashas, Marshals & Military Chiefs
  'fevzi-cakmak',
  'kazim-karabekir',
  'ali-fuat-cebesoy',
  'refet-bele',
  'nurettin-pasa',
  'fahrettin-altay',
  'cevat-cobanli',
  'faruk-gurler',
  'muhsin-batur',
  'memduh-tagmac',
  'cemal-madanoglu',
  'esref-bitlis',
  // Ottoman & Seljuk / Göktürk Grand Viziers, Viziers & Commanders
  'barbaros-hayreddin-pasa',
  'piri-reis',
  'turgut-reis',
  'kilic-ali-pasa',
  'sokullu-mehmed-pasa',
  'pargali-ibrahim-pasa',
  'koprulu-mehmed-pasa',
  'cezayirli-gazi-hasan-pasa',
  'gazi-osman-pasa',
  'mithat-pasa',
  'enver-pasa',
  'cemal-pasa',
  'talat-pasa',
  'mahmud-sevket-pasa',
  'said-halim-pasa',
  'damat-ferid-pasa',
  'ali-kemal',
  'ahmed-tevfik-pasa',
  'nizamulmulk',
  'vezir-tonyukuk',
  'kul-tigin',
  // United States — Cabinet Secretaries, Vice Presidents, Judiciary, Fed & Commanders
  'benjamin-franklin',
  'alexander-hamilton',
  'henry-kissinger',
  'hillary-clinton',
  'george-marshall',
  'colin-powell',
  'condoleezza-rice',
  'robert-mcnamara',
  'antony-blinken',
  'marco-rubio',
  'janet-yellen',
  'jerome-powell',
  'j-edgar-hoover',
  'john-marshall',
  'ruth-bader-ginsburg',
  'jd-vance',
  'kamala-harris',
  'mike-pence',
  'dick-cheney',
  'al-gore',
  'pete-buttigieg',
  'tulsi-gabbard',
  'robert-f-kennedy-jr',
  'douglas-macarthur',
  // United Kingdom — Cabinet Ministers, Deputy PMs, Naval Admirals & Regional First Ministers
  'horatio-nelson',
  'rachel-reeves',
  'tony-benn',
  'aneurin-bevan',
  'ernest-bevin',
  'robin-cook',
  'david-lammy',
  'angela-rayner',
  'yvette-cooper',
  'george-osborne',
  'jeremy-hunt',
  'kwasi-kwarteng',
  'michael-heseltine',
  'kenneth-clarke',
  'suella-braverman',
  'priti-patel',
  'jacob-rees-mogg',
  'nick-clegg',
  'nicola-sturgeon',
  'alex-salmond',
  // Germany — Cabinet Ministers, Vice Chancellors & Regional Minister-Presidents
  'robert-habeck',
  'boris-pistorius',
  'christian-lindner',
  'markus-soder',
  'franz-josef-strauss',
  'joschka-fischer',
  'annalena-baerbock',
  'oskar-lafontaine',
  'wolfgang-schauble',
  'hans-dietrich-genscher',
  'ursula-von-der-leyen',
  'egon-bahr',
  'cem-ozdemir',
  'karl-lauterbach',
  'nancy-faeser',
  'lars-klingbeil',
  'matthias-erzberger',
  'walther-rathenau',
  'joseph-goebbels',
  'hermann-goring',
  // France, Italy & Spain — Chief Ministers, Cabinet Ministers & Generals
  'cardinal-richelieu',
  'georges-danton',
  'marquis-de-lafayette',
  'joan-of-arc',
  'jean-monnet',
  'simone-veil',
  'emile-vandervelde',
  'paul-hymans',
  'bruno-retailleau',
  'giuseppe-garibaldi',
  'matteo-salvini',
  'yolanda-diaz',
  'pablo-iglesias-turrion',
  // Russia, USSR, China, Japan, India, Cuba, Vietnam, Israel, Iran & Islamic Commanders
  'leon-trotsky',
  'georgy-zhukov',
  'lavrentiy-beria',
  'mikhail-kutuzov',
  'zheng-he',
  'okubo-toshimichi',
  'saigo-takamori',
  'togo-heihachiro',
  'sardar-patel',
  'bhimrao-ambedkar',
  'bayram-han',
  'che-guevara',
  'vo-nguyen-giap',
  'moshe-dayan',
  'benny-gantz',
  'amir-kabir',
  'qasem-soleimani',
  'mohammad-bagheri',
  'hossein-salami',
  'amir-ali-hajizadeh',
  'mohammad-reza-zahedi',
  'ali-sayyad-shirazi',
  'hassan-tehrani-moghaddam',
  'mostafa-chamran',
  'halid-bin-velid',
  'tarik-bin-ziyad',
  // Western Classical, Early Modern & WWII Field Generals, Marshals & Chief Diplomats
  'william-wallace',
  'hannibal-barca',
  'belisarius',
  'duke-of-marlborough',
  'charles-maurice-de-talleyrand',
  'klemens-von-metternich',
  'helmuth-von-moltke',
  'robert-e-lee',
  'william-tecumseh-sherman',
  'george-patton',
  'bernard-montgomery',
  'erwin-rommel',
  // Greece, France, Germany, UK, Italy, Netherlands & Belgium Ministers, Generals, Admirals & Magistrates
  'alexandros-ypsilantis',
  'laskarina-bouboulina',
  'georgios-karaiskakis',
  'andreas-miaoulis',
  'markos-botsaris',
  'pavlos-melas',
  'evangelos-venizelos',
  'yanis-varoufakis',
  'akis-tsochatzopoulos',
  'dora-bakoyannis',
  'nikos-dendias',
  'panos-kammenos',
  'georgios-gennimatas',
  'adonis-georgiadis',
  'euclid-tsakalotos',
  'nikos-kotzias',
  'michiel-de-ruyter',
  'cornelis-de-witt',
  'sigrid-kaag',
  'rob-jetten',
  'wopke-hoekstra',
  'didier-reynders',
  'theo-francken',
  'petra-de-sutter',
  'thomas-more',
  'thomas-cromwell',
  'francis-walsingham',
  'charles-james-fox',
  'douglas-haig',
  'alistair-darling',
  'william-hague',
  'peter-mandelson',
  'cardinal-mazarin',
  'jean-baptiste-colbert',
  'anne-robert-jacques-turgot',
  'louis-antoine-de-saint-just',
  'lazare-carnot',
  'michel-ney',
  'ferdinand-foch',
  'christine-lagarde',
  'gerald-darmanin',
  'gebhard-leberecht-von-blucher',
  'karl-von-clausewitz',
  'erich-ludendorff',
  'heinrich-himmler',
  'reinhard-heydrich',
  'albert-speer',
  'erich-mielke',
  'gustav-noske',
  'karl-theodor-zu-guttenberg',
  'thomas-de-maiziere',
  'jens-spahn',
  'giovanni-falcone',
  'paolo-borsellino',
  'antonio-di-pietro',
  'emma-bonino',
  'giancarlo-giorgetti',
  'dario-franceschini',
  'giulio-tremonti',
  'matteo-piantedosi',
  'marco-minniti',
  'roberto-maroni',
  'subutai',
  'jebe',
  'yelu-chucai',
  'mamai',
  'edigu',
  'kitbuqa',
  'damdin-sukhbaatar',
  'francisco-pizarro',
  'gilles-de-rais',
  'cecil-rhodes',
  'maximilien-robespierre',
  'hans-van-mierlo',
  'gianfranco-fini',
  'luigi-di-maio',
  'pier-luigi-bersani',
  'walter-veltroni',
  'gianni-de-michelis',
  'andrea-doria',
  'zhou-enlai',
  'refik-saydam',
  'jacques-delors',
  'karl-vom-stein',
  'sergei-witte',
  'zhao-ziyang',
  'yevgeny-primakov',
  'michel-rocard',
  'theodoros-kolokotronis',
  'rauf-orbay',
  'nogai-khan',
  'hashemi-rafsanjani',
  'frans-timmermans',
  'mohammad-khatami',
  'pyotr-stolypin',
  'dikme-serdar',
  'andrzej-duda',
  'edouard-philippe',
  'dilan-yesilgoz',
  'binali-yildirim',
  'sukru-saracoglu',
  'ahmet-davutoglu',
  'francesco-rutelli',
  'elisabeth-borne',
  'jean-castex',
  'francois-fillon',
  'manuela-schwesig',
  'ignazio-la-russa',
  'umberto-bossi',
  'maurice-thorez',
  'girolamo-savonarola',
  'edith-cresson',
  'marie-antoinette',
  'mahmoud-ahmadinejad',
  'ugo-la-malfa',
  'pietro-nenni',
  'nilde-iotti',
  'aram-manukyan',
  'michel-barnier',
  'dominique-de-villepin',
  'alain-juppe',
  'pierre-beregovoy',
  'raymond-barre',
  'luca-zaia',
  'antonio-tajani',
  'francois-bayrou',
  'segolene-royal',
  'hassan-rouhani',
  'recep-peker',
]);

/**
 * Constitutional/ceremonial monarchs and figurehead heads of state whose personal role
 * was symbolic rather than sovereign executive rule.
 */
export const CEREMONIAL_OR_FIGUREHEAD_IDS = new Set<string>([
  'queen-victoria',
  'elizabeth-2',
  'emperor-meiji',
  'king-baudouin',
  'albert-1-belgium',
  'tutankhamun',
  'frank-walter-steinmeier',
  'sandro-pertini',
  'luigi-einaudi',
  'queen-wilhelmina',
  'richard-von-weizsacker',
  'theodor-heuss',
  'sergio-mattarella',
  'joachim-gauck',
  'queen-beatrix',
  'edward-7',
  'charles-3',
  'prokopis-pavlopoulos',
  'king-paul-greece',
  'francesco-cossiga',
  'giovanni-leone',
  'napoleon-2',
  'leopold-3-belgium',
  'feodor-1-russia',
  'romulus-augustulus',
  'walter-scheel',
  'giorgio-napolitano',
  'roman-herzog',
  'queen-juliana',
  'giuseppe-saragat',
  'johannes-rau',
  'enrico-de-nicola',
  'salome-zurabishvili',
  'konstantinos-stefanopoulos',
  'king-willem-alexander',
  'ahmet-necdet-sezer',
  'konstantinos-tsatsos',
  'horst-kohler',
  'king-philippe-belgium',
  'oscar-luigi-scalfaro',
  'king-albert-2-belgium',
  'rene-coty',
  'katerina-sakellaropoulou',
  'christos-sartzetakis',
  'karolos-papoulias',
  'fahri-koruturk',
  'cevdet-sunay',
  'mehmed-resad',
]);

export function getLeaderAuthorityTier(leader: Leader): AuthorityTier {
  if (CABINET_OR_COMMANDER_IDS.has(leader.id)) {
    return 'cabinet';
  }
  if (leader.subCategory === 'ottoman-commander' || leader.subCategory === 'ir-commander') {
    return 'cabinet';
  }
  if (leader.subCategory === 'islamic-commander' && leader.id !== 'sultan-baybars') {
    return 'cabinet';
  }
  if (
    NON_RULER_IDS.has(leader.id) ||
    leader.powerRole === 'non-ruler' ||
    leader.subCategory === 'de-thinker' ||
    leader.subCategory === 'christian-thinker'
  ) {
    return 'opposition';
  }
  return 'sovereign';
}

export function getAuthorityTierLabel(leader: Leader): string {
  const tier = getLeaderAuthorityTier(leader);
  if (tier === 'sovereign') {
    return 'Head of State / Ruler';
  }
  if (tier === 'cabinet') {
    return 'Minister / Commander';
  }
  if (leader.subCategory === 'christian-thinker' || leader.subCategory === 'christian-pope') {
    return 'Religious Leader / Theologian';
  }
  if (
    leader.subCategory === 'de-thinker' ||
    leader.id === 'mahatma-gandhi' ||
    leader.id === 'jose-marti' ||
    leader.id === 'sakamoto-ryoma' ||
    leader.id === 'mahtumkulu-firaki' ||
    leader.id === 'dede-korkut'
  ) {
    return 'Thinker & Movement Leader';
  }
  return 'Opposition / Non-Executive';
}

export const FAMOUS_RULER_MIN_SCORE = 80;

export function isCeremonialFigurehead(leader: Leader): boolean {
  return CEREMONIAL_OR_FIGUREHEAD_IDS.has(leader.id);
}

export function hasLeaderGoverned(leader: Leader): boolean {
  return (
    getLeaderAuthorityTier(leader) === 'sovereign' &&
    !isCeremonialFigurehead(leader) &&
    leader.subCategory !== 'christian-pope'
  );
}

export function isFamousRuler(leader: Leader): boolean {
  return hasLeaderGoverned(leader) && getLeaderPopularityScore(leader) >= FAMOUS_RULER_MIN_SCORE;
}

export function matchesLeaderboardScope(leader: Leader, scope: LeaderboardScope): boolean {
  if (scope === 'all') return true;
  const governed = hasLeaderGoverned(leader);
  if (scope === 'non-rulers') return !governed;
  if (!governed) return false;
  const pop = getLeaderPopularityScore(leader);
  if (scope === 'famous-rulers') return pop >= FAMOUS_RULER_MIN_SCORE;
  return pop < FAMOUS_RULER_MIN_SCORE;
}

export function getSimpleStatusLabel(leader: Leader): string {
  if (isCeremonialFigurehead(leader)) {
    return 'Ceremonial / Figurehead (Non-Executive)';
  }
  if (leader.subCategory === 'christian-pope') {
    return 'Papal / Religious Leader (Non-Secular Ruler)';
  }
  const tier = getLeaderAuthorityTier(leader);
  if (tier === 'opposition') {
    if (leader.subCategory === 'christian-thinker') return 'Religious / Theologian (Non-Ruler)';
    if (
      leader.subCategory === 'de-thinker' ||
      leader.id === 'mahatma-gandhi' ||
      leader.id === 'jose-marti' ||
      leader.id === 'sakamoto-ryoma' ||
      leader.id === 'mahtumkulu-firaki' ||
      leader.id === 'dede-korkut' ||
      leader.id === 'lord-byron' ||
      leader.id === 'oscar-wilde'
    ) {
      return 'Thinker / Movement (Non-Ruler)';
    }
    return 'Non-Executive / Historical Figure';
  }
  const famous = getLeaderPopularityScore(leader) >= FAMOUS_RULER_MIN_SCORE;
  if (tier === 'sovereign') {
    return famous ? 'World-Famous Ruler' : 'National / Lesser-Known Ruler';
  }
  return famous ? 'Famous Minister / Commander (Non-Ruler)' : 'Minister / Commander (Non-Ruler)';
}

export function getLeaderPowerRole(leader: Leader): 'ruler' | 'non-ruler' {
  if (leader.powerRole) return leader.powerRole;
  if (NON_RULER_IDS.has(leader.id)) return 'non-ruler';
  if (leader.subCategory === 'de-thinker' || leader.subCategory === 'christian-thinker') {
    return 'non-ruler';
  }
  return 'ruler';
}

export function getPowerRoleLabel(leader: Leader): string {
  return getSimpleStatusLabel(leader);
}

