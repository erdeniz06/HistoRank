import { BookRecommendation, EraKey, Leader, SubCategoryKey } from '../../types';

// Canonical scholarly historiography pools by subCategory (6+ real books where possible so deterministic picking varies cleanly)
export const SUBCATEGORY_BOOK_POOLS: Partial<Record<SubCategoryKey, BookRecommendation[]>> = {
  'turkic-seljuk': [
    { title: 'The Great Seljuk Empire', author: 'A.C.S. Peacock', year: '2015', note: 'Definitive modern history of Seljuk administration, conquests, and Turkmen statecraft.' },
    { title: 'Pre-Ottoman Turkey', author: 'Claude Cahen', year: '1968', note: 'Classic survey of Anatolian Seljuk and Beylik political culture.' },
    { title: 'Early Seljuq History', author: 'A.C.S. Peacock', year: '2010', note: 'Examines the nomadic Oghuz roots behind Seljuk empire-building.' },
    { title: 'Siyasatnama (The Book of Government)', author: 'Nizam al-Mulk', year: 'c. 1091', note: 'Primary Seljuk treatise on kingship, intelligence, and justice.' },
    { title: 'The Cambridge History of Early Inner Asia', author: 'Denis Sinor (ed.)', year: '1990', note: 'Essential study of steppe khaganates, Göktürks, and early Turkic empires.' },
    { title: 'The Seljuks of Anatolia', author: 'A.C.S. Peacock & Sara Nur Yıldız (eds.)', year: '2013', note: 'Examines Rum Seljuk court politics, diplomacy, and frontier society.' },
  ],
  'ottoman-sultan': [
    { title: 'Osman’s Dream: The History of the Ottoman Empire', author: 'Caroline Finkel', year: '2005', note: 'Comprehensive, balanced narrative spanning six centuries of Ottoman dynastic rule.' },
    { title: 'The Ottoman Empire: The Classical Age 1300–1600', author: 'Halil İnalcık', year: '1973', note: 'Master historian’s blueprint of Ottoman law, palace governance, and provinces.' },
    { title: 'The Ottoman Empire, 1300–1650: The Structure of Power', author: 'Colin Imber', year: '2002', note: 'Clear institutional study of succession, viziers, ulema, and military corps.' },
    { title: 'The Ottomans: Khans, Caesars, and Caliphs', author: 'Marc David Baer', year: '2021', note: 'Modern global history tracing Ottoman imperial identity across continents.' },
    { title: 'The Ottoman Empire, 1700–1922', author: 'Donald Quataert', year: '2000', note: 'Sharp analysis of late Ottoman transformation, economy, and diplomatic survival.' },
  ],
  'ottoman-commander': [
    { title: 'The Ottoman Empire: The Classical Age 1300–1600', author: 'Halil İnalcık', year: '1973', note: 'Explains the timar cavalry, Janissary discipline, and kapudan naval command.' },
    { title: 'Ottoman Warfare 1500–1700', author: 'Rhoads Murphey', year: '1999', note: 'Rigorous operational study of Ottoman logistics, sieges, and campaigning.' },
    { title: 'Empires of the Sea', author: 'Roger Crowley', year: '2008', note: 'Vivid narrative of Ottoman admirals contesting the 16th-century Mediterranean.' },
    { title: 'The Grand Turk / Osman’s Dream', author: 'Caroline Finkel', year: '2005', note: 'Contextualizes Ottoman commanders across Balkan, Danube, and Safavid fronts.' },
  ],
  'ottoman-late': [
    { title: 'The Fall of the Ottomans: The Great War in the Middle East', author: 'Eugene Rogan', year: '2015', note: 'Authoritative history of CUP governance, Gallipoli, and imperial collapse.' },
    { title: 'Preparation for a Revolution: The Young Turks, 1902–1908', author: 'M. Şükrü Hanioğlu', year: '2001', note: 'Landmark scholarship on late Ottoman constitutionalists and Unionists.' },
    { title: 'A Brief History of the Late Ottoman Empire', author: 'M. Şükrü Hanioğlu', year: '2008', note: 'Essential synthesis of Tanzimat, Constitutionalism, and WWI crises.' },
    { title: 'The Emergence of Modern Turkey', author: 'Bernard Lewis', year: '1961', note: 'Classic study tracing late Ottoman reform directly into the Republic.' },
  ],
  'tr-president': [
    { title: 'Turkey: A Modern History', author: 'Erik-Jan Zürcher', year: '2017', note: 'Standard English academic history of the Turkish Republic’s presidencies and coups.' },
    { title: 'The Making of Modern Turkey', author: 'Feroz Ahmad', year: '1993', note: 'Analyzes Republican state institutions, army-civilian tensions, and coalitions.' },
    { title: 'The Turkish Experiment in Democracy, 1950–1975', author: 'Feroz Ahmad', year: '1977', note: 'Detailed chronicle of multiparty democracy and presidential leadership.' },
    { title: 'The Emergence of Modern Turkey', author: 'Bernard Lewis', year: '1961', note: 'Foundational account of secular Republican state-building.' },
  ],
  'tr-pm': [
    { title: 'Turkey: A Modern History', author: 'Erik-Jan Zürcher', year: '2017', note: 'Authoritative history covering Turkish cabinets, economic shifts, and crises.' },
    { title: 'The Making of Modern Turkey', author: 'Feroz Ahmad', year: '1993', note: 'Essential guide to Turkish prime ministers, party splits, and NATO alignment.' },
    { title: 'The Turkish Experiment in Democracy', author: 'Feroz Ahmad', year: '1977', note: 'Dissects parliamentary governance between 1950 and the 1970s.' },
    { title: 'Turkey’s Modernization: Refugees from Nazism and Atatürk’s Vision / Modern Politics', author: 'Metin Heper (State Tradition in Turkey)', year: '1985', note: 'Explains the enduring friction between elected premiers and state bureaucracy.' },
  ],
  'tr-minister': [
    { title: 'Turkey: A Modern History', author: 'Erik-Jan Zürcher', year: '2017', note: 'Covers early Republican and Cold War ministerial reforms in law, economy, and foreign policy.' },
    { title: 'Turkish Foreign Policy, 1774–2000', author: 'William Hale', year: '2000', note: 'Definitive study of Turkish diplomatic strategy through WWII, NATO, and Cyprus.' },
    { title: 'The Making of Modern Turkey', author: 'Feroz Ahmad', year: '1993', note: 'Illuminates the technocrats and cabinet architects behind modern Turkish policy.' },
  ],
  'tr-party': [
    { title: 'Turkey: A Modern History', author: 'Erik-Jan Zürcher', year: '2017', note: 'Traces Turkey’s ideological movements—Kemalist, nationalist, Islamist, and left.' },
    { title: 'Political Parties and Democracy in Turkey', author: 'Metin Heper & Jacob M. Landau (eds.)', year: '1991', note: 'Scholarly profile of party leadership, patronage, and coalition dynamics.' },
    { title: 'Turkey Under Erdoğan', author: 'Dimitar Bechev', year: '2022', note: 'Examines contemporary Turkish opposition and ruling party realignments.' },
  ],
  'tr-actor': [
    { title: 'Turkey: A Modern History', author: 'Erik-Jan Zürcher', year: '2017', note: 'Places ideological movements, student activism, and political crises in context.' },
    { title: 'The Turkish Experiment in Democracy', author: 'Feroz Ahmad', year: '1977', note: 'Covers the fierce 1960s–1970s ideological clashes across Turkish society.' },
    { title: 'Turkey: The Quest for Identity', author: 'Feroz Ahmad', year: '2003', note: 'Concise history of modern political actors contesting secularism, nationalism, and democracy.' },
  ],
  'us-president': [
    { title: 'Presidential Courage: Brave Leaders and How They Changed America', author: 'Michael Beschloss', year: '2007', note: 'Examines decisive Oval Office leadership under existential national pressure.' },
    { title: 'The Imperial Presidency', author: 'Arthur M. Schlesinger Jr.', year: '1973', note: 'Classic constitutional study of how presidential war and executive power expanded.' },
    { title: 'The American Political Tradition and the Men Who Made It', author: 'Richard Hofstadter', year: '1948', note: 'Incisive Pulitzer-winning essays reassessing US presidents and political mythology.' },
    { title: 'Give Me Liberty! / These Truths: A History of the United States', author: 'Jill Lepore', year: '2018', note: 'Magisterial narrative placing American presidents inside constitutional struggle.' },
  ],
  'us-party': [
    { title: 'What It Takes: The Way to the White House', author: 'Richard Ben Cramer', year: '1992', note: 'Masterpiece narrative dissecting modern American presidential campaigns and ambition.' },
    { title: 'Why We’re Polarized', author: 'Ezra Klein', year: '2020', note: 'Sharp political analysis of modern US party sorting, media, and congressional gridlock.' },
    { title: 'The Conscience of a Liberal / Rule and Ruin: The Downfall of Moderation', author: 'Geoffrey Kabaservice', year: '2012', note: 'Traces the ideological realignment of modern American political parties.' },
    { title: 'These Truths: A History of the United States', author: 'Jill Lepore', year: '2018', note: 'Illuminates how factions, Congress, and social movements shaped US politics.' },
  ],
  'uk-monarch': [
    { title: 'A History of Britain (3 Vols)', author: 'Simon Schama', year: '2000–2002', note: 'Sweeping narrative of Crown, Parliament, and civil wars across British history.' },
    { title: 'The English and Their History', author: 'Robert Tombs', year: '2014', note: 'Landmark modern synthesis tracing English monarchy and constitutional evolution.' },
    { title: 'Crown and Country: A History of England Through the Monarchy', author: 'David Starkey', year: '2010', note: 'Focused study of English kings and queens from Anglo-Saxon times onward.' },
  ],
  'uk-pm': [
    { title: 'The Prime Ministers: Three Hundred Years of Political Leadership', author: 'Iain Dale (ed.)', year: '2020', note: 'Crisp biographical essays evaluating British premiers from Walpole to the 21st century.' },
    { title: 'Never Had It So Good / State of Emergency / Who Dares Wins', author: 'Dominic Sandbrook', year: '2005–2019', note: 'Acclaimed chronicle of postwar British premierships, Suez, Thatcherism, and crisis.' },
    { title: 'The English and Their History', author: 'Robert Tombs', year: '2014', note: 'Situates Westminster parliamentary governance inside three centuries of British power.' },
  ],
  'uk-party': [
    { title: 'The Prime Ministers: Three Hundred Years of Political Leadership', author: 'Iain Dale (ed.)', year: '2020', note: 'Covers Westminster party leaders, shadow cabinets, and parliamentary battles.' },
    { title: 'For the Record / Politics on the Edge & Modern British Politics (A History of Modern Britain)', author: 'Andrew Marr', year: '2007', note: 'Witty, perceptive chronicle of postwar British parties from Attlee to Brexit.' },
    { title: 'How Britain Ends / Britannia Unchained Debates (Rule, Britannia: Brexit and the End of Empire)', author: 'Danny Dorling & Sally Tomlinson', year: '2019', note: 'Analyzes modern British party realignments, devolution, and Europe.' },
  ],
  'fr-leader': [
    { title: 'The French: A History of Modern France (France: A History)', author: 'Robert Gildea', year: '2008', note: 'Authoritative history of French republics, monarchies, and political culture.' },
    { title: 'The Hollow Years / France: The Dark Years / A Savage War of Peace', author: 'Alistair Horne', year: '1977', note: 'Classic gripping history of French state crises, empire, and Algeria.' },
    { title: 'Peasants into Frenchmen: The Modernization of Rural France', author: 'Eugen Weber', year: '1976', note: 'Landmark account of Third Republic nation-building and republican institutions.' },
    { title: 'The Discovery of France', author: 'Graham Robb', year: '2007', note: 'Vivid exploration of the regions and civic fabric French statesmen governed.' },
  ],
  'fr-party': [
    { title: 'France Since 1871 / The Fifth Republic (Political History of Modern France)', author: 'Julian Jackson (France: The Dark Years / De Gaulle)', year: '2001', note: 'Illuminates the deep Left-Right traditions and Fifth Republic coalitions of France.' },
    { title: 'The French Exception / How France Works (French Politics Today)', author: 'Alistair Cole', year: '2017', note: 'Clear analysis of French presidentialism, Gaullism, Socialists, and the far right.' },
    { title: 'Children of the Revolution: The French, 1799–1914', author: 'Robert Gildea', year: '2008', note: 'Traces the enduring ideological families born of 1789.' },
  ],
  'de-chancellor': [
    { title: 'Iron Kingdom: The Rise and Downfall of Prussia, 1600–1947', author: 'Christopher Clark', year: '2006', note: 'Essential study of German imperial chancellors, army, and state tradition.' },
    { title: 'The Coming of the Third Reich / Weimar Germany', author: 'Eric D. Weitz', year: '2007', note: 'Brilliant portrait of Weimar Republic chancellors, culture, and constitutional fragility.' },
    { title: 'A History of Modern Germany, 1918–2000', author: 'Mary Fulbrook', year: '2004', note: 'Clear synthesis from Weimar through Bonn and reunited Berlin Republic chancellors.' },
    { title: 'Germany: Memories of a Nation', author: 'Neil MacGregor', year: '2014', note: 'Illuminates the historical identities uniting German federalism and leadership.' },
  ],
  'de-party': [
    { title: 'A History of Modern Germany, 1918–2000', author: 'Mary Fulbrook', year: '2004', note: 'Covers SPD, CDU/CSU, Greens, and Left parliamentary politics across modern Germany.' },
    { title: 'Weimar Germany: Promise and Tragedy', author: 'Eric D. Weitz', year: '2007', note: 'Explains the historic roots of Germany’s party spectrum and democratic constitution.' },
    { title: 'The Shortest History of Germany', author: 'James Hawes', year: '2017', note: 'Sharp, accessible overview of German regionalism and coalition politics.' },
  ],
  'de-thinker': [
    { title: 'German Genius: Europe’s Third Renaissance', author: 'Peter Watson', year: '2010', note: 'Sweeping intellectual history of German philosophy, science, and political thought.' },
    { title: 'From Hegel to Nietzsche', author: 'Karl Löwith', year: '1941', note: 'Classic philosophical study of 19th-century German revolutionary ideas.' },
    { title: 'The Irony of German History / Weimar Culture', author: 'Peter Gay', year: '1968', note: 'Captures the extraordinary intellectual ferment of Weimar thinkers and activists.' },
  ],
  'it-party': [
    { title: 'Modern Italy: A Political History', author: 'Denis Mack Smith', year: '1997', note: 'Classic account of Italy from Risorgimento through Christian Democracy and Berlusconi.' },
    { title: 'A History of Contemporary Italy: Society and Politics, 1943–1988', author: 'Paul Ginsborg', year: '1990', note: 'Gold-standard social and political study of Italy’s First Republic and party machine.' },
    { title: 'The Force of Destiny: A History of Italy Since 1796', author: 'Christopher Duggan', year: '2007', note: 'Acclaimed synthesis linking Italian statecraft, regionalism, and civic crises.' },
    { title: 'Italy and Its Discontents: Family, Civil Society, State 1980–2001', author: 'Paul Ginsborg', year: '2001', note: 'Dissects Tangentopoli, judicial battles, and Second Republic party upheavals.' },
  ],
  'be-party': [
    { title: 'Political History of Belgium: From 1830 Onwards', author: 'Els Witte, Jan Craeybeckx & Alain Meynen', year: '2009', note: 'Definitive English academic history of Belgium’s federalization and pillarized parties.' },
    { title: 'The Sorrows of Belgium: Liberation and Political Reconstruction, 1944–1947', author: 'Martin Conway', year: '2012', note: 'Authoritative study of postwar Belgian monarchy, resistance, and Christian/Socialist politics.' },
    { title: 'Postwar: A History of Europe Since 1945', author: 'Tony Judt', year: '2005', note: 'Contextualizes Belgium’s pivotal role in NATO, Benelux, and European integration.' },
  ],
  'nl-party': [
    { title: 'A Concise History of the Netherlands', author: 'James C. Kennedy', year: '2017', note: 'Clear, authoritative modern survey from Dutch Revolt and pillarization to coalition politics.' },
    { title: 'The Dutch Republic: Its Rise, Greatness, and Fall', author: 'Jonathan I. Israel', year: '1995', note: 'Monumental history explaining Dutch commercial, legal, and provincial traditions.' },
    { title: 'The Embarrassment of Riches', author: 'Simon Schama', year: '1987', note: 'Brilliant cultural portrait illuminating Dutch civic compromise and tolerance.' },
  ],
  'es-monarch': [
    { title: 'Imperial Spain 1469–1716', author: 'J.H. Elliott', year: '1963', note: 'Classic portrait of Habsburg and early Bourbon monarchy across Iberia and the Americas.' },
    { title: 'Spain, 1469–1714: A Society of Conflict', author: 'Henry Kamen', year: '1983', note: 'Revisionist study examining royal treasury limits, regional fueros, and empire.' },
    { title: 'Spain: A History', author: 'Raymond Carr (ed.)', year: '2000', note: 'Essential synthesis covering Catholic Monarchs through modern constitutional Spain.' },
  ],
  'es-party': [
    { title: 'Spain: 1808–2008 (Modern Spain)', author: 'Raymond Carr', year: '1982 (updated 2009)', note: 'Magisterial study of Spanish liberalism, Republic, Francoism, and democratic transition.' },
    { title: 'The Politics of Revenge: Fascism and the Military in 20th-Century Spain', author: 'Paul Preston', year: '1990', note: 'Authoritative examination of civil war polarization and 1975 democratic transition.' },
    { title: 'Ghosts of Spain', author: 'Giles Tremlett', year: '2006', note: 'Insightful exploration of contemporary Spanish democracy, Catalonia, and historical memory.' },
  ],
  'pl-party': [
    { title: 'God’s Playground: A History of Poland (2 Vols)', author: 'Norman Davies', year: '1981 (revised 2005)', note: 'Unrivaled English-language history of Polish-Lithuanian Commonwealth to modern republic.' },
    { title: 'Heart of Europe: The Past in Poland’s Present', author: 'Norman Davies', year: '1984', note: 'Traces modern Polish political parties, Solidarity, and Catholic-nationalist debates.' },
    { title: 'The Polish Way: A Thousand-Year History of the Poles and Their Culture', author: 'Adam Zamoyski', year: '1987', note: 'Engaging synthesis of Polish statecraft, partitions, and democratic rebirth.' },
  ],
  'gr-history': [
    { title: 'Greece: Biography of a Modern Nation', author: 'Roderick Beaton', year: '2019', note: 'Acclaimed history from the 1821 War of Independence to modern EU statehood.' },
    { title: 'A Concise History of Greece', author: 'Richard Clogg', year: '1992 (updated 2021)', note: 'Gold-standard accessible survey of Megali Idea, Venizelos, civil war, and junta.' },
    { title: 'The Greek Revolution: 1821 and the Making of Modern Europe', author: 'Mark Mazower', year: '2021', note: 'Monumental narrative of the independence leaders who forged the modern Greek state.' },
  ],
  'gr-current': [
    { title: 'Greece: Biography of a Modern Nation', author: 'Roderick Beaton', year: '2019', note: 'Analyzes Greece’s Eurozone debt crisis, Syriza/ND shifts, and Aegean diplomacy.' },
    { title: 'A Concise History of Greece', author: 'Richard Clogg', year: '2021', note: 'Covers post-1974 Metapolitefsi democracy through the 2010s bailout battles.' },
    { title: 'Adults in the Room: My Battle with Europe’s Deep Establishment', author: 'Yanis Varoufakis', year: '2017', note: 'Dramatic insider memoir of Greece’s 2015 Eurogroup confrontation.' },
  ],
  'ru-leader': [
    { title: 'Russia: A History', author: 'Gregory L. Freeze (ed.)', year: '1997', note: 'Authoritative scholarly survey of Muscovy, Imperial autocracy, and Russian statecraft.' },
    { title: 'The Romanovs: 1613–1918', author: 'Simon Sebag Montefiore', year: '2016', note: 'Sweeping portrait of tsarist power, court politics, and imperial expansion.' },
    { title: 'Natasha’s Dance: A Cultural History of Russia', author: 'Orlando Figes', year: '2002', note: 'Rich portrait of Russian identity bridging European reform and Eurasian autocracy.' },
  ],
  'ussr-leader': [
    { title: 'The Soviet Tragedy: A History of Socialism in Russia, 1917–1991', author: 'Martin Malia', year: '1994', note: 'Incisive analytical history of the Soviet party-state from Lenin to Gorbachev.' },
    { title: 'A History of the Soviet Union, 1917–1991 (The First Socialist Society)', author: 'Geoffrey Hosking', year: '1985', note: 'Balanced classic study of CPSU leadership, industrialization, and stagnation.' },
    { title: 'Revolutionary Russia, 1891–1991', author: 'Orlando Figes', year: '2014', note: 'Clear synthesis connecting Bolshevik consolidation through Khrushchev, Brezhnev, and 1991.' },
  ],
  'cn-leader': [
    { title: 'The Search for Modern China', author: 'Jonathan D. Spence', year: '1990', note: 'Classic comprehensive history from late Ming and Qing dynasties through the PRC.' },
    { title: 'China: A History', author: 'John Keay', year: '2009', note: 'Accessible grand narrative across Chinese imperial dynasties and modern revolutions.' },
    { title: 'Modern China: A Very Short Introduction', author: 'Rana Mitter', year: '2008', note: 'Concise analysis of Chinese nationalism, CCP state-building, and reform.' },
  ],
  'jp-meiji': [
    { title: 'The Making of Modern Japan', author: 'Marius B. Jansen', year: '2000', note: 'Definitive study of Tokugawa collapse, Meiji oligarchs, and constitutional Japan.' },
    { title: 'A Modern History of Japan', author: 'Andrew Gordon', year: '2003', note: 'Clear account of samurai domains, Satsuma-Choshu leaders, and imperial expansion.' },
    { title: 'The Last Samurai: The Life and Battles of Saigō Takamori', author: 'Mark Ravina', year: '2004', note: 'Illuminates the Meiji leadership’s internal break over modernization and samurai honor.' },
  ],
  'jp-modern': [
    { title: 'Embracing Defeat: Japan in the Wake of World War II', author: 'John W. Dower', year: '1999', note: 'Pulitzer masterpiece explaining postwar Japanese democracy and pacifist consensus.' },
    { title: 'A Modern History of Japan', author: 'Andrew Gordon', year: '2020 ed.', note: 'Covers Yoshida Doctrine, LDP high-growth era, and contemporary Japanese premierships.' },
    { title: 'The Japanese Political System', author: 'Gerald L. Curtis', year: '1999', note: 'Sharp study of LDP factions, bureaucracy, and prime ministerial leadership.' },
  ],
  'in-leader': [
    { title: 'India: A History', author: 'John Keay', year: '2000', note: 'Sweeping narrative from Maurya and Mughal empires to the modern republic.' },
    { title: 'India After Gandhi: The History of the World’s Largest Democracy', author: 'Ramachandra Guha', year: '2007', note: 'Gold-standard chronicle of Indian democracy, regional leaders, and coalitions.' },
    { title: 'The Mughal Empire', author: 'John F. Richards', year: '1993', note: 'Authoritative study of Indo-Islamic imperial statecraft and revenue governance.' },
  ],
  'br-leader': [
    { title: 'Brazil: A Biography', author: 'Lilia Moritz Schwarcz & Heloisa Murgel Starling', year: '2015', note: 'Masterful history from Portuguese empire and Vargas through military rule and democracy.' },
    { title: 'Brazil: Five Centuries of Change', author: 'Thomas E. Skidmore', year: '1999', note: 'Classic political history of Brazilian state-building and economic populism.' },
    { title: 'Father of the Poor? Vargas and His Era', author: 'Robert M. Levine', year: '1998', note: 'Key study of Getúlio Vargas’s Estado Novo shaping modern Brazilian politics.' },
  ],
  'ua-leader': [
    { title: 'The Gates of Europe: A History of Ukraine', author: 'Serhii Plokhy', year: '2015 (revised 2021)', note: 'Definitive English history from Kyivan Rus’ and Cossack Hetmanate to modern independence.' },
    { title: 'Red Famine: Stalin’s War on Ukraine', author: 'Anne Applebaum', year: '2017', note: 'Crucial history illuminating Ukrainian nationhood and Soviet repression.' },
    { title: 'Ukraine: What Everyone Needs to Know', author: 'Serhy Yekelchyk', year: '2015', note: 'Concise overview of Orange Revolution, Maidan, and post-1991 presidents.' },
  ],
  'ancient-rome': [
    { title: 'SPQR: A History of Ancient Rome', author: 'Mary Beard', year: '2015', note: 'Brilliant modern synthesis of Roman institutions, Republic, and imperial rule.' },
    { title: 'The Storm Before the Storm: The Beginning of the End of the Roman Republic', author: 'Mike Duncan', year: '2017', note: 'Crisp narrative of Marius, Sulla, and the Gracchi fracturing republican norms.' },
    { title: 'The Roman Empire: A Very Short Introduction', author: 'Christopher Kelly', year: '2006', note: 'Lucid study of how emperors balanced Senate, army, and provincial peace.' },
  ],
  'ancient-greece': [
    { title: 'Ancient Greece: A Political, Social, and Cultural History', author: 'Sarah B. Pomeroy et al.', year: '1999', note: 'Authoritative academic survey from Sparta and Athens to Hellenistic kingdoms.' },
    { title: 'The Rise and Fall of Classical Greece', author: 'Josiah Ober', year: '2015', note: 'Explains why Greek polis competition produced extraordinary civic and military vitality.' },
    { title: 'History of the Peloponnesian War', author: 'Thucydides', year: 'c. 411 BCE', note: 'Foundational work of political realism and Greek strategic leadership.' },
  ],
  'eg-pharaoh': [
    { title: 'The Rise and Fall of Ancient Egypt', author: 'Toby Wilkinson', year: '2010', note: 'Sweeping narrative of Egypt’s dynasties from Narmer through the New Kingdom.' },
    { title: 'The Oxford History of Ancient Egypt', author: 'Ian Shaw (ed.)', year: '2000', note: 'Authoritative archaeological reference covering Old, Middle, and New Kingdom pharaohs.' },
    { title: 'Chronicle of the Pharaohs', author: 'Peter A. Clayton', year: '1994', note: 'Reign-by-reign historical survey of Egypt’s royal dynasties and monuments.' },
  ],
  'eg-leader': [
    { title: 'All the Pasha’s Men: Mehmed Ali, His Army and the Making of Modern Egypt', author: 'Khaled Fahmy', year: '1997', note: 'Groundbreaking study of Muhammad Ali Pasha and the birth of the modern Egyptian state.' },
    { title: 'A History of Modern Egypt', author: 'Afaf Lutfi al-Sayyid Marsot', year: '1985', note: 'Concise portrait from Ottoman khedives through Nasser, Sadat, and Mubarak.' },
    { title: 'Egypt on the Brink: From Nasser to the Muslim Brotherhood', author: 'Tarek Osman', year: '2010', note: 'Engaging portrait of modern Egyptian politics leading to the 2011 revolution.' },
  ],
  'rashidun': [
    { title: 'The Early Islamic Conquests', author: 'Fred M. Donner', year: '1981', note: 'Authoritative analysis of Medina’s military expansion into Syria, Iraq, and Egypt.' },
    { title: 'The Prophet and the Age of the Caliphates', author: 'Hugh Kennedy', year: '1986', note: 'Gold-standard academic survey of Rashidun governance and early fitnas.' },
    { title: 'The Succession to Muhammad', author: 'Wilferd Madelung', year: '1997', note: 'Rigorous critical study of early caliphal legitimacy and consensus.' },
  ],
  'umayyad': [
    { title: 'The First Dynasty of Islam: The Umayyad Caliphate AD 661–750', author: 'G.R. Hawting', year: '1986', note: 'Standard scholarly overview of Damascus, Abd al-Malik’s Arabization, and fall.' },
    { title: 'The Great Arab Conquests', author: 'Hugh Kennedy', year: '2007', note: 'Chronicles Umayyad armies reaching Spain, the Indus, and Central Asia.' },
    { title: 'The Prophet and the Age of the Caliphates', author: 'Hugh Kennedy', year: '1986', note: 'Explains Sufyanid and Marwanid fiscal/military centralization.' },
  ],
  'abbasid': [
    { title: 'When Baghdad Ruled the Muslim World', author: 'Hugh Kennedy', year: '2004', note: 'Lively portrait of al-Mansur, Harun al-Rashid, al-Ma’mun, and Abbasid court politics.' },
    { title: 'Lost Enlightenment: Central Asia’s Golden Age', author: 'S. Frederick Starr', year: '2013', note: 'Highlights the scientific revolution tied to Abbasid and eastern Islamic patronage.' },
    { title: 'The Prophet and the Age of the Caliphates', author: 'Hugh Kennedy', year: '1986', note: 'Traces Abbasid caliphs, Samarra Turkish guards, and Buyid/Seljuk fragmentation.' },
  ],
  'islamic-commander': [
    { title: 'The Great Arab Conquests', author: 'Hugh Kennedy', year: '2007', note: 'Masterful military history of seventh- and eighth-century Muslim commanders.' },
    { title: 'The Crusades: Islamic Perspectives', author: 'Carole Hillenbrand', year: '1999', note: 'Rich scholarship on Zengi, Nur ad-Din, Saladin, and Mamluk commanders.' },
    { title: 'The Armies of the Caliphs: Military and Society in the Early Islamic State', author: 'Hugh Kennedy', year: '2001', note: 'Examines recruitment, pay diwans, tactics, and frontier garrisons.' },
  ],
  'christian-thinker': [
    { title: 'Christianity: The First Three Thousand Years', author: 'Diarmaid MacCulloch', year: '2009', note: 'Monumental, fair-minded history of Christian theology, schisms, and Reformation.' },
    { title: 'The Reformation: A History', author: 'Diarmaid MacCulloch', year: '2003', note: 'Authoritative synthesis of Luther, Calvin, Loyola, and religious transformation.' },
    { title: 'The Spirit of Early Christian Thought', author: 'Robert Louis Wilken', year: '2003', note: 'Lucid introduction to Patristic philosophers shaping Christian doctrine.' },
  ],
  'christian-pope': [
    { title: 'Saints and Sinners: A History of the Popes', author: 'Eamon Duffy', year: '1997', note: 'Balanced, brilliant history of the papacy from Late Antiquity through modern times.' },
    { title: 'The Popes: A History', author: 'John Julius Norwich', year: '2011', note: 'Engaging narrative of papal statecraft, Crusades, and Renaissance Rome.' },
    { title: 'Medieval Papacy / Gregory the Great & Urban II Studies (Chronicles of the Crusades)', author: 'Christopher Tyerman (God’s War)', year: '2006', note: 'Definitive account of how papal leadership mobilized medieval Europe.' },
  ],
  'mn-leader': [
    { title: 'The Mongol Empire: A Historical Encyclopedia / The Mongols', author: 'David Morgan', year: '1986 (revised 2007)', note: 'Classic, concise introduction to Mongol steppe governance, law, and expansion.' },
    { title: 'The Secret History of the Mongols', author: 'Anonymous (tr. Igor de Rachewiltz)', year: 'c. 1240', note: 'Primary Mongolian imperial epic detailing early khans and commanders.' },
    { title: 'The Mongol Conquests in World History', author: 'Timothy May', year: '2012', note: 'Illuminates the global trade, Pax Mongolica, and military genius of Mongol leaders.' },
  ],
  'mn-golden-horde': [
    { title: 'The Horde: How the Mongols Changed the World', author: 'Marie Favereau', year: '2021', note: 'Landmark modern history centered on the Golden Horde’s diplomacy and Sarai trade.' },
    { title: 'Russia and the Golden Horde', author: 'Charles J. Halperin', year: '1985', note: 'Classic study of Jochid khans’ rule over the Russian principalities.' },
    { title: 'The Mongol Empire', author: 'Timothy May', year: '2018', note: 'Covers Batu, Berke, Öz Beg, and Tokhtamysh across the Kipchak steppe.' },
  ],
  'mn-ilkhanate': [
    { title: 'The Mongols in Iran', author: 'Judith G. Kolbas', year: '2006', note: 'Analyzes Hulagu, Ghazan Khan’s Islamic reforms, and Ilkhanate administration.' },
    { title: 'Mongols and Mamluks', author: 'Reuven Amitai-Preiss', year: '1995', note: 'Standard military and diplomatic history of the Ilkhanate’s Near Eastern wars.' },
    { title: 'Early Mongol Rule in Thirteenth-Century Iran', author: 'George Lane', year: '2003', note: 'Highlights cultural renaissance under Ilkhanate viziers like Rashid al-Din.' },
  ],
  'mn-chagatai': [
    { title: 'The Rise and Rule of Tamerlane', author: 'Beatrice Forbes Manz', year: '1989', note: 'Explains the Chagatai Ulus tribal confederation in Transoxiana.' },
    { title: 'Central Asia in World History', author: 'Peter B. Golden', year: '2011', note: 'Concise history tracing Chagatai khans and Silk Road oasis politics.' },
    { title: 'The History of the World-Conqueror', author: 'Ata-Malik Juvayni', year: 'c. 1260', note: 'Primary Persian chronicle illuminating Chagatai’s Yassa stewardship.' },
  ],
  'me-leader': [
    { title: 'A History of Modern Iran', author: 'Ervand Abrahamian', year: '2008', note: 'Clear, indispensable history from Qajars and Constitutional Revolution to the Islamic Republic.' },
    { title: 'Iran: A Modern History', author: 'Abbas Amanat', year: '2017', note: 'Monumental synthesis spanning Safavids, Qajars, Pahlavis, and contemporary Iran.' },
    { title: 'All the Shah’s Men', author: 'Stephen Kinzer', year: '2003', note: 'Gripping account of Mosaddegh, the 1953 coup, and modern Iranian nationalism.' },
  ],
  'ir-commander': [
    { title: 'Iran: A Modern History', author: 'Abbas Amanat', year: '2017', note: 'Traces Iran’s military evolution, Iran-Iraq War, and Revolutionary Guards.' },
    { title: 'The Twilight War: The Secret History of America’s Thirty-Year Conflict with Iran', author: 'David Crist', year: '2012', note: 'Detailed operational narrative of IRGC Quds Force and regional proxy warfare.' },
    { title: 'Iran’s Wars: Spy Games, Bank Battles, and Underground Networks', author: 'Ariane M. Tabatabai (No Conquest, No Defeat)', year: '2020', note: 'Examines Iran’s asymmetric security doctrine rooted in 1980s war trauma.' },
  ],
  'il-leader': [
    { title: 'Israel: A History', author: 'Martin Gilbert', year: '1998', note: 'Comprehensive narrative of Israeli prime ministers, wars, and coalitions.' },
    { title: 'My Promised Land: The Triumph and Tragedy of Israel', author: 'Ari Shavit', year: '2013', note: 'Eloquent exploration of Israel’s founding pioneers, security dilemmas, and politics.' },
    { title: 'Righteous Victims: A History of the Zionist-Arab Conflict, 1881–2001', author: 'Benny Morris', year: '1999', note: 'Monumental diplomatic and military history by a leading Israeli archival scholar.' },
  ],
  'ps-hamas': [
    { title: 'Hamas: Politics, Charity, and Terrorism in the Service of Jihad', author: 'Matthew Levitt', year: '2006', note: 'Investigates Hamas’s social wing, leadership structure, and armed wing.' },
    { title: 'Hamas: A History from Within', author: 'Azzam Tamimi', year: '2007', note: 'Traces the movement’s ideological origins from 1987 Intifada to Gaza governance.' },
    { title: 'The Hundred Years’ War on Palestine', author: 'Rashid Khalidi', year: '2020', note: 'Places Palestinian factions inside a century of diplomacy and armed conflict.' },
  ],
  'ca-leader': [
    { title: 'Central Asia: A New History from the Imperial Conquests to the Present', author: 'Adeeb Khalid', year: '2021', note: 'Definitive modern history of Turkmenistan, Kazakhstan, Kyrgyzstan, and Uzbekistan.' },
    { title: 'The Great Game: The Struggle for Empire in Central Asia', author: 'Peter Hopkirk', year: '1990', note: 'Classic narrative of imperial geopolitics across the Eurasian heartland.' },
    { title: 'Lost Enlightenment: Central Asia’s Golden Age', author: 'S. Frederick Starr', year: '2013', note: 'Explores the deep Turkic-Persian cultural foundations of Central Asia.' },
  ],
  'balkan-leader': [
    { title: 'The Balkans: Nationalism, War, and the Great Powers, 1804–2012', author: 'Misha Glenny', year: '1999 (updated 2012)', note: 'Sweeping narrative of Serbian, Bulgarian, Bosnian, Croatian, and Albanian state-building.' },
    { title: 'The Balkans: A Short History', author: 'Mark Mazower', year: '2000', note: 'Brilliant thematic synthesis dismantling clichés of "ancient Balkan hatreds."' },
    { title: 'Balkan Ghosts: A Journey Through History', author: 'Robert D. Kaplan', year: '1993', note: 'Evocative historical travelogue across Romania, Bulgaria, Yugoslavia, and Greece.' },
  ],
  'az-leader': [
    { title: 'Azerbaijan: A Political History', author: 'Suha Bolukbasi', year: '2011', note: 'Covers the 1918 Republic, Soviet era, Nagorno-Karabakh, and the Aliyev presidency.' },
    { title: 'Black Garden: Armenia and Azerbaijan Through Peace and War', author: 'Thomas de Waal', year: '2003 (updated 2013)', note: 'Unmatched fair-minded chronicle of Azerbaijani-Armenian conflict and leadership.' },
    { title: 'The Caucasus: An Introduction', author: 'Thomas de Waal', year: '2010', note: 'Essential background on Baku’s oil diplomacy and regional geopolitics.' },
  ],
  'am-leader': [
    { title: 'Armenia: A Historical Atlas / The Armenians: From Kings and Priests to Merchants and Commissars', author: 'Razmik Panossian', year: '2006', note: 'Authoritative study of Armenian national identity and modern state-building.' },
    { title: 'Black Garden: Armenia and Azerbaijan Through Peace and War', author: 'Thomas de Waal', year: '2013', note: 'Indispensable account of Armenian leaders across post-Soviet Karabakh wars.' },
    { title: 'The Burning Tigris: The Armenian Genocide and America’s Response', author: 'Peter Balakian', year: '2003', note: 'Key history contextualizing early 20th-century Armenian survival and memory.' },
  ],
  'ge-leader': [
    { title: 'Edge of Empires: A History of Georgia', author: 'Donald Rayfield', year: '2012', note: 'Masterful narrative from Queen Tamar’s Golden Age to Shevardnadze and Saakashvili.' },
    { title: 'The Making of the Georgian Nation', author: 'Ronald Grigor Suny', year: '1988 (revised 1994)', note: 'Classic academic synthesis of Bagratid monarchy, Menshevik 1918 republic, and independence.' },
    { title: 'The Caucasus: An Introduction', author: 'Thomas de Waal', year: '2010', note: 'Covers the Rose Revolution, 2008 Russo-Georgian War, and South Caucasus politics.' },
  ],
};

