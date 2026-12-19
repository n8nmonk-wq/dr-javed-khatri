export const LANGS = ['en', 'hi', 'gu'];
export const LANG_LABEL = { en: 'EN', hi: 'हिं', gu: 'ગુ' };
export const LANG_NAME = { en: 'English', hi: 'हिन्दी', gu: 'ગુજરાતી' };

export const isLang = (l) => LANGS.includes(l);

// Link inside the site, keeping the visitor's language. English has no prefix.
export const href = (lang, path = '/') => (lang === 'en' ? path : `/${lang}${path === '/' ? '' : path}`);

// Pick a translated value from {en,hi,gu}, falling back to English.
export const tx = (v, lang) => {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  return v[lang] || v.en || '';
};

export const PHONE = '+91 99249 51413';
export const TEL = 'tel:+919924951413';
export const BOOK = 'https://ftp.kivihealth.com/iam/javed.khatri.20700';
export const MAPS = {
  hospital: 'https://maps.google.com/?cid=3275711473702161022',
  clinic: 'https://maps.google.com/?cid=4755694766778903386',
  hospitalEmbed: 'https://maps.google.com/maps?q=Jethalaj%20Equine%20Hospital&output=embed',
  clinicEmbed: 'https://maps.google.com/maps?q=Dr%20Javed%20Veterinary%20Care%20Madina%20Chowk%20Jamalpur%20Ahmedabad&output=embed',
};
export const SOCIAL = [
  ['YouTube', 'https://www.youtube.com/channel/UC46yXo0f2n6K0IBaFJigx1w'],
  ['Instagram', 'https://www.instagram.com/reel/DLx4rojsoZm/'],
  ['WhatsApp', 'https://whatsapp.com/channel/0029Va5mRMZ5fM5SZUAa8732'],
  ['LinkedIn', 'https://www.linkedin.com/in/khatri-javed-84a07b73'],
];

