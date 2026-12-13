import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { DOCTORS as FALLBACK_DOCTORS } from "../data/mockData";
import { fetchDoctors, fetchAppointments, createAppointmentApi } from "../services/api";

const TELUGU_NUMBERS = {
  1: "ఒకటి", 2: "రెండు", 3: "మూడు", 4: "నాలుగు", 5: "ఐదు",
  6: "ఆరు", 7: "ఏడు", 8: "ఎనిమిది", 9: "తొమ్మిది", 10: "పది",
  11: "పదకొండు", 12: "పన్నెండు", 14: "పద్నాలుగు", 15: "పదిహేను",
  30: "ముప్పై",
  450: "నాలుగు వందల యాభై",
  500: "ఐదు వందల",
  550: "ఐదు వందల యాభై",
  600: "ఆరు వందల",
  650: "ఆరు వందల యాభై",
  750: "ఏడు వందల యాభై",
  800: "ఎనిమిది వందల",
  850: "ఎనిమిది వందల యాభై",
  950: "తొమ్మిది వందల యాభై"
};

const HINDI_NUMBERS = {
  1: "एक", 2: "दो", 3: "तीन", 4: "चार", 5: "पाँच",
  6: "छह", 7: "सात", 8: "आठ", 9: "नौ", 10: "दस",
  11: "ग्यारह", 12: "बारह", 14: "चौदह", 15: "पंद्रह",
  30: "तीस",
  450: "चार सौ पचास",
  500: "पाँच सौ",
  550: "पाँच सौ पचास",
  600: "छह सौ",
  650: "छह सौ पचास",
  750: "सात सौ पचास",
  800: "आठ सौ",
  850: "आठ सौ पचास",
  950: "नौ सौ पचास"
};

const TE_CONSONANTS = {
  "క": "ka", "ఖ": "kha", "గ": "ga", "ఘ": "gha", "ఙ": "nga",
  "చ": "cha", "ఛ": "chha", "జ": "ja", "ఝ": "jha", "ఞ": "nya",
  "ట": "ta", "ఠ": "tha", "డ": "da", "ఢ": "dha", "ణ": "na",
  "త": "tha", "థ": "thha", "ద": "da", "ధ": "dha", "న": "na",
  "ప": "pa", "ఫ": "pha", "బ": "ba", "భ": "bha", "మ": "ma",
  "య": "ya", "ర": "ra", "ఱ": "ra", "ల": "la", "ళ": "la",
  "వ": "va", "శ": "sha", "ష": "sha", "స": "sa", "హ": "ha"
};

const TE_VOWELS = {
  "అ": "a", "ఆ": "aa", "ఇ": "i", "ఈ": "ee", "ఉ": "u", "ఊ": "oo",
  "ఋ": "ru", "ఎ": "e", "ఏ": "ae", "ఐ": "ai", "ఒ": "o", "ఓ": "oh", "ఔ": "au"
};

const TE_MATRAS = {
  "ా": "aa", "ి": "i", "ీ": "ee", "ు": "u", "ూ": "oo",
  "ృ": "ru", "ె": "e", "ే": "ae", "ై": "ai", "ొ": "o", "ో": "oh", "ౌ": "au",
  "ం": "m", "ః": "aha", "్": ""
};

function teluguToPhonetic(text) {
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (TE_CONSONANTS[ch]) {
      const base = TE_CONSONANTS[ch];
      if (next && TE_MATRAS[next] !== undefined) {
        out += base.slice(0, -1) + TE_MATRAS[next];
        i++;
      } else {
        out += base;
      }
    } else if (TE_VOWELS[ch]) {
      out += TE_VOWELS[ch];
    } else if (TE_MATRAS[ch] !== undefined) {
      out += TE_MATRAS[ch];
    } else {
      out += ch;
    }
  }
  return out;
}