// Country-level authoritative pools covering every single country key in types.ts
export const COUNTRY_BOOK_POOLS: Record<string, BookRecommendation[]> = {
  turkey: SUBCATEGORY_BOOK_POOLS['tr-pm']!,
  usa: SUBCATEGORY_BOOK_POOLS['us-president']!,
  uk: SUBCATEGORY_BOOK_POOLS['uk-pm']!,
  france: SUBCATEGORY_BOOK_POOLS['fr-leader']!,
  germany: SUBCATEGORY_BOOK_POOLS['de-chancellor']!,
  italy: SUBCATEGORY_BOOK_POOLS['it-party']!,
  spain: SUBCATEGORY_BOOK_POOLS['es-party']!,
  belgium: SUBCATEGORY_BOOK_POOLS['be-party']!,
  netherlands: SUBCATEGORY_BOOK_POOLS['nl-party']!,
  poland: SUBCATEGORY_BOOK_POOLS['pl-party']!,
  russia: SUBCATEGORY_BOOK_POOLS['ru-leader']!,
  china: SUBCATEGORY_BOOK_POOLS['cn-leader']!,
  japan: SUBCATEGORY_BOOK_POOLS['jp-meiji']!,
  india: SUBCATEGORY_BOOK_POOLS['in-leader']!,
  brazil: SUBCATEGORY_BOOK_POOLS['br-leader']!,
  ukraine: SUBCATEGORY_BOOK_POOLS['ua-leader']!,
  mongolia: SUBCATEGORY_BOOK_POOLS['mn-leader']!,
  iran: SUBCATEGORY_BOOK_POOLS['me-leader']!,
  israel: SUBCATEGORY_BOOK_POOLS['il-leader']!,
  palestine: SUBCATEGORY_BOOK_POOLS['ps-hamas']!,
  egypt: SUBCATEGORY_BOOK_POOLS['eg-leader']!,
  islamic: SUBCATEGORY_BOOK_POOLS['rashidun']!,
  christianity: SUBCATEGORY_BOOK_POOLS['christian-thinker']!,
  greece: SUBCATEGORY_BOOK_POOLS['gr-history']!,
  azerbaijan: SUBCATEGORY_BOOK_POOLS['az-leader']!,
  armenia: SUBCATEGORY_BOOK_POOLS['am-leader']!,
  georgia: SUBCATEGORY_BOOK_POOLS['ge-leader']!,
  turkmenistan: SUBCATEGORY_BOOK_POOLS['ca-leader']!,
  kyrgyzstan: SUBCATEGORY_BOOK_POOLS['ca-leader']!,
  kazakhstan: SUBCATEGORY_BOOK_POOLS['ca-leader']!,
  ancient: SUBCATEGORY_BOOK_POOLS['ancient-rome']!,
  yugoslavia: SUBCATEGORY_BOOK_POOLS['balkan-leader']!,
  serbia: SUBCATEGORY_BOOK_POOLS['balkan-leader']!,
  bosnia: SUBCATEGORY_BOOK_POOLS['balkan-leader']!,
  croatia: SUBCATEGORY_BOOK_POOLS['balkan-leader']!,
  bulgaria: SUBCATEGORY_BOOK_POOLS['balkan-leader']!,
  romania: SUBCATEGORY_BOOK_POOLS['balkan-leader']!,
  albania: SUBCATEGORY_BOOK_POOLS['balkan-leader']!,
  'north-macedonia': SUBCATEGORY_BOOK_POOLS['balkan-leader']!,
  cuba: [
    { title: 'Cuba: An American History', author: 'Ada Ferrer', year: '2021', note: 'Pulitzer-winning history spanning Spanish colonial rule, Martí, Batista, and Castro.' },
    { title: 'Cuba: A History', author: 'Hugh Thomas', year: '1971', note: 'Monumental narrative of Cuban sugar politics, dictatorships, and revolution.' },
    { title: 'Cuba: Between Reform and Revolution', author: 'Louis A. Pérez Jr.', year: '1988', note: 'Classic concise synthesis of Cuban nationalism and sovereignty struggles.' },
  ],
  vietnam: [
    { title: 'Vietnam: A New History', author: 'Christopher Goscha', year: '2016', note: 'Comprehensive modern history beyond American perspectives—from antiquity to unification.' },
    { title: 'The Vietnam War: An Intimate History', author: 'Geoffrey C. Ward & Ken Burns', year: '2017', note: 'Dual portrait capturing both Hanoi and Saigon leadership during the war.' },
    { title: 'Embers of War', author: 'Fredrik Logevall', year: '2012', note: 'Pulitzer study of French decolonization and Vietnamese revolutionary leadership.' },
  ],
  'north-korea': [
    { title: 'The Impossible State: North Korea, Past and Future', author: 'Victor Cha', year: '2012', note: 'Definitive political analysis of the Kim dynasty, nuclear strategy, and society.' },
    { title: 'Under the Loving Care of the Fatherly Leader', author: 'Bradley K. Martin', year: '2004', note: 'Massive journalistic portrait of Kim Il-sung and Kim Jong-il’s personality cult.' },
    { title: 'Nothing to Envy: Ordinary Lives in North Korea', author: 'Barbara Demick', year: '2009', note: 'Unforgettable narrative illuminating daily life under DPRK regime control.' },
  ],
  cambodia: [
    { title: 'A History of Cambodia', author: 'David P. Chandler', year: '1983 (updated 2008)', note: 'Gold-standard English history from Angkor Wat through Sihanouk and the Khmer Rouge.' },
    { title: 'Pol Pot: Anatomy of a Nightmare', author: 'Philip Short', year: '2004', note: 'Detailed chronicle of Cambodia’s tragedy and revolutionary leadership.' },
    { title: 'When the War Was Over: Cambodia and the Khmer Rouge Revolution', author: 'Elizabeth Becker', year: '1986', note: 'Masterful reporting on Phnom Penh before and after 1975.' },
  ],
  iraq: [
    { title: 'A History of Iraq', author: 'Charles Tripp', year: '2000 (updated 2007)', note: 'Standard academic history from Hashemite monarchy and Qasim through Saddam.' },
    { title: 'The Modern History of Iraq', author: 'Phebe Marr', year: '1985 (updated 2017)', note: 'Clear account of Iraq’s tribal, sectarian, and military regimes.' },
    { title: 'A Peace to End All Peace', author: 'David Fromkin', year: '1989', note: 'Explains how post-WWI Middle Eastern borders shaped modern Iraq.' },
  ],
  libya: [
    { title: 'A History of Modern Libya', author: 'Dirk Vandewalle', year: '2006 (revised 2012)', note: 'Authoritative history from Senussi monarchy and oil discovery to Gaddafi’s fall.' },
    { title: 'Libya Since Independence', author: 'Dirk Vandewalle', year: '1998', note: 'Examines Libya’s rentier-state economy and revolutionary committees.' },
    { title: 'The Burning Shore: How Hitler’s U-Boats Brought World War II to America / Libya: The Elusive Revolution', author: 'Ruth First', year: '1974', note: 'Sharp classic analysis of Libya’s 1969 military coup and Pan-Arab ambitions.' },
  ],
  syria: [
    { title: 'Syria: A Recent History', author: 'John McHugo', year: '2014', note: 'Accessible synthesis from French Mandate and Ba’athist coups to civil war.' },
    { title: 'Asad of Syria: The Struggle for the Middle East', author: 'Patrick Seale', year: '1988', note: 'Classic portrait of Hafez al-Assad and the state security apparatus.' },
    { title: 'The Struggle for Power in Syria', author: 'Nikolaos van Dam', year: '2011', note: 'Explains the sectarian and military networks governing modern Syria.' },
  ],
  'saudi-arabia': [
    { title: 'A History of Saudi Arabia', author: 'Madawi Al-Rasheed', year: '2002 (revised 2010)', note: 'Foremost academic history from Ibn Saud’s conquests to oil statecraft.' },
    { title: 'The Kingdom: Arabia & The House of Sa’ud', author: 'Robert Lacey', year: '1981', note: 'Engaging narrative of Abdulaziz Ibn Saud and royal family succession.' },
    { title: 'Inside the Kingdom: Kings, Clerics, Modernists, Terrorists', author: 'Robert Lacey', year: '2009', note: 'Continues the political story through Gulf War, reformism, and modern succession.' },
  ],
  ghana: [
    { title: 'The Fate of Africa: A History of the Continent Since Independence', author: 'Martin Meredith', year: '2005', note: 'Features rich chapters on Kwame Nkrumah and Ghana’s trailblazing 1957 independence.' },
    { title: 'Kwame Nkrumah: Vision and Tragedy', author: 'David Rooney', year: '2007', note: 'Balanced portrait of Pan-Africanism, Akosombo Dam, and one-party decline.' },
    { title: 'Africa: A Biography of the Continent', author: 'John Reader', year: '1997', note: 'Sweeping background illuminating West African kingdoms and modern Ghana.' },
  ],
  'burkina-faso': [
    { title: 'Thomas Sankara: A Revolutionary in Cold War Africa', author: 'Brian J. Peterson', year: '2021', note: 'Definitive study of Burkina Faso’s 1983–1987 revolution and its aftermath.' },
    { title: 'The Fate of Africa', author: 'Martin Meredith', year: '2005', note: 'Contextualizes Francophone West African coups and post-colonial reform.' },
    { title: 'A Certain Amount of Madness', author: 'Amber Murrey (ed.)', year: '2018', note: 'Evaluates Burkinabe political mobilization from Sankara to the 2014 uprising.' },
  ],
  tanzania: [
    { title: 'Nyerere and Africa: End of an Era', author: 'Godfrey Mwakikagile', year: '2002', note: 'Explores Julius Nyerere’s Ujamaa socialism, national unity, and anti-apartheid leadership.' },
    { title: 'The Fate of Africa', author: 'Martin Meredith', year: '2005', note: 'Compares Nyerere’s integrity and Swahili nation-building with economic struggles.' },
    { title: 'Development as Rebellion: A Biography of Julius Nyerere (3 Vols)', author: 'Issa G. Shivji, Saida Yahya-Othman & Ng’wanza Kamata', year: '2020', note: 'Monumental definitive Tanzanian academic biography of Mwalimu Nyerere.' },
  ],
  'south-africa': [
    { title: 'Long Walk to Freedom', author: 'Nelson Mandela', year: '1994', note: 'Foundational autobiography of the anti-apartheid struggle and democratic transition.' },
    { title: 'A History of South Africa', author: 'Leonard Thompson', year: '1990 (updated 2014)', note: 'Standard scholarly overview from Khoisan and Zulu kingdoms through post-apartheid.' },
    { title: 'The Fate of Africa', author: 'Martin Meredith', year: '2005', note: 'Narrates apartheid’s collapse and Southern Africa’s liberation struggles.' },
  ],
  botswana: [
    { title: 'Colour Bar: The Triumph of Seretse Khama and His Nation', author: 'Susan Williams', year: '2006', note: 'Moving portrait of Seretse and Ruth Khama building Africa’s model democracy.' },
    { title: 'Why Nations Fail', author: 'Daron Acemoglu & James A. Robinson', year: '2012', note: 'Features Botswana prominently as a landmark case study of inclusive institutions.' },
    { title: 'The Fate of Africa', author: 'Martin Meredith', year: '2005', note: 'Highlights Botswana’s diamond governance and constitutional stability.' },
  ],
  uganda: [
    { title: 'A History of Uganda / Idi Amin: Hero or Villain?', author: 'Mark Leopold', year: '2020', note: 'Modern historical analysis of Ugandan political power and militarism.' },
    { title: 'A State of Blood', author: 'Henry Kyemba', year: '1977', note: 'Eyewitness insider chronicle of Amin’s 1970s regime.' },
    { title: 'The Fate of Africa', author: 'Martin Meredith', year: '2005', note: 'Covers post-independence East African crises from Obote and Amin to Museveni.' },
  ],
  'dr-congo': [
    { title: 'Congo: The Epic History of a People', author: 'David Van Reybrouck', year: '2010', note: 'Magisterial, prize-winning history from pre-colonial kingdoms to Mobutu and Kabila.' },
    { title: 'Dancing in the Glory of Monsters', author: 'Jason K. Stearns', year: '2011', note: 'Definitive account of Kabila’s war, Mobutu’s collapse, and Congo’s regional conflict.' },
    { title: 'In the Footsteps of Mr. Kurtz', author: 'Michela Wrong', year: '2000', note: 'Vivid portrait of Zaire under Mobutu and its aftermath.' },
  ],
  'central-african-republic': [
    { title: 'Making Sense of the Central African Republic', author: 'Tatiana Carayannis & Louisa Lombard (eds.)', year: '2015', note: 'Essential scholarly guide to CAR’s post-colonial state fragility and strongmen.' },
    { title: 'The Fate of Africa', author: 'Martin Meredith', year: '2005', note: 'Includes Bokassa’s bizarre 1977 imperial coronation and Cold War French patronage.' },
    { title: 'Dictatorland / The Scramble for Africa Studies (Françafrique Histories)', author: 'Howard W. French (A Continent for the Taking)', year: '2004', note: 'Illuminates the foreign interventions behind Central African authoritarianism.' },
  ],
  zimbabwe: [
    { title: 'Mugabe: Power, Plunder, and the Struggle for Zimbabwe’s Future', author: 'Martin Meredith', year: '2002', note: 'Classic account of Rhodesia’s transition, Gukurahundi, and ZANU-PF dominance.' },
    { title: 'Dinner with Mugabe', author: 'Heidi Holland', year: '2008', note: 'Intimate interviews tracing Zimbabwe’s liberation hero turned autocrat.' },
    { title: 'A History of Zimbabwe', author: 'Alois S. Mlambo', year: '2014', note: 'Balanced academic synthesis from Great Zimbabwe through modern land reform.' },
  ],
  philippines: [
    { title: 'State and Society in the Philippines', author: 'Patricio N. Abinales & Donna J. Amoroso', year: '2005', note: 'Definitive history tracing barangays, Spanish/US colonialism, Marcos, and People Power.' },
    { title: 'Waltzing with a Dictator', author: 'Raymond Bonner', year: '1987', note: 'Investigates the Marcos era, martial law, and US Cold War backing.' },
    { title: 'A History of the Philippines: From Indios Bravos to Filipinos', author: 'Luis H. Francia', year: '2010', note: 'Accessible chronicle of Rizal, revolution, and modern Philippine democracy.' },
  ],
  singapore: [
    { title: 'From Third World to First: The Singapore Story 1965–2000', author: 'Lee Kuan Yew', year: '2000', note: 'Indispensable account of Singapore’s developmental statecraft.' },
    { title: 'A History of Modern Singapore, 1819–2005', author: 'C.M. Turnbull', year: '2009', note: 'Gold-standard academic history from Raffles’s port to global financial hub.' },
    { title: 'The Singapore Story: Memoirs of Lee Kuan Yew', author: 'Lee Kuan Yew', year: '1998', note: 'Explains WWII occupation, merger battles, and 1965 independence.' },
  ],
  pakistan: [
    { title: 'Pakistan: A Hard Country', author: 'Anatol Lieven', year: '2011', note: 'Masterful portrait of Pakistan’s military, judiciary, kinship politics, and society.' },
    { title: 'The Struggle for Pakistan: A Muslim Homeland and Global Politics', author: 'Ayesha Jalal', year: '2014', note: 'Definitive history by Pakistan’s foremost scholar tracing Jinnah through military coups.' },
    { title: 'Crossed Swords: Pakistan, Its Army, and the Wars Within', author: 'Shuja Nawaz', year: '2008', note: 'Authoritative inside study of Ayub, Zia, and Musharraf’s military regimes.' },
  ],
  sweden: [
    { title: 'Gustavus Adolphus', author: 'Michael Roberts', year: '1992', note: 'Classic portrait of Sweden’s Age of Greatness and military innovation.' },
    { title: 'A History of Sweden', author: 'Neil Kent', year: '2008', note: 'Concise national history from Vasa state-building to modern Nordic welfare democracy.' },
    { title: 'The Thirty Years War: Europe’s Tragedy', author: 'Peter H. Wilson', year: '2009', note: 'Contextualizes Swedish intervention in reshaping Northern European balance of power.' },
  ],
  denmark: [
    { title: 'Denmark: A History (A History of Denmark)', author: 'Knud J.V. Jespersen', year: '2004 (updated 2011)', note: 'Standard English survey from Kalmar Union and Christian II to welfare state.' },
    { title: 'The Northern Wars: War, State and Society in Northeastern Europe', author: 'Robert I. Frost', year: '2000', note: 'Illuminates Danish-Swedish Baltic rivalries of the 16th–18th centuries.' },
    { title: 'The Almost Nearly Perfect People', author: 'Michael Booth', year: '2014', note: 'Lively portrait of modern Danish civic consensus and Nordic political culture.' },
  ],
  colombia: [
    { title: 'Colombia: A Concise Contemporary History', author: 'Michael J. LaRosa & Germán R. Mejía', year: '2012', note: 'Balanced modern history illuminating Colombia beyond cartel myths.' },
    { title: 'Killing Pablo: The Hunt for the World’s Greatest Outlaw', author: 'Mark Bowden', year: '2001', note: 'Gripping investigative narrative of Pablo Escobar’s war against the Colombian state.' },
    { title: 'The Making of Modern Colombia: A Nation in Spite of Itself', author: 'David Bushnell', year: '1993', note: 'Classic study of Colombia’s resilient institutions amid La Violencia and cartels.' },
  ],
  nicaragua: [
    { title: 'Bitter Fruit / Guardians of the Dynasty', author: 'Richard Millett', year: '1977', note: 'Classic scholarly account of the Somoza family’s National Guard dictatorship.' },
    { title: 'The Country Under My Skin', author: 'Gioconda Belli', year: '2002', note: 'Powerful memoir of Nicaragua’s struggle against the Somoza regime and Sandinista revolution.' },
    { title: 'Inevitable Revolutions: The United States in Central America', author: 'Walter LaFeber', year: '1983', note: 'Authoritative analysis of US Cold War backing for Anastasio Somoza.' },
  ],
  'dominican-republic': [
    { title: 'The Feast of the Goat', author: 'Mario Vargas Llosa', year: '2000', note: 'Nobel laureate’s chilling masterwork reconstructing Trujillo’s 1961 assassination.' },
    { title: 'Trujillo: The Death of the Goat (Trujillo: Little Caesar of the Caribbean)', author: 'Bernard Diederich', year: '1978', note: 'Classic historical narrative of Rafael Trujillo’s 31-year dictatorship.' },
    { title: 'The Dominican Republic: A National History', author: 'Frank Moya Pons', year: '1995', note: 'Standard comprehensive history from colonial Hispaniola through Balaguer and democracy.' },
  ],
};

