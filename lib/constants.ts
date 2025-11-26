export const APP_NAME = 'EcoMon Guardian';
export const APP_DESCRIPTION = 'AI-powered Pokémon-inspired digital companion that evolves through real-world sustainability actions';

export const POINTS_PER_QUIZ_QUESTION = 20;
export const QUIZ_QUESTIONS_COUNT = 5;
export const QUIZ_TIME_LIMIT = 60; // seconds
export const MAX_DAILY_QUIZ_POINTS = POINTS_PER_QUIZ_QUESTION * QUIZ_QUESTIONS_COUNT;

export const AFFECTION_LEVELS = {
  chat: 5,
  quizComplete: 10,
  proofVerified: 15,
  questComplete: 20,
  dailyLogin: 5,
};

export const EXPERIENCE_REWARDS = {
  chat: 10,
  quizComplete: 50,
  quizPerfect: 100,
  proofVerified: 30,
  questComplete: 25,
  dailyLogin: 10,
};

export const MOOD_THRESHOLDS = {
  happy: 80,
  neutral: 50,
  sad: 20,
};

export const PROOF_CATEGORIES = [
  { id: 'recycling', label: 'Recycling', description: 'Sorting waste, recycling materials' },
  { id: 'planting', label: 'Planting', description: 'Planting trees, gardening' },
  { id: 'cleanup', label: 'Cleanup', description: 'Beach/park cleanup, litter picking' },
  { id: 'transport', label: 'Green Transport', description: 'Biking, walking, public transit' },
  { id: 'energy', label: 'Energy Saving', description: 'Using renewable energy, saving electricity' },
  { id: 'water', label: 'Water Conservation', description: 'Saving water, rainwater harvesting' },
];

export const ECOMON_PERSONALITIES = {
  plant: {
    greeting: "Hello, friend! 🌱 Ready to make the world greener today?",
    encouragement: "Every seed you plant grows into something beautiful!",
    quiz_success: "Your knowledge blooms like a flower in spring! 🌸",
    quiz_fail: "Don't worry! Even the mightiest trees started as tiny seeds.",
  },
  water: {
    greeting: "Splash! 💧 Let's dive into some eco-adventures!",
    encouragement: "Like a river, every small action joins others to make big waves!",
    quiz_success: "You're flowing with knowledge! Making waves of change! 🌊",
    quiz_fail: "Stay calm like a still pond. We'll try again together!",
  },
  tech: {
    greeting: "Beep boop! ⚡ Systems ready for sustainable action!",
    encouragement: "Optimizing the planet, one eco-task at a time!",
    quiz_success: "Excellent data! Your eco-knowledge is off the charts! 🤖",
    quiz_fail: "Recalibrating... Learning is an iterative process!",
  },
};

export const NAVIGATION_ITEMS = [
  { name: 'Dashboard', href: '/dashboard', icon: 'Home' },
  { name: 'Chat', href: '/chat', icon: 'MessageCircle' },
  { name: 'Quiz', href: '/quiz', icon: 'Brain' },
  { name: 'Upload', href: '/upload', icon: 'Upload' },
  { name: 'Evolution', href: '/evolution', icon: 'Sparkles' },
  { name: 'Quests', href: '/quests', icon: 'Target' },
  { name: 'Store', href: '/store', icon: 'ShoppingBag' },
  { name: 'Leaderboard', href: '/leaderboard', icon: 'Trophy' },
  { name: 'Badges', href: '/badges', icon: 'Award' },
];

export const STORE_CATEGORIES = [
  { id: 'accessories', name: 'EcoMon Accessories', icon: '🎀' },
  { id: 'cosmetics', name: 'Cosmetics', icon: '✨' },
  { id: 'boosters', name: 'Boosters', icon: '🚀' },
  { id: 'donations', name: 'Real-World Impact', icon: '🌍' },
];
