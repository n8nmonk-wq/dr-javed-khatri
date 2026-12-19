// Default content. Used to fill the database the first time it connects,
// and shown as-is whenever no database is configured.

const s = (en, hi, gu) => ({ en, hi, gu });
const list = (en, hi, gu) => ({ en, hi, gu });

export const SEED_SERVICES = [
  {
    slug: 'equine-surgery', sort: 1, visible: true,
    img: '/img/stock/surgery.webp', thumb: '/img/stock/t/surgery.webp', video: 'yZLJKN4ofIs',
    photos: ['/img/injury.jpg', '/img/proud-flesh-leg.jpg'],
    title: s('Equine surgery', 'अश्व सर्जरी', 'અશ્વ સર્જરી'),
    tag: s('M.V.Sc Surgery', 'M.V.Sc सर्जरी', 'M.V.Sc સર્જરી'),
    line: s('Planned with care, done with a steady hand.', 'सोच-समझकर योजना, स्थिर हाथों से काम।', 'સમજીને આયોજન, સ્થિર હાથે કામ.'),
    signs: list(
      ['Deep or gaping wounds', 'Lumps and growths', 'Injuries that won’t close', 'Swellings that keep returning'],
      ['गहरे या खुले घाव', 'गांठें और उभार', 'न भरने वाली चोटें', 'बार-बार लौटती सूजन'],
      ['ઊંડા કે ખુલ્લા ઘા', 'ગાંઠ અને ઉપસાટ', 'ન રૂઝાતી ઈજા', 'વારંવાર આવતો સોજો']),
    steps: [
      { t: s('Assess', 'जांच', 'તપાસ'), d: s('Exam and a clear plan before anything starts.', 'शुरू करने से पहले जांच और साफ़ योजना।', 'શરૂ કરતા પહેલાં તપાસ અને સ્પષ્ટ આયોજન.') },
      { t: s('Operate', 'ऑपरेशन', 'ઓપરેશન'), d: s('Calm restraint, a clean field and a neat closure.', 'शांत पकड़, साफ़ जगह और सलीकेदार टांके।', 'શાંત પકડ, સ્વચ્છ જગ્યા અને વ્યવસ્થિત ટાંકા.') },
      { t: s('Recover', 'रिकवरी', 'રિકવરી'), d: s('Stabled at the hospital with daily checks.', 'अस्पताल में रहकर रोज़ाना देखभाल।', 'હોસ્પિટલમાં રહીને રોજની સંભાળ.') },
    ],
  },
  {
    slug: 'wound-care', sort: 2, visible: true,
    img: '/img/stock/wound.webp', thumb: '/img/stock/t/wound.webp', video: 'd2ff83wpnp4',
    photos: ['/img/proud-flesh-leg.jpg', '/img/injury.jpg'],
    title: s('Wound care', 'घाव की देखभाल', 'ઘાની સંભાળ'),
    tag: s('Wounds & proud flesh', 'घाव और प्राउड फ्लेश', 'ઘા અને પ્રાઉડ ફ્લેશ'),
    line: s('Clean, close, protect. Until the coat grows back.', 'साफ़ करना, भरना, बचाना। जब तक बाल फिर न उग आएँ।', 'સાફ કરવું, રૂઝવવું, બચાવવું. વાળ પાછા ઊગે ત્યાં સુધી.'),
    signs: list(
      ['Cuts and lacerations', 'Proud flesh', 'Abscesses and pus', 'Wire and kick injuries'],
      ['कट और चीरे', 'प्राउड फ्लेश', 'फोड़ा और मवाद', 'तार या लात की चोट'],
      ['કાપા અને ચીરા', 'પ્રાઉડ ફ્લેશ', 'ફોડલો અને પરુ', 'તાર કે લાતની ઈજા']),
    steps: [
      { t: s('Clean', 'सफ़ाई', 'સફાઈ'), d: s('Flushed and cleaned gently, without rushing.', 'धीरे और ध्यान से धोकर साफ़।', 'ધીમેથી અને ધ્યાનથી ધોઈને સાફ.') },
      { t: s('Treat', 'इलाज', 'સારવાર'), d: s('Closed or trimmed, depending on the wound.', 'घाव के अनुसार टांके या ट्रिमिंग।', 'ઘા મુજબ ટાંકા કે ટ્રિમિંગ.') },
      { t: s('Dress', 'पट्टी', 'પાટો'), d: s('Dressings changed on a schedule until healed.', 'ठीक होने तक तय समय पर पट्टी बदलना।', 'રૂઝ આવે ત્યાં સુધી સમયસર પાટો બદલવો.') },
    ],
  },
  {
    slug: 'eye-care', sort: 3, visible: true,
    img: '/img/stock/eye.webp', thumb: '/img/stock/t/eye.webp', video: 'uGxoqTE5r_A',
    photos: ['/img/eye-worm.jpg', '/img/eye.jpg'],
    title: s('Eye care', 'आंखों की देखभाल', 'આંખની સંભાળ'),
    tag: s('Sensitive work', 'नाज़ुक काम', 'નાજુક કામ'),
    line: s('The most delicate organ gets the softest hands.', 'सबसे नाज़ुक अंग, सबसे हल्के हाथ।', 'સૌથી નાજુક અંગ, સૌથી હળવા હાથ.'),
    signs: list(
      ['Watery or cloudy eye', 'Eye worm', 'Swollen eyelids', 'Injury to the eye'],
      ['पानी आना या धुंधली आंख', 'आंख का कीड़ा', 'पलकों में सूजन', 'आंख में चोट'],
      ['પાણી આવવું કે ધૂંધળી આંખ', 'આંખનો કીડો', 'પોપચાંમાં સોજો', 'આંખમાં ઈજા']),
    steps: [
      { t: s('Look', 'जांच', 'તપાસ'), d: s('Checked in good light, with the horse settled.', 'घोड़े को शांत करके अच्छी रोशनी में जांच।', 'ઘોડાને શાંત કરીને સારા પ્રકાશમાં તપાસ.') },
      { t: s('Treat', 'इलाज', 'સારવાર'), d: s('Worm removal, flushing or medication.', 'कीड़ा निकालना, धोना या दवा।', 'કીડો કાઢવો, ધોવું કે દવા.') },
      { t: s('Follow up', 'फॉलो-अप', 'ફોલો-અપ'), d: s('Re-checks until the eye is clear.', 'आंख साफ़ होने तक दोबारा जांच।', 'આંખ સાફ થાય ત્યાં સુધી ફરી તપાસ.') },
    ],
  },
  {
    slug: 'dental-care', sort: 4, visible: true,
    img: '/img/stock/dental.webp', thumb: '/img/stock/t/dental.webp', video: 'Psgb-TYvz4o',
    photos: ['/img/rasping.jpg', '/img/dental.jpg'],
    title: s('Dental care', 'दांतों की देखभाल', 'દાંતની સંભાળ'),
    tag: s('Routine', 'नियमित', 'નિયમિત'),
    line: s('A horse’s teeth grow all its life. Sharp edges shouldn’t stay.', 'घोड़े के दांत उम्र भर बढ़ते हैं। नुकीले किनारे नहीं रहने चाहिए।', 'ઘોડાના દાંત આખી જિંદગી વધે છે. અણીદાર ધાર ન રહેવી જોઈએ.'),
    signs: list(
      ['Dropping feed', 'Losing weight', 'Head tossing', 'Bad breath'],
      ['चारा गिराना', 'वज़न घटना', 'सिर झटकना', 'मुंह से बदबू'],
      ['ચારો પાડી દેવો', 'વજન ઘટવું', 'માથું ઝટકવું', 'મોંમાંથી દુર્ગંધ']),
    steps: [
      { t: s('Check', 'जांच', 'તપાસ'), d: s('Mouth opened safely and every tooth felt.', 'सुरक्षित तरीके से मुंह खोलकर हर दांत की जांच।', 'સુરક્ષિત રીતે મોં ખોલીને દરેક દાંતની તપાસ.') },
      { t: s('Rasp', 'रास्पिंग', 'રાસ્પિંગ'), d: s('Sharp points filed smooth.', 'नुकीले किनारे घिसकर चिकने।', 'અણીદાર ધાર ઘસીને સુંવાળી.') },
      { t: s('Keep up', 'नियमित जांच', 'નિયમિત તપાસ'), d: s('Regular checks, so problems are caught early.', 'समय-समय पर जांच, ताकि दिक्कत पहले पकड़ में आए।', 'સમયાંતરે તપાસ, જેથી તકલીફ વહેલી પકડાય.') },
    ],
  },
  {
    slug: 'acupuncture', sort: 5, visible: true,
    img: '/img/stock/acu.webp', thumb: '/img/stock/t/acu.webp', video: '',
    photos: ['/img/stable-exam.jpg', '/img/paddock-clean.jpg'],
    title: s('Equine acupuncture', 'अश्व एक्यूपंक्चर', 'અશ્વ એક્યુપંક્ચર'),
    tag: s('Trained', 'प्रशिक्षित', 'તાલીમબદ્ધ'),
    line: s('Fine needles, a quiet stable, a horse at ease.', 'बारीक सुइयाँ, शांत अस्तबल, सुकून में घोड़ा।', 'બારીક સોય, શાંત તબેલો, આરામમાં ઘોડો.'),
    signs: list(
      ['Stiffness', 'Back discomfort', 'Slow recovery', 'Support alongside treatment'],
      ['अकड़न', 'पीठ में तकलीफ़', 'धीमी रिकवरी', 'इलाज के साथ सहारा'],
      ['અકડાઈ', 'પીઠમાં તકલીફ', 'ધીમી રિકવરી', 'સારવાર સાથે ટેકો']),
    steps: [
      { t: s('Assess', 'आकलन', 'મૂલ્યાંકન'), d: s('Posture, movement and sore spots checked.', 'चाल, मुद्रा और दर्द वाली जगहों की जांच।', 'ચાલ, મુદ્રા અને દુખાવાની જગ્યાની તપાસ.') },
      { t: s('Needle', 'सुइयाँ', 'સોય'), d: s('Fine needles placed while the horse rests.', 'घोड़ा आराम में रहते बारीक सुइयाँ।', 'ઘોડો આરામમાં હોય ત્યારે બારીક સોય.') },
      { t: s('Review', 'समीक्षा', 'સમીક્ષા'), d: s('Response noted and next sessions planned.', 'असर देखकर आगे के सेशन तय।', 'અસર જોઈને આગળના સેશન નક્કી.') },
    ],
  },
  {
    slug: 'hospital-stay', sort: 6, visible: true,
    img: '/img/stock/stay.webp', thumb: '/img/stock/t/stay.webp', video: 'syV1fiW_9Lg',
    photos: ['/img/stables-night-clean.jpg', '/img/paddock-clean.jpg'],
    title: s('Hospital stay', 'अस्पताल में भर्ती', 'હોસ્પિટલમાં દાખલ'),
    tag: s('Open 24 hours', '24 घंटे खुला', '24 કલાક ખુલ્લું'),
    line: s('Indoor stables, open ground and eyes on every horse.', 'इनडोर अस्तबल, खुला मैदान और हर घोड़े पर नज़र।', 'ઇન્ડોર તબેલા, ખુલ્લું મેદાન અને દરેક ઘોડા પર નજર.'),
    signs: list(
      ['After surgery', 'Long wound care', 'Needs a close watch', 'Rest away from work'],
      ['सर्जरी के बाद', 'लंबी घाव देखभाल', 'करीबी निगरानी', 'काम से आराम'],
      ['સર્જરી પછી', 'લાંબી ઘા સંભાળ', 'નજીકથી દેખરેખ', 'કામથી આરામ']),
    steps: [
      { t: s('Admit', 'भर्ती', 'દાખલ'), d: s('Settled into an indoor stable.', 'इनडोर अस्तबल में आराम से जगह।', 'ઇન્ડોર તબેલામાં આરામથી જગ્યા.') },
      { t: s('Care', 'देखभाल', 'સંભાળ'), d: s('Treatment and checks through the day.', 'दिन भर इलाज और जांच।', 'આખો દિવસ સારવાર અને તપાસ.') },
      { t: s('Home', 'घर वापसी', 'ઘર વાપસી'), d: s('Sent home with a clear aftercare plan.', 'साफ़ आफ्टरकेयर प्लान के साथ घर।', 'સ્પષ્ટ આફ્ટરકેર પ્લાન સાથે ઘરે.') },
    ],
  },
  {
    slug: 'check-ups', sort: 7, visible: true,
    img: '/img/stock/checkup.webp', thumb: '/img/stock/t/checkup.webp', video: 'RKrl28PBF_I',
    photos: ['/img/stable-exam.jpg'],
    title: s('Check-ups', 'स्वास्थ्य जांच', 'આરોગ્ય તપાસ'),
    tag: s('At the stable', 'अस्तबल पर', 'તબેલા પર'),
    line: s('Small changes, caught early.', 'छोटे बदलाव, समय रहते पकड़ में।', 'નાના ફેરફાર, સમયસર પકડાય.'),
    signs: list(
      ['Off feed', 'Change in mood', 'Mild lameness', 'Routine health check'],
      ['खाना छोड़ना', 'स्वभाव में बदलाव', 'हल्का लंगड़ाना', 'नियमित जांच'],
      ['ખાવાનું છોડવું', 'સ્વભાવમાં ફેરફાર', 'હળવું લંગડાવું', 'નિયમિત તપાસ']),
    steps: [
      { t: s('Visit', 'विज़िट', 'મુલાકાત'), d: s('Seen at the clinic or at the stable.', 'क्लिनिक या अस्तबल पर।', 'ક્લિનિક કે તબેલા પર.') },
      { t: s('Examine', 'जांच', 'તપાસ'), d: s('Head to hoof, unhurried.', 'सिर से खुर तक, बिना जल्दबाज़ी।', 'માથાથી ખરી સુધી, ઉતાવળ વગર.') },
      { t: s('Advise', 'सलाह', 'સલાહ'), d: s('Plain advice, no unnecessary medicine.', 'सीधी सलाह, बेवजह दवा नहीं।', 'સીધી સલાહ, બિનજરૂરી દવા નહીં.') },
    ],
  },
];

