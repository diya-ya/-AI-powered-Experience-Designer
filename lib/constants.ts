export const EXAMPLE_PROMPTS = [
  "I'm exhausted after finals.",
  "I want to romanticize my life.",
  "I have 2 hours and ₹500.",
  "I want something nostalgic.",
] as const;

export const FEATURED_VIBES = [
  {
    title: "Cozy Reset",
    description: "Soft blankets, comfort food, and zero pressure.",
    emoji: "🛋️",
    gradient: "from-orange-100 to-amber-50",
  },
  {
    title: "Main Character Energy",
    description: "Cinematic moments that make ordinary nights feel iconic.",
    emoji: "✨",
    gradient: "from-violet-100 to-purple-50",
  },
  {
    title: "Post-Exam Recovery",
    description: "Gentle, restorative vibes for when your brain is fried.",
    emoji: "🌿",
    gradient: "from-green-100 to-emerald-50",
  },
  {
    title: "Late Night Deep Dive",
    description: "Thoughtful films, moody playlists, midnight snacks.",
    emoji: "🌙",
    gradient: "from-indigo-100 to-slate-50",
  },
  {
    title: "Budget Bestie Night",
    description: "Maximum vibe, minimum spend — under ₹300.",
    emoji: "💸",
    gradient: "from-rose-100 to-pink-50",
  },
] as const;

export const MOOD_OPTIONS = [
  { id: "exhausted", label: "Exhausted", emoji: "😮‍💨" },
  { id: "nostalgic", label: "Nostalgic", emoji: "📼" },
  { id: "romantic", label: "Romantic", emoji: "🌹" },
  { id: "adventurous", label: "Adventurous", emoji: "🚀" },
  { id: "anxious", label: "Anxious", emoji: "🫧" },
  { id: "celebratory", label: "Celebratory", emoji: "🎉" },
  { id: "creative", label: "Creative", emoji: "🎨" },
  { id: "lonely", label: "Lonely", emoji: "🌧️" },
] as const;

export const TIME_PRESETS = [
  { label: "30 min", minutes: 30 },
  { label: "1 hour", minutes: 60 },
  { label: "2 hours", minutes: 120 },
  { label: "3 hours+", minutes: 180 },
] as const;

export const VIBE_OPTIONS = [
  "Cozy Reset",
  "Main Character Energy",
  "Post-Exam Recovery",
  "Late Night Deep Dive",
  "Budget Bestie Night",
  "Romanticize Life",
  "Nostalgia Trip",
  "Social Butterfly",
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Unbored didn't just suggest a movie — it gave me an entire evening that actually matched how drained I felt.",
    author: "Priya, 22",
    role: "Final-year student",
  },
  {
    quote:
      "It's like having a friend who plans the perfect night when you're too overwhelmed to decide anything.",
    author: "Arjun, 26",
    role: "Software engineer",
  },
  {
    quote:
      "The mood explanation hit so hard. I finally stopped doom-scrolling and had the coziest Friday night.",
    author: "Meera, 20",
    role: "Design student",
  },
] as const;

export const GENERATION_STEPS = [
  "Reading your vibe…",
  "Picking the perfect film…",
  "Building your playlist…",
  "Choosing snacks & activities…",
  "Adding the finishing touches…",
] as const;
