import { DimensionKey, Leader, LeaderOverride } from '../types';
import { hasLeaderGoverned } from './scoring';

/**
 * Hand-crafted per-dimension rationales for flagship figures.
 * Every other figure falls back to deterministic, figure-specific historical
 * synthesis derived from achievements, controversies, governance status, and score band.
 */
export const BESPOKE_SCORE_RATIONALES: Record<string, Partial<Record<DimensionKey, string>>> = {
  'franklin-d-roosevelt': {
    military: 'Earned 95/100 for orchestrating the global two-front Allied strategy, Lend-Lease arsenal, and Pacific/European command architecture.',
    economy: 'Earned 96/100 for rescuing U.S. banking, launching the New Deal social safety net, and mobilizing unmatched wartime industrial output.',
    societal: 'Earned 96/100 for Social Security, labor protections, and redefining federal civic responsibility—tempered by Japanese-American internment.',
    diplomacy: 'Earned 98/100 for forging the Grand Alliance with Churchill and Stalin and laying the institutional blueprint for the UN and Bretton Woods.',
    leadership: 'Earned 100/100 for restoring national confidence across four historic terms through the Great Depression and World War II.',
    legacy: 'Earned 99/100 for reshaping the modern American presidency and the post-1945 international order.',
  },
  'alaeddin-keykubad': {
    military: 'Earned 94/100 for capturing Alanya, defeating Khwarazmshah at Yassıçemen, and fortifying Seljuk borders against early Mongol pressure.',
    economy: 'Earned 98/100 for turning Anatolia into a Silk Road trade hub via caravanserais, Black Sea/Mediterranean ports (Sinop, Alanya), and stable silver coinage.',
    societal: 'Earned 95/100 for legal tolerance across diverse Anatolian communities, urban hospitals, madrasas, and monumental civic architecture.',
    diplomacy: 'Earned 96/100 for balancing Ayyubids, Crusaders, and Mongol envoys through shrewd alliances and deterrence.',
    leadership: 'Earned 96/100 for disciplined royal governance that brought the Anatolian Seljuk Sultanate to its undisputed zenith.',
    legacy: 'Earned 94/100 for shaping Anatolia’s architectural and cultural identity even though his sudden poisoning preceded Seljuk decline.',
  },
  'omar-ibn-al-khattab': {
    military: 'Earned 98/100 for overseeing simultaneous strategic victories against both Sasanian Persia and the Byzantine Empire (Yarmouk, Qadisiyyah).',
    economy: 'Earned 95/100 for establishing the Diwan treasury, state pensions, standardized land taxation, and public granaries during famine.',
    societal: 'Earned 98/100 for institutionalizing judicial accountability, public welfare stipends, and codified minority protections.',
    diplomacy: 'Earned 94/100 for the peaceful Covenant of Jerusalem and structured treaties integrating conquered provinces.',
    leadership: 'Earned 99/100 for austere moral authority, administrative discipline, and rapid institutional scaling.',
    legacy: 'Earned 98/100 as the foundational administrative architect of the classical Islamic state.',
  },
  'suleiman-the-magnificent': {
    military: 'Earned 97/100 for Mohács, Rhodes, Belgrade, and Mediterranean naval dominance, constrained only by the failed 1529 Vienna siege.',
    economy: 'Earned 93/100 for imperial prosperity, Silk/Mediterranean trade routes, and fiscal surplus across three continents despite rising military costs.',
    societal: 'Earned 95/100 for earning the title “Kanuni” (The Lawgiver) by harmonizing sultanic kanunname with Islamic jurisprudence and patronizing Mimar Sinan.',
    diplomacy: 'Earned 95/100 for the Franco-Ottoman alliance, Habsburg balance, and shaping 16th-century European diplomacy.',
    leadership: 'Earned 96/100 for commanding the empire at its territorial and cultural peak for 46 years—tempered by late succession purges (Mustafa/Bayezid).',
    legacy: 'Earned 98/100 as the enduring emblem of the Ottoman Golden Age.',
  },
  trajan: {
    military: 'Earned 98/100 for conquering Dacia and Parthia, expanding the Roman Empire to its maximum territorial extent in history.',
    economy: 'Earned 94/100 for funding vast aqueducts, Trajan’s Forum/Markets, ports, and the Alimentary child-welfare system with Dacian gold.',
    societal: 'Earned 95/100 for the Alimenta public welfare stipends, provincial legal fairness, and civic infrastructure across Italy and the provinces.',
    diplomacy: 'Earned 92/100 for client-kingdom management and respected Senate-emperor partnership as “Optimus Princeps.”',
    leadership: 'Earned 96/100 for meritocratic promotion, disciplined frontier command, and crisis stability.',
    legacy: 'Earned 98/100 as Rome’s benchmark of imperial excellence (“More fortunate than Augustus, better than Trajan”).',
  },
  caesar: {
    military: 'Earned 98/100 for Alesia, Pharsalus, and unmatched operational speed in Gaul and Roman civil wars.',
    economy: 'Earned 80/100 for debt relief, grain-dole rationalization, and veteran land colonies—cut short by civil war disruption.',
    societal: 'Earned 84/100 for Julian Calendar reform, Senate expansion, and provincial citizenship—offset by subverting Republican constitutional norms.',
    diplomacy: 'Earned 86/100 for tribal divide-and-rule in Gaul and Egypt, though senatorial alienation ended in assassination.',
    leadership: 'Earned 96/100 for magnetic troop loyalty, clemency policy, and decisive crisis command.',
    legacy: 'Earned 96/100 for transforming Rome from Republic to Empire and giving Europe the title “Caesar / Kaiser / Tsar.”',
  },
  'alexander-the-great': {
    military: 'Earned 100/100 for remaining undefeated across pitched battles (Granicus, Issus, Gaugamela, Hydaspes) while conquering an empire from Greece to India by age 32.',
    economy: 'Earned 72/100 for monetizing Persian bullion and founding Alexandria trade hubs, though nonstop campaigning left fiscal structures fragile.',
    societal: 'Earned 78/100 for spreading Hellenistic cities and cultural fusion, counterbalanced by absolutist demands and purges of dissenters.',
    diplomacy: 'Earned 75/100 for integrating Persian elites via Susa marriages, though internal Macedonian court friction festered.',
    leadership: 'Earned 97/100 for leading from the front lines and inspiring fanatical troop devotion until the Hyphasis mutiny.',
    legacy: 'Earned 94/100 for launching the three-century Hellenistic Era, despite his empire fragmenting immediately upon death.',
  },
  'fatih-mehmed': {
    military: 'Earned 99/100 for conquering Constantinople at 21 via siege engineering, naval portage, and Balkans/Anatolia campaigns.',
    economy: 'Earned 89/100 for repopulating Istanbul, building the Grand Bazaar, and securing Black Sea trade monopolies despite heavy war taxation.',
    societal: 'Earned 91/100 for the Kanunname-i Âl-i Osman, millet autonomy, and Renaissance scholarly patronage—weighed against fratricide codification.',
    diplomacy: 'Earned 90/100 for Venetian treaties, Genoese diplomacy, and papal/European balance-of-power maneuvering.',
    leadership: 'Earned 96/100 for centralizing imperial authority and turning the Ottoman beylik into a world empire.',
    legacy: 'Earned 98/100 for ending the Middle Ages and establishing Istanbul as the imperial seat for nearly five centuries.',
  },
  napoleon: {
    military: 'Earned 100/100 for revolutionizing corps warfare and winning Austerlitz, Jena, and Friedland before overextending in Russia and Waterloo.',
    economy: 'Earned 86/100 for founding the Bank of France, the gold franc, and tax stabilization, offset by the costly Continental System.',
    societal: 'Earned 90/100 for the Napoleonic Code (equality before law, meritocracy), offset by press censorship, authoritarianism, and restoring colonial slavery.',
    diplomacy: 'Earned 76/100 for Peace of Amiens and Tilsit, but relentless coalition wars ultimately united all European powers against him.',
    leadership: 'Earned 97/100 for extraordinary personal charisma, operational energy, and meritocratic administration.',
    legacy: 'Earned 96/100 because European legal codes, administrative states, and nationalism still rest on Napoleonic foundations.',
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
    military: 'Scored 0/100: non-state insurgent commander whose armed campaign failed strategically and resulted in capture in 1999.',
    economy: 'Scored 0/100: held no sovereign state, fiscal, or economic development authority; conflict severely damaged regional livelihoods.',
    societal: 'Scored 0/100: led an armed campaign responsible for thousands of civilian, teacher, and conscript casualties alongside harsh internal purges.',
    diplomacy: 'Scored 0/100: designated as a terrorist organization by Türkiye, the EU, and the US, failing to achieve diplomatic recognition.',
    leadership: 'Scored 0/100: non-ruler faction leader driven by personality-cult control and forced strategic reversals from prison.',
    legacy: 'Scored 0/100: overwhelmingly judged in this archive as a source of decades of bloodshed and instability.',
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