const en = {
  name: 'Dr. Javed Khatri',
  role: 'Equine vet & surgeon',
  nav: { about: 'About', services: 'Services', career: 'Career', gallery: 'Gallery', contact: 'Contact us', call: 'Call now', all: 'All services', menu: 'Menu', close: 'Close' },
  hero: { h1: ['Where', 'Horses Heal', 'Better'], sub: 'Equine surgery, wound care and hospital stays near Ahmedabad.', years: 'years', hosp: 'hospital rating', clinic: 'clinic rating', book: 'Book a Visit', bookS: 'Book a visit', tour: 'Hospital tour', clinicHours: 'Clinic: 9 AM – 9 PM' },
  care: { h: ['Care for every horse,', 'from hoof to eye'], dental: 'Dental care', eye: 'Eye care', check: 'Check-ups', routine: 'Routine', sensitive: 'Sensitive', stable: 'At the stable' },
  gentle: { h: ['Gentle hands,', 'tidy healing'], sub: 'Calm handling and careful technique, so a horse can heal looking like itself.', p: [['Calm handling', 'No force, no rush. A settled horse is a safer patient.'], ['Fine closures', 'Small, neat stitches wherever stitches are needed.'], ['Tidy healing', 'Dressings and follow-ups that look after the coat as it heals.']] },
  svc: { word: 'services', sub: 'Everything a horse needs, from one equine vet', view: 'View', when: 'When to call', how: 'How it is handled', from: 'From the practice', watch: 'Watch the video', other: 'Other services', h: 'Services', lead: 'Surgery, wounds, eyes, teeth and hospital stays. One vet, start to finish.' },
  hosp: { h: ['A hospital', 'built for horses'], name: 'Jethalaj Equine Hospital', f: ['Indoor stables', 'Open ground to recover', 'Open 24 hours'], night: 'Stables at night', ground: 'Open ground', watch: 'Watch tour' },
  cases: 'Real cases',
  clips: { 'gll9kTzu6OU': 'Horse dentistry', 'Psgb-TYvz4o': 'Dental rasping', 'jl3l8CCW-u4': 'Equine eye', 'uGxoqTE5r_A': 'Eye worm', 'RKrl28PBF_I': 'Eye worm exam', 'Odkuygr7EYg': 'Proud flesh', 'CIZp_E8epME': 'Accidental injury' },
  rev: { h: ['What horse', 'owners say'], g: 'Google reviews', of: '49 reviews of the Jethalaj hospital', clinic: '52 reviews of the Old City clinic', all: 'Read all on Google' },
  visit: { h: ['Find the hospital', 'and clinic'], hosp: 'Equine Hospital', hospAddr: 'Jethalaj, Gujarat 382722', h24: 'Open 24 hours', clinic: 'Old City Clinic', clinicAddr: '1365 Madina Chowk, Jamalpur, Ahmedabad', hours: '9 AM – 9 PM' },
  about: { h: 'About', lead: 'Horses only, since 2008. Trained in surgery, practising in Ahmedabad.', journey: ['Training and', 'journey'], ivsa: 'Invited speaker at the IVSA Equine Community', quote: '"You inspired young veterinary students to expand their horizons."', cite: 'Anna Ciećkiewicz, IVSA President 2021–22', date: '19 December 2021', places: ['Two places,', 'one vet'], meet: 'Meet the vet' },
  tl: [['Anand', 'Vet degree', 'Veterinary science degree'], ['Anand', 'M.V.Sc Surgery', 'Master’s in veterinary surgery'], ['Kerala', 'PGCVH', 'Post-graduate certificate'], ['Since 2008', 'Equine practice', 'Horses only, from day one'], ['Trained', 'Equine acupuncture', 'Alongside treatment and recovery'], ['Jethalaj, Ahmedabad', 'Own equine hospital', 'Indoor stables and open ground']],
  gal: { h: 'Gallery', lead: 'Moments from the hospital, the clinic and the stable.', empty: 'Photos will appear here soon.' },
  car: { h: 'Career', lead: 'Work with horses, every day.', open: 'Open roles', none: 'No open roles right now. You can still send your details and we will keep them on file.', apply: 'Apply', general: 'Send your details', role: 'Role', name: 'Full name', phone: 'Phone', email: 'Email', msg: 'About you', resume: 'CV (PDF, optional)', send: 'Send application', sent: 'Application sent. Thank you.', any: 'Any role' },
  con: { h: 'Contact us', lead: 'Call for surgery, wounds or a hospital stay.', call: 'Call', book: 'Book online', bookSub: 'Pick a time that suits you', copy: 'Copy number', write: 'Send a message', name: 'Your name', phone: 'Phone', msg: 'How can we help?', send: 'Send message', sent: 'Message sent. We will call you back.' },
  foot: { h: ['Your horse,', 'in', 'expert', 'hands.'], p: 'Call for surgery, wounds or a hospital stay. The hospital is open 24 hours.', book: 'Book appointment', ring: 'Call now • Open 24 hours • Call now • Open 24 hours •', marquee: ['Equine surgery', 'Wound care', 'Eye care', 'Dental care', 'Acupuncture', 'Hospital stays'] },
  copied: 'Number copied',
  err: 'Something went wrong. Please call instead.',
};