export const SEED_GALLERY = [
  ['/img/stables-night-clean.jpg', s('Stables at night', 'रात में अस्तबल', 'રાત્રે તબેલા')],
  ['/img/proud-flesh-leg.jpg', s('Wound care', 'घाव की देखभाल', 'ઘાની સંભાળ')],
  ['/img/rasping.jpg', s('Dental rasping', 'दांतों की रास्पिंग', 'દાંતનું રાસ્પિંગ')],
  ['/img/eye-worm.jpg', s('Eye worm', 'आंख का कीड़ा', 'આંખનો કીડો')],
  ['/img/paddock-clean.jpg', s('Open ground', 'खुला मैदान', 'ખુલ્લું મેદાન')],
  ['/img/stable-exam.jpg', s('Stable check-up', 'अस्तबल पर जांच', 'તબેલા પર તપાસ')],
  ['/img/dental.jpg', s('Dental check', 'दांतों की जांच', 'દાંતની તપાસ')],
  ['/img/injury.jpg', s('Injury care', 'चोट का इलाज', 'ઈજાની સારવાર')],
  ['/img/eye.jpg', s('Eye check', 'आंख की जांच', 'આંખની તપાસ')],
].map(([url, caption], i) => ({ id: `seed-${i}`, url, caption, sort: i }));
