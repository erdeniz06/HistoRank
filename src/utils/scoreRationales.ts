import { DimensionKey, Leader, LeaderOverride } from '../types';
import { hasLeaderGoverned } from './scoring';

/**
 * Hand-crafted per-dimension rationales for flagship figures.
 * Every other figure falls back to deterministic, figure-specific historical
 * synthesis derived from achievements, controversies, governance status, and score band.
 */
export const BESPOKE_SCORE_RATIONALES: Record<string, Partial<Record<DimensionKey, string>>> = {
  'franklin-d-roosevelt': {
    military: 'Earned 88/100 for steering Allied two-front WWII strategy, Lend-Lease mobilization, and global coalition command architecture.',
    economy: 'Earned 75/100 for stabilizing U.S. banking, launching the New Deal safety net, and mobilizing unmatched wartime industrial output despite prolonged 1930s unemployment.',
    societal: 'Earned 50/100: Social Security and labor protections were severely weighed down by systematic Japanese-American internment and racial compromises.',
    diplomacy: 'Earned 88/100 for forging the Grand Alliance with Churchill and Stalin and laying the institutional blueprint for the UN and Bretton Woods.',
    leadership: 'Earned 93/100 for restoring national confidence across four historic terms through the Great Depression and World War II.',
    legacy: 'Earned 88/100 for reshaping the modern American presidency and the post-1945 international order.',
  },
  'alaeddin-keykubad': {
    military: 'Earned 94/100 for capturing Alanya, defeating Khwarazmshah at Yassıçemen, and fortifying Seljuk borders against early Mongol pressure.',
    economy: 'Earned 98/100 for turning Anatolia into a Silk Road trade hub via caravanserais, Black Sea/Mediterranean ports (Sinop, Alanya), and stable silver coinage.',
    societal: 'Earned 95/100 for legal tolerance across diverse Anatolian communities, urban hospitals, madrasas, and monumental civic architecture.',
    diplomacy: 'Earned 96/100 for balancing Ayyubids, Crusaders, and Mongol envoys through shrewd alliances and deterrence.',
    leadership: 'Earned 96/100 for disciplined royal governance that brought the Anatolian Seljuk Sultanate to its undisputed zenith.',
    legacy: 'Earned 94/100 for shaping Anatolia’s architectural and cultural identity even though his sudden poisoning preceded Seljuk decline.',
  },
  'hz-omer': {
    military: 'Earned 90/100 for overseeing simultaneous rapid conquests against both Sasanian Persia and the Byzantine Empire (Yarmouk, Qadisiyyah).',
    economy: 'Earned 75/100 for establishing the Diwan treasury, state stipends, and standardized land taxation across newly integrated provinces.',
    societal: 'Earned 60/100: judicial accountability and welfare stipends were tempered by the expulsion of Jewish and Christian communities from the Hijaz.',
    diplomacy: 'Earned 70/100 for the Covenant of Jerusalem and structured surrender treaties integrating conquered provinces.',
    leadership: 'Earned 90/100 for austere administrative discipline and rapid institutional scaling.',
    legacy: 'Earned 90/100 as the foundational administrative architect of the early Caliphate.',
  },
  'suleiman-the-magnificent': {
    military: 'Earned 85/100 for Mohács, Rhodes, Belgrade, and Mediterranean naval reach, constrained by overextension at Vienna and eastern stalemates.',
    economy: 'Earned 75/100 for broad imperial revenue and Mediterranean/Silk Road trade prosperity despite rising military expenditure.',
    societal: 'Earned 72/100 for kanun legal codification and monumental patronage—tempered by executions of sons and grand vizier Ibrahim Pasha.',
    diplomacy: 'Earned 75/100 for the Franco-Ottoman alliance, Habsburg balance, and shaping 16th-century European diplomacy.',
    leadership: 'Earned 82/100 for commanding the empire at its territorial and cultural peak for 46 years, weakened by late succession purges.',
    legacy: 'Earned 82/100 as the enduring emblem of the Ottoman Classical Age.',
  },
  trajan: {
    military: 'Earned 88/100 for conquering Dacia and campaigning deep into Parthia, pushing Rome to its maximum territorial extent.',
    economy: 'Earned 75/100 for funding Trajan’s Forum, ports, and alimenta stipends largely on Dacian bullion.',
    societal: 'Earned 60/100: alimenta welfare and provincial legal care were offset by the brutal suppression of the Kitos diaspora revolt.',
    diplomacy: 'Earned 60/100 for client-kingdom management and Senatorial cooperation alongside aggressive frontier expansion.',
    leadership: 'Earned 85/100 for meritocratic promotion, disciplined frontier command, and crisis stability.',
    legacy: 'Earned 72/100 as Rome’s benchmark princeps, though eastern conquests proved unsustainable immediately after his death.',
  },
  caesar: {
    military: 'Earned 96/100 for Alesia, Pharsalus, and unmatched operational speed across Gaul and Roman civil wars.',
    economy: 'Earned 60/100 for debt relief, grain-dole rationalization, and veteran colonies—disrupted by continual civil conflict.',
    societal: 'Earned 18/100: Julian calendar reforms were severely outweighed by mass killings in Gaul and destroying the Republic through civil war.',
    diplomacy: 'Earned 55/100 for tribal divide-and-rule in Gaul and Egypt, though senatorial alienation ended in assassination.',
    leadership: 'Earned 90/100 for magnetic troop loyalty, rapid decision-making, and decisive crisis command.',
    legacy: 'Earned 92/100 for reshaping Rome’s transition from Republic to Empire and lending Europe the title “Caesar / Kaiser / Tsar.”',
  },
  'alexander-the-great': {
    military: 'Earned 97/100 for remaining undefeated across pitched battles (Granicus, Issus, Gaugamela, Hydaspes) while conquering an empire from Greece to India by age 32.',
    economy: 'Earned 60/100 for monetizing Persian bullion and founding Alexandria trade hubs, though nonstop campaigning left fiscal administration fragile.',
    societal: 'Earned 25/100: Hellenistic city-founding was heavily outweighed by the razing of Thebes, massacres at Tyre and in Sogdiana, and fatal court purges.',
    diplomacy: 'Earned 55/100 for integrating Persian elites via Susa marriages, though Macedonian-Persian court friction festered.',
    leadership: 'Earned 88/100 for leading from the front lines and inspiring fanatical troop devotion until the Hyphasis mutiny and royal paranoia.',
    legacy: 'Earned 90/100 for launching the three-century Hellenistic Era, despite his empire fragmenting immediately upon death.',
  },
  'fatih-mehmed': {
    military: 'Earned 88/100 for conquering Constantinople at 21 via siege engineering, naval portage, and Balkans/Anatolian campaigns.',
    economy: 'Earned 70/100 for repopulating Istanbul, building the Grand Bazaar, and securing Black Sea trade despite heavy war taxation and debasement.',
    societal: 'Earned 45/100: millet institutional structures and scholarly patronage were offset by the fratricide law and forced sürgün resettlements.',
    diplomacy: 'Earned 60/100 for Venetian treaties, Genoese agreements, and Mediterranean balance-of-power maneuvering.',
    leadership: 'Earned 87/100 for centralizing imperial authority and turning the Ottoman beylik into a world empire.',
    legacy: 'Earned 88/100 for establishing Istanbul as the imperial seat for nearly five centuries.',
  },
  napoleon: {
    military: 'Earned 96/100 for revolutionizing corps warfare and winning Austerlitz, Jena, and Friedland before disastrously overextending in Russia and Waterloo.',
    economy: 'Earned 60/100 for founding the Bank of France and fiscal stabilization, offset by the costly Continental System and war drain.',
    societal: 'Earned 45/100: the Napoleonic Code modernized civil law, but reinstating colonial slavery, censorship, and war casualties dragged the score down.',
    diplomacy: 'Earned 35/100 for repeated coalition breakdowns and relentless continental warfare ending in total defeat.',
    leadership: 'Earned 88/100 for extraordinary personal charisma, operational energy, and meritocratic administration.',
    legacy: 'Earned 85/100 because European legal codes, administrative states, and nationalism still rest on Napoleonic foundations.',
  },
  'pol-pot': {
    military: 'Scored 28/100: seized Phnom Penh through Khmer Rouge insurgency but launched disastrous border raids that triggered rapid Vietnamese overthrow.',
    economy: 'Scored 2/100: abolished currency, markets, and urban industry overnight, causing total economic collapse and mass famine.',
    societal: 'Scored 1/100: Year Zero social engineering emptied every city, destroyed schools/hospitals, and murdered roughly a quarter of Cambodia’s population.',
    diplomacy: 'Scored 6/100: isolated Cambodia almost completely, maintaining only narrow alignment with Maoist China while antagonizing neighbors.',
    leadership: 'Scored 15/100: exercised paranoid terror within Angkar, purging own cadres rather than building functional governance.',
    legacy: 'Scored 8/100: left generational trauma, killing fields, and decades of post-war reconstruction burden.',
  },
  'abdullah-ocalan': {
    military: 'Scored 55/100: founded and sustained a decades-long guerrilla insurgency against a major regional state, though never achieved military victory and was captured in 1999.',
    economy: 'Scored 30/100: held no sovereign fiscal or economic authority; prolonged conflict severely disrupted regional development and livelihoods.',
    societal: 'Scored 10/100: insurgency resulted in roughly 40,000 deaths, attacks on civilians and teachers, forced recruitment, and bloody internal purges.',
    diplomacy: 'Scored 50/100: maintained cross-border regional sanctuaries in the Cold War/1990s era despite EU/US/Türkiye terrorist designation; 2025 call to disarm remains pending.',
    leadership: 'Scored 70/100: built and maintained strict organizational command and ideological loyalty across decades, including from prison.',
    legacy: 'Scored 35/100: left decades of conflict, trauma, and human cost alongside a 2025 disarmament call whose outcome remains unresolved.',
  },
};

