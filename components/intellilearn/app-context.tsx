"use client"

import { createContext, useContext, useState, ReactNode } from "react"

interface AppContextType {
  language: "en" | "hi"
  setLanguage: (lang: "en" | "hi") => void
  audioOnly: boolean
  setAudioOnly: (value: boolean) => void
  gestureControl: boolean
  setGestureControl: (value: boolean) => void
  darkMode: boolean
  setDarkMode: (value: boolean) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<"en" | "hi">("en")
  const [audioOnly, setAudioOnly] = useState(false)
  const [gestureControl, setGestureControl] = useState(false)
  const [darkMode, setDarkMode] = useState(true)

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        audioOnly,
        setAudioOnly,
        gestureControl,
        setGestureControl,
        darkMode,
        setDarkMode,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}

// Mock data for lessons
export const lessons = [
  {
    id: "1",
    title: "Photosynthesis — How Plants Make Food",
    titleHi: "प्रकाश संश्लेषण — पौधे भोजन कैसे बनाते हैं",
    subject: "Science",
    subjectHi: "विज्ञान",
    grade: "Class 6–8",
    duration: "14:32",
    progress: 45,
    rating: 4.3,
    students: 1240,
    teacher: "Mrs. Anjali Sharma",
    uploadDate: "Nov 15, 2024",
    views: 3420,
  },
  {
    id: "2",
    title: "Quadratic Equations — Solving for X",
    titleHi: "द्विघात समीकरण — X के लिए हल करना",
    subject: "Mathematics",
    subjectHi: "गणित",
    grade: "Class 9–10",
    duration: "18:45",
    progress: 100,
    rating: 4.7,
    students: 2150,
    teacher: "Mr. Rajesh Kumar",
    uploadDate: "Nov 12, 2024",
    views: 5680,
  },
  {
    id: "3",
    title: "The Mughal Empire — Rise and Fall",
    titleHi: "मुगल साम्राज्य — उत्थान और पतन",
    subject: "History",
    subjectHi: "इतिहास",
    grade: "Class 6–8",
    duration: "22:10",
    progress: 0,
    rating: 4.5,
    students: 890,
    teacher: "Dr. Priya Mehta",
    uploadDate: "Nov 10, 2024",
    views: 2340,
  },
  {
    id: "4",
    title: "Cell Division — Mitosis & Meiosis",
    titleHi: "कोशिका विभाजन — समसूत्री और अर्धसूत्री",
    subject: "Science",
    subjectHi: "विज्ञान",
    grade: "Class 9–10",
    duration: "16:20",
    progress: 72,
    rating: 4.2,
    students: 1560,
    teacher: "Mrs. Anjali Sharma",
    uploadDate: "Nov 8, 2024",
    views: 4120,
  },
  {
    id: "5",
    title: "Trigonometry Basics — Sin, Cos, Tan",
    titleHi: "त्रिकोणमिति मूल बातें — Sin, Cos, Tan",
    subject: "Mathematics",
    subjectHi: "गणित",
    grade: "Class 9–10",
    duration: "20:15",
    progress: 0,
    rating: 4.6,
    students: 1890,
    teacher: "Mr. Rajesh Kumar",
    uploadDate: "Nov 5, 2024",
    views: 4890,
  },
  {
    id: "6",
    title: "Freedom Movement — Gandhi Era",
    titleHi: "स्वतंत्रता आंदोलन — गांधी युग",
    subject: "History",
    subjectHi: "इतिहास",
    grade: "Class 6–8",
    duration: "25:30",
    progress: 100,
    rating: 4.8,
    students: 2340,
    teacher: "Dr. Priya Mehta",
    uploadDate: "Nov 1, 2024",
    views: 6780,
  },
]