const hi = {
  name: 'डॉ. जावेद खत्री',
  role: 'अश्व पशु चिकित्सक और सर्जन',
  nav: { about: 'परिचय', services: 'सेवाएँ', career: 'करियर', gallery: 'गैलरी', contact: 'संपर्क', call: 'कॉल करें', all: 'सभी सेवाएँ', menu: 'मेन्यू', close: 'बंद करें' },
  hero: { h1: ['जहां घोड़े', 'बेहतर', 'ठीक होते हैं'], sub: 'अहमदाबाद के पास अश्व सर्जरी, घाव की देखभाल और अस्पताल में भर्ती।', years: 'साल', hosp: 'अस्पताल रेटिंग', clinic: 'क्लिनिक रेटिंग', book: 'विज़िट बुक करें', bookS: 'विज़िट बुक करें', tour: 'अस्पताल देखें', clinicHours: 'क्लिनिक: सुबह 9 – रात 9' },
  care: { h: ['हर घोड़े की देखभाल,', 'खुर से आंख तक'], dental: 'दांतों की देखभाल', eye: 'आंखों की देखभाल', check: 'स्वास्थ्य जांच', routine: 'नियमित', sensitive: 'नाज़ुक', stable: 'अस्तबल पर' },
  gentle: { h: ['कोमल हाथ,', 'सधी देखभाल'], sub: 'शांत पकड़ और सधी तकनीक, ताकि घोड़ा ठीक होकर भी अपने जैसा दिखे।', p: [['शांत पकड़', 'न ज़ोर, न जल्दी। शांत घोड़ा, सुरक्षित इलाज।'], ['बारीक टांके', 'जहां ज़रूरत हो, छोटे और सलीकेदार टांके।'], ['साफ़ भराव', 'पट्टी और फॉलो-अप जो भरते घाव और बालों का ध्यान रखें।']] },
  svc: { word: 'सेवाएँ', sub: 'घोड़े की हर ज़रूरत, एक ही अश्व चिकित्सक से', view: 'देखें', when: 'कब बुलाएँ', how: 'इलाज कैसे होता है', from: 'प्रैक्टिस से', watch: 'वीडियो देखें', other: 'दूसरी सेवाएँ', h: 'सेवाएँ', lead: 'सर्जरी, घाव, आंखें, दांत और भर्ती। शुरू से अंत तक एक ही डॉक्टर।' },
  hosp: { h: ['घोड़ों के लिए', 'बना अस्पताल'], name: 'जेठलज अश्व अस्पताल', f: ['इनडोर अस्तबल', 'आराम के लिए खुला मैदान', '24 घंटे खुला'], night: 'रात में अस्तबल', ground: 'खुला मैदान', watch: 'टूर देखें' },
  cases: 'असली केस',
  clips: { 'gll9kTzu6OU': 'घोड़े के दांत', 'Psgb-TYvz4o': 'दांतों की रास्पिंग', 'jl3l8CCW-u4': 'घोड़े की आंख', 'uGxoqTE5r_A': 'आंख का कीड़ा', 'RKrl28PBF_I': 'आंख के कीड़े की जांच', 'Odkuygr7EYg': 'प्राउड फ्लेश', 'CIZp_E8epME': 'दुर्घटना की चोट' },
  rev: { h: ['घोड़ों के मालिक', 'क्या कहते हैं'], g: 'Google रिव्यू', of: 'जेठलज अस्पताल के 49 रिव्यू', clinic: 'ओल्ड सिटी क्लिनिक के 52 रिव्यू', all: 'Google पर सभी पढ़ें' },
  visit: { h: ['अस्पताल और', 'क्लिनिक का पता'], hosp: 'अश्व अस्पताल', hospAddr: 'जेठलज, गुजरात 382722', h24: '24 घंटे खुला', clinic: 'ओल्ड सिटी क्लिनिक', clinicAddr: '1365 मदीना चौक, जमालपुर, अहमदाबाद', hours: 'सुबह 9 – रात 9' },
  about: { h: 'परिचय', lead: '2008 से सिर्फ़ घोड़े। सर्जरी में प्रशिक्षित, अहमदाबाद में प्रैक्टिस।', journey: ['प्रशिक्षण और', 'सफ़र'], ivsa: 'IVSA इक्वाइन कम्युनिटी में आमंत्रित वक्ता', quote: '"You inspired young veterinary students to expand their horizons."', cite: 'Anna Ciećkiewicz, IVSA अध्यक्ष 2021–22', date: '19 दिसंबर 2021', places: ['दो जगहें,', 'एक डॉक्टर'], meet: 'डॉक्टर से मिलें' },
  tl: [['आणंद', 'पशु चिकित्सा डिग्री', 'वेटरनरी साइंस की डिग्री'], ['आणंद', 'M.V.Sc सर्जरी', 'वेटरनरी सर्जरी में मास्टर्स'], ['केरल', 'PGCVH', 'पोस्ट-ग्रेजुएट सर्टिफिकेट'], ['2008 से', 'अश्व प्रैक्टिस', 'पहले दिन से सिर्फ़ घोड़े'], ['प्रशिक्षित', 'अश्व एक्यूपंक्चर', 'इलाज और रिकवरी के साथ'], ['जेठलज, अहमदाबाद', 'अपना अश्व अस्पताल', 'इनडोर अस्तबल और खुला मैदान']],
  gal: { h: 'गैलरी', lead: 'अस्पताल, क्लिनिक और अस्तबल के पल।', empty: 'तस्वीरें जल्द यहां दिखेंगी।' },
  car: { h: 'करियर', lead: 'हर दिन घोड़ों के साथ काम।', open: 'खुली भर्तियाँ', none: 'अभी कोई भर्ती नहीं है। आप अपनी जानकारी भेज सकते हैं, हम उसे सुरक्षित रखेंगे।', apply: 'आवेदन करें', general: 'अपनी जानकारी भेजें', role: 'पद', name: 'पूरा नाम', phone: 'फ़ोन', email: 'ईमेल', msg: 'अपने बारे में', resume: 'CV (PDF, वैकल्पिक)', send: 'आवेदन भेजें', sent: 'आवेदन भेज दिया गया। धन्यवाद।', any: 'कोई भी पद' },
  con: { h: 'संपर्क', lead: 'सर्जरी, घाव या भर्ती के लिए कॉल करें।', call: 'कॉल', book: 'ऑनलाइन बुक करें', bookSub: 'अपनी सुविधा का समय चुनें', copy: 'नंबर कॉपी करें', write: 'संदेश भेजें', name: 'आपका नाम', phone: 'फ़ोन', msg: 'हम कैसे मदद करें?', send: 'संदेश भेजें', sent: 'संदेश भेज दिया गया। हम आपको कॉल करेंगे।' },
  foot: { h: ['आपका घोड़ा,', '', 'भरोसेमंद', 'हाथों में।'], p: 'सर्जरी, घाव या भर्ती के लिए कॉल करें। अस्पताल 24 घंटे खुला है।', book: 'अपॉइंटमेंट बुक करें', ring: 'कॉल करें • 24 घंटे खुला • कॉल करें • 24 घंटे खुला •', marquee: ['अश्व सर्जरी', 'घाव की देखभाल', 'आंखों की देखभाल', 'दांतों की देखभाल', 'एक्यूपंक्चर', 'अस्पताल में भर्ती'] },
  copied: 'नंबर कॉपी हो गया',
  err: 'कुछ गड़बड़ हुई। कृपया कॉल करें।',
};