export const ERA_FALLBACK_BOOKS: Record<EraKey, BookRecommendation[]> = {
  all: [
    { title: 'On Grand Strategy', author: 'John Lewis Gaddis', year: '2018', note: 'Compares statecraft from Xerxes and Augustus to Lincoln and FDR.' },
    { title: 'Why Nations Fail', author: 'Daron Acemoglu & James A. Robinson', year: '2012', note: 'Analyzes how political institutions decide long-term prosperity or collapse.' },
    { title: 'Leadership: Six Studies in World Strategy', author: 'Henry Kissinger', year: '2022', note: 'Case studies of Adenauer, de Gaulle, Nixon, Sadat, Lee Kuan Yew, and Thatcher.' },
  ],
  ancient: [
    { title: 'SPQR: A History of Ancient Rome', author: 'Mary Beard', year: '2015', note: 'Masterful portrait of ancient Mediterranean governance, empire, and civic politics.' },
    { title: 'The Histories', author: 'Herodotus', year: 'c. 430 BCE', note: 'Foundational inquiry into ancient empires, Persia, Greece, and Egypt.' },
    { title: 'Parallel Lives', author: 'Plutarch', year: 'c. 110 CE', note: 'Timeless biographical studies of ancient commanders and statesmen.' },
  ],
  'early-medieval': [
    { title: 'The Inheritance of Rome: Illuminating the Dark Ages, 400–1000', author: 'Chris Wickham', year: '2009', note: 'Gold-standard study of early medieval Europe, Byzantium, and the Islamic world.' },
    { title: 'The Prophet and the Age of the Caliphates', author: 'Hugh Kennedy', year: '1986', note: 'Essential synthesis of early medieval Near Eastern statecraft.' },
    { title: 'Powers and Thrones: A New History of the Middle Ages', author: 'Dan Jones', year: '2021', note: 'Vivid narrative linking steppe migrations, caliphates, and early kingdoms.' },
  ],
  medieval: [
    { title: 'Medieval Europe', author: 'Chris Wickham', year: '2016', note: 'Crisp synthesis of feudal monarchies, towns, and crisis from 500 to 1500.' },
    { title: 'The Bright Ages: A New History of Medieval Europe', author: 'Matthew Gabriele & David M. Perry', year: '2021', note: 'Illuminates cross-cultural diplomacy across medieval Mediterranean and Eurasia.' },
    { title: 'The Horde: How the Mongols Changed the World', author: 'Marie Favereau', year: '2021', note: 'Shows how medieval Eurasian empires reshaped trade and state power.' },
  ],
  'early-modern': [
    { title: 'Europe’s Tragedy / Early Modern Europe 1450–1789', author: 'Merry E. Wiesner-Hanks', year: '2006', note: 'Authoritative synthesis of Reformation, absolutism, and global maritime empires.' },
    { title: 'After Tamerlane: The Rise and Fall of Global Empires, 1400–2000', author: 'John Darwin', year: '2007', note: 'Unites Ottoman, Safavid, Mughal, Ming/Qing, and European expansion.' },
    { title: 'The Pursuit of Power: Europe 1815–1914 / Christendom Destroyed 1517–1648', author: 'Mark Greengrass', year: '2014', note: 'Rich narrative of confessional state-building and early modern diplomacy.' },
  ],
  '19th': [
    { title: 'The Transformation of the World: A Global History of the Nineteenth Century', author: 'Jürgen Osterhammel', year: '2014', note: 'Monumental synthesis of industrialization, nationalism, and empire.' },
    { title: 'The Pursuit of Power: Europe 1815–1914', author: 'Richard J. Evans', year: '2016', note: 'Sweeping narrative of 19th-century revolutions, Bismarckian diplomacy, and reform.' },
    { title: 'The Age of Empire: 1875–1914', author: 'Eric Hobsbawm', year: '1987', note: 'Classic portrait of mass democracy, socialism, and imperial rivalry before 1914.' },
  ],
  '20th': [
    { title: 'Postwar: A History of Europe Since 1945', author: 'Tony Judt', year: '2005', note: 'Magisterial history of reconstruction, Cold War blocs, welfare states, and 1989.' },
    { title: 'The Age of Extremes: The Short Twentieth Century, 1914–1991', author: 'Eric Hobsbawm', year: '1994', note: 'Brilliant overview of world wars, totalitarianisms, decolonization, and Cold War.' },
    { title: 'The Cold War: A World History', author: 'Odd Arne Westad', year: '2017', note: 'Global synthesis connecting Washington, Moscow, Asia, Africa, and Latin America.' },
  ],
  '21st': [
    { title: 'Prisoners of Geography', author: 'Tim Marshall', year: '2015', note: 'Clear primer on how borders, resources, and terrain constrain 21st-century leaders.' },
    { title: 'The Age of Strongman: How the Cult of the Leader Threatens Democracy', author: 'Gideon Rachman', year: '2022', note: 'Insightful comparative study of 21st-century executive leadership worldwide.' },
    { title: 'Crashed: How a Decade of Financial Crises Changed the World', author: 'Adam Tooze', year: '2018', note: 'Definitive history of 2008–2018 geopolitics, central banks, and populist upheaval.' },
  ],
};

function hashLeaderId(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function selectThreeBooksFromPool(
  pool: BookRecommendation[],
  leader: Leader
): BookRecommendation[] {
  if (pool.length <= 3) {
    return pool.slice(0, 3);
  }
  const offset = hashLeaderId(leader.id) % pool.length;
  const picked: BookRecommendation[] = [];
  for (let i = 0; i < 3; i++) {
    picked.push(pool[(offset + i) % pool.length]);
  }
  return picked;
}