// Mock quiz questions
export const quizQuestions = {
  en: [
    {
      id: 1,
      level: "Remember",
      levelColor: "bg-green-500",
      question: "What is photosynthesis?",
      options: [
        "The process by which plants make food using sunlight",
        "The process of respiration in plants",
        "The movement of water in plants",
        "The growth of plant roots",
      ],
      correct: 0,
      explanation: "Photosynthesis is the process by which green plants use sunlight to synthesize foods from carbon dioxide and water.",
      easierQuestion: {
        question: "Plants use sunlight to make their own ___.",
        options: ["Food", "Oxygen only", "Soil", "Rocks"],
        correct: 0,
        hint: "Think about what you need to survive - plants need it too!",
      },
    },
    {
      id: 2,
      level: "Understand",
      levelColor: "bg-blue-500",
      question: "What are the main inputs required for photosynthesis?",
      options: [
        "Oxygen and glucose",
        "Carbon dioxide, water, and light energy",
        "Nitrogen and phosphorus",
        "Only sunlight",
      ],
      correct: 1,
      explanation: "Photosynthesis requires three main inputs: carbon dioxide from the air, water from the soil, and light energy from the sun.",
      easierQuestion: {
        question: "Which of these does a plant need to make food?",
        options: ["Sunlight", "Darkness", "Ice", "Noise"],
        correct: 0,
        hint: "Think about where plants grow best - in sunny or dark places?",
      },
    },
    {
      id: 3,
      level: "Apply",
      levelColor: "bg-yellow-500",
      question: "What would happen if CO₂ is removed from a plant's environment?",
      options: [
        "The plant would grow faster",
        "Photosynthesis would stop",
        "The plant would produce more oxygen",
        "Nothing would change",
      ],
      correct: 1,
      explanation: "That's not quite right. CO₂ is a crucial input for photosynthesis. Without it, the plant cannot produce glucose and the process stops entirely.",
      easierQuestion: {
        question: "CO₂ (carbon dioxide) is ___ for photosynthesis.",
        options: ["Necessary", "Not needed", "Harmful", "Optional"],
        correct: 0,
        hint: "Remember the equation: CO₂ + Water + Light = Food + Oxygen",
      },
    },
    {
      id: 4,
      level: "Analyze",
      levelColor: "bg-orange-500",
      question: "Why do plants appear green?",
      options: [
        "They absorb green light",
        "Chlorophyll reflects green light wavelengths",
        "They contain green water",
        "The soil makes them green",
      ],
      correct: 1,
      explanation: "Chlorophyll absorbs red and blue light but reflects green light, which is why plants appear green to our eyes.",
      easierQuestion: {
        question: "The green color in leaves comes from ___.",
        options: ["Chlorophyll", "Water", "Soil", "Air"],
        correct: 0,
        hint: "This green pigment is found in chloroplasts!",
      },
    },
    {
      id: 5,
      level: "Evaluate",
      levelColor: "bg-red-500",
      question: "Which environment would be best for maximum photosynthesis?",
      options: [
        "Dark room with high humidity",
        "Bright sunlight with adequate water and CO₂",
        "Artificial light with no water",
        "Shade with excess water",
      ],
      correct: 1,
      explanation: "Maximum photosynthesis occurs when all inputs (light, water, CO₂) are available in optimal amounts.",
      easierQuestion: {
        question: "Plants make the most food when they have enough ___.",
        options: ["Sunlight and water", "Darkness and cold", "Only soil", "Only air"],
        correct: 0,
        hint: "Think about what makes plants grow well in a garden!",
      },
    },
  ],
  hi: [
    {
      id: 1,
      level: "याद करें",
      levelColor: "bg-green-500",
      question: "प्रकाश संश्लेषण क्या है?",
      options: [
        "वह प्रक्रिया जिसके द्वारा पौधे सूर्य के प्रकाश का उपयोग करके भोजन बनाते हैं",
        "पौधों में श्वसन की प्रक्रिया",
        "पौधों में पानी की गति",
        "पौधों की जड़ों का विकास",
      ],
      correct: 0,
      explanation: "प्रकाश संश्लेषण वह प्रक्रिया है जिसके द्वारा हरे पौधे कार्बन डाइऑक्साइड और पानी से सूर्य के प्रकाश का उपयोग करके भोजन बनाते हैं।",
      easierQuestion: {
        question: "पौधे सूर्य के प्रकाश का उपयोग करके अपना ___ बनाते हैं।",
        options: ["भोजन", "केवल ऑक्सीजन", "मिट्टी", "पत्थर"],
        correct: 0,
        hint: "सोचें कि आपको जीवित रहने के लिए क्या चाहिए - पौधों को भी वही चाहिए!",
      },
    },
    {
      id: 2,
      level: "समझें",
      levelColor: "bg-blue-500",
      question: "प्रकाश संश्लेषण के लिए मुख्य इनपुट क्या हैं?",
      options: [
        "ऑक्सीजन और ग्लूकोज",
        "कार्बन डाइऑक्साइड, पानी और प्रकाश ऊर्जा",
        "नाइट्रोजन और फॉस्फोरस",
        "केवल सूर्य का प्रकाश",
      ],
      correct: 1,
      explanation: "प्रकाश संश्लेषण के लिए तीन मुख्य इनपुट की आवश्यकता होती है: हवा से कार्बन डाइऑक्साइड, मिट्टी से पानी, और सूर्य से प्रकाश ऊर्जा।",
      easierQuestion: {
        question: "पौधे को भोजन बनाने के लिए किसकी जरूरत होती है?",
        options: ["सूर्य का प्रकाश", "अंधेरा", "बर्फ", "शोर"],
        correct: 0,
        hint: "सोचें कि पौधे कहां सबसे अच्छे उगते हैं - धूप में या अंधेरे में?",
      },
    },
    {
      id: 3,
      level: "लागू करें",
      levelColor: "bg-yellow-500",
      question: "अगर पौधे के वातावरण से CO₂ हटा दी जाए तो क्या होगा?",
      options: [
        "पौधा तेजी से बढ़ेगा",
        "प्रकाश संश्लेषण रुक जाएगा",
        "पौधा अधिक ऑक्सीजन पैदा करेगा",
        "कुछ नहीं बदलेगा",
      ],
      correct: 1,
      explanation: "यह सही नहीं है। CO₂ प्रकाश संश्लेषण के लिए एक महत्वपूर्ण इनपुट है। इसके बिना, पौधा ग्लूकोज का उत्पादन नहीं कर सकता और प्रक्रिया पूरी तरह से रुक जाती है।",
      easierQuestion: {
        question: "CO₂ (कार्बन डाइऑक्साइड) प्रकाश संश्लेषण के लिए ___ है।",
        options: ["आवश्यक", "जरूरी नहीं", "हानिकारक", "वैकल्पिक"],
        correct: 0,
        hint: "समीकरण याद करें: CO₂ + पानी + प्रकाश = भोजन + ऑक्सीजन",
      },
    },
    {
      id: 4,
      level: "विश्लेषण",
      levelColor: "bg-orange-500",
      question: "पौधे हरे क्यों दिखाई देते हैं?",
      options: [
        "वे हरे प्रकाश को अवशोषित करते हैं",
        "क्लोरोफिल हरे प्रकाश तरंगों को परावर्तित करता है",
        "उनमें हरा पानी होता है",
        "मिट्टी उन्हें हरा बनाती है",
      ],
      correct: 1,
      explanation: "क्लोरोफिल लाल और नीले प्रकाश को अवशोषित करता है लेकिन हरे प्रकाश को परावर्तित करता है, इसलिए पौधे हमारी आंखों को हरे दिखाई देते हैं।",
      easierQuestion: {
        question: "पत्तियों का हरा रंग ___ से आता है।",
        options: ["क्लोरोफिल", "पानी", "मिट्टी", "हवा"],
        correct: 0,
        hint: "यह हरा वर्णक क्लोरोप्लास्ट में पाया जाता है!",
      },
    },
    {
      id: 5,
      level: "मूल्यांकन",
      levelColor: "bg-red-500",
      question: "अधिकतम प्रकाश संश्लेषण के लिए कौन सा वातावरण सबसे अच्छा होगा?",
      options: [
        "उच्च आर्द्रता वाला अंधेरा कमरा",
        "पर्याप्त पानी और CO₂ के साथ तेज धूप",
        "बिना पानी के कृत्रिम प्रकाश",
        "अधिक पानी के साथ छाया",
      ],
      correct: 1,
      explanation: "अधिकतम प्रकाश संश्लेषण तब होता है जब सभी इनपुट (प्रकाश, पानी, CO₂) इष्टतम मात्रा में उपलब्ध हों।",
      easierQuestion: {
        question: "पौधे सबसे ज्यादा भोजन तब बनाते हैं जब उनके पास पर्याप्त ___ हो।",
        options: ["सूर्य का प्रकाश और पानी", "अंधेरा और ठंड", "केवल मिट्टी", "केवल हवा"],
        correct: 0,
        hint: "सोचें कि बगीचे में पौधे क्या अच्छी तरह उगाते हैं!",
      },
    },
  ],
}