const LOCALIZED_INFO = {
  departments: {
    Cardiology: { te: "గుండె వైద్య విభాగం", hi: "हृदय रोग विभाग" },
    Dermatology: { te: "చర్మ వైద్య విభాగం", hi: "त्वचा रोग विभाग" },
    Orthopedics: { te: "ఎముకలు మరియు కీళ్ల విభాగం", hi: "हड्डी एवं जोड़ विभाग" },
    Pediatrics: { te: "చిన్న పిల్లల వైద్య విభాగం", hi: "बाल रोग विभाग" }
  },
  doctors: {
    1: { te: "డాక్టర్ అనన్య శర్మ", hi: "डॉक्टर अनन्या शर्मा", bioTe: "సీనియర్ గుండె వ్యాధి నిపుణులు", bioHi: "वरिष्ठ हृदय रोग विशेषज्ञ" },
    2: { te: "డాక్టర్ రోహన్ వర్మ", hi: "डॉक्टर रोहन वर्मा", bioTe: "కీళ్ల నొప్పులు మరియు ఎముకల నిపుణులు", bioHi: "जोड़ों के दर्द और हड्डी विशेषज्ञ" },
    3: { te: "డాక్టర్ మీరా నాయర్", hi: "डॉक्टर मीरा नायर", bioTe: "చర్మ వ్యాధులు మరియు అలర్జీ నిపుణులు", bioHi: "त्वचा और एलर्जी विशेषज्ञ" },
    4: { te: "డాక్టర్ కార్తీక్ రెడ్డి", hi: "डॉक्टर कार्तिक रेड्डी", bioTe: "చిన్న పిల్లల వైద్య నిపుణులు", bioHi: "बच्चों के रोग विशेषज्ञ" },
    5: { te: "డాక్టర్ విక్రమ్ మల్హోత్రా", hi: "डॉक्टर विक्रम मल्होत्रा", bioTe: "గుండె సంబంధిత వ్యాధుల నిపుణులు", bioHi: "हृदय स्वास्थ्य विशेषज्ञ" },
    6: { te: "డాక్టర్ ప్రియా దేశ్‌ముఖ్", hi: "डॉक्टर प्रिया देशमुख", bioTe: "చర్మం మరియు జుట్టు సంరక్షణ నిపుణులు", bioHi: "त्वचा और बाल उपचार विशेषज्ञ" },
    7: { te: "డాక్టర్ అర్జున్ మీనన్", hi: "डॉक्टर अर्जुन मेनन", bioTe: "వెన్నెముక మరియు కీళ్ల మార్పిడి నిపుణులు", bioHi: "रीढ़ और जोड़ विशेषज्ञ" },
    8: { te: "డాక్టర్ స్నేహ కులకర్ణి", hi: "डॉक्टर स्नेहा कुलकर्णी", bioTe: "నవజాత శిశువుల మరియు పిల్లల నిపుణులు", bioHi: "नवजात और बाल रोग विशेषज्ञ" },
    9: { te: "డాక్టర్ సిద్ధార్థ్ రావు", hi: "डॉक्टर सिद्धार्थ राव", bioTe: "బీపీ మరియు గుండె లయ నిపుణులు", bioHi: "ब्लड प्रेशर और हृदय विशेषज्ञ" },
    10: { te: "డాక్టర్ కవితా జోషి", hi: "डॉक्टर कविता जोशी", bioTe: "ఎముకలు మరియు కీళ్ల నొప్పుల నిపుణులు", bioHi: "हड्डी और गठिया रोग विशेषज्ञ" }
  }
};

