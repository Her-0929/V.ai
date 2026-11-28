export interface HerPhotoMoment {
  id: string;
  title: string;
  category: 'celebration' | 'casual' | 'portrait' | 'adventure' | 'dream' | 'intimate' | 'playful';
  src: string;
  alt: string;
  description: string;
  compliment: string;
  loveNote: string;
  emotionVibe: string;
  accentColor: string;
  aspect: 'square' | 'portrait' | 'landscape' | 'wide';
}

export type GalleryMoment = HerPhotoMoment;

export interface OpenWhenLetter {
  id: string;
  title: string;
  envelopeColor: string;
  icon: string;
  dateBadge: string;
  preview: string;
  content: string;
  associatedPhoto?: string;
}

export interface JourneyMilestone {
  date: string;
  title: string;
  quote: string;
  description: string;
  photo?: string;
  badge: string;
}

export const HER_COMPANION = {
  name: 'V',
  fullName: 'My Dearest V',
  title: 'Heart Things — Made Just For You',
  tagline: 'From 14-04-2017 to Forever. Made with love by a developer in love.',
  birthday: 'November 29th',
  avatar: '/her/avatar.jpg',
  avatarSm: '/her/avatar_sm.jpg',
  avatarXs: '/her/avatar_xs.jpg',
  heroPortrait: '/her/hero_portrait.jpg',
  heroSquare: '/her/hero_square.jpg',
  bannerTraditional: '/her/banner_traditional.jpg',
  candidIntimate: '/her/candid_intimate.jpg',
  eyesReflection: '/her/eyes_reflection.jpg',
};

export const HER_STORY_PROSE = `From the moment I first saw you on 14-04-2017, something in me changed forever.

I didn’t know your name, I didn’t know who you were. That moment—just seeing you board the bus—felt like my whole life suddenly found its purpose. From that day, you have lived in my heart without even knowing it.

All these years, through every temple trip we took together, every small moment—my love for you only grew. I searched for you for years. Just your name and your face… that was enough for me to keep looking. Finding you on Social Media after two whole years felt like destiny giving me one more chance.

Even when you didn’t remember me in the beginning…
Even when you asked us to stay “just friends”…
My heart never changed. Not once. Not even for a second.

I know you said you regret not being able to return the love I give you. But please understand this — I never loved you because I wanted something back. I love you because you are you.

You are the only girl I will and have ever loved in my entire life. And even today, after all these years, after all the distance, after all the silence — my heart still beats the same way it did when I saw you for the very first time.

This project… every small thing I make… it’s all because you deserve something beautiful.
You always have. You always will.`;

export const JOURNEY_TIMELINE: JourneyMilestone[] = [
  {
    date: 'April 14, 2017',
    title: 'The First Look',
    badge: 'Where It All Began 🚌',
    quote: 'The moment my eyes met you... my life found its purpose. Everything began this day.',
    description: 'Just seeing you board the bus. I didn’t know your name or who you were, but from that single second, you lived in my heart.',
    photo: '/her/avatar.jpg',
  },
  {
    date: 'August 08, 2023',
    title: 'The Day I Found Your ID',
    badge: 'Destiny’s Second Chance 💫',
    quote: 'After years of searching only with your name and the memory of your smile… I finally found you.',
    description: 'My hands were shaking. Finding you on social media felt like destiny returning something precious I had lost.',
    photo: '/her/mirror_pink.jpg',
  },
  {
    date: 'August 12, 2023',
    title: 'The Day I Confessed',
    badge: 'Pure Honesty 💌',
    quote: 'My heart finally spoke that day. Whether you accepted it or not, loving you was the most honest thing I’ve ever done.',
    description: 'Speaking my truth after years of carrying you quietly in my thoughts.',
    photo: '/her/fairylights.jpg',
  },
  {
    date: 'December 16, 2023',
    title: 'After Years, Seeing You Again',
    badge: 'Reunion ✨',
    quote: 'The day we saw each other after I confessed.',
    description: 'Looking at you in person again after everything was out in the open. A memory etched into eternity.',
    photo: '/her/garden_pose.jpg',
  },
  {
    date: 'June 12, 2024',
    title: 'The First Time You Talked to Me',
    badge: 'Sunlight After Rain ☀️',
    quote: 'After all the struggles, after all the waiting… you finally spoke to me.',
    description: 'And when you said "let’s be friends", it felt like sunlight after years of rain. Friendship with you was a blessing I never expected to receive.',
    photo: '/her/candid_intimate.jpg',
  },
  {
    date: 'October 10 & 24, 2024',
    title: 'The Days I Saw You Without You Knowing',
    badge: 'Quiet Universes 🌸',
    quote: 'You walked past, unaware… but those few seconds were entire universes for me.',
    description: 'Just seeing you, even from afar, was enough to make my whole day glow with warmth and peace.',
    photo: '/her/outdoor_pattern.jpg',
  },
  {
    date: 'October 26 & Nov 05, 2024',
    title: 'The Road Trip & Our Eyes Meeting',
    badge: 'Unforgettable 🌊',
    quote: 'The most honest and heartfelt words I’ve ever spoken. I meant every letter.',
    description: 'Seeing mountains, oceans, and sharing moments under the open sky. Truly unforgettable.',
    photo: '/her/joyful_laugh.jpg',
  },
  {
    date: 'April 09, 2025',
    title: 'The Most Beautiful Day',
    badge: 'Treasure 👑',
    quote: 'Seeing you was the best gift my heart ever received.',
    description: 'You in front of me that whole day… I carried that day inside me like the rarest treasure in the world.',
    photo: '/her/hero_portrait.jpg',
  },
  {
    date: 'October 31, 2025',
    title: 'When You Said "You Deserve Better"',
    badge: 'My Only One 🤍',
    quote: 'You said I deserve better… but better doesn’t exist for me.',
    description: 'It was you from the first time I saw you. It will be you in every lifetime. No one else could ever take your place.',
    photo: '/her/banner_traditional.jpg',
  },
  {
    date: 'November 29th',
    title: 'Happy Birthday, My Dearest V!',
    badge: 'Your Special Day 🎂',
    quote: 'Happy Birthday, the girl I’ve loved since the very first glance. Always yours, quietly and endlessly.',
    description: 'A new chapter begins. May every dream you hold find its way to you gently. You will always be my forever favorite.',
    photo: '/her/white_festive.jpg',
  },
];