const gu = {
  name: 'ડૉ. જાવેદ ખત્રી',
  role: 'અશ્વ પશુ ચિકિત્સક અને સર્જન',
  nav: { about: 'પરિચય', services: 'સેવાઓ', career: 'કારકિર્દી', gallery: 'ગેલેરી', contact: 'સંપર્ક', call: 'કૉલ કરો', all: 'બધી સેવાઓ', menu: 'મેનુ', close: 'બંધ કરો' },
  hero: { h1: ['જ્યાં ઘોડા', 'વધુ સારી રીતે', 'સાજા થાય છે'], sub: 'અમદાવાદ નજીક અશ્વ સર્જરી, ઘાની સંભાળ અને હોસ્પિટલમાં દાખલ.', years: 'વર્ષ', hosp: 'હોસ્પિટલ રેટિંગ', clinic: 'ક્લિનિક રેટિંગ', book: 'મુલાકાત બુક કરો', bookS: 'મુલાકાત બુક કરો', tour: 'હોસ્પિટલ જુઓ', clinicHours: 'ક્લિનિક: સવારે 9 – રાત્રે 9' },
  care: { h: ['દરેક ઘોડાની સંભાળ,', 'ખરીથી આંખ સુધી'], dental: 'દાંતની સંભાળ', eye: 'આંખની સંભાળ', check: 'આરોગ્ય તપાસ', routine: 'નિયમિત', sensitive: 'નાજુક', stable: 'તબેલા પર' },
  gentle: { h: ['કોમળ હાથ,', 'સધી સંભાળ'], sub: 'શાંત પકડ અને સધી ટેકનિક, જેથી ઘોડો સાજો થઈને પણ પોતાના જેવો જ દેખાય.', p: [['શાંત પકડ', 'ન જોર, ન ઉતાવળ. શાંત ઘોડો, સુરક્ષિત સારવાર.'], ['બારીક ટાંકા', 'જ્યાં જરૂર હોય, નાના અને વ્યવસ્થિત ટાંકા.'], ['સ્વચ્છ રૂઝ', 'પાટો અને ફોલો-અપ જે રૂઝાતા ઘા અને વાળનું ધ્યાન રાખે.']] },
  svc: { word: 'સેવાઓ', sub: 'ઘોડાની દરેક જરૂરિયાત, એક જ અશ્વ ચિકિત્સક પાસે', view: 'જુઓ', when: 'ક્યારે બોલાવવા', how: 'સારવાર કેવી રીતે થાય છે', from: 'પ્રેક્ટિસમાંથી', watch: 'વીડિયો જુઓ', other: 'બીજી સેવાઓ', h: 'સેવાઓ', lead: 'સર્જરી, ઘા, આંખ, દાંત અને દાખલ. શરૂઆતથી અંત સુધી એક જ ડૉક્ટર.' },
  hosp: { h: ['ઘોડાઓ માટે', 'બનેલી હોસ્પિટલ'], name: 'જેઠલજ અશ્વ હોસ્પિટલ', f: ['ઇન્ડોર તબેલા', 'આરામ માટે ખુલ્લું મેદાન', '24 કલાક ખુલ્લું'], night: 'રાત્રે તબેલા', ground: 'ખુલ્લું મેદાન', watch: 'ટૂર જુઓ' },
  cases: 'સાચા કેસ',
  clips: { 'gll9kTzu6OU': 'ઘોડાના દાંત', 'Psgb-TYvz4o': 'દાંતનું રાસ્પિંગ', 'jl3l8CCW-u4': 'ઘોડાની આંખ', 'uGxoqTE5r_A': 'આંખનો કીડો', 'RKrl28PBF_I': 'આંખના કીડાની તપાસ', 'Odkuygr7EYg': 'પ્રાઉડ ફ્લેશ', 'CIZp_E8epME': 'અકસ્માતની ઈજા' },
  rev: { h: ['ઘોડાના માલિકો', 'શું કહે છે'], g: 'Google રિવ્યૂ', of: 'જેઠલજ હોસ્પિટલના 49 રિવ્યૂ', clinic: 'ઓલ્ડ સિટી ક્લિનિકના 52 રિવ્યૂ', all: 'Google પર બધા વાંચો' },
  visit: { h: ['હોસ્પિટલ અને', 'ક્લિનિકનું સરનામું'], hosp: 'અશ્વ હોસ્પિટલ', hospAddr: 'જેઠલજ, ગુજરાત 382722', h24: '24 કલાક ખુલ્લું', clinic: 'ઓલ્ડ સિટી ક્લિનિક', clinicAddr: '1365 મદીના ચોક, જમાલપુર, અમદાવાદ', hours: 'સવારે 9 – રાત્રે 9' },
  about: { h: 'પરિચય', lead: '2008થી ફક્ત ઘોડા. સર્જરીમાં તાલીમબદ્ધ, અમદાવાદમાં પ્રેક્ટિસ.', journey: ['તાલીમ અને', 'સફર'], ivsa: 'IVSA ઇક્વાઇન કમ્યુનિટીમાં આમંત્રિત વક્તા', quote: '"You inspired young veterinary students to expand their horizons."', cite: 'Anna Ciećkiewicz, IVSA પ્રમુખ 2021–22', date: '19 ડિસેમ્બર 2021', places: ['બે જગ્યા,', 'એક ડૉક્ટર'], meet: 'ડૉક્ટરને મળો' },
  tl: [['આણંદ', 'પશુ ચિકિત્સા ડિગ્રી', 'વેટરનરી સાયન્સની ડિગ્રી'], ['આણંદ', 'M.V.Sc સર્જરી', 'વેટરનરી સર્જરીમાં માસ્ટર્સ'], ['કેરળ', 'PGCVH', 'પોસ્ટ-ગ્રેજ્યુએટ સર્ટિફિકેટ'], ['2008થી', 'અશ્વ પ્રેક્ટિસ', 'પહેલા દિવસથી ફક્ત ઘોડા'], ['તાલીમબદ્ધ', 'અશ્વ એક્યુપંક્ચર', 'સારવાર અને રિકવરી સાથે'], ['જેઠલજ, અમદાવાદ', 'પોતાની અશ્વ હોસ્પિટલ', 'ઇન્ડોર તબેલા અને ખુલ્લું મેદાન']],
  gal: { h: 'ગેલેરી', lead: 'હોસ્પિટલ, ક્લિનિક અને તબેલાની પળો.', empty: 'ફોટા ટૂંક સમયમાં અહીં દેખાશે.' },
  car: { h: 'કારકિર્દી', lead: 'દરરોજ ઘોડાઓ સાથે કામ.', open: 'ખુલ્લી જગ્યાઓ', none: 'હાલ કોઈ જગ્યા ખાલી નથી. તમે તમારી વિગતો મોકલી શકો છો, અમે તે સાચવી રાખીશું.', apply: 'અરજી કરો', general: 'તમારી વિગતો મોકલો', role: 'જગ્યા', name: 'પૂરું નામ', phone: 'ફોન', email: 'ઈમેલ', msg: 'તમારા વિશે', resume: 'CV (PDF, વૈકલ્પિક)', send: 'અરજી મોકલો', sent: 'અરજી મોકલાઈ ગઈ. આભાર.', any: 'કોઈ પણ જગ્યા' },
  con: { h: 'સંપર્ક', lead: 'સર્જરી, ઘા કે દાખલ માટે કૉલ કરો.', call: 'કૉલ', book: 'ઓનલાઈન બુક કરો', bookSub: 'તમારી અનુકૂળતાનો સમય પસંદ કરો', copy: 'નંબર કૉપી કરો', write: 'સંદેશ મોકલો', name: 'તમારું નામ', phone: 'ફોન', msg: 'અમે કેવી રીતે મદદ કરીએ?', send: 'સંદેશ મોકલો', sent: 'સંદેશ મોકલાઈ ગયો. અમે તમને કૉલ કરીશું.' },
  foot: { h: ['તમારો ઘોડો,', '', 'ભરોસાપાત્ર', 'હાથોમાં.'], p: 'સર્જરી, ઘા કે દાખલ માટે કૉલ કરો. હોસ્પિટલ 24 કલાક ખુલ્લી છે.', book: 'એપોઇન્ટમેન્ટ બુક કરો', ring: 'કૉલ કરો • 24 કલાક ખુલ્લું • કૉલ કરો • 24 કલાક ખુલ્લું •', marquee: ['અશ્વ સર્જરી', 'ઘાની સંભાળ', 'આંખની સંભાળ', 'દાંતની સંભાળ', 'એક્યુપંક્ચર', 'હોસ્પિટલમાં દાખલ'] },
  copied: 'નંબર કૉપી થયો',
  err: 'કંઈક ખોટું થયું. કૃપા કરીને કૉલ કરો.',
};

export const DICT = { en, hi, gu };
export const t = (lang) => DICT[lang] || en;

// Small image for menus and cards; falls back to the full image.
export const thumbOf = (x) => x?.thumb || x?.img || x?.url || '';