const DIMENSION_KEYWORDS: Record<DimensionKey, string[]> = {
  military: [
    'war', 'battle', 'conquest', 'army', 'military', 'siege', 'navy', 'fleet', 'victory',
    'defense', 'campaign', 'commander', 'general', 'defense', 'liberation', 'offensive',
    'savaş', 'zafer', 'fetih', 'ordu', 'donanma', 'muharebe', 'kuşatma', 'komutan', 'harekât', 'cephe',
  ],
  economy: [
    'econom', 'trade', 'tax', 'market', 'bank', 'currency', 'industrial', 'wealth', 'gold',
    'budget', 'gdp', 'growth', 'reform', 'infrastructure', 'railway', 'agriculture', 'inflation',
    'ekonomi', 'ticaret', 'vergi', 'sanayi', 'tarım', 'bütçe', 'kalkınma', 'enflasyon', 'mali', 'para',
  ],
  societal: [
    'law', 'code', 'rights', 'constitution', 'education', 'welfare', 'health', 'secular',
    'civil', 'woman', 'women', 'justice', 'abolish', 'parliament', 'democracy', 'school',
    'hukuk', 'anayasa', 'kanun', 'eğitim', 'laik', 'kadın', 'toplum', 'hak', 'adalet', 'devrim', 'reform',
  ],
  diplomacy: [
    'treaty', 'alliance', 'diploma', 'peace', 'pact', 'summit', 'foreign', 'eu', 'nato',
    'union', 'un ', 'trade agreement', 'negotiation', 'border', 'recognition',
    'antlaşma', 'barış', 'diplomasi', 'ittifak', 'pakt', 'dış politika', 'konferans', 'sözleşme',
  ],
  leadership: [
    'crisis', 'unite', 'unif', 'found', 'govern', 'cabinet', 'prime minister', 'president',
    'monarch', 'chancellor', 'authority', 'stability', 'charisma', 'resolve',
    'lider', 'kurucu', 'iktidar', 'yönetim', 'kriz', 'istikrar', 'cumhurbaşkanı', 'başbakan', 'padişah',
  ],
  legacy: [
    'legacy', 'century', 'era', 'modern', 'inspire', 'foundation', 'dynasty', 'empire',
    'miras', 'çağ', 'yüzyıl', 'tarih', 'kalıcı', 'imparatorluk', 'cumhuriyet',
  ],
};