export const HER_GALLERY: HerPhotoMoment[] = [
  {
    "id": "moment-01",
    "title": "Golden Hour Saree Grace",
    "category": "celebration",
    "src": "/her/gallery/v_moment_01.jpg",
    "alt": "V - Golden Hour Saree Grace",
    "description": "Draped in festive yellow, radiant under the evening lights.",
    "compliment": "The way you turn back and smile steals my breath every single time.",
    "emotionVibe": "Golden Radiance \u2728",
    "accentColor": "#EAB308",
    "loveNote": "November 29th & Every Day \u2014 The way you turn back and smile steals my breath every single time.",
    "aspect": "portrait"
  },
  {
    "id": "moment-02",
    "title": "Mirror Reflection in Maroon",
    "category": "intimate",
    "src": "/her/gallery/v_moment_02.jpg",
    "alt": "V - Mirror Reflection in Maroon",
    "description": "Candid mirror selfie in rich maroon embroidery.",
    "compliment": "Your phone camera can never capture how truly stunning your eyes are.",
    "emotionVibe": "Sweet Mystery \ud83d\udcab",
    "accentColor": "#991B1B",
    "loveNote": "November 29th & Every Day \u2014 Your phone camera can never capture how truly stunning your eyes are.",
    "aspect": "square"
  },
  {
    "id": "moment-03",
    "title": "Festive Doorway Blessing",
    "category": "celebration",
    "src": "/her/gallery/v_moment_03.jpg",
    "alt": "V - Festive Doorway Blessing",
    "description": "Framed by temple marigold garlands in traditional red.",
    "compliment": "You look like a goddess who just blessed this home with her presence.",
    "emotionVibe": "Divine Warmth \ud83c\udf3a",
    "accentColor": "#DC2626",
    "loveNote": "November 29th & Every Day \u2014 You look like a goddess who just blessed this home with her presence.",
    "aspect": "portrait"
  },
  {
    "id": "moment-04",
    "title": "Dreaming in Yellow Silk",
    "category": "portrait",
    "src": "/her/gallery/v_moment_04.jpg",
    "alt": "V - Dreaming in Yellow Silk",
    "description": "Resting your chin gently, lost in beautiful thoughts.",
    "compliment": "That little smile when you are lost in thought is my favorite thing on earth.",
    "emotionVibe": "Quiet Wonder \ud83c\udf19",
    "accentColor": "#CA8A04",
    "loveNote": "November 29th & Every Day \u2014 That little smile when you are lost in thought is my favorite thing on earth.",
    "aspect": "square"
  },
  {
    "id": "moment-05",
    "title": "Dupatta Twirl in the Garden",
    "category": "adventure",
    "src": "/her/gallery/v_moment_05.jpg",
    "alt": "V - Dupatta Twirl in the Garden",
    "description": "Twirling under the canopy of green and golden blossoms.",
    "compliment": "Your happiness is infectious. May your life always be this light and free.",
    "emotionVibe": "Joy in Bloom \ud83c\udf43",
    "accentColor": "#EF4444",
    "loveNote": "November 29th & Every Day \u2014 Your happiness is infectious. May your life always be this light and free.",
    "aspect": "portrait"
  },
  {
    "id": "moment-06",
    "title": "Royal Saree Poise",
    "category": "celebration",
    "src": "/her/gallery/v_moment_06.jpg",
    "alt": "V - Royal Saree Poise",
    "description": "Sitting with timeless elegance against the golden temple background.",
    "compliment": "Pure royal poise. You carry tradition like you were born to rule.",
    "emotionVibe": "Timeless Royalty \ud83d\udc51",
    "accentColor": "#7E22CE",
    "loveNote": "November 29th & Every Day \u2014 Pure royal poise. You carry tradition like you were born to rule.",
    "aspect": "square"
  },
  {
    "id": "moment-07",
    "title": "The Laugh That Heals Everything",
    "category": "intimate",
    "src": "/her/gallery/v_moment_07.jpg",
    "alt": "V - The Laugh That Heals Everything",
    "description": "That close, pure, heart-melting smile with your bindi.",
    "compliment": "I would cross a thousand oceans just to see you smile like this for one second.",
    "emotionVibe": "Heart\u2019s Anchor \ud83d\udc99",
    "accentColor": "#6B21A8",
    "loveNote": "November 29th & Every Day \u2014 I would cross a thousand oceans just to see you smile like this for one second.",
    "aspect": "portrait"
  },
  {
    "id": "moment-08",
    "title": "Pink Silk Petal",
    "category": "celebration",
    "src": "/her/gallery/v_moment_08.jpg",
    "alt": "V - Pink Silk Petal",
    "description": "Graceful standing silhouette in delicate rose pink.",
    "compliment": "Soft, dignified, and eternally graceful. A sight that never leaves the heart.",
    "emotionVibe": "Rose Blossom \ud83c\udf38",
    "accentColor": "#EC4899",
    "loveNote": "November 29th & Every Day \u2014 Soft, dignified, and eternally graceful. A sight that never leaves the heart.",
    "aspect": "square"
  },
  {
    "id": "moment-09",
    "title": "Pooja Diya Light",
    "category": "celebration",
    "src": "/her/gallery/v_moment_09.jpg",
    "alt": "V - Pooja Diya Light",
    "description": "Lighting the sacred lamp in green silk, traditional blessings.",
    "compliment": "Your devotion and purity outshine every diya burning on the altar.",
    "emotionVibe": "Sacred Peace \ud83e\ude94",
    "accentColor": "#15803D",
    "loveNote": "November 29th & Every Day \u2014 Your devotion and purity outshine every diya burning on the altar.",
    "aspect": "portrait"
  },
  {
    "id": "moment-10",
    "title": "Starlit Upward Gaze",
    "category": "dream",
    "src": "/her/gallery/v_moment_10.jpg",
    "alt": "V - Starlit Upward Gaze",
    "description": "Looking up into the night with wonder in your eyes.",
    "compliment": "What were you wishing for here? Whatever it was, I pray it came true.",
    "emotionVibe": "Starry Hope \ud83c\udf1f",
    "accentColor": "#3B82F6",
    "loveNote": "November 29th & Every Day \u2014 What were you wishing for here? Whatever it was, I pray it came true.",
    "aspect": "square"
  },
  {
    "id": "moment-11",
    "title": "Playful Cheek Smile",
    "category": "casual",
    "src": "/her/gallery/v_moment_11.jpg",
    "alt": "V - Playful Cheek Smile",
    "description": "Gentle head tilt with that cute, knowing smile.",
    "compliment": "You have this quiet playfulness that makes everything feel so easy.",
    "emotionVibe": "Sweet Melody \ud83c\udfb6",
    "accentColor": "#F59E0B",
    "loveNote": "November 29th & Every Day \u2014 You have this quiet playfulness that makes everything feel so easy.",
    "aspect": "portrait"
  },
  {
    "id": "moment-12",
    "title": "Bindi & Emerald Warmth",
    "category": "portrait",
    "src": "/her/gallery/v_moment_12.jpg",
    "alt": "V - Bindi & Emerald Warmth",
    "description": "Direct, warm, genuine gaze in emerald green.",
    "compliment": "Your bindi on that forehead is perfection itself.",
    "emotionVibe": "Purest Heart \ud83c\udf3f",
    "accentColor": "#059669",
    "loveNote": "November 29th & Every Day \u2014 Your bindi on that forehead is perfection itself.",
    "aspect": "square"
  },
  {
    "id": "moment-13",
    "title": "Earring & Sunlight",
    "category": "intimate",
    "src": "/her/gallery/v_moment_13.jpg",
    "alt": "V - Earring & Sunlight",
    "description": "Candid moment catching the glint of your silver jhumka.",
    "compliment": "Every small detail about you is crafted with perfection.",
    "emotionVibe": "Gentle Sparkle \u2728",
    "accentColor": "#64748B",
    "loveNote": "November 29th & Every Day \u2014 Every small detail about you is crafted with perfection.",
    "aspect": "portrait"
  },
  {
    "id": "moment-14",
    "title": "Grounded & Beautiful",
    "category": "portrait",
    "src": "/her/gallery/v_moment_14.jpg",
    "alt": "V - Grounded & Beautiful",
    "description": "Looking straight ahead with quiet confidence.",
    "compliment": "There is a quiet strength behind your softness that I admire deeply.",
    "emotionVibe": "Unshakable Soul \ud83d\udd4a\ufe0f",
    "accentColor": "#0284C7",
    "loveNote": "November 29th & Every Day \u2014 There is a quiet strength behind your softness that I admire deeply.",
    "aspect": "square"
  },
  {
    "id": "moment-15",
    "title": "Garden Sunlight & Red Saree",
    "category": "adventure",
    "src": "/her/gallery/v_moment_15.jpg",
    "alt": "V - Garden Sunlight & Red Saree",
    "description": "Standing against the open sky and lush greenery.",
    "compliment": "Red is truly your color. It matches the warmth of your spirit.",
    "emotionVibe": "Crimson Flame \ud83c\udf39",
    "accentColor": "#B91C1C",
    "loveNote": "November 29th & Every Day \u2014 Red is truly your color. It matches the warmth of your spirit.",
    "aspect": "portrait"
  },
  {
    "id": "moment-16",
    "title": "Laughter Behind Hands",
    "category": "casual",
    "src": "/her/gallery/v_moment_16.jpg",
    "alt": "V - Laughter Behind Hands",
    "description": "Bursting into uncontrollable giggles and hiding your face.",
    "compliment": "Your laughter is the sweetest music in this entire universe.",
    "emotionVibe": "Pure Joy \ud83d\ude02",
    "accentColor": "#F97316",
    "loveNote": "November 29th & Every Day \u2014 Your laughter is the sweetest music in this entire universe.",
    "aspect": "square"
  },
  {
    "id": "moment-17",
    "title": "Playful Bunny Ears",
    "category": "casual",
    "src": "/her/gallery/v_moment_17.jpg",
    "alt": "V - Playful Bunny Ears",
    "description": "Silly face with the cute playful filter.",
    "compliment": "I love that behind the quiet grace, you have this wonderfully silly side.",
    "emotionVibe": "Adorable Spirit \ud83d\udc30",
    "accentColor": "#FB923C",
    "loveNote": "November 29th & Every Day \u2014 I love that behind the quiet grace, you have this wonderfully silly side.",
    "aspect": "portrait"
  },
  {
    "id": "moment-18",
    "title": "Temple Steps & Gray Elegance",
    "category": "celebration",
    "src": "/her/gallery/v_moment_18.jpg",
    "alt": "V - Temple Steps & Gray Elegance",
    "description": "Traditional look with your classic bindi.",
    "compliment": "No matter how simple the day, you make it look grand.",
    "emotionVibe": "Serene Grace \ud83c\udfdb\ufe0f",
    "accentColor": "#475569",
    "loveNote": "November 29th & Every Day \u2014 No matter how simple the day, you make it look grand.",
    "aspect": "square"
  },
  {
    "id": "moment-19",
    "title": "Pink Flower Crown",
    "category": "casual",
    "src": "/her/gallery/v_moment_19.jpg",
    "alt": "V - Pink Flower Crown",
    "description": "Filter selfie with sweet flower coronet.",
    "compliment": "Flower filters were made for you, but you outshine all of them.",
    "emotionVibe": "Bloom & Petals \ud83c\udf3a",
    "accentColor": "#F43F5E",
    "loveNote": "November 29th & Every Day \u2014 Flower filters were made for you, but you outshine all of them.",
    "aspect": "portrait"
  },
  {
    "id": "moment-20",
    "title": "Sun Kiss on the Cheek",
    "category": "portrait",
    "src": "/her/gallery/v_moment_20.jpg",
    "alt": "V - Sun Kiss on the Cheek",
    "description": "Golden afternoon sun touching your cheek and hair.",
    "compliment": "The sun was just doing what everyone else wishes they could: admiring you.",
    "emotionVibe": "Sun-Kissed \u2600\ufe0f",
    "accentColor": "#D97706",
    "loveNote": "November 29th & Every Day \u2014 The sun was just doing what everyone else wishes they could: admiring you.",
    "aspect": "square"
  },
  {
    "id": "moment-21",
    "title": "Car Ride Candid Smile",
    "category": "adventure",
    "src": "/her/gallery/v_moment_21.jpg",
    "alt": "V - Car Ride Candid Smile",
    "description": "Breezy hair and wide smile while on the road.",
    "compliment": "Life is a journey, and having known you makes the whole ride worthwhile.",
    "emotionVibe": "Wanderlust Smile \ud83d\ude97",
    "accentColor": "#0EA5E9",
    "loveNote": "November 29th & Every Day \u2014 Life is a journey, and having known you makes the whole ride worthwhile.",
    "aspect": "portrait"
  },
  {
    "id": "moment-22",
    "title": "Hands on Cheeks Cuteness",
    "category": "casual",
    "src": "/her/gallery/v_moment_22.jpg",
    "alt": "V - Hands on Cheeks Cuteness",
    "description": "Holding your face with cute sparkles.",
    "compliment": "Could anyone in this world be more precious than you?",
    "emotionVibe": "Baby Face Charm \ud83d\udc96",
    "accentColor": "#E11D48",
    "loveNote": "November 29th & Every Day \u2014 Could anyone in this world be more precious than you?",
    "aspect": "square"
  },
  {
    "id": "moment-23",
    "title": "The Cute Pout",
    "category": "casual",
    "src": "/her/gallery/v_moment_23.jpg",
    "alt": "V - The Cute Pout",
    "description": "The signature funny pout face.",
    "compliment": "Even when you make funny faces, you are the prettiest girl in the world.",
    "emotionVibe": "Playful Mischief \ud83d\ude1c",
    "accentColor": "#8B5CF6",
    "loveNote": "November 29th & Every Day \u2014 Even when you make funny faces, you are the prettiest girl in the world.",
    "aspect": "portrait"
  },
  {
    "id": "moment-24",
    "title": "Black & White Heart Frame",
    "category": "intimate",
    "src": "/her/gallery/v_moment_24.jpg",
    "alt": "V - Black & White Heart Frame",
    "description": "Monochrome smile framed in floating hearts.",
    "compliment": "Even stripped of all color, your beauty is blinding.",
    "emotionVibe": "Timeless Noir \ud83d\udda4",
    "accentColor": "#1E293B",
    "loveNote": "November 29th & Every Day \u2014 Even stripped of all color, your beauty is blinding.",
    "aspect": "square"
  },
  {
    "id": "moment-25",
    "title": "Mirror Glow in Maroon",
    "category": "portrait",
    "src": "/her/gallery/v_moment_25.jpg",
    "alt": "V - Mirror Glow in Maroon",
    "description": "Admiring your traditional attire in the full mirror.",
    "compliment": "The mirror must feel lucky every time you stand in front of it.",
    "emotionVibe": "Mirror Romance \ud83e\ude9e",
    "accentColor": "#831843",
    "loveNote": "November 29th & Every Day \u2014 The mirror must feel lucky every time you stand in front of it.",
    "aspect": "portrait"
  },
  {
    "id": "moment-26",
    "title": "Golden Saree at the Door",
    "category": "celebration",
    "src": "/her/gallery/v_moment_26.jpg",
    "alt": "V - Golden Saree at the Door",
    "description": "Standing tall with yellow pleats and flower thoranams.",
    "compliment": "You bring light to every room you enter.",
    "emotionVibe": "Golden Entrance \ud83d\udeaa",
    "accentColor": "#A16207",
    "loveNote": "November 29th & Every Day \u2014 You bring light to every room you enter.",
    "aspect": "square"
  },
  {
    "id": "moment-27",
    "title": "Temple Courtyard Smile",
    "category": "celebration",
    "src": "/her/gallery/v_moment_27.jpg",
    "alt": "V - Temple Courtyard Smile",
    "description": "Dressed in festival silk, standing proud.",
    "compliment": "Every festival is brighter with you celebrating it.",
    "emotionVibe": "Festive Bliss \ud83c\udf8a",
    "accentColor": "#047857",
    "loveNote": "November 29th & Every Day \u2014 Every festival is brighter with you celebrating it.",
    "aspect": "portrait"
  },
  {
    "id": "moment-28",
    "title": "Braid Over the Shoulder",
    "category": "portrait",
    "src": "/her/gallery/v_moment_28.jpg",
    "alt": "V - Braid Over the Shoulder",
    "description": "Classic traditional braid and innocent eyes.",
    "compliment": "The essence of traditional Indian beauty, perfectly embodied in you.",
    "emotionVibe": "Classic Indian Grace \ud83c\udf3e",
    "accentColor": "#1E3A8A",
    "loveNote": "November 29th & Every Day \u2014 The essence of traditional Indian beauty, perfectly embodied in you.",
    "aspect": "square"
  },
  {
    "id": "moment-29",
    "title": "Breeze in the Trees",
    "category": "adventure",
    "src": "/her/gallery/v_moment_29.jpg",
    "alt": "V - Breeze in the Trees",
    "description": "Resting in the garden shade under the blue sky.",
    "compliment": "Peace looks so good on you.",
    "emotionVibe": "Summer Serenity \ud83c\udf43",
    "accentColor": "#10B981",
    "loveNote": "November 29th & Every Day \u2014 Peace looks so good on you.",
    "aspect": "portrait"
  },
  {
    "id": "moment-30",
    "title": "B&W Dreamy Glance",
    "category": "dream",
    "src": "/her/gallery/v_moment_30.jpg",
    "alt": "V - B&W Dreamy Glance",
    "description": "Soft black and white gaze with quiet thoughts.",
    "compliment": "I wonder where your thoughts were drifting in this moment.",
    "emotionVibe": "Whispered Thoughts \ud83d\udcad",
    "accentColor": "#334155",
    "loveNote": "November 29th & Every Day \u2014 I wonder where your thoughts were drifting in this moment.",
    "aspect": "square"
  },
  {
    "id": "moment-31",
    "title": "Blue Kurti by the Car",
    "category": "casual",
    "src": "/her/gallery/v_moment_31.jpg",
    "alt": "V - Blue Kurti by the Car",
    "description": "Casual elegance on a weekend outing.",
    "compliment": "Even in a casual kurti, you look like a queen.",
    "emotionVibe": "Sky Blue Calm \ud83d\ude99",
    "accentColor": "#0284C7",
    "loveNote": "November 29th & Every Day \u2014 Even in a casual kurti, you look like a queen.",
    "aspect": "portrait"
  },
  {
    "id": "moment-32",
    "title": "Childhood Temple Feast",
    "category": "intimate",
    "src": "/her/gallery/v_moment_32.jpg",
    "alt": "V - Childhood Temple Feast",
    "description": "Old memory as a little girl with bright eyes in green.",
    "compliment": "From a little girl with a big smile to the stunning woman you are today.",
    "emotionVibe": "Sweet Nostalgia \ud83c\udf6d",
    "accentColor": "#16A34A",
    "loveNote": "November 29th & Every Day \u2014 From a little girl with a big smile to the stunning woman you are today.",
    "aspect": "square"
  },
  {
    "id": "moment-33",
    "title": "Curious Animal Encounter",
    "category": "adventure",
    "src": "/her/gallery/v_moment_33.jpg",
    "alt": "V - Curious Animal Encounter",
    "description": "Watching the deer through the mesh fence with wide eyes.",
    "compliment": "Your kindness extends to every living thing. That's why you are special.",
    "emotionVibe": "Gentle Soul \ud83e\udd8c",
    "accentColor": "#65A30D",
    "loveNote": "November 29th & Every Day \u2014 Your kindness extends to every living thing. That's why you are special.",
    "aspect": "portrait"
  },
  {
    "id": "moment-34",
    "title": "Rooftop Breeze in Silk",
    "category": "portrait",
    "src": "/her/gallery/v_moment_34.jpg",
    "alt": "V - Rooftop Breeze in Silk",
    "description": "Sitting on the terrace with wind in your hair.",
    "compliment": "You and open skies belong together.",
    "emotionVibe": "Open Horizons \ud83c\udf24\ufe0f",
    "accentColor": "#0D9488",
    "loveNote": "November 29th & Every Day \u2014 You and open skies belong together.",
    "aspect": "square"
  },
  {
    "id": "moment-35",
    "title": "Peeking Behind Leaves",
    "category": "playful",
    "src": "/her/gallery/v_moment_35.jpg",
    "alt": "V - Peeking Behind Leaves",
    "description": "Hiding behind green branches with a shy smile.",
    "compliment": "Playing peek-a-boo with the world... you are utterly charming.",
    "emotionVibe": "Secret Hideaway \ud83c\udf3f",
    "accentColor": "#059669",
    "loveNote": "November 29th & Every Day \u2014 Playing peek-a-boo with the world... you are utterly charming.",
    "aspect": "portrait"
  },
  {
    "id": "moment-36",
    "title": "Lilac Dream Close-up",
    "category": "dream",
    "src": "/her/gallery/v_moment_36.jpg",
    "alt": "V - Lilac Dream Close-up",
    "description": "Dreamy lavender-tinted soft portrait.",
    "compliment": "You look like a fairy that stepped out of a bedtime story.",
    "emotionVibe": "Lavender Whisper \ud83d\udc9c",
    "accentColor": "#9333EA",
    "loveNote": "November 29th & Every Day \u2014 You look like a fairy that stepped out of a bedtime story.",
    "aspect": "square"
  },
  {
    "id": "moment-37",
    "title": "Earrings & Kundan Necklace",
    "category": "celebration",
    "src": "/her/gallery/v_moment_37.jpg",
    "alt": "V - Earrings & Kundan Necklace",
    "description": "Jeweled in gold and smiling with your whole heart.",
    "compliment": "Gold ornament has no value compared to the treasure of your smile.",
    "emotionVibe": "Jewel of My Heart \ud83d\udc8d",
    "accentColor": "#D97706",
    "loveNote": "November 29th & Every Day \u2014 Gold ornament has no value compared to the treasure of your smile.",
    "aspect": "portrait"
  },
  {
    "id": "moment-38",
    "title": "Pink Blouse Braid Glow",
    "category": "celebration",
    "src": "/her/gallery/v_moment_38.jpg",
    "alt": "V - Pink Blouse Braid Glow",
    "description": "Festive pink blouse and yellow tikka on forehead.",
    "compliment": "Celebrations are just celebrations, but you turn them into poetry.",
    "emotionVibe": "Aura of Joy \ud83c\udf38",
    "accentColor": "#DB2777",
    "loveNote": "November 29th & Every Day \u2014 Celebrations are just celebrations, but you turn them into poetry.",
    "aspect": "square"
  },
  {
    "id": "moment-39",
    "title": "Blushing Smile at the Camera",
    "category": "intimate",
    "src": "/her/gallery/v_moment_39.jpg",
    "alt": "V - Blushing Smile at the Camera",
    "description": "That shy, sweet blush looking into the lens.",
    "compliment": "The kind of blush that makes a heart skip ten beats at once.",
    "emotionVibe": "Secret Blush \ud83d\ude33",
    "accentColor": "#F43F5E",
    "loveNote": "November 29th & Every Day \u2014 The kind of blush that makes a heart skip ten beats at once.",
    "aspect": "portrait"
  },
  {
    "id": "moment-40",
    "title": "Waving Hello with a Grin",
    "category": "casual",
    "src": "/her/gallery/v_moment_40.jpg",
    "alt": "V - Waving Hello with a Grin",
    "description": "Motion blur wave with an excited face.",
    "compliment": "Hello to the girl who made my entire life brighter.",
    "emotionVibe": "Wave of Sunshine \ud83d\udc4b",
    "accentColor": "#38BDF8",
    "loveNote": "November 29th & Every Day \u2014 Hello to the girl who made my entire life brighter.",
    "aspect": "square"
  },
  {
    "id": "moment-41",
    "title": "Sunset Rooftop Peace",
    "category": "dream",
    "src": "/her/gallery/v_moment_41.jpg",
    "alt": "V - Sunset Rooftop Peace",
    "description": "Watching the dusk settle over the city.",
    "compliment": "May your evenings always be as calm and serene as this.",
    "emotionVibe": "Twilight Glow \ud83c\udf07",
    "accentColor": "#F59E0B",
    "loveNote": "November 29th & Every Day \u2014 May your evenings always be as calm and serene as this.",
    "aspect": "portrait"
  },
  {
    "id": "moment-42",
    "title": "Laughing with Sister/Cousin",
    "category": "casual",
    "src": "/her/gallery/v_moment_42.jpg",
    "alt": "V - Laughing with Sister/Cousin",
    "description": "Sharing an inside joke and giggling together.",
    "compliment": "Seeing you happy with family fills my soul with peace.",
    "emotionVibe": "Family Laughs \ud83d\udc6d",
    "accentColor": "#EC4899",
    "loveNote": "November 29th & Every Day \u2014 Seeing you happy with family fills my soul with peace.",
    "aspect": "square"
  },
  {
    "id": "moment-43",
    "title": "Car Hood Seated Pose",
    "category": "adventure",
    "src": "/her/gallery/v_moment_43.jpg",
    "alt": "V - Car Hood Seated Pose",
    "description": "Perched casually on the car with confidence.",
    "compliment": "Adventurous, fearless, and always uniquely you.",
    "emotionVibe": "On the Road \ud83d\udee3\ufe0f",
    "accentColor": "#6366F1",
    "loveNote": "November 29th & Every Day \u2014 Adventurous, fearless, and always uniquely you.",
    "aspect": "portrait"
  },
  {
    "id": "moment-44",
    "title": "Soft Traditional Gaze",
    "category": "portrait",
    "src": "/her/gallery/v_moment_44.jpg",
    "alt": "V - Soft Traditional Gaze",
    "description": "Head resting gently, watching quietly.",
    "compliment": "You don't need words to make your presence felt.",
    "emotionVibe": "Gentle Presence \ud83d\udd4a\ufe0f",
    "accentColor": "#64748B",
    "loveNote": "November 29th & Every Day \u2014 You don't need words to make your presence felt.",
    "aspect": "square"
  },
  {
    "id": "moment-45",
    "title": "Yellow Silk Dupatta Flow",
    "category": "celebration",
    "src": "/her/gallery/v_moment_45.jpg",
    "alt": "V - Yellow Silk Dupatta Flow",
    "description": "Silk dupatta draping gracefully around your shoulder.",
    "compliment": "Every fold of that saree tells a story of elegance.",
    "emotionVibe": "Silken Dreams \ud83d\udc9b",
    "accentColor": "#EAB308",
    "loveNote": "November 29th & Every Day \u2014 Every fold of that saree tells a story of elegance.",
    "aspect": "portrait"
  },
  {
    "id": "moment-46",
    "title": "Green Border Elegance",
    "category": "celebration",
    "src": "/her/gallery/v_moment_46.jpg",
    "alt": "V - Green Border Elegance",
    "description": "Sitting gracefully in traditional silk borders.",
    "compliment": "You carry our roots and heritage with such beauty.",
    "emotionVibe": "Heritage Bloom \ud83e\udd7b",
    "accentColor": "#059669",
    "loveNote": "November 29th & Every Day \u2014 You carry our roots and heritage with such beauty.",
    "aspect": "square"
  },
  {
    "id": "moment-47",
    "title": "Festive Bindi Close-up",
    "category": "portrait",
    "src": "/her/gallery/v_moment_47.jpg",
    "alt": "V - Festive Bindi Close-up",
    "description": "Focus on your radiant eyes and neat bindi.",
    "compliment": "Your eyes hold galaxies of kindness.",
    "emotionVibe": "Galaxy in Her Eyes \u2728",
    "accentColor": "#4338CA",
    "loveNote": "November 29th & Every Day \u2014 Your eyes hold galaxies of kindness.",
    "aspect": "portrait"
  },
  {
    "id": "moment-48",
    "title": "Golden Sunlight on Hair",
    "category": "dream",
    "src": "/her/gallery/v_moment_48.jpg",
    "alt": "V - Golden Sunlight on Hair",
    "description": "Afternoon glow highlighting your dark curls.",
    "compliment": "Your hair caught in golden hour... pure poetry.",
    "emotionVibe": "Golden Hour Glow \ud83c\udf05",
    "accentColor": "#B45309",
    "loveNote": "November 29th & Every Day \u2014 Your hair caught in golden hour... pure poetry.",
    "aspect": "square"
  },
  {
    "id": "moment-49",
    "title": "Outdoor Wedding Smile",
    "category": "celebration",
    "src": "/her/gallery/v_moment_49.jpg",
    "alt": "V - Outdoor Wedding Smile",
    "description": "Attending a wedding with your lovely smile.",
    "compliment": "The most beautiful guest at every celebration, always.",
    "emotionVibe": "Wedding Sparkle \ud83d\udc92",
    "accentColor": "#BE185D",
    "loveNote": "November 29th & Every Day \u2014 The most beautiful guest at every celebration, always.",
    "aspect": "portrait"
  },
  {
    "id": "moment-50",
    "title": "Simple & Sweet Day",
    "category": "casual",
    "src": "/her/gallery/v_moment_50.jpg",
    "alt": "V - Simple & Sweet Day",
    "description": "A quiet, candid capture of your everyday self.",
    "compliment": "Simple days with you in the world are the best days.",
    "emotionVibe": "Everyday Magic \ud83d\udcab",
    "accentColor": "#0284C7",
    "loveNote": "November 29th & Every Day \u2014 Simple days with you in the world are the best days.",
    "aspect": "square"
  },
  {
    "id": "moment-51",
    "title": "Eyes Full of Hope",
    "category": "portrait",
    "src": "/her/gallery/v_moment_51.jpg",
    "alt": "V - Eyes Full of Hope",
    "description": "Looking directly with pure optimism.",
    "compliment": "May that optimism never fade from your beautiful eyes.",
    "emotionVibe": "Endless Hope \ud83c\udf08",
    "accentColor": "#2563EB",
    "loveNote": "November 29th & Every Day \u2014 May that optimism never fade from your beautiful eyes.",
    "aspect": "portrait"
  },
  {
    "id": "moment-52",
    "title": "Sweet Nose Stud Shine",
    "category": "intimate",
    "src": "/her/gallery/v_moment_52.jpg",
    "alt": "V - Sweet Nose Stud Shine",
    "description": "That tiny silver stud shining in the light.",
    "compliment": "That little nose pin is the cutest thing on this planet.",
    "emotionVibe": "Little Sparkle \ud83d\udc8e",
    "accentColor": "#475569",
    "loveNote": "November 29th & Every Day \u2014 That little nose pin is the cutest thing on this planet.",
    "aspect": "square"
  },
  {
    "id": "moment-53",
    "title": "Heartwarming Genuine Smile",
    "category": "intimate",
    "src": "/her/gallery/v_moment_53.jpg",
    "alt": "V - Heartwarming Genuine Smile",
    "description": "The real, unposed, true smile that I fell for.",
    "compliment": "This is the smile that started a love story that will last a lifetime.",
    "emotionVibe": "The One & Only \u2764\ufe0f",
    "accentColor": "#DC2626",
    "loveNote": "November 29th & Every Day \u2014 This is the smile that started a love story that will last a lifetime.",
    "aspect": "portrait"
  },
  {
    "id": "moment-54",
    "title": "Forever in My Heart",
    "category": "intimate",
    "src": "/her/gallery/v_moment_54.jpg",
    "alt": "V - Forever in My Heart",
    "description": "Looking gently into the distance.",
    "compliment": "From April 14, 2017 to every tomorrow... you will always be cherished.",
    "emotionVibe": "Forever Yours \u267e\ufe0f",
    "accentColor": "#2563EB",
    "loveNote": "November 29th & Every Day \u2014 From April 14, 2017 to every tomorrow... you will always be cherished.",
    "aspect": "square"
  },
  {
    "id": "moment-55",
    "title": "Happy Birthday Dearest V",
    "category": "celebration",
    "src": "/her/gallery/v_moment_55.jpg",
    "alt": "V - Happy Birthday Dearest V",
    "description": "Radiating beauty on your special day.",
    "compliment": "Wishing you all the joy, love, peace, and dreams in this universe. Happy Birthday!",
    "emotionVibe": "Birthday Queen \ud83c\udf82",
    "accentColor": "#EC4899",
    "loveNote": "November 29th & Every Day \u2014 Wishing you all the joy, love, peace, and dreams in this universe. Happy Birthday!",
    "aspect": "portrait"
  }
];


