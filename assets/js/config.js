/* ==========================================================================
   શુભ વિવાહ — ગુજરાતી ડિજિટલ કંકોત્રી (Config)
   જેમિશ & દિયા — ૨૬ જાન્યુઆરી ૨૦૨૭
   ફોટા અને સંગીત અહીંથી સરળતાથી બદલી શકાય છે.
   ========================================================================== */

window.KANKOTRI_CONFIG = {
  // ---- Numerals & Target Muhurat ----
  useGujaratiNumerals: true,
  // હસ્ત મેળાપ: તા. ૨૬-૦૧-૨૦૨૭, મંગળવાર, સવારે ૧૧:૩૦ (IST)
  weddingIso: "2027-01-26T11:30:00+05:30",

  // ---- Cover & Blessings ----
  coverTitle: "શુભ વિવાહ",
  coverSubtitle: "માંગલિક લગ્ન આમંત્રણ",
  tapPrompt: "નિમંત્રણ ખોલવા માટે ટૅપ કરો",
  blessings: [
    "॥ શ્રી ચામુંડા માતાય નમઃ ॥",
    "॥ શ્રી ગણેશાય નમઃ ॥",
    "॥ શ્રી સ્વામિનારાયણ નમઃ ॥",
  ],
  primaryBlessing: "॥ શ્રી ગણેશાય નમઃ ॥",
  kuldeviLine: "પરમ કૃપાળુ કુળદેવી શ્રી ચામુંડા માતાજીની અસીમ કૃપાથી",

  // ---- Couple & Parents (ફોટામાંથી લીધેલી વિગતો) ----
  groom: {
    prefix: "ચિ.",
    name: "જેમિશ",
    fullName: "ચિ. જેમિશ",
    relation: "ના સુપુત્ર",
    parents: "અ.સૌ. હર્ષાબેન તથા શ્રી યોગેશ મથુરભાઈ ગોહિલ",
    city: "કતારગામ, સુરત",
  },
  bride: {
    prefix: "ચિ.",
    name: "દિયા",
    fullName: "ચિ. દિયા",
    relation: "ની સુપુત્રી",
    parents: "(શ્રી મહેશભાઈ ઘનશ્યામભાઈ ચાવડા તથા અ.સૌ. નિશાબેન ચાવડાની સુપુત્રી)",
    city: "હાલ સુરત નિવાસી",
  },
  coupleShort: "જેમિશ અને દિયા",
  invitationHeading: "॥ માંગલ્યમ પરિણય ॥",
  salutation: "સુજ્ઞ મહાશય શ્રી,",
  weddingTithi: "સંવત ૨૦૮૩ના પોષ વદ પાંચમને મંગળવાર",
  weddingDateDisplay: "તા. ૨૬-૦૧-૨૦૨૭, મંગળવાર",
  weddingTimeDisplay: "સવારે ૧૧:૩૦ કલાકે",
  scratchDate: "૨૬ જાન્યુઆરી",
  scratchYear: "૨૦૨૭",
  scratchDayTime: "મંગળવાર · હસ્ત મેળાપ સવારે ૧૧:૩૦ કલાકે",
  invitationMessage:
    "શુભ લગ્નના મધુર ક્ષણોને વધાવવા તથા તેમની જીવનયાત્રા સુખમય અને સમૃદ્ધ રહે તેવી શુભેચ્છા અને આશિષ પાઠવવા તેમજ હૃદય મેળાપના આ મંગલ ફેરાને પુષ્પ પાંખડીએ વધારવા આપને લગ્નોત્સવનું સ્નેહભર્યું આમંત્રણ છે.",

  // ---- માંગલિક પ્રસંગો (કંકોત્રી મુજબ બધા પ્રસંગો + ડ્રેસ કોડ) ----
  events: [
    {
      id: "geet-gunjan",
      name: "ગીત ગુંજન",
      date: "તા. ૨૪-૦૧-૨૦૨૭",
      day: "રવિવાર",
      time: "રાત્રે ૯:૦૦ કલાકે",
      venue: "નિવાસ સ્થાને (૧૬, ભરતનાથ સોસાયટી, કતારગામ)",
      dressCode: null,
      icon: "music",
    },
    {
      id: "mandap-muhurat",
      name: "મંડપ મુહુર્ત",
      date: "તા. ૨૫-૦૧-૨૦૨૭",
      day: "સોમવાર",
      time: "સવારે ૮:૦૦ કલાકે",
      venue: "ગ્રીન વિલા ફાર્મ, કતારગામ",
      dressCode: {
        label: "ડ્રેસ કોડ: પટોળા",
        swatch: "linear-gradient(135deg, #9b1c31 0%, #d4a644 45%, #1d6f5f 100%)",
        bg: "#fdf2f0",
        border: "#d99b8d",
        text: "#7a1224",
      },
      icon: "mandap",
    },
    {
      id: "pithi-rasam",
      name: "પીઠી રસમ",
      date: "તા. ૨૫-૦૧-૨૦૨૭",
      day: "સોમવાર",
      time: "સવારે ૧૦:૦૦ કલાકે",
      venue: "ગ્રીન વિલા ફાર્મ, કતારગામ",
      dressCode: {
        label: "ડ્રેસ કોડ: પિસ્તા",
        swatch: "#93c572",
        bg: "#f1f8ec",
        border: "#a5cf89",
        text: "#355e24",
      },
      icon: "pithi",
    },
    {
      id: "bhojan-samarambh",
      name: "ભોજન સમારંભ",
      date: "તા. ૨૫-૦૧-૨૦૨૭",
      day: "સોમવાર",
      time: "સાંજે ૬:૦૦ કલાકે",
      venue: "ગ્રીન વિલા ફાર્મ, S.R.K. સ્પોર્ટ્સ કલબની બાજુમાં, રામકથા રોડ, આંબાતલાવડી, કતારગામ",
      dressCode: null,
      icon: "dining",
    },
    {
      id: "sangeet-sandhya",
      name: "સંગીત સંધ્યા",
      date: "તા. ૨૫-૦૧-૨૦૨૭",
      day: "સોમવાર",
      time: "સાંજે ૭:૦૦ કલાકે",
      venue: "ગ્રીન વિલા ફાર્મ, કતારગામ",
      dressCode: null,
      icon: "dance",
    },
    {
      id: "jaan-prasthan",
      name: "જાન પ્રસ્થાન",
      date: "તા. ૨૬-૦૧-૨૦૨૭",
      day: "મંગળવાર",
      time: "સવારે ૮:૦૦ કલાકે",
      venue: "શક્તિ વિજય ગેટ પાસે",
      dressCode: null,
      icon: "jaan",
    },
    {
      id: "hast-melap",
      name: "હસ્ત મેળાપ",
      date: "તા. ૨૬-૦૧-૨૦૨૭",
      day: "મંગળવાર",
      time: "સવારે ૧૧:૩૦ કલાકે",
      venue: "જુની શક્તિ વિજયની વાડી, એલ. એચ. રોડ, સુરત",
      dressCode: null,
      highlight: true,
      icon: "rings",
    },
  ],

  // ---- સ્થળો (ફોટા મુજબ) ----
  venues: {
    wedding: {
      badge: "લગ્ન સ્થળ",
      host: "શ્રી મહેશભાઈ ઘનશ્યામભાઈ ચાવડા",
      name: "જુની શક્તિ વિજયની વાડી",
      address: "એલ. એચ. રોડ, સુરત.",
      mapQuery: "Shakti Vijay Wadi LH Road Surat Gujarat",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Shakti+Vijay+Wadi+LH+Road+Surat+Gujarat",
      embedUrl: "https://maps.google.com/maps?q=Shakti%20Vijay%20Wadi%20LH%20Road%20Surat&t=&z=14&ie=UTF8&iwloc=&output=embed",
      photo: "", // આગામી ચેટમાં ફોટો મળ્યા બાદ અહીં સેટ કરીશું
    },
    events: {
      badge: "પ્રસંગ અને ભોજન સ્થળ",
      host: "ગ્રીન વિલા ફાર્મ",
      name: "ગ્રીન વિલા ફાર્મ",
      address: "S.R.K. સ્પોર્ટ્સ કલબની બાજુમાં, રામકથા રોડ, આંબાતલાવડી, કતારગામ, સુરત.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Green+Villa+Farm+Ramkatha+Road+Katargam+Surat",
    },
    residence: {
      badge: "શુભ સ્થળ (નિવાસ)",
      host: "યોગેશભાઈ મથુરભાઈ ગોહિલ",
      name: "૧૬, ભરતનાથ સોસાયટી",
      address: "ડેરી ફળિયું, લક્ષ્મીકાંત આશ્રમ રોડ, કતારગામ, સુરત-૪.",
      mapUrl: "https://www.google.com/maps/search/?api=1&query=Laxmikant+Ashram+Road+Katargam+Surat",
    },
  },

  // ---- દિવ્ય આશિષ (પરિવારજનો) ----
  divyaAshish: {
    elders: [
      ["સ્વ. મનજીભાઈ સવજીભાઈ ગોહિલ", "ગં.સ્વ. સવિતાબેન મનજીભાઈ ગોહિલ"],
      ["સ્વ. મથુરભાઈ સવજીભાઈ ગોહિલ", "સ્વ. દેવકુવરબેન મથુરભાઈ ગોહિલ"],
      ["સ્વ. વિઠ્ઠલભાઈ ભવાનભાઈ ગોહિલ", "ગં.સ્વ. હસુમતીબેન વિઠ્ઠલભાઈ ગોહિલ"],
    ],
    couples: [
      ["હર્ષદભાઈ મનજીભાઈ ગોહિલ", "કલ્પનાબેન હર્ષદભાઈ ગોહિલ"],
      ["બાબુભાઈ મનજીભાઈ ગોહિલ", "રેખાબેન બાબુભાઈ ગોહિલ"],
      ["આશીષભાઈ વિઠ્ઠલભાઈ ગોહિલ", "કુંદનબેન આશીષભાઈ ગોહિલ"],
      ["ભરતભાઈ મનજીભાઈ ગોહિલ", "ચંદ્રીકાબેન ભરતભાઈ ગોહિલ"],
      ["જગદીશભાઈ મનજીભાઈ ગોહિલ", "ગીતાબેન જગદીશભાઈ ગોહિલ"],
      ["રોહિતભાઈ મથુરભાઈ ગોહિલ", "મનીષાબેન રોહિતભાઈ ગોહિલ"],
      ["બ્રિજેશભાઈ મથુરભાઈ ગોહિલ", "અસ્મિતાબેન બ્રિજેશભાઈ ગોહિલ"],
      ["સૌરભભાઈ હર્ષદભાઈ ગોહિલ", "ડોલી સૌરભભાઈ ગોહિલ"],
      ["અમિતભાઈ બાબુભાઈ ગોહિલ", "દિપીકા અમિતભાઈ ગોહિલ"],
    ],
  },

  // ---- ફોટા / વીડિયો / સંગીત ----
  media: {
    heroPhoto: "assets/images/hero-arch.jpg",
    venuePhoto: "assets/images/cameo-golden.jpg",
    bgMusic: "", // જો mp3 હોય તો અહીં મૂકી શકો: assets/audio/wedding-music.mp3
    memories: [
      { src: "assets/images/memory-arch-smile.jpg", caption: "હસતા ચહેરા, મીઠો સંગાથ", position: "center 20%" },
      { src: "assets/images/memory-palms.jpg", caption: "પ્રેમ અને સ્નેહની મધુર પળો", position: "center 18%" },
      { src: "assets/images/memory-terrace.jpg", caption: "એક નવી શરૂઆતની ખુશી", position: "center 22%" },
      { src: "assets/images/memory-garba.jpg", caption: "ઉત્સવ અને રંગોનો સંગમ", position: "center 18%" },
      { src: "assets/images/memory-doorway.jpg", caption: "સાથે ચાલવાનો સુંદર સફર", position: "center center" },
      { src: "assets/images/memory-red-brick.jpg", caption: "સાદગી અને સ્મિતની પળ", position: "center 20%" },
      { src: "assets/images/memory-cafe.jpg", caption: "યાદગાર મુલાકાત", position: "center 22%" },
    ],
  },

  // ---- Footer / Postcard ----
  postmarkCity: "સુરત",
  postmarkDate: "૨૬ · ૦૧ · ૨૭",
  postmarkCountry: "ગુજરાત",
  footerText: "॥ શુભ વિવાહ · જેમિશ અને દિયા · ૨૦૨૭ ॥",
};