// Mock summary content
export const lessonSummary = {
  en: {
    points: [
      { lead: "Process", content: "Plants capture sunlight using chlorophyll in their leaves, which initiates the photosynthesis reaction in chloroplasts." },
      { lead: "Inputs", content: "Carbon dioxide from air + water from roots + light energy combine in a complex chemical reaction." },
      { lead: "Output", content: "Glucose stored as food for the plant + oxygen released as a byproduct into the atmosphere." },
    ],
    keyTerms: [
      { term: "Chlorophyll", definition: "Green pigment that absorbs sunlight" },
      { term: "Stomata", definition: "Tiny pores on leaves for gas exchange" },
      { term: "Glucose", definition: "Sugar produced as food for the plant" },
      { term: "ATP", definition: "Energy currency of the cell" },
      { term: "Chloroplast", definition: "Organelle where photosynthesis occurs" },
    ],
    realWorld: "Farmers in Punjab use this principle when choosing planting times — maximum sunlight = maximum yield.",
  },
  hi: {
    points: [
      { lead: "प्रक्रिया", content: "पौधे अपनी पत्तियों में क्लोरोफिल का उपयोग करके सूर्य के प्रकाश को ग्रहण करते हैं, जो क्लोरोप्लास्ट में प्रकाश संश्लेषण प्रतिक्रिया शुरू करता है।" },
      { lead: "इनपुट", content: "हवा से कार्बन डाइऑक्साइड + जड़ों से पानी + प्रकाश ऊर्जा एक जटिल रासायनिक प्रतिक्रिया में संयुक्त होते हैं।" },
      { lead: "आउटपुट", content: "पौधे के लिए भोजन के रूप में ग्लूकोज संग्रहित + वायुमंडल में उपोत्पाद के रूप में ऑक्सीजन निकलती है।" },
    ],
    keyTerms: [
      { term: "क्लोरोफिल", definition: "हरा वर्णक जो सूर्य के प्रकाश को अवशोषित करता है" },
      { term: "स्टोमेटा", definition: "गैस विनिमय के लिए पत्तियों पर छोटे छिद्र" },
      { term: "ग्लूकोज", definition: "पौधे के लिए भोजन के रूप में उत्पादित शर्करा" },
      { term: "ATP", definition: "कोशिका की ऊर्जा मुद्रा" },
      { term: "क्लोरोप्लास्ट", definition: "अंगक जहां प्रकाश संश्लेषण होता है" },
    ],
    realWorld: "पंजाब के किसान रोपण समय चुनते समय इस सिद्धांत का उपयोग करते हैं — अधिकतम सूर्य का प्रकाश = अधिकतम उपज।",
  },
}

