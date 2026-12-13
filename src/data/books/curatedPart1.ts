import { BookRecommendation } from '../../types';

export const CURATED_BOOKS_PART_1: Record<string, BookRecommendation[]> = {
  // === ANCIENT ROME, GREECE, EGYPT & CLASSICAL WORLD ===
  'caesar': [
    {
      title: 'Caesar: Life of a Colossus',
      author: 'Adrian Goldsworthy',
      year: '2006',
      note: 'Comprehensive modern military and political biography of Julius Caesar.',
    },
    {
      title: 'Commentarii de Bello Gallico (The Gallic War)',
      author: 'Julius Caesar',
      year: 'c. 58–49 BCE',
      note: 'Caesar’s own firsthand war dispatches and strategic political self-portrait.',
    },
    {
      title: 'Rubicon: The Last Years of the Roman Republic',
      author: 'Tom Holland',
      year: '2003',
      note: 'Vivid narrative of the Republic’s collapse and Caesar’s rise to supreme power.',
    },
  ],
  'octavius': [
    {
      title: 'Augustus: First Emperor of Rome',
      author: 'Adrian Goldsworthy',
      year: '2014',
      note: 'Authoritative portrait of Octavian’s ruthless rise and stable imperial settlement.',
    },
    {
      title: 'The Roman Revolution',
      author: 'Ronald Syme',
      year: '1939',
      note: 'Landmark study of how Augustus dismantled the oligarchic Republic.',
    },
    {
      title: 'Res Gestae Divi Augusti (The Deeds of the Divine Augustus)',
      author: 'Augustus',
      year: '14 CE',
      note: 'Augustus’s own official monumental record of his reign and public works.',
    },
  ],
  'alexander-the-great': [
    {
      title: 'Alexander the Great',
      author: 'Robin Lane Fox',
      year: '1973',
      note: 'Classic narrative blending classical sources with archaeological context.',
    },
    {
      title: 'The Campaigns of Alexander (Anabasis of Alexander)',
      author: 'Arrian',
      year: 'c. 140 CE',
      note: 'Most reliable surviving ancient military chronicle of Alexander’s conquests.',
    },
    {
      title: 'Alexander of Macedon, 356–323 B.C.',
      author: 'Peter Green',
      year: '1991',
      note: 'Incisive reassessment of Alexander’s ambition, logistics, and court politics.',
    },
  ],
  'constantine-the-great': [
    {
      title: 'Constantine the Emperor',
      author: 'David Potter',
      year: '2013',
      note: 'Detailed account of Constantine’s civil wars, founding of Constantinople, and faith.',
    },
    {
      title: 'Constantine and the Christian Empire',
      author: 'Charles Matson Odahl',
      year: '2004',
      note: 'Explores his religious policy from the Edict of Milan to the Council of Nicaea.',
    },
    {
      title: 'Life of Constantine',
      author: 'Eusebius of Caesarea',
      year: 'c. 339 CE',
      note: 'Crucial contemporary imperial panegyric and primary ecclesiastical source.',
    },
  ],
  'marcus-aurelius': [
    {
      title: 'Meditations',
      author: 'Marcus Aurelius',
      year: 'c. 170–180 CE',
      note: 'Private Stoic notebooks written on campaign by Rome’s philosopher emperor.',
    },
    {
      title: 'Marcus Aurelius: A Biography',
      author: 'Anthony Birley',
      year: '1966',
      note: 'Standard scholarly biography covering the Marcomannic Wars and administration.',
    },
    {
      title: 'How to Think Like a Roman Emperor',
      author: 'Donald Robertson',
      year: '2019',
      note: 'Connects Marcus Aurelius’s life crises directly with Stoic statecraft.',
    },
  ],
  'trajan': [
    {
      title: 'Trajan: Optimus Princeps',
      author: 'Julian Bennett',
      year: '1997',
      note: 'Definitive English-language study of Trajan’s Dacian, Parthian, and civic rule.',
    },
    {
      title: 'Letters (Epistulae, Book X)',
      author: 'Pliny the Younger',
      year: 'c. 112 CE',
      note: 'Direct administrative correspondence between Pliny and Emperor Trajan.',
    },
    {
      title: 'The Emperor’s Shadow: Trajan’s Column and Imperial Rome',
      author: 'Filippo Coarelli',
      year: '2000',
      note: 'Visual and historical analysis of Trajan’s monumental Dacian war narrative.',
    },
  ],
  'hadrian': [
    {
      title: 'Hadrian: The Restless Emperor',
      author: 'Anthony Birley',
      year: '1997',
      note: 'Rigorous biography following Hadrian’s endless provincial tours and frontier policy.',
    },
    {
      title: 'Hadrian and the Triumph of Rome',
      author: 'Anthony Everitt',
      year: '2009',
      note: 'Accessible chronicle of the empire’s Golden Age consolidation under Hadrian.',
    },
    {
      title: 'Memoirs of Hadrian',
      author: 'Marguerite Yourcenar',
      year: '1951',
      note: 'Celebrated literary masterpiece capturing Hadrian’s intellect and architecture.',
    },
  ],
  'justinian-i': [
    {
      title: 'Justinian: Emperor, Soldier, Saint',
      author: 'Peter Sarris',
      year: '2023',
      note: 'Major reassessment of Justinian’s legal codification, wars, and plague crisis.',
    },
    {
      title: 'Justinian’s Flea: The First Great Plague and the End of the Roman Empire',
      author: 'William Rosen',
      year: '2007',
      note: 'Examines the Code, Hagia Sophia, and the 541 CE pandemic that shook his empire.',
    },
    {
      title: 'The Secret History & History of the Wars',
      author: 'Procopius of Caesarea',
      year: 'c. 550 CE',
      note: 'Indispensable contemporary insider accounts—both laudatory and scathing.',
    },
  ],
  'pericles': [
    {
      title: 'History of the Peloponnesian War',
      author: 'Thucydides',
      year: 'c. 411 BCE',
      note: 'Contains Pericles’s immortal Funeral Oration and strategic assessment of Athens.',
    },
    {
      title: 'Pericles of Athens and the Birth of Democracy',
      author: 'Donald Kagan',
      year: '1991',
      note: 'Lucid political biography of Athens’s Golden Age statesman.',
    },
    {
      title: 'Pericles: A Biography in Context',
      author: 'Thomas R. Martin',
      year: '2016',
      note: 'Places Pericles’s democratic reforms and Parthenon program into civic perspective.',
    },
  ],
  'kleopatra-7': [
    {
      title: 'Cleopatra: A Life',
      author: 'Stacy Schiff',
      year: '2010',
      note: 'Pulitzer-winning biographer strips away Roman propaganda to reveal a sharp diplomat.',
    },
    {
      title: 'Cleopatra: Last Queen of Egypt',
      author: 'Joyce Tyldesley',
      year: '2008',
      note: 'Egyptological focus on Ptolemaic kingship, multilingual diplomacy, and Alexandria.',
    },
    {
      title: 'Antony and Cleopatra',
      author: 'Adrian Goldsworthy',
      year: '2010',
      note: 'Dual portrait of Cleopatra’s Mediterranean alliance and Actium’s aftermath.',
    },
  ],
  'ramses-2': [
    {
      title: 'Ramesses II: Egypt’s Ultimate Pharaoh',
      author: 'Toby Wilkinson',
      year: '2023',
      note: 'Compact modern life examining Qadesh, peace diplomacy, and monumental image-making.',
    },
    {
      title: 'Pharaoh Triumphant: The Life and Times of Ramesses II',
      author: 'Kenneth A. Kitchen',
      year: '1982',
      note: 'Classic Egyptological study grounded in inscriptions and diplomatic treaties.',
    },
    {
      title: 'The Rise and Fall of Ancient Egypt',
      author: 'Toby Wilkinson',
      year: '2010',
      note: 'Situates Ramesses II’s 66-year reign within the sweep of New Kingdom power.',
    },
  ],
  'khufu-keops': [
    {
      title: 'The Complete Pyramids',
      author: 'Mark Lehner',
      year: '1997',
      note: 'Foremost archaeological analysis of Khufu’s Great Pyramid and Old Kingdom labor.',
    },
    {
      title: 'The Red Sea Scrolls: How Ancient Papyri Reveal the Builders of the Great Pyramid',
      author: 'Pierre Tallet & Mark Lehner',
      year: '2021',
      note: 'Breaks open Merer’s contemporary logbooks from Khufu’s actual reign.',
    },
    {
      title: 'The Oxford History of Ancient Egypt',
      author: 'Ian Shaw (ed.)',
      year: '2000',
      note: 'Authoritative synthesis of Fourth Dynasty state administration under Khufu.',
    },
  ],
  'tutankhamun': [
    {
      title: 'Tutankhamun: The Treasures of the Tomb',
      author: 'Zahi Hawass',
      year: '2007',
      note: 'Detailed account of the Amarna restoration and the Boy King’s royal burial.',
    },
    {
      title: 'The Tomb of Tutankhamun',
      author: 'Howard Carter',
      year: '1923–1933',
      note: 'Firsthand excavation classic chronicling the greatest archaeological discovery.',
    },
    {
      title: 'Tutankhamun’s Armies: Battle and Conquest During Ancient Egypt’s Late 18th Dynasty',
      author: 'John Coleman Darnell & Colleen Manassa',
      year: '2007',
      note: 'Reassesses Egypt’s military and diplomatic posture during Tutankhamun’s reign.',
    },
  ],
  'cicero': [
    {
      title: 'Cicero: The Life and Times of Rome’s Greatest Politician',
      author: 'Anthony Everitt',
      year: '2001',
      note: 'Engaging portrait of Rome’s master orator defending the crumbling Republic.',
    },
    {
      title: 'Selected Political Speeches',
      author: 'Marcus Tullius Cicero',
      year: '63–43 BCE',
      note: 'Includes the Catilinarian Orations and Philippics against Mark Antony.',
    },
    {
      title: 'Cicero: Politics and Persuasion in Ancient Rome',
      author: 'Kathryn Tempest',
      year: '2011',
      note: 'Sharp analysis of rhetoric, patronage, and constitutional survival.',
    },
  ],
  'mark-antony': [
    {
      title: 'Antony and Cleopatra',
      author: 'Adrian Goldsworthy',
      year: '2010',
      note: 'Balanced reassessment of Antony as Caesar’s general and eastern triumvir.',
    },
    {
      title: 'Mark Antony: A Plain Blunt Man',
      author: 'Eleanor Goltz Huzar',
      year: '1978',
      note: 'Scholarly political biography examining Antony’s military and eastern alliances.',
    },
    {
      title: 'Lives (Life of Antony)',
      author: 'Plutarch',
      year: 'c. 110 CE',
      note: 'Classic ancient biography that shaped Western memory of Antony.',
    },
  ],
  'tiberius': [
    {
      title: 'Tiberius the Politician',
      author: 'Barbara Levick',
      year: '1976',
      note: 'Essential corrective to Tacitus, analyzing Tiberius’s cautious governance.',
    },
    {
      title: 'The Annals',
      author: 'Tacitus',
      year: 'c. 116 CE',
      note: 'Unrivaled classical prose portrait of Tiberius’s paranoia and treason trials.',
    },
    {
      title: 'Tiberius Caesar',
      author: 'Robin Seager',
      year: '1972',
      note: 'Clear narrative of German campaigns, Sejanus’s rise, and Capri exile.',
    },
  ],
  'caligula': [
    {
      title: 'Caligula: The Corruption of Power',
      author: 'Anthony A. Barrett',
      year: '1989',
      note: 'Separates senatorial slander from genuine autocratic excesses.',
    },
    {
      title: 'Caligula: A Biography',
      author: 'Aloys Winterling',
      year: '2011',
      note: 'Interprets Caligula’s court behavior as calculated political humiliation of the Senate.',
    },
    {
      title: 'The Twelve Caesars',
      author: 'Suetonius',
      year: '121 CE',
      note: 'Famous primary source detailing Caligula’s erratic reign and assassination.',
    },
  ],
  'claudius': [
    {
      title: 'Claudius',
      author: 'Barbara Levick',
      year: '1990',
      note: 'Rehabilitates Claudius as a shrewd administrator and conqueror of Britain.',
    },
    {
      title: 'Claudius Caesar: Image and Power in the Early Roman Empire',
      author: 'Josiah Osgood',
      year: '2011',
      note: 'Shows how Claudius built imperial legitimacy after Caligula’s murder.',
    },
    {
      title: 'I, Claudius',
      author: 'Robert Graves',
      year: '1934',
      note: 'Iconic historical novel grounded in Tacitus and Suetonius.',
    },
  ],
  'nero': [
    {
      title: 'Nero',
      author: 'Edward Champlin',
      year: '2003',
      note: 'Brilliant study decoding Nero’s theatricality, propaganda, and popular appeal.',
    },
    {
      title: 'Nero: The End of a Dynasty',
      author: 'Miriam T. Griffin',
      year: '1984',
      note: 'Authoritative historical account of the Julio-Claudian collapse.',
    },
    {
      title: 'Nero: Matricide, Music, and Murder in Imperial Rome',
      author: 'John F. Drinkwater',
      year: '2019',
      note: 'Balanced modern biography weighing fiscal administration against court terror.',
    },
  ],
  'vespasian': [
    {
      title: 'Vespasian',
      author: 'Barbara Levick',
      year: '1999',
      note: 'Definitive study of the general who ended the Year of the Four Emperors.',
    },
    {
      title: 'The Histories',
      author: 'Tacitus',
      year: 'c. 109 CE',
      note: 'Primary narrative of the Flavian civil war victory in 69 CE.',
    },
    {
      title: 'Ten Caesars: Roman Emperors from Augustus to Constantine',
      author: 'Barry Strauss',
      year: '2019',
      note: 'Highlights Vespasian’s fiscal pragmatism and dynastic stabilization.',
    },
  ],
  'diocletian': [
    {
      title: 'Diocletian and the Roman Recovery',
      author: 'Stephen Williams',
      year: '1985',
      note: 'Essential portrait of the Tetrarchy founder who rescued Rome from third-century chaos.',
    },
    {
      title: 'The Roman Empire of Ammianus / Diocletian’s Price Edict Studies (Rome’s Revolution)',
      author: 'Roger Rees',
      year: '2004',
      note: 'Examines Diocletian and the Tetrarchy’s administrative and ideological overhaul.',
    },
    {
      title: 'The Fall of the Roman Empire: A New History of Rome and the Barbarians',
      author: 'Peter Heather',
      year: '2005',
      note: 'Explains the enduring imperial fiscal/military system built by Diocletian.',
    },
  ],
  'hannibal-barca': [
    {
      title: 'Hannibal: A History of the Art of War Among the Carthaginians and Romans',
      author: 'Theodore Ayrault Dodge',
      year: '1891',
      note: 'Classic military study of Cannae, Trebia, and Alpine logistics.',
    },
    {
      title: 'Carthage Must Be Destroyed',
      author: 'Richard Miles',
      year: '2010',
      note: 'Puts Hannibal’s epic struggle in full Punic and Mediterranean context.',
    },
    {
      title: 'The Ghosts of Cannae',
      author: 'Robert L. O’Connell',
      year: '2010',
      note: 'Gripping reconstruction of Hannibal’s masterpiece battle and aftermath.',
    },
  ],
  'scipio-africanus': [
    {
      title: 'Scipio Africanus: Greater Than Napoleon',
      author: 'B.H. Liddell Hart',
      year: '1926',
      note: 'Celebrated strategic study praising Scipio’s indirect approach and Zama victory.',
    },
    {
      title: 'The Histories',
      author: 'Polybius',
      year: 'c. 146 BCE',
      note: 'Firsthand Greek historian close to the Scipionic circle.',
    },
    {
      title: 'The Fall of Carthage',
      author: 'Adrian Goldsworthy',
      year: '2000',
      note: 'Clear operational comparison between Hannibal and Scipio.',
    },
  ],
  'belisarius': [
    {
      title: 'Belisarius: The Last Roman General',
      author: 'Ian Hughes',
      year: '2009',
      note: 'Detailed military biography covering Dara, Carthage, and the Gothic Wars.',
    },
    {
      title: 'History of the Wars',
      author: 'Procopius of Caesarea',
      year: 'c. 553 CE',
      note: 'Written by Belisarius’s own legal secretary and campaign eyewitness.',
    },
    {
      title: 'Count Belisarius',
      author: 'Robert Graves',
      year: '1938',
      note: 'Masterful historical fiction faithful to Procopius’s campaign chronicles.',
    },
  ],
  'philip-2-macedon': [
    {
      title: 'Philip II of Macedonia: Greater Than Alexander',
      author: 'Richard A. Gabriel',
      year: '2010',
      note: 'Argues Philip created the army, state, and Macedonian hegemony Alexander inherited.',
    },
    {
      title: 'Philip of Macedon',
      author: 'George Cawkwell',
      year: '1978',
      note: 'Crisp scholarly analysis of Macedonian phalanx reforms and Greek diplomacy.',
    },
    {
      title: 'By the Spear: Philip II, Alexander the Great, and the Rise and Fall of the Macedonian Empire',
      author: 'Ian Worthington',
      year: '2014',
      note: 'Connects Philip’s state-building directly to Alexander’s conquests.',
    },
  ],
  'herod-the-great': [
    {
      title: 'Herod: King of the Jews and Friend of the Romans',
      author: 'Peter Richardson',
      year: '1996',
      note: 'Balanced academic life covering Judea’s Temple reconstruction and Roman client kingship.',
    },
    {
      title: 'Herod the Great: Statesman, Visionary, Tyrant',
      author: 'Norman Gelb',
      year: '2013',
      note: 'Examines Herod’s architectural genius alongside his brutal family purges.',
    },
    {
      title: 'Jewish Antiquities',
      author: 'Flavius Josephus',
      year: 'c. 93 CE',
      note: 'Principal ancient narrative source on Herod’s reign and court.',
    },
  ],

  // === TURKISH, OTTOMAN, SELJUK & TURKIC LEADERS ===
  'ataturk': [
    {
      title: 'Nutuk (The Great Speech)',
      author: 'Mustafa Kemal Atatürk',
      year: '1927',
      note: 'Atatürk’s foundational 36-hour chronicle of the War of Independence and Republic’s birth.',
    },
    {
      title: 'Atatürk: The Biography of the Founder of Modern Turkey',
      author: 'Andrew Mango',
      year: '1999',
      note: 'Widely regarded as the definitive, balanced English-language biography of Atatürk.',
    },
    {
      title: 'Atatürk: A Biography of Mustafa Kemal, Father of Modern Turkey',
      author: 'Lord Kinross (Patrick Balfour)',
      year: '1964',
      note: 'Classic dramatic narrative of Atatürk’s military campaigns and secular reforms.',
    },
  ],
  'ismet-inonu': [
    {
      title: 'İsmet İnönü: The Making of a Turkish Statesman',
      author: 'Metin Heper',
      year: '1998',
      note: 'Key political biography examining İnönü’s patience, WWII neutrality, and 1950 transition.',
    },
    {
      title: 'Hatıralar (Memoirs)',
      author: 'İsmet İnönü',
      year: '1985',
      note: 'İnönü’s firsthand accounts of İnönü Battles, Lausanne diplomacy, and Republican politics.',
    },
    {
      title: 'İkinci Adam (The Second Man)',
      author: 'Şevket Süreyya Aydemir',
      year: '1966–1968',
      note: 'Monumental three-volume Turkish political biography of İsmet İnönü.',
    },
  ],
  'fatih-mehmed': [
    {
      title: 'Fatih Devri Üzerinde Tetkikler ve Vesikalar',
      author: 'Halil İnalcık',
      year: '1954',
      note: 'Foundational archival scholarship on Mehmed II’s rise, Kanunnames, and statecraft.',
    },
    {
      title: 'Mehmed the Conqueror and His Time',
      author: 'Franz Babinger',
      year: '1953',
      note: 'Landmark portrait of the 1453 conquest of Constantinople and Renaissance diplomacy.',
    },
    {
      title: '1453: The Holy War for Constantinople and the Clash of Islam and the West',
      author: 'Roger Crowley',
      year: '2005',
      note: 'Gripping hour-by-hour chronicle of Mehmed II’s siege engineering and triumph.',
    },
  ],
  'suleiman-the-magnificent': [
    {
      title: 'The Ottoman Empire: The Classical Age 1300–1600',
      author: 'Halil İnalcık',
      year: '1973',
      note: 'Essential institutional portrait of Ottoman law, timar, and imperial apex under Suleiman.',
    },
    {
      title: 'God’s Shadow / Peerless Among Princes: The Life and Times of Sultan Süleyman',
      author: 'Kaya Şahin',
      year: '2023',
      note: 'Modern definitive biography of Suleiman’s legal, imperial, and personal world.',
    },
    {
      title: 'Suleiman the Magnificent: Conqueror, Reformer, Lawgiver',
      author: 'André Clot',
      year: '1992',
      note: 'Clear narrative of Mohács, Vienna, Roxelana, and the Kanuni golden age.',
    },
  ],
  'yavuz-sultan-selim': [
    {
      title: 'God’s Shadow: Sultan Selim, His Ottoman Empire, and the Making of the Modern World',
      author: 'Alan Mikhail',
      year: '2020',
      note: 'Sweeping global history centered on Selim I’s 1512–1520 conquests and caliphate.',
    },
    {
      title: 'Yavuz Sultan Selim',
      author: 'Feridun Emecen',
      year: '2010',
      note: 'Authoritative Turkish archival study of Chaldiran, Marj Dabiq, and Ridaniya.',
    },
    {
      title: 'Selimname Studies & The Ottoman Conquest of the Mamluk Empire',
      author: 'Benjamin Lellouch',
      year: '2006',
      note: 'Detailed historiography of the 1516–1517 Syrian and Egyptian campaigns.',
    },
  ],
  'osman-gazi': [
    {
      title: 'Osman’s Dream: The History of the Ottoman Empire',
      author: 'Caroline Finkel',
      year: '2005',
      note: 'Acclaimed full history opening with Osman Gazi’s frontier beylik in Bithynia.',
    },
    {
      title: 'The Rise of the Ottomans',
      author: 'Rudi Paul Lindner',
      year: '1983',
      note: 'Examines early nomadic-frontier dynamics under Osman I.',
    },
    {
      title: 'Devlet-i Aliyye: Osmanlı İmparatorluğu Üzerine Araştırmalar I',
      author: 'Halil İnalcık',
      year: '2009',
      note: 'Master historian’s synthesis of Osman Gazi’s founding campaigns around İznik and Bursa.',
    },
  ],
  'ertugrul-gazi': [
    {
      title: 'Between Two Worlds: The Construction of the Ottoman State',
      author: 'Cemal Kafadar',
      year: '1995',
      note: 'Essential study of frontier gaza culture in the era of Ertuğrul Gazi.',
    },
    {
      title: 'The Origins of the Ottoman Empire',
      author: 'Mehmet Fuad Köprülü',
      year: '1935',
      note: 'Classic foundational work on the Kayı tribe and Anatolian frontier migrations.',
    },
    {
      title: 'Nomads and Ottomans in Medieval Anatolia',
      author: 'Rudi Paul Lindner',
      year: '1983',
      note: 'Examines Söğüt borderlands and early Turcoman kinship under Ertuğrul.',
    },
  ],
  'abdulhamid-2': [
    {
      title: 'The Well-Protected Domains: Ideology and the Legitimation of Power in the Ottoman Empire, 1876–1909',
      author: 'Selim Deringil',
      year: '1998',
      note: 'Groundbreaking study of Abdülhamid II’s pan-Islamism, schools, and state symbolism.',
    },
    {
      title: 'Sultan Abdülhamid II: The Last Autocrat',
      author: 'François Georgeon',
      year: '2003',
      note: 'Most balanced, deeply researched modern biography of Abdülhamid II.',
    },
    {
      title: 'A Peace to End All Peace',
      author: 'David Fromkin',
      year: '1989',
      note: 'Contextualizes the late Ottoman geopolitical trap inherited after 1908.',
    },
  ],
  'mahmud-2': [
    {
      title: 'The Emergence of Modern Turkey',
      author: 'Bernard Lewis',
      year: '1961',
      note: 'Highlights Mahmud II’s Auspicious Incident and centralizing state reforms.',
    },
    {
      title: 'History of the Ottoman Empire and Modern Turkey, Vol. 2',
      author: 'Stanford J. Shaw & Ezel Kural Shaw',
      year: '1977',
      note: 'Detailed account of Mahmud II’s abolition of the Janissaries and ministries.',
    },
    {
      title: 'The Tanzimat and the World Economy / Ottoman Reform',
      author: 'Carter Vaughn Findley',
      year: '1980',
      note: 'Analyzes the modern bureaucracy created by Mahmud II.',
    },
  ],
  'selim-3': [
    {
      title: 'Between Old and New: The Ottoman Empire Under Sultan Selim III (1789–1807)',
      author: 'Stanford J. Shaw',
      year: '1971',
      note: 'Standard scholarly study of Nizam-ı Cedid and Selim III’s tragic overthrow.',
    },
    {
      title: 'The Ottoman Empire, 1700–1922',
      author: 'Donald Quataert',
      year: '2000',
      note: 'Places Selim III’s military and diplomatic embassies into comparative perspective.',
    },
    {
      title: 'Imber’s The Ottoman Empire / Osman’s Dream',
      author: 'Caroline Finkel',
      year: '2005',
      note: 'Narrates Napoleon’s Egyptian invasion and the Kabakçı Mustafa rebellion.',
    },
  ],
  'bayezid-1': [
    {
      title: 'The Ottoman Empire: The Classical Age 1300–1600',
      author: 'Halil İnalcık',
      year: '1973',
      note: 'Covers Bayezid I’s rapid Balkan-Anatolian centralization and Nicopolis triumph.',
    },
    {
      title: 'Tamerlane: Sword of Islam, Conqueror of the World',
      author: 'Justin Marozzi',
      year: '2004',
      note: 'Includes dramatic chapters on the 1402 Battle of Ankara between Bayezid and Timur.',
    },
    {
      title: 'The Ottomans: Khans, Caesars, and Caliphs',
      author: 'Marc David Baer',
      year: '2021',
      note: 'Examines Bayezid I’s imperial ambition and the Interregnum that followed.',
    },
  ],
  'murad-2': [
    {
      title: 'The Crusade of Varna, 1443–45',
      author: 'Colin Imber',
      year: '2006',
      note: 'Primary translated chronicles of Murad II’s decisive victory at Varna.',
    },
    {
      title: 'Fatih Devri Üzerinde Tetkikler',
      author: 'Halil İnalcık',
      year: '1954',
      note: 'Details Murad II’s abdication, return to power, and mentorship of Mehmed II.',
    },
    {
      title: 'The Ottoman Empire, 1300–1650: The Structure of Power',
      author: 'Colin Imber',
      year: '2002',
      note: 'Explains the Janissary and Rumelian stability forged under Murad II.',
    },
  ],
  'barbaros-hayreddin-pasa': [
    {
      title: 'The Sea Wolves: A History of the Corsairs of Barbary',
      author: 'Lars Brownworth',
      year: '2014',
      note: 'Captivating account of Hayreddin Barbarossa’s Mediterranean naval supremacy.',
    },
    {
      title: 'Empires of the Sea: The Siege of Malta, the Battle of Lepanto, and the Contest for the Center of the World',
      author: 'Roger Crowley',
      year: '2008',
      note: 'Features Barbarossa’s Battle of Preveza triumph over Andrea Doria.',
    },
    {
      title: 'Gazavat-ı Hayreddin Paşa (Memoirs of Barbarossa)',
      author: 'Seyyid Muradi',
      year: 'c. 1541',
      note: 'Contemporary Ottoman naval chronicle dictated by Barbarossa himself.',
    },
  ],
  'piri-reis': [
    {
      title: 'Kitab-ı Bahriye (Book of Navigation)',
      author: 'Piri Reis',
      year: '1521',
      note: 'Piri Reis’s monumental maritime atlas and Mediterranean pilot manual.',
    },
    {
      title: 'Maps and Dreams of the Ottoman Empire (Cartography in the Ottoman World)',
      author: 'Giancarlo Casale',
      year: '2010',
      note: 'Situates Piri Reis’s 1513 world map within Ottoman Age of Exploration politics.',
    },
    {
      title: 'The Piri Reis Map of 1513',
      author: 'Gregory C. McIntosh',
      year: '2000',
      note: 'Scholarly forensic investigation of Columbus sources and Piri Reis’s cartography.',
    },
  ],
  'enver-pasa': [
    {
      title: 'The Fall of the Ottomans: The Great War in the Middle East',
      author: 'Eugene Rogan',
      year: '2015',
      note: 'Crisp WWI operational and political history centered on Enver’s war leadership.',
    },
    {
      title: 'Preparation for a Revolution: The Young Turks, 1902–1908',
      author: 'M. Şükrü Hanioğlu',
      year: '2001',
      note: 'Authoritative scholarship on the Committee of Union and Progress.',
    },
    {
      title: 'Enver Paşa (3 Vols: Makedonya’dan Ortaasya’ya)',
      author: 'Şevket Süreyya Aydemir',
      year: '1970–1972',
      note: 'Classic sweeping biography from Macedonia to Sarıkamış and Central Asia.',
    },
  ],
  'sultan-alparslan': [
    {
      title: 'Malazgirt 1071 (Manzikert 1071: The Breaking of Byzantium)',
      author: 'David Nicolle',
      year: '2013',
      note: 'Tactical military reconstruction of Alp Arslan’s victory at Manzikert.',
    },
    {
      title: 'The Great Seljuk Empire',
      author: 'A.C.S. Peacock',
      year: '2015',
      note: 'Modern definitive history of Alp Arslan, Malik-Shah, and Seljuk statecraft.',
    },
    {
      title: 'Streams of Gold, Rivers of Blood',
      author: 'Anthony Kaldellis',
      year: '2017',
      note: 'Examines Byzantium’s eastern frontier collapse against Alp Arslan’s campaigns.',
    },
  ],
  'sultan-meliksah': [
    {
      title: 'The Great Seljuk Empire',
      author: 'A.C.S. Peacock',
      year: '2015',
      note: 'Comprehensive scholarship on Malik-Shah I’s imperial zenith from Syria to Kashgar.',
    },
    {
      title: 'The Book of Government or Rules for Kings (Siyasatnama)',
      author: 'Nizam al-Mulk',
      year: 'c. 1091',
      note: 'Manual of statecraft written directly for Sultan Malik-Shah I.',
    },
    {
      title: 'The History of the Seljuq State (Akhbar al-Dawla al-Saljuqiyya)',
      author: 'Sadr al-Din al-Husayni (tr. C.E. Bosworth)',
      year: 'c. 1220',
      note: 'Crucial primary chronicle of Malik-Shah’s reign and court.',
    },
  ],
  'nizamulmulk': [
    {
      title: 'Siyasatnama (The Book of Government)',
      author: 'Nizam al-Mulk',
      year: 'c. 1091',
      note: 'One of Islamic civilization’s greatest treatises on governance, justice, and intelligence.',
    },
    {
      title: 'Nizam al-Mulk: The Great Vizier',
      author: 'Neguin Yavari',
      year: '2014',
      note: 'Modern biography exploring the Nizamiyya madrasas and vizieral power.',
    },
    {
      title: 'The Great Seljuk Empire',
      author: 'A.C.S. Peacock',
      year: '2015',
      note: 'Details Nizam al-Mulk’s thirty-year stewardship under Alp Arslan and Malik-Shah.',
    },
  ],
  'sultan-sancar': [
    {
      title: 'The Great Seljuk Empire',
      author: 'A.C.S. Peacock',
      year: '2015',
      note: 'Analyzes Ahmad Sanjar’s long Khorasan reign, Qara Khitai defeat, and Ghuzz captivity.',
    },
    {
      title: 'Early Seljuq History',
      author: 'A.C.S. Peacock',
      year: '2010',
      note: 'Explores Turkmen tribal dynamics central to Sanjar’s eastern rule.',
    },
    {
      title: 'The Cambridge History of Iran, Vol. 5: The Saljuq and Mongol Periods',
      author: 'J.A. Boyle (ed.)',
      year: '1968',
      note: 'Authoritative chapters on Sultan Sanjar’s administration in Merv.',
    },
  ],
  'kara-yusuf': [
    {
      title: 'The Aqquyunlu: Clan, Confederation, Empire',
      author: 'John E. Woods',
      year: '1999',
      note: 'Essential study of Turkmen confederations including Qara Yusuf’s Qara Qoyunlu.',
    },
    {
      title: 'After Timur: Qur’ans of the 15th and 16th Centuries & Turkmen Chronicles (Kitab-i Diyarbakriyya)',
      author: 'Abu Bakr Tihrani',
      year: 'c. 1470',
      note: 'Key contemporary Turkmen narrative covering Qara Yusuf’s wars with Timurids.',
    },
    {
      title: 'Power, Politics and Religion in Timurid Iran',
      author: 'Beatrice Forbes Manz',
      year: '2007',
      note: 'Chronicles Qara Yusuf’s defeat of Miran Shah and capture of Tabriz.',
    },
  ],
  'emir-timur': [
    {
      title: 'Tamerlane: Sword of Islam, Conqueror of the World',
      author: 'Justin Marozzi',
      year: '2004',
      note: 'Vivid portrait combining Samarkand’s architecture with Timur’s brutal conquests.',
    },
    {
      title: 'The Rise and Rule of Tamerlane',
      author: 'Beatrice Forbes Manz',
      year: '1989',
      note: 'Foremost academic study of how Timur built and governed his Chagatai army.',
    },
    {
      title: 'Embassy to Tamerlane, 1403–1406',
      author: 'Ruy González de Clavijo',
      year: '1406',
      note: 'Spellbinding eyewitness travelogue from Castile’s envoy at Timur’s Samarkand court.',
    },
  ],
  'attila': [
    {
      title: 'Attila the Hun: Barbarian Terror and the Fall of the Roman Empire',
      author: 'Christopher Kelly',
      year: '2008',
      note: 'Engaging portrait drawing heavily on Priscus’s diplomatic embassy to Attila’s camp.',
    },
    {
      title: 'The Huns',
      author: 'Hyun Jin Kim',
      year: '2015',
      note: 'Links Hunnic political organization across the Eurasian steppe from Xiongnu to Europe.',
    },
    {
      title: 'The Fall of the Roman Empire',
      author: 'Peter Heather',
      year: '2005',
      note: 'Demonstrates how Attila’s Hunnic empire forced the Germanic migrations.',
    },
  ],
  'mete-han': [
    {
      title: 'Records of the Grand Historian (Shiji, Chapter 110: Account of the Xiongnu)',
      author: 'Sima Qian',
      year: 'c. 94 BCE',
      note: 'Primary Han chronicle detailing Modu Chanyu’s whistling arrows and imperial rise.',
    },
    {
      title: 'Ancient China and Its Enemies: The Rise of Nomadic Power in East Asian History',
      author: 'Nicola Di Cosmo',
      year: '2002',
      note: 'Landmark synthesis on Modu Chanyu’s Xiongnu confederation and Han diplomacy.',
    },
    {
      title: 'The Perilous Frontier: Nomadic Empires and China',
      author: 'Thomas J. Barfield',
      year: '1989',
      note: 'Explains Modu’s dual-imperial tributary strategy.',
    },
  ],
  'bilge-kagan': [
    {
      title: 'The Orkhon Inscriptions (A Grammar of Old Turkic & Inscription Translations)',
      author: 'Talat Tekin',
      year: '1968',
      note: 'Standard scholarly edition of Bilge Khagan and Kul Tigin’s 8th-century steles.',
    },
    {
      title: 'The Cambridge History of Early Inner Asia',
      author: 'Denis Sinor (ed.)',
      year: '1990',
      note: 'Essential chapters on the Second Turkic Khaganate under Bilge and Tonyukuk.',
    },
    {
      title: 'Eski Türkler (Ancient Turks)',
      author: 'Lev Nikolayeviç Gumilyov',
      year: '1967',
      note: 'Sweeping classic history of the Göktürk Khaganates.',
    },
  ],
  'vezir-tonyukuk': [
    {
      title: 'The Orkhon Inscriptions (Tonyukuk Stele)',
      author: 'Talat Tekin',
      year: '1968',
      note: 'Tonyukuk’s own autobiographical stone inscription on saving the Göktürk state.',
    },
    {
      title: 'Türk Milli Kültürü',
      author: 'İbrahim Kafesoğlu',
      year: '1977',
      note: 'Classic analysis of Tonyukuk’s political philosophy and steppe statecraft.',
    },
    {
      title: 'The Cambridge History of Early Inner Asia',
      author: 'Denis Sinor (ed.)',
      year: '1990',
      note: 'Covers Tonyukuk’s diplomacy and military counsel across three khagans.',
    },
  ],
  'adnan-menderes': [
    {
      title: 'Turkey: A Modern History',
      author: 'Erik-Jan Zürcher',
      year: '1993',
      note: 'Clear, authoritative coverage of the Democrat Party decade and 1960 coup.',
    },
    {
      title: 'The Turkish Experiment in Democracy, 1950–1975',
      author: 'Feroz Ahmad',
      year: '1977',
      note: 'Detailed political history of Menderes’s agrarian transformation and crisis.',
    },
    {
      title: 'Menderes’in Dramı',
      author: 'Şevket Süreyya Aydemir',
      year: '1969',
      note: 'Classic biographical study of Adnan Menderes’s rise, populism, and execution.',
    },
  ],
  'turgut-ozal': [
    {
      title: 'Türkiye’nin Değişim Yılları & Özal’lı Yıllar (Turkey: A Modern History)',
      author: 'Erik-Jan Zürcher',
      year: '2004',
      note: 'Analyzes Özal’s 1980s free-market opening, export boom, and presidency.',
    },
    {
      title: 'The Making of Modern Turkey',
      author: 'Feroz Ahmad',
      year: '1993',
      note: 'Traces Özal’s Motherland Party coalition and structural economic shifts.',
    },
    {
      title: 'Turgut Özal: Politics and Change in Turkey (La Turquie en Europe / Biography)',
      author: 'Hasan Cemal',
      year: '1989',
      note: 'Insider journalistic chronicle of the Özal era’s reforms and controversies.',
    },
  ],
  'suleyman-demirel': [
    {
      title: 'Demirel (Biography & Political Career)',
      author: 'Cüneyt Arcayürek',
      year: '1985',
      note: 'Close journalistic account of Demirel’s multiple premierships and coups.',
    },
    {
      title: 'The Turkish Experiment in Democracy',
      author: 'Feroz Ahmad',
      year: '1977',
      note: 'Examines Demirel’s Justice Party governance in the turbulent 1960s–70s.',
    },
    {
      title: 'Turkey: A Modern History',
      author: 'Erik-Jan Zürcher',
      year: '2017',
      note: 'Synthesizes Demirel’s 40-year career from "King of Dams" to 9th President.',
    },
  ],
  'bulent-ecevit': [
    {
      title: 'Ecevit’s Political Journey & Turkey: A Modern History',
      author: 'Erik-Jan Zürcher',
      year: '2017',
      note: 'Covers Ecevit’s democratic-left transformation, 1974 Cyprus operation, and 1999 coalition.',
    },
    {
      title: 'Ortanın Solu (Left of Center)',
      author: 'Bülent Ecevit',
      year: '1966',
      note: 'Ecevit’s own ideological manifesto reshaping the Republican People’s Party.',
    },
    {
      title: 'The Making of Modern Turkey',
      author: 'Feroz Ahmad',
      year: '1993',
      note: 'Analyzes Ecevit’s 1970s popularity, oil crises, and European diplomacy.',
    },
  ],
  'necmettin-erbakan': [
    {
      title: 'Islamic Political Identity in Turkey',
      author: 'M. Hakan Yavuz',
      year: '2003',
      note: 'Seminal study of Erbakan’s National Outlook movement and Welfare Party.',
    },
    {
      title: 'Islamist Mobilization in Turkey',
      author: 'Jenny B. White',
      year: '2002',
      note: 'Examines the grassroots organizational machine behind Erbakan’s 1990s rise.',
    },
    {
      title: 'Turkey: A Modern History',
      author: 'Erik-Jan Zürcher',
      year: '2017',
      note: 'Chronicles Erbakan’s coalition premiership and the 1997 postmodern coup.',
    },
  ],
  'recep-tayyip-erdogan': [
    {
      title: 'The New Sultan: Erdogan and the Crisis of Modern Turkey',
      author: 'Soner Cagaptay',
      year: '2017',
      note: 'Widely cited biography tracing Erdoğan’s rise from Kasımpaşa to executive presidency.',
    },
    {
      title: 'Erdogan’s Empire: Turkey and the Politics of the Middle East',
      author: 'Soner Cagaptay',
      year: '2019',
      note: 'Focuses on Erdoğan’s foreign policy transformation across Syria, NATO, and Africa.',
    },
    {
      title: 'Erdoğan: The Making of an Autocrat',
      author: 'M. Hakan Yavuz',
      year: '2021',
      note: 'Scholarly political analysis of the AKP coalition’s evolution since 2002.',
    },
  ],
  'ekrem-imamoglu': [
    {
      title: 'Turkey Under Erdoğan: How a Country Turned from Democracy and the West',
      author: 'Dimitar Bechev',
      year: '2022',
      note: 'Includes thorough analysis of the 2019 Istanbul mayoral elections and İmamoğlu’s rise.',
    },
    {
      title: 'The Turkish Turn: Opposition Mobilization and Local Power',
      author: 'Berk Esen & Şebnem Gümüşçü (articles in Democratization)',
      year: '2019–2024',
      note: 'Scholarly examination of İmamoğlu’s municipal coalition strategy.',
    },
    {
      title: 'Makul Çoğunluk / Radical Love Campaign Analyses (A History of Modern Turkey)',
      author: 'Erik-Jan Zürcher',
      year: '2017',
      note: 'Historical context of Turkish center-left municipal opposition politics.',
    },
  ],

  // === ISLAMIC, IRANIAN & MIDDLE EASTERN ===
  'hz-ebubekir': [
    {
      title: 'The History of al-Tabari, Vol. 10: The Conquest of Arabia',
      author: 'al-Tabari (tr. Fred M. Donner)',
      year: 'c. 915',
      note: 'Primary narrative of Abu Bakr’s succession at Saqifa and the Ridda Wars.',
    },
    {
      title: 'The Early Islamic Conquests',
      author: 'Fred M. Donner',
      year: '1981',
      note: 'Authoritative modern historical analysis of Arabia’s unification under Abu Bakr.',
    },
    {
      title: 'The Succession to Muhammad: A Study of the Early Caliphate',
      author: 'Wilferd Madelung',
      year: '1997',
      note: 'Landmark critical study of early caliphal legitimacy and consensus.',
    },
  ],
  'hz-omer': [
    {
      title: 'Al-Farooq: Life of Umar the Great',
      author: 'Shibli Nomani',
      year: '1898',
      note: 'Renowned biographical classic detailing Umar’s judiciary, diwan, and conquests.',
    },
    {
      title: 'In God’s Path: The Arab Conquests and the Creation of an Islamic Empire',
      author: 'Robert G. Hoyland',
      year: '2014',
      note: 'Examines the Yarmouk, Qadisiyyah, and Egyptian conquests during Umar’s caliphate.',
    },
    {
      title: 'The Early Islamic Conquests',
      author: 'Fred M. Donner',
      year: '1981',
      note: 'Essential synthesis of Umar ibn al-Khattab’s garrison cities and administration.',
    },
  ],
  'hz-osman': [
    {
      title: 'The Succession to Muhammad',
      author: 'Wilferd Madelung',
      year: '1997',
      note: 'Detailed critical examination of Uthman’s governorships and the 656 crisis.',
    },
    {
      title: 'The History of al-Tabari, Vol. 15: The Crisis of the Early Caliphate',
      author: 'al-Tabari (tr. R. Stephen Humphreys)',
      year: 'c. 915',
      note: 'Primary classical account of Uthman’s Quran standardization and siege.',
    },
    {
      title: 'The First Dynasty of Islam: The Umayyad Caliphate AD 661–750',
      author: 'G.R. Hawting',
      year: '1986',
      note: 'Traces the political repercussions of Uthman’s reign into the First Fitna.',
    },
  ],
  'hz-ali': [
    {
      title: 'Ali ibn Abi Talib: The Voice of Human Justice',
      author: 'George Jordac',
      year: '1956',
      note: 'Celebrated literary portrait of Ali’s ethics, governance, and eloquence.',
    },
    {
      title: 'The Justice of Ali & Nahj al-Balagha (Peak of Eloquence)',
      author: 'Sharif al-Radi (ed.)',
      year: 'c. 1010',
      note: 'Famous collection of Ali’s letters on governance, sermons, and aphorisms.',
    },
    {
      title: 'The Prophet and the Age of the Caliphates',
      author: 'Hugh Kennedy',
      year: '1986',
      note: 'Balanced academic analysis of Ali’s caliphate, Siffin, and the Kharijite schism.',
    },
  ],
  'halid-bin-velid': [
    {
      title: 'The Sword of Allah: Khalid bin al-Waleed, His Life and Campaigns',
      author: 'A.I. Akram',
      year: '1970',
      note: 'Detailed operational military biography covering Yarmouk, Walaja, and Ullais.',
    },
    {
      title: 'The Great Arab Conquests',
      author: 'Hugh Kennedy',
      year: '2007',
      note: 'Places Khalid’s Iraqi and Syrian blitzes into broader seventh-century history.',
    },
    {
      title: 'The History of al-Tabari, Vol. 11: The Challenge to the Empires',
      author: 'al-Tabari (tr. Khalid Yahya Blankinship)',
      year: 'c. 915',
      note: 'Primary Arabic chronicle of Khalid’s desert march and Sasanian/Byzantine victories.',
    },
  ],
  'harun-resid': [
    {
      title: 'When Baghdad Ruled the Muslim World: The Rise and Fall of Islam’s Greatest Dynasty',
      author: 'Hugh Kennedy',
      year: '2004',
      note: 'Vivid narrative of Harun al-Rashid’s court, the Barmakids, and Abbasid golden age.',
    },
    {
      title: 'Baghdad: City of Peace, City of Blood',
      author: 'Justin Marozzi',
      year: '2014',
      note: 'Captures Baghdad’s House of Wisdom and cultural splendor under Harun.',
    },
    {
      title: 'Harun al-Rashid and the World of the Thousand and One Nights',
      author: 'André Clot',
      year: '1989',
      note: 'Separates historical diplomacy with Charlemagne from legendary folklore.',
    },
  ],
  'saladin': [
    {
      title: 'Saladin: The Life, the Legend and the Islamic Empire',
      author: 'John Man',
      year: '2015',
      note: 'Engaging modern portrait of Saladin’s unification of Egypt and Syria.',
    },
    {
      title: 'Saladin: The Politics of the Holy War',
      author: 'Malcolm Cameron Lyons & D.E.P. Jackson',
      year: '1982',
      note: 'Gold-standard academic biography grounded in Saladin’s own chancery letters.',
    },
    {
      title: 'The Life and Legend of the Sultan Saladin',
      author: 'Jonathan Phillips',
      year: '2019',
      note: 'Traces both Hattin/Jerusalem and Saladin’s enduring reputation East and West.',
    },
  ],
  'nureddin-zengi': [
    {
      title: 'The Crusades Through Arab Eyes',
      author: 'Amin Maalouf',
      year: '1983',
      note: 'Highlights Nur ad-Din’s moral austerity and political groundwork for Saladin.',
    },
    {
      title: 'Nur al-Din and His Time (The Crusades: Islamic Perspectives)',
      author: 'Carole Hillenbrand',
      year: '1999',
      note: 'Scholarly examination of Nur ad-Din’s Sunni revival and jihad statecraft.',
    },
    {
      title: 'The Second Crusade: Extending the Frontiers of Christendom',
      author: 'Jonathan Phillips',
      year: '2007',
      note: 'Details Nur ad-Din’s defense of Damascus and unification of Muslim Syria.',
    },
  ],
  'sultan-baybars': [
    {
      title: 'A History of the Crusades / The Lion of Egypt: Sultan Baybars I and the Near East in the Thirteenth Century',
      author: 'Peter Thorau',
      year: '1992',
      note: 'Standard scholarly biography of Mamluk Sultan Baybars’s campaigns against Mongols and Crusaders.',
    },
    {
      title: 'By the Sword: A History of Gladiators, Musketeers, Samurai, Swashbucklers, and the Mamluks (Mamluk Chronicles)',
      author: 'Robert Irwin',
      year: '1986',
      note: 'Authoritative Middle East history covering Baybars’s consolidation of Cairo.',
    },
    {
      title: 'Mongols and Mamluks: The Mamluk-Ilkhanid War, 1260–1281',
      author: 'Reuven Amitai-Preiss',
      year: '1995',
      note: 'Essential military analysis of Ayn Jalut and Baybars’s intelligence network.',
    },
  ],
  'sah-ismail': [
    {
      title: 'Iran Under the Safavids',
      author: 'Roger Savory',
      year: '1980',
      note: 'Classic history of Shah Ismail I’s Safavid revolution and Twelver Shi’ism.',
    },
    {
      title: 'Safavid Iran: Rebirth of a Persian Empire',
      author: 'Andrew J. Newman',
      year: '2006',
      note: 'Reassesses Ismail’s Qizilbash coalition and survival after Chaldiran.',
    },
    {
      title: 'The Sword of Persia: Nader Shah & Safavid Roots / Shah Ismail Khata’i Divan Studies',
      author: 'Vladimir Minorsky',
      year: '1942',
      note: 'Foundational analysis of Shah Ismail’s Azerbaijani Turkic poetry and charisma.',
    },
  ],
  'sah-abbas-1': [
    {
      title: 'Shah Abbas: The Ruthless King Who Became an Iranian Legend',
      author: 'David Blow',
      year: '2009',
      note: 'Vivid modern biography of Isfahan’s builder, military reformer, and ruthless father.',
    },
    {
      title: 'Shah Abbas and the Arts of Isfahan',
      author: 'Anthony Welch',
      year: '1973',
      note: 'Illuminates the cultural and architectural renaissance of Safavid Isfahan.',
    },
    {
      title: 'The Pursuit of Power in Safavid Iran (The Practice of Politics in Safavid Iran)',
      author: 'Colin P. Mitchell',
      year: '2009',
      note: 'Studies Abbas I’s chancery diplomacy with Europe and the Mughals.',
    },
  ],
  'nadir-sah': [
    {
      title: 'The Sword of Persia: Nader Shah, from Tribal Warrior to Conquering Tyrant',
      author: 'Michael Axworthy',
      year: '2006',
      note: 'Definitive modern biography covering Karnal, Delhi, and Nader’s tragic descent.',
    },
    {
      title: 'Nadir Shah',
      author: 'Laurence Lockhart',
      year: '1938',
      note: 'Classic detailed military chronicle drawn directly from Persian and European sources.',
    },
    {
      title: 'Nadir Shah’s Quest for Legitimacy in Post-Safavid Iran',
      author: 'Ernest S. Tucker',
      year: '2006',
      note: 'Examines Nader’s attempted Sunni-Shia reconciliation and Afsharid diplomacy.',
    },
  ],
  'hasan-sabbah': [
    {
      title: 'The Assassins: A Radical Sect in Islam',
      author: 'Bernard Lewis',
      year: '1967',
      note: 'Classic scholarly account of Alamut Castle and Hasan-i Sabbah’s Nizari movement.',
    },
    {
      title: 'The Assassin Legends: Myths of the Isma’ilis',
      author: 'Farhad Daftary',
      year: '1994',
      note: 'Separates Crusader legends from authentic Ismaili historiography.',
    },
    {
      title: 'Alamut',
      author: 'Vladimir Bartol',
      year: '1938',
      note: 'Famous psychological novel inspired by Hasan-i Sabbah’s fortress state.',
    },
  ],
  'ruhollah-khomeini': [
    {
      title: 'Khomeini: Life of the Ayatollah',
      author: 'Baqer Moin',
      year: '1999',
      note: 'Comprehensive, nuanced biography from Qom seminary to the 1979 Revolution.',
    },
    {
      title: 'The Mantle of the Prophet: Religion and Politics in Iran',
      author: 'Roy Mottahedeh',
      year: '1985',
      note: 'Brilliant intellectual history of Shia clerical culture leading to Khomeini.',
    },
    {
      title: 'Islamic Government (Velayat-e Faqih)',
      author: 'Ruhollah Khomeini',
      year: '1970',
      note: 'Khomeini’s core Najaf lectures establishing the doctrine of clerical rule.',
    },
  ],
  'ali-khamenei': [
    {
      title: 'Khamenei’s Iran: Revolutionary Guards and Supreme Power (Reading Khamenei)',
      author: 'Karim Sadjadpour',
      year: '2009',
      note: 'Incisive profile of Ali Khamenei’s worldview, rhetoric, and state control.',
    },
    {
      title: 'Iran: A Modern History',
      author: 'Abbas Amanat',
      year: '2017',
      note: 'Places Khamenei’s 35-year supreme leadership in deep Iranian historical perspective.',
    },
    {
      title: 'The Twilight of the Revolutionaries / Iran’s Political Elite (The Islamic Republic)',
      author: 'Ray Takeyh',
      year: '2009',
      note: 'Analyzes Khamenei’s balance among IRGC, clerics, and regional proxies.',
    },
  ],
  'cemal-abdunnasir': [
    {
      title: 'Nasser',
      author: 'Said K. Aburish',
      year: '2004',
      note: 'Compelling Arab biography covering Suez, pan-Arabism, and the 1967 tragedy.',
    },
    {
      title: 'Nasser: The Final Chapters',
      author: 'Joel Gordon',
      year: '1992',
      note: 'Scholarly study of the Free Officers Revolution and Nasser’s Egyptian state.',
    },
    {
      title: 'Six Days of War: June 1967 and the Making of the Modern Middle East',
      author: 'Michael B. Oren',
      year: '2002',
      note: 'Detailed account of the diplomatic miscalculations that broke Nasser’s era.',
    },
  ],
  'enver-sedat': [
    {
      title: 'In Search of Identity: An Autobiography',
      author: 'Anwar el-Sadat',
      year: '1978',
      note: 'Sadat’s own memoir of 1973, Jerusalem, and his break with Soviet alignment.',
    },
    {
      title: 'Sadat',
      author: 'David Hirst & Irene Beeson',
      year: '1981',
      note: 'Critical political chronicle of Sadat’s Infitah reforms and Camp David fallout.',
    },
    {
      title: 'Thirteen Days in September: Carter, Begin, and Sadat at Camp David',
      author: 'Lawrence Wright',
      year: '2014',
      note: 'Gripping hour-by-hour account of the historic 1978 peace summit.',
    },
  ],
  'david-ben-gurion': [
    {
      title: 'A State at Any Cost: The Life of David Ben-Gurion',
      author: 'Tom Segev',
      year: '2019',
      note: 'Magisterial, unvarnished biography of Israel’s founding prime minister.',
    },
    {
      title: 'Ben-Gurion: Father of Modern Israel',
      author: 'Anita Shapira',
      year: '2014',
      note: 'Concise, authoritative portrait by a leading Israeli historian.',
    },
    {
      title: '1948: A History of the First Arab-Israeli War',
      author: 'Benny Morris',
      year: '2008',
      note: 'Detailed archival examination of Ben-Gurion’s wartime decision-making.',
    },
  ],
  'golda-meir': [
    {
      title: 'Lioness: Golda Meir and the Nation of Israel',
      author: 'Francine Klagsbrun',
      year: '2017',
      note: 'Comprehensive biography covering her labor leadership and 1973 Yom Kippur crisis.',
    },
    {
      title: 'My Life',
      author: 'Golda Meir',
      year: '1975',
      note: 'Candid autobiography from Kyiv childhood to Israel’s premiership.',
    },
    {
      title: 'Golda',
      author: 'Elinor Burkett',
      year: '2008',
      note: 'Sharp reassessment of Meir’s diplomacy and domestic contradictions.',
    },
  ],
  'yitzhak-rabin': [
    {
      title: 'Rabin: Soldier of Peace',
      author: 'Itamar Rabinovich',
      year: '2017',
      note: 'Written by his former Washington ambassador, tracing Rabin from 1967 to Oslo.',
    },
    {
      title: 'Killing a King: The Assassination of Yitzhak Rabin and the Remaking of Israel',
      author: 'Dan Ephron',
      year: '2015',
      note: 'Dual portrait of Rabin and his assassin inside Israel’s deepest political rift.',
    },
    {
      title: 'The Rabin Memoirs',
      author: 'Yitzhak Rabin',
      year: '1979',
      note: 'Firsthand record of Rabin’s military command and first premiership.',
    },
  ],
  'benjamin-netanyahu': [
    {
      title: 'Bibi: The Turbulent Life and Times of Benjamin Netanyahu',
      author: 'Anshel Pfeffer',
      year: '2018',
      note: 'Insightful biography examining Netanyahu’s American education, ideology, and coalitions.',
    },
    {
      title: 'The Netanyahu Years',
      author: 'Ben Caspit',
      year: '2017',
      note: 'Veteran Israeli journalist’s insider political portrait.',
    },
    {
      title: 'A Place Among the Nations: Israel and the World',
      author: 'Benjamin Netanyahu',
      year: '1993',
      note: 'Netanyahu’s own statement of security doctrine and geopolitical worldview.',
    },
  ],
  'yasser-arafat': [
    {
      title: 'Arafat: A Political Biography',
      author: 'Alan Hart',
      year: '1984',
      note: 'Extensive biography built on interviews with Arafat and PLO leadership.',
    },
    {
      title: 'The Iron Cage: The Story of the Palestinian Struggle for Statehood',
      author: 'Rashid Khalidi',
      year: '2006',
      note: 'Places Arafat’s Oslo diplomacy and leadership into Palestinian political history.',
    },
    {
      title: 'Arafat’s War: The Man and His Battle for Israeli Conquest',
      author: 'Efraim Karsh',
      year: '2003',
      note: 'Critical study examining Camp David 2000 and the Second Intifada.',
    },
  ],
  'saddam-hussein': [
    {
      title: 'Saddam Hussein: The Politics of Revenge',
      author: 'Said K. Aburish',
      year: '2000',
      note: 'Deeply informed study of Saddam’s Ba’athist rise, Iran-Iraq War, and Kuwait blunder.',
    },
    {
      title: 'Republic of Fear: The Politics of Modern Iraq',
      author: 'Kanan Makiya',
      year: '1989',
      note: 'Chilling dissection of Saddam’s security apparatus and totalitarian terror.',
    },
    {
      title: 'Debriefing the President: The Interrogation of Saddam Hussein',
      author: 'John Nixon',
      year: '2016',
      note: 'Firsthand CIA analyst account of interviewing Saddam after capture.',
    },
  ],
  'muammar-gaddafi': [
    {
      title: 'Qaddafi’s Libya',
      author: 'Dirk Vandewalle',
      year: '2006',
      note: 'Authoritative academic study of the Jamahiriya petrostately experiment.',
    },
    {
      title: 'The Green Book',
      author: 'Muammar Gaddafi',
      year: '1975',
      note: 'Gaddafi’s idiosyncratic political manifesto outlining his "Third Universal Theory."',
    },
    {
      title: 'Gaddafi: The Desert Mystic',
      author: 'George Tremlett',
      year: '1993',
      note: 'Readable biography of Gaddafi’s Bedouin roots, pan-Africanism, and confrontations.',
    },
  ],
  'bashar-al-assad': [
    {
      title: 'Assad or We Burn the Country: How One Family’s Lust for Power Destroyed Syria',
      author: 'Sam Dagher',
      year: '2019',
      note: 'Unsparing journalistic investigation inside Damascus during the Syrian uprising.',
    },
    {
      title: 'Syria: The Fall of the House of Assad',
      author: 'David W. Lesch',
      year: '2012',
      note: 'Written by a scholar who interviewed Bashar al-Assad extensively before 2011.',
    },
    {
      title: 'The Struggle for Power in Syria',
      author: 'Nikolaos van Dam',
      year: '1979 (updated 2011)',
      note: 'Classic analysis of sectarian and Ba’athist military networks behind the Assad regime.',
    },
  ],
  'xerxes-1': [
    {
      title: 'The Histories',
      author: 'Herodotus',
      year: 'c. 430 BCE',
      note: 'Immortal classical account of Xerxes’s Hellespont crossing, Thermopylae, and Salamis.',
    },
    {
      title: 'Persian Fire: The First World Empire and the Battle for the West',
      author: 'Tom Holland',
      year: '2005',
      note: 'Balanced narrative illuminating Achaemenid splendor alongside the Greek wars.',
    },
    {
      title: 'From Cyrus to Alexander: A History of the Persian Empire',
      author: 'Pierre Briant',
      year: '2002',
      note: 'Monumental scholarship reassessing Xerxes using Persepolis tablets and Near Eastern sources.',
    },
  ],
};