const LANGUAGES = {
  en: {
    code: "en-IN",
    label: "English",
    title: "MediCare Voice Assistant",
    subtitle: "Speak your health problem to find & book a doctor",
    tapToSpeak: "Tap Mic & Speak Problem",
    listening: "Listening... Speak now",
    placeholder: "Or type problem (e.g., heart pain, skin, child fever)...",
    welcomePrompt:
      "Hello! Tell me your health problem, like heart issue, skin problem, joint pain, or child fever, and I will suggest the right doctors.",
    noMatch:
      "I could not identify the exact problem. Please say heart issue, skin problem, bone or joint pain, or child care.",
    askDoctorAndTime:
      "Please tell me which doctor's name and what time slot you want me to book.",
    slotBookedError:
      "Sorry, that time slot is already booked. Please choose another available time.",
    loginRequired:
      "Please login first as a Patient so I can confirm your appointment.",
    confirmSpoken: (doc, spokenTime) =>
      `Your appointment is confirmed with ${doc.fullName} at ${spokenTime}. Taking you to your dashboard now.`
  },
  te: {
    code: "te-IN",
    label: "తెలుగు",
    title: "మెడికేర్ వాయిస్ సహాయకుడు",
    subtitle: "మీ ఆరోగ్య సమస్యను చెప్పండి, డాక్టర్‌ను బుక్ చేస్తాను",
    tapToSpeak: "మైక్ నొక్కి సమస్య చెప్పండి",
    listening: "వింటున్నాను... ఇప్పుడు మాట్లాడండి",
    placeholder: "లేదా ఇక్కడ టైప్ చేయండి (ఉదా: గుండె నొప్పి, చర్మం)...",
    welcomePrompt:
      "నమస్కారం! మీ ప్రాబ్లమ్ ఏంటో చెప్పండి. గుండె సమస్య, చర్మ సమస్య, కీళ్ల నొప్పులు, లేదా పిల్లల వైద్యం అని చెప్పండి.",
    noMatch:
      "మీ ప్రాబ్లమ్ స్పష్టంగా అర్థం కాలేదు. దయచేసి గుండె సమస్య, చర్మం, ఎముకల నొప్పి లేదా పిల్లల డాక్టర్ అని చెప్పండి.",
    askDoctorAndTime:
      "ఇప్పుడు ఏ డాక్టర్ పేరు మరియు ఏ సమయానికి అపాయింట్‌మెంట్ బుక్ చేయాలో చెప్పండి.",
    slotBookedError:
      "క్షమించండి, ఆ సమయం ఇప్పటికే బుక్ అయింది. దయచేసి వేరే సమయం చెప్పండి.",
    loginRequired:
      "అపాయింట్‌మెంట్ బుక్ చేయడానికి ముందుగా పేషెంట్‌గా లాగిన్ అవ్వండి.",
    confirmSpoken: (doc, spokenTime) => {
      const teName = LOCALIZED_INFO.doctors[doc.id]?.te || doc.fullName;
      return `${teName} గారితో ${spokenTime} కు మీ అపాయింట్‌మెంట్ ఖరారైంది.`;
    }
  },
  hi: {
    code: "hi-IN",
    label: "हिंदी",
    title: "मेडीकेयर वॉयस सहायक",
    subtitle: "अपनी स्वास्थ्य समस्या बोलें, डॉक्टर चुनें और बुक करें",
    tapToSpeak: "माइक दबाएं और समस्या बोलें",
    listening: "सुन रहा हूँ... अब बोलिए",
    placeholder: "या समस्या लिखें (जैसे: दिल की समस्या, त्वचा, बुखार)...",
    welcomePrompt:
      "नमस्ते! अपनी स्वास्थ्य समस्या बताएं। जैसे दिल की समस्या, त्वचा की समस्या, जोड़ों का दर्द, या बच्चों के डॉक्टर। मैं सही डॉक्टर सुझाऊंगा।",
    noMatch:
      "समस्या समझ नहीं आई। कृपया दिल की समस्या, त्वचा, हड्डी या जोड़ों का दर्द, या बच्चों के डॉक्टर बोलें।",
    askDoctorAndTime:
      "कृपया बताएं कि किस डॉक्टर के नाम और किस समय पर अपॉइंटमेंट बुक करना है?",
    slotBookedError:
      "क्षमा करें, यह समय पहले से बुक है। कृपया दूसरा उपलब्ध समय चुनें।",
    loginRequired:
      "अपॉइंटमेंट बुक करने के लिए कृपया पहले लॉगिन करें।",
    confirmSpoken: (doc, spokenTime) => {
      const hiName = LOCALIZED_INFO.doctors[doc.id]?.hi || doc.fullName;
      return `${hiName} के साथ ${spokenTime} आपका अपॉइंटमेंट कन्फर्म हो गया है।`;
    }
  }
};

