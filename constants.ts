import { GalleryImage, Reason } from './types';

export const APP_CONTENT = {
  hero: {
    greeting: "Happy Birthday Baunii!",
    subtext: "To the best support, the chaos coordinator, and my favorite Telugu teacher.",
    date: "January 14th",
  },
  reasons: [
    {
      id: '1',
      title: "The Ultimate Support",
      description: "Whether it's healing me in Mobile Legends or cheering me up IRL, you're always there with the assist.",
      icon: 'game',
      color: 'bg-blue-100',
    },
    {
      id: '2',
      title: "Chaos Energy",
      description: "Your brain-rot reels and random memes at 3 AM keep life interesting. Never change your skibidi vibe.",
      icon: 'star',
      color: 'bg-yellow-100',
    },
    {
      id: '3',
      title: "Guru Baunii",
      description: "Teaching me Telugu with the patience of a saint (even when I butcher the pronunciation).",
      icon: 'book',
      color: 'bg-purple-100',
    },
    {
      id: '4',
      title: "Pocket Edition",
      description: "Standing proud at 5'2\". Scientifically proven that smaller hitboxes are harder to hit. You aren't short, you're just concentrated awesome.",
      icon: 'ruler',
      color: 'bg-red-100',
    },
  ] as Reason[],
  message: {
    title: "A Note for You",
    body: `Hey Srilu!
    
    Happy 20th Birthday! 🎉
    
    You're finally out of your teens! Welcome to the 20s club. I wanted to make something special for you because you truly deserve it. It's rare to find someone who matches my energy so perfectly—from our chaotic duo plays in Mobile Legends to laughing at the most random things on the internet.
    
    Thank you for being such an amazing friend, a patient teacher, and the best support player a carry could ask for.
    
    I know you claim 5'2" is a "perfect height," and honestly? You might be right. You’re perfectly portable and at the perfect height to tie my shoelaces (just kidding, please don't kill me).
    
    May your 20th year be filled with victories, good food, and absolutely zero lag.
    
    Keep shining, Baunii! 🌟`,
    signature: "- Your Carry & Friend"
  }
};

// Update these URLs with the actual image files or base64 strings
export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'img1',
    url: '/images/gallery-1.jpeg',
    caption: "Blue Vibes & Better Support 💙",
    rotation: -2
  },
  {
    id: 'img2',
    url: '/images/gallery-2.jpeg',
    caption: "That 20-year-old Glow ✨",
    rotation: 3
  },
  {
    id: 'img3',
    url: '/images/gallery-3.jpeg',
    caption: "The Chaos Coordinator 👑",
    rotation: -1
  },
  {
    id: 'img4',
    url: '/images/gallery-4.jpeg',
    caption: "Planning the next Duo Win 🎮",
    rotation: 2
  },
  {
    id: 'img5',
    url: '/images/gallery-5.jpeg',
    caption: "Birthday Queen 👸",
    rotation: -1.5
  }
];