function pickRelevantSnippet(items: string[], dim: DimensionKey): string | null {
  if (!items || items.length === 0) return null;
  const kws = DIMENSION_KEYWORDS[dim];
  const matched = items.find((item) => {
    const low = item.toLowerCase();
    return kws.some((kw) => low.includes(kw));
  });
  return matched || items[0];
}

function bandSummaryForScore(score: number, governed: boolean): string {
  if (score >= 95) {
    return 'represents a rare, benchmark-setting achievement in world history';
  }
  if (score >= 85) {
    return 'reflects elite, epoch-defining mastery with lasting historical impact';
  }
  if (score >= 75) {
    return 'shows strong, decisive performance despite tangible historical trade-offs';
  }
  if (score >= 60) {
    return governed
      ? 'reflects a capable or mixed record—notable wins balanced by clear limitations or controversies'
      : 'reflects influential public or ideological reach despite lacking sovereign executive authority';
  }
  if (score >= 30) {
    return governed
      ? 'reflects a constrained, contested, or flawed tenure where setbacks outweighed achievements'
      : 'is capped by non-ruler/opposition status or limited institutional execution power';
  }
  return 'reflects catastrophic policy failure, severe abuses, or profound historical damage';
}

const DIM_NAMES: Record<DimensionKey, string> = {
  military: 'Military & Strategy',
  economy: 'Economy & Prosperity',
  societal: 'Societal & Legal Reform',
  diplomacy: 'Diplomacy & Geopolitics',
  leadership: 'Leadership & Crisis Management',
  legacy: 'Historical Legacy & Durability',
};

