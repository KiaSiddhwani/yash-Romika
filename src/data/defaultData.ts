import galleryHaldiImg from '../assets/images/gallery_haldi_1796114099430.jpg';
import galleryMehendiImg from '../assets/images/gallery_mehendi_1796114099108.jpg';
import gallerySangeetImg from '../assets/images/gallery_sangeet_1796114100331.jpg';
import galleryMandapImg from '../assets/images/gallery_mandap_1796114100941.jpg';
import { AnimationLevel, InvitationData } from '../types/invitation';

export function getDefaultAnimationLevel(): AnimationLevel {
  if (typeof window === 'undefined') return 'full';
  try {
    const nav = navigator as Navigator & { deviceMemory?: number };
    const lowMemory = typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 4;
    const verySmallScreen = window.innerWidth < 400;
    if (lowMemory || verySmallScreen) return 'light';
  } catch {
    // ignore
  }
  return 'full';
}

export const DEFAULT_INVITATION_DATA: InvitationData = {
  couple: {
    hostSide: 'groom',
    groomName: 'Yash',
    brideName: 'Romika',
    groomFullName: 'Tushar Kudal',
    brideFullName: 'Monalisa Suntwal',
    groomParents: 'Mr Mukesh Rajdev & Roma Rajdev',
    brideParents: 'Mr Harish Ahuja & Padma Ahuja',
    tagline: 'We are getting married',
    hashtag: '#YaRo ki Yaari',
    heroImage: '/assets/aistudio/Elegant_South_Asian_Engagement_Portrait_320563bc.png',
    coverImage: '/assets/aistudio/Elegant_Floral_Arch_Wedding_Portrait_022934de.png',
    coverGreeting: 'invite_vid_ · Wedding Invitation',
  },
  wedding: {
    date: '2027-02-07',
    time: '10:00',
    celebrationStartNote: 'Celebrations begin 20 January 2027',
    city: 'Ujjain, Madhya Pradesh',
    invocationText: 'Shree Ganeshaya Namah',
    welcomeHeading: 'With Blessings & Joy',
    mainVenueName: 'Mittal Hotel & Resorts',
    mainVenueAddress:
      'Ring Road, Near Avanti Hospital, Nanakheda, Rishi Nagar, Ujjain, Madhya Pradesh 456010',
    mainVenueMapsLink:
      'https://www.google.com/maps/search/?api=1&query=Mittal+Hotel+Ujjain',
  },
  scratchCard: {
    enabled: true,
    foilColor: 'gold',
    promptText: 'Scratch to reveal the date ✨',
    revealMessage: 'Save the date! Two hearts, one forever.',
  },
  eventsLayout: 'scenes',
  events: [
    {
      id: 'evt-haldi',
      name: 'Haldi',
      date: '2027-02-06',
      time: '12:00',
      endTime: '15:00',
      description:
        'An afternoon bathed in golden turmeric blessings, marigold showers, and joyful family warmth.',
      dressCode: 'Attire - Pastel Shade',
      accentColor: '#F2B705',
      iconName: 'sun',
      imageUrl: '/assets/aistudio/Golden_Haldi_Celebration_Couple_cc937461.png',
      imagePosition: 'top',
    },
    {
      id: 'evt-sangeet',
      name: 'Sangeet Ceremony',
      date: '2027-02-06',
      time: '19:00',
      endTime: '23:00',
      description:
        'A vibrant evening of music, choreographed dances, and heartfelt celebration under the stars.',
      dressCode: 'Dress Code - Glitter & Glam',
      accentColor: '#C2185B',
      iconName: 'music',
      imageUrl: '/assets/aistudio/Elegant_Sangeet_Celebration_Portrait_8e31fc01.png',
      imagePosition: 'top',
    },
    {
      id: 'evt-dikh',
      name: 'Dikh',
      date: '2027-02-07',
      time: '11:00',
      endTime: '12:30',
      description:
        'A sacred morning ritual filled with prayers, blessings from elders, and auspicious beginnings.',
      dressCode: 'Dress Theme: No Restrictions – Dress Your Way!',
      accentColor: '#B8863B',
      iconName: 'flower',
      imageUrl: '/assets/aistudio/Groom_in_Ivory_Kurta_at_Wedding_Ceremony_a5e3603d.png',
      imagePosition: 'top',
    },
    {
      id: 'evt-baraat',
      name: 'Shagna Di Ghadi',
      date: '2027-02-07',
      time: '13:00',
      endTime: '16:00',
      description:
        'The groom’s joyful wedding procession arriving to music, dhol, and sacred pheras.',
      dressCode: 'Dress Theme: No Restrictions – Dress Your Way!',
      accentColor: '#8B1E2D',
      iconName: 'flame',
      imageUrl: '/assets/aistudio/Groom_s_Grand_Nighttime_Baraat_4f424d6f.png',
      imagePosition: 'top',
    },
    {
      id: 'evt-pheras',
      name: 'Din Shagna Da · Pheras',
      date: '2027-02-07',
      time: '16:00',
      endTime: '18:30',
      description:
        'The sacred wedding vows around the holy fire as two hearts unite in eternal love and blessings.',
      dressCode: 'Dress Theme: No Restrictions – Dress Your Way!',
      accentColor: '#A03232',
      iconName: 'flame',
      imageUrl: '/assets/aistudio/Golden_Indian_Wedding_Ceremony_Portrait_ba484cca.png',
      imagePosition: 'top',
    },
    {
      id: 'evt-reception',
      name: 'Grand Reception',
      date: '2027-02-07',
      time: '20:00',
      endTime: '23:30',
      description:
        'An elegant evening of dining, blessings, and warm toasts to celebrate the newlyweds.',
      dressCode: 'Dress Theme: No Restrictions – Dress Your Way!',
      accentColor: '#1F3A5F',
      iconName: 'sparkles',
      imageUrl: '/assets/aistudio/Elegant_Floral_Wedding_Portrait_f7917454.png',
      imagePosition: 'top',
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      url: galleryHaldiImg,
      caption: 'Golden Haldi Moments',
    },
    {
      id: 'gal-2',
      url: galleryMehendiImg,
      caption: 'Mehendi & Jasmine',
    },
    {
      id: 'gal-3',
      url: gallerySangeetImg,
      caption: 'Sangeet Courtyard',
    },
    {
      id: 'gal-4',
      url: galleryMandapImg,
      caption: 'The Wedding Mandap',
    },
  ],
  photos: {
    title: 'Get Your Photos & Videos',
    description:
      'After the celebrations, find all your photos and videos from the wedding. Take a quick selfie on Kwikpic and get only the photos you are in.',
    kwikUrl: 'https://kwikpic.in',
    qrImageUrl: '',
  },
  gifts: {
    qrImageUrl: '',
    upiId: 'tushar.monalisa@okicici',
    accountNote: 'Tushar Kudal & Monalisa Suntwal',
    message:
      'Your presence, prayers, and warm wishes are the greatest gifts we could ever ask for. Should you wish to bless us with a shagun token, you may scan or copy the UPI details below.',
  },
  music: {
    mode: 'youtube',
    youtubeUrl: 'https://www.youtube.com/watch?v=tdGLInZJF9I',
    audioUrl: '',
    uploadedAudioDataUrl: '',
    trackTitle: 'Wedding Celebration Melody',
  },
  rsvp: {
    appsScriptUrl: 'https://script.google.com/macros/s/AKfycbyK33-0Dvx0s_XW1oVbRPmWWGvwIMIygqc9ybKf65n6B8RoF3yZo2DayT_46rDWIVJneQ/exec',
    sheetUrl: '',
    deadlineDate: '2027-01-10',
    showEventCheckboxes: true,
    confirmationNote: 'Kindly confirm your presence so we can prepare a warm welcome for you.',
  },
  theme: {
    presetId: 'royal-maroon',
    backgroundStyle: 'pattern',
    backgroundImageUrl: '',
    fontPairId: 'playfair-jakarta',
    petalsEnabled: true,
    animationLevel: getDefaultAnimationLevel(),
  },
  settings: {
    previewMode: false,
    editPin: '',
  },
};
