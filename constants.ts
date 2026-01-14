import { TeluguChar, Lyric, Song } from './types';

// The grid characters matching the user's image request
export const TELUGU_GRID: TeluguChar[] = [
  { char: 'అ', type: 'vowel' }, { char: 'ఆ', type: 'vowel' }, { char: 'ఇ', type: 'vowel' }, { char: 'ఈ', type: 'vowel' }, { char: 'ఉ', type: 'vowel' },
  { char: 'ఊ', type: 'vowel' }, { char: 'ఎ', type: 'vowel' }, { char: 'ఏ', type: 'vowel' }, { char: 'ఐ', type: 'vowel' }, { char: 'ఒ', type: 'vowel' },
  { char: 'ఓ', type: 'vowel' }, { char: 'ఔ', type: 'vowel' }, { char: 'క', type: 'consonant' }, { char: 'ఖ', type: 'consonant' }, { char: 'గ', type: 'consonant' },
  { char: 'ఘ', type: 'consonant' }, { char: 'చ', type: 'consonant' }, { char: 'ఛ', type: 'consonant' }, { char: 'జ', type: 'consonant' }, { char: 'ఝ', type: 'consonant' },
  { char: 'ట', type: 'consonant' }, { char: 'ఠ', type: 'consonant' }, { char: 'డ', type: 'consonant' }, { char: 'ఢ', type: 'consonant' }, { char: 'త', type: 'consonant' },
  { char: 'థ', type: 'consonant' }, { char: 'ద', type: 'consonant' }, { char: 'ధ', type: 'consonant' }, { char: 'న', type: 'consonant' }, { char: 'ప', type: 'consonant' },
  { char: 'ఫ', type: 'consonant' }, { char: 'బ', type: 'consonant' }, { char: 'భ', type: 'consonant' }, { char: 'మ', type: 'consonant' }, { char: 'య', type: 'consonant' },
  { char: 'ర', type: 'consonant' }, { char: 'ల', type: 'consonant' }, { char: 'వ', type: 'consonant' }, { char: 'శ', type: 'consonant' }, { char: 'స', type: 'consonant' },
  { char: 'హ', type: 'consonant' }, { char: 'ళ', type: 'consonant' }, { char: 'ఱ', type: 'consonant' }, { char: '#', type: 'special' }
];

export const TRANSLATIONS: Record<string, any> = {
  English: {
    hermonVerse: "Hermon Verse",
    hermonMelodies: "Hermon Melodies",
    readWord: "Read the Word of God",
    searchPlaceholder: "Search songs, lyrics, artists...",
    library: "Library",
    videos: "Videos",
    favorites: "Favorites",
    profile: "Profile",
    adminDashboard: "Admin Dashboard",
    dailyPromise: "Daily Promise",
    todaysWord: "Today's word for you",
    teluguIndex: "Telugu Index",
    liveLibrary: "Live Library",
    worshipMode: "Worship Mode",
    myProfile: "My Profile",
    account: "Account",
    logOut: "Log Out",
    login: "Login",
    createAccount: "Create Account",
    playingVideo: "Playing Video",
    videoLibrary: "Video Library",
    designedBy: "Designed By",
    amen: "Amen",
    savedLyrics: "Saved Lyrics",
    savedVideos: "Saved Videos",
    noResults: "No results found for",
    joinFamily: "Join the family to praise",
    signIn: "Sign in to your account",
    noFavs: "Your collection is empty",
    tapHeart: "Tap the heart icon to add favorites."
  },
  Telugu: {
    hermonVerse: "హెర్మోన్ వాక్యం",
    hermonMelodies: "హెర్మోన్ మెలోడీస్",
    readWord: "దేవుని వాక్యాన్ని చదవండి",
    searchPlaceholder: "పాటలు, సాహిత్యం శోధించండి...",
    library: "లైబ్రరీ",
    videos: "వీడియోలు",
    favorites: "ఇష్టమైనవి",
    profile: "ప్రొఫైల్",
    adminDashboard: "అడ్మిన్ డ్యాష్‌బోర్డ్",
    dailyPromise: "నేటి వాగ్దానం",
    todaysWord: "మీ కోసం ఈరోజు వాక్యం",
    teluguIndex: "తెలుగు సూచిక",
    liveLibrary: "లైవ్ లైబ్రరీ",
    worshipMode: "ఆరాధన సమయం",
    myProfile: "నా ప్రొఫైల్",
    account: "ఖాతం",
    logOut: "లాగ్ అవుట్",
    login: "లాగిన్",
    createAccount: "ఖాతా సృష్టించండి",
    playingVideo: "వీడియో ప్లే అవుతోంది",
    videoLibrary: "వీడియో లైబ్రరీ",
    designedBy: "రూపకల్పన",
    amen: "ఆమెన్",
    savedLyrics: "సేవ్ చేసిన పాటలు",
    savedVideos: "సేవ్ చేసిన వీడియోలు",
    noResults: "ఫలితాలు కనుగొనబడలేదు",
    joinFamily: "స్తుతించడానికి కుటుంబంలో చేరండి",
    signIn: "మీ ఖాతాలోకి ప్రవేశించండి",
    noFavs: "మీ సేకరణ ఖాళీగా ఉంది",
    tapHeart: "ఇష్టమైన వాటిని జోడించడానికి హార్ట్ ఐకాన్‌ను నొక్కండి."
  },
  Hindi: {
    hermonVerse: "हर्मोन वचन",
    hermonMelodies: "हर्मोन मेलोडीज़",
    readWord: "परमेश्वर का वचन पढ़ें",
    searchPlaceholder: "गीत, बोल, कलाकार खोजें...",
    library: "पुस्तकालय",
    videos: "वीडियो",
    favorites: "पसंदीदा",
    profile: "प्रोफ़ाइल",
    adminDashboard: "एडमिन डैशबोर्ड",
    dailyPromise: "दैनिक प्रतिज्ञा",
    todaysWord: "आज का वचन आपके लिए",
    teluguIndex: "तेलुगु अनुक्रमणिका",
    liveLibrary: "लाइव लाइब्रेरी",
    worshipMode: "आराधना मोड",
    myProfile: "मेरी प्रोफ़ाइल",
    account: "खाता",
    logOut: "लॉग आउट",
    login: "लॉग इन करें",
    createAccount: "खाता बनाएं",
    playingVideo: "वीडियो चल रहा है",
    videoLibrary: "वीडियो लाइब्रेरी",
    designedBy: "द्वारा डिज़ाइन किया गया",
    amen: "आमीन",
    savedLyrics: "सहेजे गए गीत",
    savedVideos: "सहेजे गए वीडियो",
    noResults: "कोई परिणाम नहीं मिला",
    joinFamily: "स्तुति करने के लिए परिवार में शामिल हों",
    signIn: "अपने खाते में साइन इन करें",
    noFavs: "आपका संग्रह खाली है",
    tapHeart: "पसंदीदा जोड़ने के लिए दिल के आइकन पर टैप करें।"
  }
};

