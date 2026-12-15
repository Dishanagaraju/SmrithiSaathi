// Initial realistic NER Demo Data for Smrithisathi
// Focused on North Eastern Region of India (Assam / NER context)

export const initialProfile = {
  name: "Pari Devi (Aita Pari)",
  preferredTitle: "Aita (Grandmother)",
  age: 74,
  location: "Guwahati, Assam",
  nativeLanguage: "as", // Assamese default
  hobbies: ["Gardening", "Listening to Bihu Melodies", "Drinking Assam Tea", "Knitting"],
  favouriteDrink: "Fresh Assam CTC Milk Tea",
  caregiverName: "Sunita Das",
  caregiverPhone: "+91 98640 12345",
  emergencyContact: "+91 98640 54321 (Son Ravi)"
};

export const initialFamily = [
  {
    id: "f1",
    name: "Ravi Das",
    relationship: "Son",
    relationshipAs: "পুত্ৰ (ৰবি)",
    relationshipHi: "बेटा (रवि)",
    details: "Ravi lives in Guwahati near Zoo Road. He visits every evening with fresh fruits.",
    audioText: "This is Ravi, your son. He lives in Guwahati and calls you every evening at 5 PM.",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400",
    hint: "He brings your favourite sweets and works in the city."
  },
  {
    id: "f2",
    name: "Ananya Sharma",
    relationship: "Daughter",
    relationshipAs: "জীয়াৰী (অনন্যা)",
    relationshipHi: "बेटी (अनन्या)",
    details: "Ananya lives in Tezpur. She loves making Pitha for you during Bihu.",
    audioText: "This is Ananya, your daughter. She lives in Tezpur and visits during Bihu.",
    photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400",
    hint: "She sings beautiful songs and loves baking."
  },
  {
    id: "f3",
    name: "Aarav Das",
    relationship: "Grandson",
    relationshipAs: "নাতি (আৰৱ)",
    relationshipHi: "पोता (आरव)",
    details: "Aarav is 12 years old. He plays the acoustic guitar and loves reading stories.",
    audioText: "This is Aarav, your grandson. He plays guitar for you on Sundays.",
    photoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400",
    hint: "He always asks you for bedtime stories."
  },
  {
    id: "f4",
    name: "Sunita Das",
    relationship: "Caregiver & Daughter-in-law",
    relationshipAs: "বোৱাৰী (সুনীতা)",
    relationshipHi: "बहु (सुनीता)",
    details: "Sunita helps you with daily medicine, meals, and garden walks.",
    audioText: "This is Sunita. She prepares your morning Assam tea and medicine.",
    photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    hint: "She prepares your fresh tea every morning."
  }
];

export const initialMemories = [
  {
    id: "m1",
    category: "Family",
    title: "Bihu Celebration in Guwahati",
    titleAs: "গুৱাহাটীত বিহু উৎসৱ",
    description: "Family gathered in the garden wearing traditional Gamosa and celebrating Rongali Bihu.",
    audioNarrative: "Remember this sunny afternoon during Bihu? Ravi played the pepa instrument, and Ananya brought hot Pitha and tea.",
    imageUrl: "https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&q=80&w=600",
    date: "April 2024"
  },
  {
    id: "m2",
    category: "Places",
    title: "Kaziranga National Park Trip",
    titleAs: "কাজীৰঙা ৰাষ্ট্ৰীয় উদ্যান ভ্ৰমণ",
    description: "Seeing the grand one-horned rhinoceros and green tea plantations with family.",
    audioNarrative: "This is Kaziranga in Assam. You enjoyed the open jeep ride through the misty green forests.",
    imageUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=600",
    date: "November 2023"
  },
  {
    id: "m3",
    category: "Food",
    title: "Favourite Masor Tenga Meal",
    titleAs: "প্ৰিয় মাছৰ টেঙা আৰু ভাত",
    description: "Tangy traditional Assamese fish curry cooked with fresh elephant apple (Ou Tenga).",
    audioNarrative: "Your favourite lunch dish! Masor Tenga cooked with fresh coriander leaves.",
    imageUrl: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=600",
    date: "Every Sunday"
  },
  {
    id: "m4",
    category: "Places",
    title: "Majuli River Island Sunset",
    titleAs: "মাঝুলীৰ সূৰ্যাস্ত",
    description: "Peaceful boat ride along the Brahmaputra River at Majuli Island.",
    audioNarrative: "Majuli island on the Brahmaputra river. The sky turned golden orange over the calm water.",
    imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600",
    date: "October 2022"
  }
];