export const OPEN_WHEN_LETTERS: OpenWhenLetter[] = [
  {
    id: 'open-my-dearest-v',
    title: 'My Dearest V — The Birthday Letter 🎂',
    envelopeColor: 'from-rose-100 to-pink-200 dark:from-rose-950/40 dark:to-pink-950/40',
    icon: '💖',
    dateBadge: 'November 29th',
    preview: 'From the moment I first saw you on 14-04-2017, my world has carried your smile...',
    content: `My Dearest V,\n\nFrom the moment I first saw you, my world has carried your smile, your voice, and your presence in its every corner. You’ve been shaping my life without even knowing it.\n\nOn your birthday, I don’t want to wish you the usual things. I want to wish you a kind of happiness that stays with you quietly, like a soft light in your heart… the kind that never leaves you, even on the days when life feels heavy.\n\nI pray that every dream you hold finds its way to you gently… that life gives you more love, more peace, and more reasons to smile.\n\nI may not be the one beside you right now, but you’ll always be the one inside my heart.\n\nHappy Birthday, the girl I’ve loved since the very first glance.\nAlways yours, quietly and endlessly. 🤍`,
    associatedPhoto: '/her/banner_traditional.jpg',
  },
  {
    id: 'open-you-deserve-better',
    title: 'When You Said “You Deserve Better” 🕊️',
    envelopeColor: 'from-amber-100 to-rose-100 dark:from-stone-800 dark:to-stone-900',
    icon: '✨',
    dateBadge: 'October 31, 2025',
    preview: 'You said I deserve better… but please let me tell you the truth...',
    content: `You once told me that I deserve better.\n\nI know you said it with care, and I know you said you regret not being able to return the love I give you. But please understand this with all your heart:\n\n"Better" doesn't exist for me.\n\nI never loved you because I wanted something in return. I love you because you are you. Your smile, your kindness, your existence… every part of you is precious to me.\n\nIt was you from the first time I saw you boarding that bus on April 14, 2017. And it will be you in every lifetime.\n\nBeing in your life, even as just your friend, is a blessing I will always cherish. 💖`,
    associatedPhoto: '/her/hero_portrait.jpg',
  },
  {
    id: 'open-having-a-bad-day',
    title: 'Open when you had a tiring or heavy day 🌧️',
    envelopeColor: 'from-stone-100 to-rose-100 dark:from-stone-900 dark:to-stone-800',
    icon: '☕',
    dateBadge: 'Anytime You Need Rest',
    preview: 'Take a deep breath. Drop your shoulders. Read this...',
    content: `Hey beautiful,\n\nIf today was heavy, frustrating, or draining, close your eyes for a moment, take a long, deep breath, and let it out.\n\nRemember that one rough day does not take away from how strong, gentle, and wonderfully made you are. You do so much, you care so deeply, and you carry yourself through things even when it feels overwhelming.\n\nDon't be hard on yourself tonight. Wrap yourself in your softest blanket, drink something warm, and remember: tomorrow is a brand new sunrise, and someone out here is always praying for your happiness.\n\nYou did great today. Rest now. 🤍`,
    associatedPhoto: '/her/candid_intimate.jpg',
  },
  {
    id: 'open-doubt-how-pretty',
    title: 'Open when you doubt how pretty you are 🌸',
    envelopeColor: 'from-pink-100 to-rose-200 dark:from-pink-950/40 dark:to-rose-950/40',
    icon: '👑',
    dateBadge: 'Mirror Reminder',
    preview: 'Allow me to remind you of what my eyes see every single day...',
    content: `Are you kidding me right now?\n\nLook through this scrapbook! Look at your radiant smile in that purple silk saree, the gentle wind playing with your hair on the rooftop, that sweet little nose stud, the bindi that looks like it was made exclusively for your forehead, and the way your eyes sparkle when you laugh genuinely.\n\nYou have the kind of beauty that doesn't just catch eyes—it stays in people's hearts forever. You are stunning, inside and out. Never, ever doubt it for a single second.\n\nYou are, quite simply, breathtaking. 💖`,
    associatedPhoto: '/her/avatar.jpg',
  },
  {
    id: 'open-for-a-secret-wish',
    title: 'Open for a secret wish for your future 🌟',
    envelopeColor: 'from-sky-100 to-indigo-100 dark:from-sky-950/40 dark:to-indigo-950/40',
    icon: '🌠',
    dateBadge: 'For Your Dreams',
    preview: 'A quiet blessing for every hope your heart is carrying...',
    content: `To the girl with big dreams and a gentle heart:\n\nMay every goal you are working toward unfold for you with grace. May you find people who appreciate your genuine kindness. May you always have reasons to laugh till your stomach hurts, places to explore with wind in your hair, and peace in your heart.\n\nYou deserve every good, beautiful, and wonderful thing life has to offer.\n\nKeep shining. The world is so much better with you in it. 🕊️`,
    associatedPhoto: '/her/pastel_dream.jpg',
  },
];

export const CUTE_COMPLIMENTS = [
  "From 14-04-2017 to forever — you are my one and only.",
  "Your smile in that purple saree is etched into my soul.",
  "Better doesn't exist for me... it has always been you.",
  "Your laughter on the car hood is my favorite sound in the world.",
  "Happy Birthday, the girl I’ve loved since the very first glance.",
  "You make the simplest days feel like golden memories.",
];