function format12HourBadge(timeStr) {
  const [hourStr, minStr] = timeStr.split(":");
  const hour24 = parseInt(hourStr, 10);
  const ampm = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${minStr} ${ampm}`;
}

function formatSpokenTime(timeStr, lang) {
  const [hourStr, minStr] = timeStr.split(":");
  const hour24 = parseInt(hourStr, 10);
  const mins = parseInt(minStr, 10);
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;

  if (lang === "te") {
    const period =
      hour24 < 12 ? "ఉదయం" : hour24 < 16 ? "మధ్యాహ్నం" : "సాయంత్రం";
    if (hour12 === 1) {
      return mins === 0
        ? `${period} ఒంటి గంటకు`
        : `${period} ఒంటి గంటల ${TELUGU_NUMBERS[mins]} నిమిషాలకు`;
    }
    const hWord = TELUGU_NUMBERS[hour12] || hour12;
    const mWord = TELUGU_NUMBERS[mins] || mins;
    return mins === 0
      ? `${period} ${hWord} గంటలకు`
      : `${period} ${hWord} గంటల ${mWord} నిమిషాలకు`;
  }

  if (lang === "hi") {
    const period =
      hour24 < 12 ? "सुबह" : hour24 < 16 ? "दोपहर" : "शाम";
    const hWord = HINDI_NUMBERS[hour12] || hour12;
    const mWord = HINDI_NUMBERS[mins] || mins;
    return mins === 0
      ? `${period} ${hWord} बजे`
      : `${period} ${hWord} बजकर ${mWord} मिनट`;
  }

  const period =
    hour24 < 12 ? "morning" : hour24 < 16 ? "afternoon" : "evening";
  return mins === 0
    ? `${period} ${hour12} o'clock`
    : `${period} ${hour12}:${minStr}`;
}

const SYMPTOM_MAP = [
  {
    department: "Cardiology",
    keywords: [
      "heart", "cardio", "chest", "bp", "blood pressure", "palpitation",
      "గుండె", "ఛాతీ", "బీపీ", "gunde", "chathi", "heart issue",
      "दिल", "हृदय", "सीने", "छाती", "dil"
    ]
  },
  {
    department: "Dermatology",
    keywords: [
      "skin", "rash", "itch", "acne", "hair", "pimple", "allergy", "derma",
      "చర్మం", "దురద", "మొటిమలు", "జుట్టు", "charmam", "durada", "juttu",
      "त्वचा", "खुजली", "दाने", "बाल", "चेहरा"
    ]
  },
  {
    department: "Orthopedics",
    keywords: [
      "bone", "joint", "knee", "back", "fracture", "spine", "leg", "shoulder", "ortho", "pain",
      "ఎముక", "కీళ్ల", "నడుము", "మోకాలు", "నొప్పి", "emuka", "noppi", "keella", "nadumu",
      "हड्डी", "जोड़ों", "घुटने", "कमर", "दर्द", "haddi", "dard"
    ]
  },
  {
    department: "Pediatrics",
    keywords: [
      "child", "baby", "kid", "infant", "pediatric", "newborn", "son", "daughter", "fever",
      "పిల్లలు", "పిల్లల", "బాబు", "పాప", "జ్వరం", "pillalu", "babu", "papa", "jwaram",
      "बच्चा", "बच्चे", "बच्चों", "शिशु", "बुखार", "bacha", "bacche"
    ]
  }
];

const SPOKEN_DOC_ALIASES = {
  1: ["ananya", "అనన్య", "अनन्या"],
  2: ["rohan", "రోహన్", "रोहन"],
  3: ["meera", "మీరా", "మీర", "मीरा"],
  4: ["karthik", "కార్తీక్", "కార్తిక్", "कार्तिक"],
  5: ["vikram", "విక్రమ్", "विक्रम"],
  6: ["priya", "ప్రియా", "ప్రియ", "प्रिया"],
  7: ["arjun", "అర్జున్", "अर्जुन"],
  8: ["sneha", "స్నేహ", "స్నేహా", "स्नेहा"],
  9: ["siddharth", "సిద్ధార్థ్", "సిద్ధార్థ", "सिद्धार्थ"],
  10: ["kavita", "కవిత", "కవితా", "कविता"]
};

const SPOKEN_HOUR_WORDS = [
  { hour: 9, words: ["9", "nine", "తొమ్మిది", "నైన్", "नौ"] },
  { hour: 10, words: ["10", "ten", "పది", "టెన్", "दस"] },
  { hour: 11, words: ["11", "eleven", "పదకొండు", "లెవెన్", "ग्यारह"] },
  { hour: 12, words: ["12", "twelve", "పన్నెండు", "ట్వెల్వ్", "बारह"] },
  { hour: 13, words: ["13", "1", "one", "ఒకటి", "ఒంటి", "వన్", "एक"] },
  { hour: 14, words: ["14", "2", "two", "రెండు", "టూ", "दो"] },
  { hour: 15, words: ["15", "3", "three", "మూడు", "త్రీ", "तीन"] },
  { hour: 16, words: ["16", "4", "four", "నాలుగు", "ఫోర్", "चार"] },
  { hour: 17, words: ["17", "5", "five", "ఐదు", "ఫైవ్", "पाँच", "पांच"] },
  { hour: 18, words: ["18", "6", "six", "ఆరు", "సిక్స్", "छह"] }
];