export const initialReminders = [
  {
    id: "r1",
    title: "Morning Blood Pressure Medicine",
    titleAs: "পুৱাৰ ৰক্তচাপৰ ঔষধ",
    titleHi: "सुबह की बीपी की दवा",
    time: "08:00 AM",
    category: "medication",
    icon: "Pill",
    completed: false,
    recurring: "Daily",
    notes: "Take 1 pill after morning tea with warm water."
  },
  {
    id: "r2",
    title: "Glass of Water & Hydration",
    titleAs: "এগিলাচ পানী খোৱা",
    titleHi: "एक ग्लास पानी पीएं",
    time: "10:30 AM",
    category: "water",
    icon: "Droplets",
    completed: true,
    recurring: "Daily",
    notes: "Stay hydrated during the sunny morning."
  },
  {
    id: "r3",
    title: "Afternoon Lunch & Masor Tenga",
    titleAs: "দুপৰীয়াৰ আহাৰ",
    titleHi: "दोपहर का भोजन",
    time: "01:00 PM",
    category: "meal",
    icon: "Utensils",
    completed: false,
    recurring: "Daily",
    notes: "Sunita will serve warm rice and fish curry."
  },
  {
    id: "r4",
    title: "Call Son Ravi",
    titleAs: "পুত্ৰ ৰבילৈ ফোন",
    titleHi: "बेटे रवि से बात",
    time: "05:00 PM",
    category: "social",
    icon: "PhoneCall",
    completed: false,
    recurring: "Daily",
    notes: "Ravi will share updates from his day."
  },
  {
    id: "r5",
    title: "Evening Garden Walk",
    titleAs: "আবেলিলৈ ফুলনিৰ ফুৰা",
    titleHi: "शाम की बगीचे में सैर",
    time: "06:00 PM",
    category: "activity",
    icon: "Footprints",
    completed: false,
    recurring: "Daily",
    notes: "Enjoy 15 minutes of fresh air near the marigold flowers."
  }
];

export const nerLandmarks = [
  {
    id: "l1",
    name: "Kaziranga National Park",
    nameAs: "কাজীৰঙা ৰাষ্ট্ৰীয় উদ্যান",
    region: "Assam",
    description: "Famous home of the majestic Great One-Horned Rhinoceros.",
    imageUrl: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "l2",
    name: "Tea Gardens of Dibrugarh",
    nameAs: "ডিব্ৰুগড়ৰ চাহ বাগান",
    region: "Assam",
    description: "Lush green rolling hills yielding world-famous Assam black tea.",
    imageUrl: "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "l3",
    name: "Umiam Lake (Barapani)",
    nameAs: "উমিয়াম হ্ৰদ (শ্বিলং)",
    region: "Meghalaya",
    description: "Serene pine-tree surrounded water lake near Shillong.",
    imageUrl: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&q=80&w=400"
  },
  {
    id: "l4",
    name: "Majuli Brahmaputra Island",
    nameAs: "মাঝুলী নদী দ্বীপ",
    region: "Assam",
    description: "The world's largest freshwater river island and center of Neo-Vaishnavite culture.",
    imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=400"
  }
];

export const recallObjects = [
  { id: "o1", name: "Assam Tea Cup", nameAs: "চাহৰ কাপ", icon: "Coffee" },
  { id: "o2", name: "Traditional Gamosa", nameAs: "গামোচা", icon: "Shirt" },
  { id: "o3", name: "Reading Glasses", nameAs: "চশমা", icon: "Glasses" },
  { id: "o4", name: "House Keys", nameAs: "চাবি", icon: "Key" },
  { id: "o5", name: "Garden Flower Pot", nameAs: "ফুলৰ টব", icon: "Flower2" },
  { id: "o6", name: "Brass Water Pitcher", nameAs: "কাহৰ ঘটি", icon: "Container" }
];