// Mock doubt conversations
export const doubtConversations = {
  en: [
    {
      type: "student",
      message: "Why do plants release oxygen only during the day?",
    },
    {
      type: "ai",
      message: "Great curiosity! Here's a clue from the lesson — photosynthesis needs light to run. Now think: what happens to oxygen production when the light source disappears? What do you think the plant switches to instead?",
      mode: "Socratic",
    },
    {
      type: "student",
      message: "What is chlorophyll?",
    },
    {
      type: "ai",
      message: "Chlorophyll is the green pigment found in plant leaves that absorbs sunlight — primarily red and blue wavelengths — and converts it into chemical energy.",
      mode: "Factual",
    },
  ],
  hi: [
    {
      type: "student",
      message: "पौधे केवल दिन में ही ऑक्सीजन क्यों छोड़ते हैं?",
    },
    {
      type: "ai",
      message: "बढ़िया जिज्ञासा! यहाँ पाठ से ���क सुराग है — प्रकाश संश्लेषण को चलने के लिए प्रकाश की आवश्यकता होती है। अब सोचें: जब प्रकाश स्रोत गायब हो जाता है तो ऑक्सीजन उत्पादन का क्या होता है? आपको क्या लगता है पौधा इसके बजाय किस पर स्विच करता है?",
      mode: "सुकराती",
    },
    {
      type: "student",
      message: "क्लोरोफिल क्या है?",
    },
    {
      type: "ai",
      message: "क्लोरोफिल पौधों की पत्तियों में पाया जाने वाला हरा वर्णक है जो सूर्य के प्रकाश को अवशोषित करता है — मुख्य रूप से लाल और नीली तरंग दैर्ध्य — और इसे रासायनिक ऊर्जा में परिवर्तित करता है।",
      mode: "तथ्यात्मक",
    },
  ],
}