function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [lang, setLang] = useState("en");
  const [isListening, setIsListening] = useState(false);
  const [userText, setUserText] = useState("");
  const [assistantMessage, setAssistantMessage] = useState(LANGUAGES.en.welcomePrompt);
  const [allDoctors, setAllDoctors] = useState(FALLBACK_DOCTORS);
  const [appointments, setAppointments] = useState([]);
  const [suggestedDoctors, setSuggestedDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const recognitionRef = useRef(null);
  const utterancesRef = useRef([]);
  const navigate = useNavigate();

  const t = LANGUAGES[lang];

  const syncLiveBackend = async () => {
    try {
      const [docsData, apptsData] = await Promise.all([
        fetchDoctors(),
        fetchAppointments()
      ]);
      if (docsData.length > 0) setAllDoctors(docsData);
      setAppointments(apptsData);
    } catch {
      setAllDoctors(FALLBACK_DOCTORS);
      setAppointments(JSON.parse(localStorage.getItem("medicareAppointments")) || []);
    }
  };

  useEffect(() => {
    if (isOpen) {
      syncLiveBackend();
    }
  }, [isOpen]);

  const stopAllAudio = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    utterancesRef.current = [];
  };

  const speakSentences = (sentences, targetLang = lang) => {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    window.speechSynthesis.resume();
    utterancesRef.current = [];

    const rawList = Array.isArray(sentences) ? sentences : [sentences];
    const cleanSentences = rawList
      .join(" ")
      .split(/(?<=[.।?!])\s+/)
      .filter((s) => s.trim().length > 0);

    setTimeout(() => {
      cleanSentences.forEach((sentence) => {
        let textToSpeak = sentence.trim();
        let langToUse = LANGUAGES[targetLang].code;

        if (targetLang === "te") {
          textToSpeak = teluguToPhonetic(textToSpeak);
          langToUse = "en-US";
        }

        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.lang = langToUse;
        utterance.volume = 1;
        utterance.rate = targetLang === "te" ? 0.88 : 0.95;
        utterancesRef.current.push(utterance);
        window.speechSynthesis.speak(utterance);
      });
    }, 60);
  };

  const handleLanguageSwitch = (newLang) => {
    setLang(newLang);
    const msg = LANGUAGES[newLang].welcomePrompt;
    setAssistantMessage(msg);
    speakSentences([msg], newLang);
  };

  const isSlotBooked = (doctorName, slot) => {
    const timeRange = `${slot.startTime} - ${slot.endTime}`;
    return appointments.some(
      (appt) =>
        appt.doctorName === doctorName &&
        appt.date === slot.date &&
        appt.time === timeRange
    );
  };

  const buildDoctorFullDescription = (doc, targetLang = lang) => {
    const freeTimes = doc.slots
      .filter((s) => !isSlotBooked(doc.fullName, s))
      .map((s) => formatSpokenTime(s.startTime, targetLang))
      .join(", ");

    if (targetLang === "te") {
      const info = LOCALIZED_INFO.doctors[doc.id];
      const expWord = TELUGU_NUMBERS[doc.experienceYears] || doc.experienceYears;
      const feeWord = TELUGU_NUMBERS[doc.consultationFee] || doc.consultationFee;
      return `${info?.te || doc.fullName} గారు. ${info?.bioTe || doc.bio}. వీరికి ${expWord} సంవత్సరాల అనుభవం ఉంది. కన్సల్టేషన్ ఫీజు ${feeWord} రూపాయలు. ఖాళీ సమయాలు: ${freeTimes || "లేవు"}.`;
    }

    if (targetLang === "hi") {
      const info = LOCALIZED_INFO.doctors[doc.id];
      const expWord = HINDI_NUMBERS[doc.experienceYears] || doc.experienceYears;
      const feeWord = HINDI_NUMBERS[doc.consultationFee] || doc.consultationFee;
      return `${info?.hi || doc.fullName}। ${info?.bioHi || doc.bio}। इन्हें ${expWord} साल का अनुभव है। फीस ${feeWord} रुपये है। उपलब्ध समय: ${freeTimes || "कोई नहीं"}।`;
    }

    return `${doc.fullName}, qualification ${doc.qualification}, ${doc.experienceYears} years of experience. ${doc.bio} Consultation fee is ${doc.consultationFee} rupees. Available slots are ${freeTimes || "none"}.`;
  };

  const confirmBooking = async (doctor, slot) => {
    const user = JSON.parse(localStorage.getItem("medicareUser"));
    if (!user || user.role !== "PATIENT") {
      setAssistantMessage(t.loginRequired);
      speakSentences([t.loginRequired]);
      setTimeout(() => navigate("/login"), 2000);
      return;
    }

    if (isSlotBooked(doctor.fullName, slot)) {
      setAssistantMessage(t.slotBookedError);
      speakSentences([t.slotBookedError]);
      return;
    }

    const timeRange = `${slot.startTime} - ${slot.endTime}`;
    try {
      await createAppointmentApi({
        patientName: user.fullName,
        patientEmail: user.email,
        doctorName: doctor.fullName,
        specialization: doctor.specialization,
        fee: doctor.consultationFee,
        date: slot.date,
        time: timeRange
      });

      await syncLiveBackend();
      const spokenTime = formatSpokenTime(slot.startTime, lang);
      const confirmMsg = t.confirmSpoken(doctor, spokenTime);
      setAssistantMessage(confirmMsg);
      speakSentences([confirmMsg]);

      setTimeout(() => {
        stopAllAudio();
        setIsOpen(false);
        navigate("/dashboard");
      }, 3200);
    } catch {
      setAssistantMessage(t.slotBookedError);
      speakSentences([t.slotBookedError]);
      await syncLiveBackend();
    }
  };

  const processInput = (rawText) => {
    const query = rawText.toLowerCase().trim();
    if (!query) return;

    const pool = suggestedDoctors.length > 0 ? suggestedDoctors : allDoctors;
    const matchedDoc = pool.find((doc) => {
      const aliases = SPOKEN_DOC_ALIASES[doc.id] || [doc.fullName.toLowerCase()];
      return aliases.some((alias) => query.includes(alias));
    });

    const activeDoc = matchedDoc || selectedDoctor;
    if (matchedDoc) {
      setSelectedDoctor(matchedDoc);
    }

    let parsedHour = null;
    const digitMatch = query.match(/(\d{1,2})(?::(\d{2}))?/);
    if (digitMatch) {
      let h = parseInt(digitMatch[1], 10);
      if (h >= 1 && h <= 6) h += 12;
      parsedHour = h;
    } else {
      const wordMatch = SPOKEN_HOUR_WORDS.find((entry) =>
        entry.words.some((w) => query.includes(w))
      );
      if (wordMatch) parsedHour = wordMatch.hour;
    }

    const hasHalf =
      query.includes(":30") ||
      query.includes("30") ||
      query.includes("ముప్పై") ||
      query.includes("అర") ||
      query.includes("तीस") ||
      query.includes("साढ़े");

    if (activeDoc && parsedHour !== null) {
      const formattedStart = `${parsedHour.toString().padStart(2, "0")}:${hasHalf ? "30" : "00"}`;
      const matchedSlot =
        activeDoc.slots.find((s) => s.startTime === formattedStart) ||
        activeDoc.slots.find((s) => s.startTime.startsWith(parsedHour.toString().padStart(2, "0")));

      if (matchedSlot) {
        confirmBooking(activeDoc, matchedSlot);
        return;
      }
    }

    if (matchedDoc && suggestedDoctors.length > 0) {
      const fullInfo = buildDoctorFullDescription(matchedDoc, lang);
      const teName = LOCALIZED_INFO.doctors[matchedDoc.id]?.te || matchedDoc.fullName;
      const hiName = LOCALIZED_INFO.doctors[matchedDoc.id]?.hi || matchedDoc.fullName;

      const askTime =
        lang === "te"
          ? `${teName} గారికి ఏ సమయానికి అపాయింట్‌మెంట్ బుక్ చేయమంటారు?`
          : lang === "hi"
          ? `${hiName} के लिए किस समय पर अपॉइंटमेंट बुक करूँ?`
          : `What time would you like me to book with ${matchedDoc.fullName}?`;

      setAssistantMessage(`${fullInfo} ${askTime}`);
      speakSentences([fullInfo, askTime]);
      return;
    }

    const matchedCategory = SYMPTOM_MAP.find((item) =>
      item.keywords.some((kw) => query.includes(kw))
    );

    if (!matchedCategory) {
      setAssistantMessage(t.noMatch);
      speakSentences([t.noMatch]);
      return;
    }

    const docs = allDoctors.filter((d) => d.specialization === matchedCategory.department);
    setSuggestedDoctors(docs);
    setSelectedDoctor(docs[0] || null);

    const deptLocalized = LOCALIZED_INFO.departments[matchedCategory.department];
    const countTe = TELUGU_NUMBERS[docs.length] || docs.length;
    const countHi = HINDI_NUMBERS[docs.length] || docs.length;

    const headerSentence =
      lang === "te"
        ? `మీ ప్రాబ్లమ్‌కి ${deptLocalized.te}లో ఈ ${countTe} మంది డాక్టర్లు ఉన్నారు.`
        : lang === "hi"
        ? `आपकी समस्या के लिए ${deptLocalized.hi} में ये ${countHi} डॉक्टर उपलब्ध हैं।`
        : `For your problem, these ${docs.length} ${matchedCategory.department} doctors are available.`;

    const doctorSentences = docs.map((d) => buildDoctorFullDescription(d, lang));
    const allSentences = [headerSentence, ...doctorSentences, t.askDoctorAndTime];

    setAssistantMessage(allSentences.join(" "));
    speakSentences(allSentences);
  };

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice recognition is supported in Google Chrome or Edge. You can also type your problem below!");
      return;
    }

    stopAllAudio();

    const recognition = new SpeechRecognition();
    recognition.lang = t.code;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setUserText(transcript);
      processInput(transcript);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleOpen = () => {
    setIsOpen(true);
    speakSentences([assistantMessage]);
  };

  return (
    <>
      {!isOpen && (
        <button
          onClick={handleOpen}
          style={{
            position: "fixed",
            bottom: "26px",
            right: "26px",
            zIndex: 999,
            background: "linear-gradient(135deg, #1d3557 0%, #4f6d87 100%)",
            color: "white",
            border: "none",
            borderRadius: "50px",
            padding: "14px 22px",
            fontSize: "15px",
            fontWeight: "700",
            cursor: "pointer",
            boxShadow: "0 10px 28px rgba(29, 53, 87, 0.35)",
            display: "flex",
            alignItems: "center",
            gap: "10px"
          }}
        >
          <span style={{ fontSize: "20px" }}>🎙️</span>
          <span>AI Voice Help (EN / తెలుగు / हिंदी)</span>
        </button>
      )}

      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            right: "20px",
            width: "430px",
            maxWidth: "calc(100vw - 32px)",
            maxHeight: "85vh",
            backgroundColor: "#ffffff",
            borderRadius: "18px",
            boxShadow: "0 20px 50px rgba(15, 23, 42, 0.28)",
            border: "1px solid #cbd5e1",
            zIndex: 1000,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden"
          }}
        >
          <div style={{ background: "linear-gradient(135deg, #1d3557 0%, #4f6d87 100%)", color: "white", padding: "16px 18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <strong style={{ fontSize: "16px" }}>🎙️ {t.title}</strong>
              <button
                onClick={() => {
                  stopAllAudio();
                  setIsOpen(false);
                }}
                style={{ background: "transparent", border: "none", color: "white", fontSize: "20px", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>
            <p style={{ fontSize: "12.5px", opacity: 0.9, marginBottom: "12px" }}>{t.subtitle}</p>

            <div style={{ display: "flex", gap: "8px" }}>
              {Object.entries(LANGUAGES).map(([key, item]) => (
                <button
                  key={key}
                  onClick={() => handleLanguageSwitch(key)}
                  style={{
                    flex: 1,
                    padding: "6px 10px",
                    borderRadius: "8px",
                    border: lang === key ? "2px solid white" : "1px solid rgba(255,255,255,0.35)",
                    backgroundColor: lang === key ? "white" : "rgba(255,255,255,0.14)",
                    color: lang === key ? "#1d3557" : "white",
                    fontWeight: "700",
                    fontSize: "13px",
                    cursor: "pointer"
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div style={{ padding: "16px", overflowY: "auto", flex: 1 }}>
            <div
              style={{
                backgroundColor: "#f1f5f9",
                borderLeft: "4px solid #1d3557",
                padding: "12px",
                borderRadius: "8px",
                fontSize: "13.5px",
                color: "#1e293b",
                lineHeight: "1.55",
                marginBottom: "14px"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                <strong style={{ color: "#1d3557", fontSize: "12px" }}>AI ASSISTANT</strong>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    type="button"
                    onClick={() => speakSentences([assistantMessage])}
                    style={{
                      background: "#e2e8f0",
                      border: "none",
                      borderRadius: "6px",
                      padding: "3px 8px",
                      fontSize: "11.5px",
                      fontWeight: "600",
                      cursor: "pointer",
                      color: "#1d3557"
                    }}
                  >
                    🔊 Repeat
                  </button>
                  <button
                    type="button"
                    onClick={stopAllAudio}
                    style={{
                      background: "#fee2e2",
                      border: "none",
                      borderRadius: "6px",
                      padding: "3px 8px",
                      fontSize: "11.5px",
                      fontWeight: "600",
                      cursor: "pointer",
                      color: "#b91c1c"
                    }}
                  >
                    ⏹ Stop
                  </button>
                </div>
              </div>
              {assistantMessage}
            </div>

            <button
              type="button"
              onClick={startListening}
              className="med-btn"
              style={{
                width: "100%",
                padding: "14px",
                fontSize: "15px",
                marginBottom: "10px",
                background: isListening
                  ? "linear-gradient(135deg, #dc2626 0%, #ef4444 100%)"
                  : "linear-gradient(135deg, #1d3557 0%, #3a5a78 100%)"
              }}
            >
              {isListening ? `🔴 ${t.listening}` : `🎤 ${t.tapToSpeak}`}
            </button>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                processInput(userText);
              }}
              style={{ display: "flex", gap: "8px", marginBottom: "14px" }}
            >
              <input
                type="text"
                className="med-input"
                placeholder={t.placeholder}
                value={userText}
                onChange={(e) => setUserText(e.target.value)}
                style={{ padding: "9px 12px", fontSize: "13px" }}
              />
              <button type="submit" className="btn" style={{ padding: "9px 14px" }}>
                Send
              </button>
            </form>

            {suggestedDoctors.length > 0 && (
              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {suggestedDoctors.map((doc) => {
                  const displayName =
                    lang === "te"
                      ? `${LOCALIZED_INFO.doctors[doc.id]?.te} (${doc.fullName})`
                      : lang === "hi"
                      ? `${LOCALIZED_INFO.doctors[doc.id]?.hi} (${doc.fullName})`
                      : doc.fullName;

                  return (
                    <div
                      key={doc.id}
                      style={{
                        border: "1.5px solid #cbd5e1",
                        borderRadius: "12px",
                        padding: "12px",
                        backgroundColor: "#f8fafc"
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <strong style={{ color: "#1d3557", fontSize: "14.5px" }}>{displayName}</strong>
                        <span style={{ fontWeight: "800", color: "#1d3557", fontSize: "14px" }}>
                          ₹{doc.consultationFee}
                        </span>
                      </div>
                      <p style={{ fontSize: "12px", color: "#64748b", margin: "3px 0 4px 0" }}>
                        {doc.qualification} • {doc.experienceYears} yrs exp
                      </p>
                      <p style={{ fontSize: "12px", color: "#334155", marginBottom: "8px" }}>
                        {lang === "te"
                          ? LOCALIZED_INFO.doctors[doc.id]?.bioTe
                          : lang === "hi"
                          ? LOCALIZED_INFO.doctors[doc.id]?.bioHi
                          : doc.bio}
                      </p>

                      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                        {doc.slots.map((slot) => {
                          const booked = isSlotBooked(doc.fullName, slot);
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              disabled={booked}
                              onClick={() => confirmBooking(doc, slot)}
                              style={{
                                padding: "5px 10px",
                                borderRadius: "6px",
                                border: booked ? "1px solid #e2e8f0" : "1.5px solid #1d3557",
                                backgroundColor: booked ? "#e2e8f0" : "white",
                                color: booked ? "#94a3b8" : "#1d3557",
                                fontSize: "12px",
                                fontWeight: "700",
                                cursor: booked ? "not-allowed" : "pointer",
                                textDecoration: booked ? "line-through" : "none"
                              }}
                            >
                              {format12HourBadge(slot.startTime)} {booked ? "(Booked)" : "Book"}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export default VoiceAssistant;