export const MOCK_LYRICS: Lyric[] = [
  // --- 'అ' (A) Songs from Image ---
  {
    id: 'a1',
    titleEn: 'Agni Mandinchu',
    titleTe: 'అగ్ని మండించు',
    startingLetter: 'అ',
    content: `అగ్ని మండించు నాలో అగ్ని మండించు
(Agni mandinchu naalo agni mandinchu)
ఆత్మ జ్వాలను నాలో రగుల్కొల్పించు
(Aathma jwaalanu naalo ragulkolpinchu)

ప్రార్థన శక్తిని నాకు దయచేయుము
(Prarthana shakthini naaku dayacheyumu)
పరలోక రాజ్యమును భువిలో స్థాపించుము
(Paraloka rajyamunu bhuvilo stapinchumu)`
  },
  {
    id: 'a2',
    titleEn: 'Adagaka Munde',
    titleTe: 'అడగక ముందే',
    startingLetter: 'అ',
    content: `అడగక ముందే అక్కరలన్నీ తీర్చే దేవుడవు
(Adagaka munde akkaralanni teerche devudavu)
అవసరతలలో ఆదుకొనే ఆప్తుడవు నీవు
(Avasarathalalo aadukone apthudavu neevu)

నీవే నా దిక్కు నీవే నా మొక్క
(Neeve naa dikku neeve naa mokku)
నిన్నే నే స్తుతింతును జీవితాంతము
(Ninne ne stuthinthunu jeevithanthamu)`
  },
  {
    id: 'a3',
    titleEn: 'Adavi Chella Naduma',
    titleTe: 'అడవి చెట్ల నడుమ',
    startingLetter: 'అ',
    content: `అడవి చెట్ల నడుమ ఒక ఆపిల్ వృక్షము
(Adavi chetla naduma oka apple vrukshamu)
అతి సుందరముగా కనబడుచున్నది
(Athi sundaramuga kanabaduchunnadi)

యేసయ్యా నీవే ఆ వృక్షము
(Yesayya neeve aa vrukshamu)
నాకు నీడను ఇచ్చు ప్రాకారము
(Naaku needanu ichchu praakaaramu)`
  },
  {
    id: 'a4',
    titleEn: 'Adugaduguna Raktha Binduvule',
    titleTe: 'అడుగడుగున రక్త బింధువులే',
    startingLetter: 'అ',
    content: `అడుగడుగున రక్త బింధువులే - ఆ ప్రభు యేసుని అడుగులే
(Adugaduguna raktha binduvule - Aa prabhu yesuni adugule)
పాప విముక్తికై పయనించెను - పరమును వీడి వచ్చెను
(Paapa vimukthikai payaninchenu - Paramunu veedi vachchenu)`
  },
  {
    id: 'a5',
    titleEn: 'Atyunnathamaina Yesu Naamam',
    titleTe: 'అత్యున్నతమైనది యేసు నామం',
    startingLetter: 'అ',
    content: `అత్యున్నతమైనది యేసు నామం - అతి పరిశుద్ధమైనది
(Atyunnathamainadi Yesu naamam - Athi parishuddhamainadi)
అన్ని నామముల కన్నా పై నామం - యేసు క్రీస్తు నామము
(Anni naamamula kanna pai naamam - Yesu kristhu naamamu)`
  },
  {
    id: 'a6',
    titleEn: 'Athiparishudhuda',
    titleTe: 'అతిపరిశుద్ధుడా',
    startingLetter: 'అ',
    content: `అతిపరిశుద్ధుడా స్తుతి నైవేద్యము
(Athiparishudhuda stuthi naivedyamu)
నీకే అర్పించి కీర్తించెదన్
(Neeke arpinchi keerthinchedan)

నీవు చేసిన మేలులు తలంచి
(Neevu chesina melulu thalanchi)
నీ నామమును నే ఘనపరచెదన్
(Nee naamamunu ne ghanaparachedan)`
  },
  {
    id: 'a7',
    titleEn: 'Amma Ani Ninnu Piluvana',
    titleTe: 'అమ్మా అని నిన్ను పిలువనా',
    startingLetter: 'అ',
    content: `అమ్మా అని నిన్ను పిలువనా - నాన్న అని నిన్ను పిలువనా
(Amma ani ninnu piluvana - Nanna ani ninnu piluvana)
ఏమని పిలిచినా పలుకుతావు - నా హృదయ వేదన తీర్చుతావు
(Emani pilichina palukuthavu - Naa hrudaya vedana theerchuthavu)`
  },
  {
    id: 'a8',
    titleEn: 'Amulya Raktham',
    titleTe: 'అమూల్య రక్తం',
    startingLetter: 'అ',
    content: `అమూల్య రక్తం ఇది అమూల్య రక్తం
(Amulya raktham idi amulya raktham)
అందరి పాపము కడుగు రక్తం
(Andari paapamu kadugu raktham)
యేసుని రక్తం పవిత్ర రక్తం
(Yesuni raktham pavithra raktham)`
  },
  {
    id: 'a9',
    titleEn: 'Ayyayyo Naa Kosam',
    titleTe: 'అయ్యో నా కోసం',
    startingLetter: 'అ',
    content: `అయ్యో నా కోసం కల్వరిలో - బలియైతివా నా యేసయ్యా
(Ayyayyo naa kosam kalvarilo - Baliyaithiva naa yesayya)
నా పాప భారం మోసితివా - నా శాపమంత బాపితివా
(Naa paapa bhaaram mosithiva - Naa shaapamantha baapithiva)`
  },
  {
    id: 'a10',
    titleEn: 'Arpinchukuntini',
    titleTe: 'అర్పించుకుంటిని',
    startingLetter: 'అ',
    content: `అర్పించుకుంటిని యేసయ్యా - నా సర్వం నీకేనయ్యా
(Arpinchukuntini yesayya - Naa sarvam neekenayya)
నా ప్రాణం నా దేహం - నీ సేవకే అంకితం
(Naa pranam naa deham - Nee sevake ankitham)`
  },
  {
    id: 'a11',
    titleEn: 'Alpha Omega',
    titleTe: 'ఆల్ఫా ఒమేగా',
    startingLetter: 'అ',
    content: `ఆల్ఫా ఒమేగా ఆద్యంత రహితుడా
(Alpha omega aadyantha rahithuda)
ఆరాధనకు యోగ్యుడా - స్తోత్రార్హుడా
(Aaradhanaku yogyuda - Sthothrarhuda)`
  }
];

export const MOCK_SONGS: Song[] = [
  {
    id: 's1',
    title: 'Idigo Deva Naa Hrudayam',
    artist: 'Ps. John Wesly',
    duration: '5:45',
    thumbnail: 'https://img.youtube.com/vi/q_M_a_M_a_M/maxresdefault.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=q_M_a_M_a_M',
    views: '1.2M'
  },
  {
    id: 's2',
    title: 'Aaradhana',
    artist: 'JK Christopher',
    duration: '6:10',
    thumbnail: 'https://img.youtube.com/vi/dummy_id_2/maxresdefault.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=dummy_id_2',
    views: '850K'
  },
  {
    id: 's3',
    title: 'Neeve Naa Praanam',
    artist: 'Pranam Kamlakhar',
    duration: '4:30',
    thumbnail: 'https://img.youtube.com/vi/dummy_id_3/maxresdefault.jpg',
    videoUrl: 'https://www.youtube.com/watch?v=dummy_id_3',
    views: '2.1M'
  }
];