// At-risk students data
export const atRiskStudents = [
  {
    id: "rahul",
    name: "Rahul Mehra",
    initials: "RM",
    class: "7B — Roll No. 14",
    reason: "3 Consecutive Fails 🔴",
    avgScore: 41,
    doubtsAsked: 7,
    videosWatched: "6/10",
    lastActive: "2 days ago",
    scoreHistory: [72, 65, 54, 43, 38],
    sparkline: [72, 65, 54, 43, 38],
  },
  {
    id: "priya",
    name: "Priya Singh",
    initials: "PS",
    class: "7B — Roll No. 8",
    reason: "Score Dropped 40pts 🔴",
    avgScore: 48,
    doubtsAsked: 3,
    videosWatched: "5/10",
    lastActive: "1 day ago",
    scoreHistory: [78, 72, 58, 45, 38],
    sparkline: [78, 72, 58, 45, 38],
  },
  {
    id: "amit",
    name: "Amit Patel",
    initials: "AP",
    class: "7A — Roll No. 22",
    reason: "Not Watched Last 2 Lessons 🟡",
    avgScore: 52,
    doubtsAsked: 1,
    videosWatched: "4/10",
    lastActive: "5 days ago",
    scoreHistory: [65, 62, 58, 55, 52],
    sparkline: [65, 62, 58, 55, 52],
  },
  {
    id: "neha",
    name: "Neha Gupta",
    initials: "NG",
    class: "7B — Roll No. 17",
    reason: "3 Consecutive Fails 🔴",
    avgScore: 39,
    doubtsAsked: 5,
    videosWatched: "7/10",
    lastActive: "3 days ago",
    scoreHistory: [68, 55, 42, 38, 35],
    sparkline: [68, 55, 42, 38, 35],
  },
  {
    id: "arjun",
    name: "Arjun Verma",
    initials: "AV",
    class: "7A — Roll No. 5",
    reason: "Score Dropped 40pts 🔴",
    avgScore: 44,
    doubtsAsked: 2,
    videosWatched: "5/10",
    lastActive: "2 days ago",
    scoreHistory: [82, 75, 60, 48, 42],
    sparkline: [82, 75, 60, 48, 42],
  },
]