export function getDimensionScoreRationale(
  leader: Leader,
  dim: DimensionKey,
  override?: LeaderOverride
): string {
  // 1. Founder custom rationale in Firestore override takes highest priority
  const overrideText = override?.scoreRationales?.[dim]?.trim();
  if (overrideText) {
    return overrideText;
  }

  // 2. Explicit leader.scoreRationales field
  const directText = leader.scoreRationales?.[dim]?.trim();
  if (directText) {
    return directText;
  }

  // 3. Flagship hand-authored rationales
  const bespoke = BESPOKE_SCORE_RATIONALES[leader.id]?.[dim];
  if (bespoke) {
    return bespoke;
  }

  // 4. Deterministic figure-specific synthesis using achievements, controversies, governance status & exact AI score
  const aiScore = leader.defaultScores[dim];
  const governed = hasLeaderGoverned(leader);
  const achievement = pickRelevantSnippet(leader.keyAchievements, dim);
  const controversy = pickRelevantSnippet(leader.controversies, dim);
  const bandText = bandSummaryForScore(aiScore, governed);

  const parts: string[] = [
    `AI scored ${DIM_NAMES[dim]} at ${aiScore}/100 (${leader.yearsActive}): ${bandText}.`,
  ];

  if (achievement && aiScore >= 40) {
    parts.push(`Positive factor: ${achievement}.`);
  }

  if (controversy && aiScore < 98) {
    parts.push(
      aiScore < 45
        ? `Primary drag: ${controversy}.`
        : `Limiting factor: ${controversy}.`
    );
  } else if (!governed && aiScore < 75) {
    parts.push(
      'Because this figure operated outside sovereign state command (non-ruler/thinker/opposition role), executive statecraft impact in this dimension is bounded.'
    );
  }

  return parts.join(' ');
}
