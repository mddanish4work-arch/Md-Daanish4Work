import React, { useState, useEffect, useRef } from 'react';
import profileAvatarImg from './assets/images/regenerated_image_1786822251750.jpg';
import { AdduChatbot } from './components/AdduChatbot';
import { 
  GraduationCap, 
  MapPin, 
  Mail, 
  Send, 
  ExternalLink, 
  Copy, 
  Check, 
  BookOpen, 
  Compass, 
  Layers, 
  Video, 
  Camera, 
  Building2, 
  Mountain, 
  ArrowUpRight, 
  Clock, 
  ChevronRight, 
  Sparkles,
  FileCheck,
  Award,
  Users,
  Eye,
  CheckCircle2,
  Atom,
  PenTool,
  Trees,
  X,
  Globe,
  Trophy,
  Activity,
  Brain,
  Target,
  ShieldAlert,
  Heart,
  Calendar,
  Briefcase,
  Compass as CompassIcon,
  Play,
  Share2,
  Lightbulb,
  MessageSquare,
  Wrench,
  CheckCheck,
  Zap,
  Navigation,
  Gauge,
  Volume2,
  Fuel,
  Flame,
  FastForward,
  Bot
} from 'lucide-react';

export default function App() {
  // Form submission state
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Collaboration / Inquiry',
    message: ''
  });
  const [isAdduOpen, setIsAdduOpen] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'all' | 'engineering' | 'nature' | 'community'>('all');
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number | null>(null);
  const [isPlayingVideo, setIsPlayingVideo] = useState<boolean>(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState<boolean>(false);
  const [selectedHobby, setSelectedHobby] = useState<'badminton' | 'cricket' | 'carrom' | 'chess' | null>(null);
  const [hobbyTab, setHobbyTab] = useState<'why' | 'history' | 'geography' | 'rules'>('why');
  
  // Work, Initiatives, Skill & Competency state modals
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const [selectedCompetencyId, setSelectedCompetencyId] = useState<'structures' | 'fieldwork' | null>(null);
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState<boolean>(false);
  const [meetingBookingTab, setMeetingBookingTab] = useState<'draft' | 'whatsapp' | 'form'>('draft');
  const [copiedDraft, setCopiedDraft] = useState<boolean>(false);
  const [meetingForm, setMeetingForm] = useState({
    name: '',
    email: '',
    purpose: '1-on-1 Future Guidance & Mentorship',
    preferredTime: '',
    notes: ''
  });
  const [meetingSubmitted, setMeetingSubmitted] = useState<boolean>(false);

  // Cinematic Vehicle Journey Navigation System
  type JourneyVehicle = 'bike' | 'scorpio' | 'train' | 'plane' | 'fighterjet';

  interface NavItemConfig {
    id: string;
    label: string;
    targetId: string;
    vehicle: JourneyVehicle;
    vehicleName: string;
    badgeEmoji: string;
    accentColor: string;
    soundFx: string;
    thoughtPrompt: string;
    destinationTitle: string;
    speedEstimate: string;
  }

  const NAV_CONFIG: NavItemConfig[] = [
    {
      id: 'about',
      label: '/about',
      targetId: 'about',
      vehicle: 'bike',
      vehicleName: 'Royal Enfield Cruiser 350',
      badgeEmoji: '🏍️',
      accentColor: 'from-purple-500 to-indigo-500',
      soundFx: 'VROOOM! DUG-DUG-DUG 💨',
      thoughtPrompt: 'Need to explore the foundation story & bio... Kicking the Royal Enfield starter!',
      destinationTitle: 'About & Bio Overview',
      speedEstimate: '85 km/h'
    },
    {
      id: 'initiatives',
      label: '/endeavors',
      targetId: 'initiatives',
      vehicle: 'scorpio',
      vehicleName: 'Mahindra Scorpio 4x4 Expedition',
      badgeEmoji: '🚙',
      accentColor: 'from-amber-500 to-orange-500',
      soundFx: 'ROAAAR! 4x4 TORQUE ENGAGED 🌪️',
      thoughtPrompt: 'Navigating rough terrain for Book Drives, Mentorship & Expeditions... Revving the Scorpio!',
      destinationTitle: 'Works, Endeavors & Passions',
      speedEstimate: '110 km/h'
    },
    {
      id: 'skills',
      label: '/skills',
      targetId: 'skills',
      vehicle: 'train',
      vehicleName: 'Vande Bharat High-Speed Bullet Train',
      badgeEmoji: '🚆',
      accentColor: 'from-emerald-500 to-teal-500',
      soundFx: 'CHOOO-WHOOOSH! ⚡ 160 KM/H',
      thoughtPrompt: 'Accelerating into the Technical Engineering Arsenal & CAD modeling... High-speed rail activated!',
      destinationTitle: 'Technical Arsenal & Skills',
      speedEstimate: '160 km/h'
    },
    {
      id: 'media',
      label: '/media',
      targetId: 'media',
      vehicle: 'plane',
      vehicleName: 'Boeing 777 Trans-Continental Jet',
      badgeEmoji: '✈️',
      accentColor: 'from-pink-500 to-rose-500',
      soundFx: 'TURBINE SPOOLING! 🛫 GEAR UP',
      thoughtPrompt: 'Taking flight to check YouTube videos & Instagram visual channels... Cleared for takeoff!',
      destinationTitle: 'YouTube & Instagram Media Hub',
      speedEstimate: '880 km/h'
    },
    {
      id: 'community',
      label: '/nn-hub',
      targetId: 'community',
      vehicle: 'train',
      vehicleName: 'Hyper-Speed Magnetic Maglev',
      badgeEmoji: '📚',
      accentColor: 'from-blue-500 to-cyan-500',
      soundFx: 'MAGNETIC ACCELERATION! ⚡ 300 KM/H',
      thoughtPrompt: 'Heading straight into NN-HUB JEE/NEET study materials & resource archives!',
      destinationTitle: 'NN-HUB Academic Vault',
      speedEstimate: '320 km/h'
    },
    {
      id: 'contact',
      label: '/contact',
      targetId: 'contact',
      vehicle: 'fighterjet',
      vehicleName: 'Mach-3 Supersonic Stealth Fighter',
      badgeEmoji: '🚀',
      accentColor: 'from-purple-600 via-rose-500 to-amber-500',
      soundFx: 'AFTERBURNERS IGNITED! 💥 MACH 2.8',
      thoughtPrompt: 'Direct communication alert! Engaging supersonic afterburners to land in Danish\'s inbox!',
      destinationTitle: 'Direct Contact & Message Hub',
      speedEstimate: 'Mach 2.8 (3,400 km/h)'
    }
  ];

  interface JourneyStatus {
    isActive: boolean;
    config: NavItemConfig | null;
    phase: 'thinking' | 'accelerating' | 'arrived';
    progress: number;
  }

  const [journey, setJourney] = useState<JourneyStatus>({
    isActive: false,
    config: null,
    phase: 'thinking',
    progress: 0
  });

  const journeyTimerRef = useRef<{ t1?: NodeJS.Timeout; t2?: NodeJS.Timeout; t3?: NodeJS.Timeout }>({});

  const triggerNavJourney = (config: NavItemConfig) => {
    // Clear any ongoing timers
    if (journeyTimerRef.current.t1) clearTimeout(journeyTimerRef.current.t1);
    if (journeyTimerRef.current.t2) clearTimeout(journeyTimerRef.current.t2);
    if (journeyTimerRef.current.t3) clearTimeout(journeyTimerRef.current.t3);

    // Phase 1: Thinking & Setting Direction (0ms - 850ms)
    setJourney({
      isActive: true,
      config,
      phase: 'thinking',
      progress: 15
    });

    // Phase 2: Starting Vehicle & Full Throttle Acceleration (850ms - 2400ms)
    journeyTimerRef.current.t1 = setTimeout(() => {
      setJourney(prev => ({
        ...prev,
        phase: 'accelerating',
        progress: 60
      }));
    }, 850);

    // Phase 3: Arrival & Smooth Scroll (2400ms - 2900ms)
    journeyTimerRef.current.t2 = setTimeout(() => {
      setJourney(prev => ({
        ...prev,
        phase: 'arrived',
        progress: 100
      }));

      const targetEl = document.getElementById(config.targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        targetEl.classList.add('ring-2', 'ring-purple-400', 'transition-all', 'duration-1000');
        setTimeout(() => {
          targetEl.classList.remove('ring-2', 'ring-purple-400');
        }, 2000);
      }
    }, 2350);

    // End journey overlay
    journeyTimerRef.current.t3 = setTimeout(() => {
      setJourney(prev => ({
        ...prev,
        isActive: false
      }));
    }, 2900);
  };

  const skipJourney = () => {
    if (journeyTimerRef.current.t1) clearTimeout(journeyTimerRef.current.t1);
    if (journeyTimerRef.current.t2) clearTimeout(journeyTimerRef.current.t2);
    if (journeyTimerRef.current.t3) clearTimeout(journeyTimerRef.current.t3);

    if (journey.config) {
      const targetEl = document.getElementById(journey.config.targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    setJourney(prev => ({ ...prev, isActive: false }));
  };

  // Real-time IST clock for IIT Palakkad
  const [istTime, setIstTime] = useState<string>('');

  // -----------------------------------------------------------------
  // SITUATIONAL QUOTES ROTATOR (1-Minute interval, 10 quotes = 10 minutes loop)
  // -----------------------------------------------------------------
  interface SituationalQuote {
    id: number;
    situation: string;
    vibeTag: string;
    quote: string;
    authorOrContext: string;
    icon: string;
    color: string;
    badgeStyle: string;
    borderStyle: string;
    textColor: string;
    accentGlow: string;
  }

  const SITUATIONAL_QUOTES: SituationalQuote[] = [
    {
      id: 1,
      situation: "Structural Physics & IS-456 Standard",
      vibeTag: "🏗️ Structural Truth",
      quote: "“Gravity never takes a holiday, and neither does shear stress.”",
      authorOrContext: "IIT Palakkad Civil Core",
      icon: "🏗️",
      color: "purple",
      badgeStyle: "bg-purple-950/70 border-purple-500/40 text-purple-300",
      borderStyle: "hover:border-purple-400",
      textColor: "text-purple-300",
      accentGlow: "shadow-purple-900/30"
    },
    {
      id: 2,
      situation: "Palakkad Gap & Western Ghats Terrain",
      vibeTag: "🌲 Ghats Topography",
      quote: "“When the mountain slope gets steep, engineers build the path or conquer the ridge.”",
      authorOrContext: "Fieldwork Expedition Log",
      icon: "⛰️",
      color: "emerald",
      badgeStyle: "bg-emerald-950/70 border-emerald-500/40 text-emerald-300",
      borderStyle: "hover:border-emerald-400",
      textColor: "text-emerald-300",
      accentGlow: "shadow-emerald-900/30"
    },
    {
      id: 3,
      situation: "IITian Midnight Submission Sprint",
      vibeTag: "☕ IITian Alchemy",
      quote: "“Concrete gains compressive strength with time; so does an IITian before deadline.”",
      authorOrContext: "Night Lab Engineering",
      icon: "⚡",
      color: "amber",
      badgeStyle: "bg-amber-950/70 border-amber-500/40 text-amber-300",
      borderStyle: "hover:border-amber-400",
      textColor: "text-amber-300",
      accentGlow: "shadow-amber-900/30"
    },
    {
      id: 4,
      situation: "Biomimicry & Deep Nature Laws",
      vibeTag: "🍃 Deep Nature Observation",
      quote: "“Looking deep into nature is how humanity decoded structural mechanics.”",
      authorOrContext: "Natural Physics Philosophy",
      icon: "🌿",
      color: "teal",
      badgeStyle: "bg-teal-950/70 border-teal-500/40 text-teal-300",
      borderStyle: "hover:border-teal-400",
      textColor: "text-teal-300",
      accentGlow: "shadow-teal-900/30"
    },
    {
      id: 5,
      situation: "First-Principles Crisis Solving",
      vibeTag: "🧠 First-Principles",
      quote: "“A complex engineering crisis is just a simple physics puzzle wearing a scary mask.”",
      authorOrContext: "Problem Solving Mindset",
      icon: "🔬",
      color: "blue",
      badgeStyle: "bg-blue-950/70 border-blue-500/40 text-blue-300",
      borderStyle: "hover:border-blue-400",
      textColor: "text-blue-300",
      accentGlow: "shadow-blue-900/30"
    },
    {
      id: 6,
      situation: "NN-HUB Community & Student Impact",
      vibeTag: "🚀 NN-HUB Chain Reaction",
      quote: "“Empowering 1,000+ curious students isn’t a side task—it’s an unstoppable chain reaction.”",
      authorOrContext: "Community Leadership",
      icon: "💡",
      color: "indigo",
      badgeStyle: "bg-indigo-950/70 border-indigo-500/40 text-indigo-300",
      borderStyle: "hover:border-indigo-400",
      textColor: "text-indigo-300",
      accentGlow: "shadow-indigo-900/30"
    },
    {
      id: 7,
      situation: "Subsurface Geotech Grounding",
      vibeTag: "⚓ Deep Foundation",
      quote: "“High winds may sway the spire, but deep subterranean anchors keep the vision unshakable.”",
      authorOrContext: "Geotechnical Resilience",
      icon: "🛡️",
      color: "sky",
      badgeStyle: "bg-sky-950/70 border-sky-500/40 text-sky-300",
      borderStyle: "hover:border-sky-400",
      textColor: "text-sky-300",
      accentGlow: "shadow-sky-900/30"
    },
    {
      id: 8,
      situation: "Cinematic Media & Video Storytelling",
      vibeTag: "🎬 Creative Execution",
      quote: "“Great ideas without execution are daydreams; calculate the load and roll camera.”",
      authorOrContext: "Visual Media & Renders",
      icon: "🎥",
      color: "pink",
      badgeStyle: "bg-pink-950/70 border-pink-500/40 text-pink-300",
      borderStyle: "hover:border-pink-400",
      textColor: "text-pink-300",
      accentGlow: "shadow-pink-900/30"
    },
    {
      id: 9,
      situation: "Long-Horizon Sustainable Blueprints",
      vibeTag: "🌍 Decadal Blueprints",
      quote: "“We don't construct just for the semester; we engineer blueprints that outlast generations.”",
      authorOrContext: "Enduring Legacy",
      icon: "🏛️",
      color: "emerald",
      badgeStyle: "bg-emerald-950/70 border-emerald-500/40 text-emerald-300",
      borderStyle: "hover:border-emerald-400",
      textColor: "text-emerald-300",
      accentGlow: "shadow-emerald-900/30"
    },
    {
      id: 10,
      situation: "Relentless Discipline & Growth Engine",
      vibeTag: "🏆 Relentless Growth",
      quote: "“Consistency in practice turns raw curiosity into unshakeable mastery.”",
      authorOrContext: "Engineering & Athletic Mindset",
      icon: "🎯",
      color: "amber",
      badgeStyle: "bg-amber-950/70 border-amber-500/40 text-amber-300",
      borderStyle: "hover:border-amber-400",
      textColor: "text-amber-300",
      accentGlow: "shadow-amber-900/30"
    }
  ];

  const [activeQuoteIndex, setActiveQuoteIndex] = useState<number>(0);
  const [quoteSecondsLeft, setQuoteSecondsLeft] = useState<number>(60);
  const [isQuotePaused, setIsQuotePaused] = useState<boolean>(false);

  // 1-minute (60 seconds) interval timer + 10-minute continuous loop (10 quotes)
  useEffect(() => {
    if (isQuotePaused) return;

    const timer = setInterval(() => {
      setQuoteSecondsLeft((prev) => {
        if (prev <= 1) {
          // Advance to next situational quote in the 10-minute (10 quote) loop
          setActiveQuoteIndex((current) => (current + 1) % SITUATIONAL_QUOTES.length);
          return 60;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isQuotePaused]);

  const currentSituationalQuote = SITUATIONAL_QUOTES[activeQuoteIndex];

  const handleNextQuote = () => {
    setActiveQuoteIndex((prev) => (prev + 1) % SITUATIONAL_QUOTES.length);
    setQuoteSecondsLeft(60);
  };

  const handlePrevQuote = () => {
    setActiveQuoteIndex((prev) => (prev - 1 + SITUATIONAL_QUOTES.length) % SITUATIONAL_QUOTES.length);
    setQuoteSecondsLeft(60);
  };

  const IIT_PKD_MAPS_URL = "https://maps.app.goo.gl/ezetWZ2qdQpmUoyU8";
  const WHATSAPP_NUMBER = "8298127124";
  const WHATSAPP_FORMATTED = "+91 8298127124";
  const WHATSAPP_CHAT_URL = "https://wa.me/918298127124";
  const TELEGRAM_CHANNEL_URL = "https://t.me/JEE_NEET_NNHUB_OFFICIAL";
  const YOUTUBE_CHANNEL_URL = "https://www.youtube.com/@Md-DANISH-IITPKD";
  const YOUTUBE_VIDEO_ID = "SAmVvlrRhCY";
  const YOUTUBE_VIDEO_URL = "https://youtu.be/SAmVvlrRhCY?si=N23-fg4hj7Ej2o0h";

  const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/md_danishmasum_raja?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
  const INSTAGRAM_POSTS = [
    {
      id: "1",
      url: "https://www.instagram.com/p/Dah1jgcAfpl/?igsh=MW53cWsyZzk4MjZ3ZQ==",
      title: "Nature & Explorations",
      label: "View Post 1",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "2",
      url: "https://www.instagram.com/p/DbajxUuAcTQ/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      title: "Forte Kochi Heritage",
      label: "View Post 2",
      image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "3",
      url: "https://www.instagram.com/p/DVTGgCdAQe9/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      title: "Campus Moments & Spirit",
      label: "View Post 3",
      image: "https://images.unsplash.com/photo-1511497584788-87676104235f?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "4",
      url: "https://www.instagram.com/p/DWyCkFzCG94/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      title: "Architectural Vistas",
      label: "View Post 4",
      image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "5",
      url: "https://www.instagram.com/p/DWx8pj2iGib/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      title: "Heritage Archways",
      label: "View Post 5",
      image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=500&auto=format&fit=crop"
    },
    {
      id: "6",
      url: "https://www.instagram.com/p/DMieYGEIHRH/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==",
      title: "Summit Clouds & Horizons",
      label: "View Post 6",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=500&auto=format&fit=crop"
    }
  ];

  // Comprehensive Hobbies Encyclopedia Data
  const HOBBIES_DATA = {
    badminton: {
      id: 'badminton',
      name: 'Badminton',
      emoji: '🏸',
      category: 'Olympic Court Sport',
      tagline: 'The World’s Fastest Racket Sport — Reflexes, Agility & Aerodynamics',
      color: 'emerald',
      wikipediaUrl: 'https://en.wikipedia.org/wiki/Badminton',
      heroImage: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1000&auto=format&fit=crop',
      quickStats: {
        origin: 'Mid-19th Century (British India / Pune)',
        governingBody: 'Badminton World Federation (BWF)',
        olympicDebut: '1992 (Barcelona)',
        maxShuttleSpeed: '493 km/h (World Record Smash)'
      },
      whyPlay: [
        {
          title: 'Explosive Cardiovascular & Stamina Conditioning',
          detail: 'Burns up to 450–500 calories per hour. Continuous rapid lunges, vertical jumps, and sudden directional shifts train aerobic capacity and leg muscle endurance.'
        },
        {
          title: 'Split-Second Reflexes & Hand-Eye Coordination',
          detail: 'With shuttlecock speeds regularly crossing 300–400 km/h, players must calculate trajectory, angle of incidence, and counter-shot physics in milliseconds.'
        },
        {
          title: 'Mental Acuity, Deception & Tactical Anticipation',
          detail: 'Requires reading opponent posture, executing disguise drop shots, and constant positional court resetting between rallies.'
        },
        {
          title: 'Stress Relief & Campus Wellness',
          detail: 'Provides intense neurochemical endorphin release after long academic sessions, enhancing sleep quality, cognitive sharpness, and overall mood.'
        }
      ],
      history: {
        narrative: 'Badminton traces its ancient roots to ancient Greece, China, and India through games like "Battledore and Shuttlecock". In the 1860s, British army officers stationed in Pune (Poona), India, added a net to the traditional game. The sport was brought back to England to the Duke of Beaufort’s Badminton House in Gloucestershire in 1873, giving it its worldwide name.',
        timeline: [
          { year: '1860s', event: 'Developed in Pune, India as "Poona" with structured rules and nets.' },
          { year: '1873', event: 'Introduced at Duke of Beaufort’s Badminton House, Gloucestershire, England.' },
          { year: '1893', event: 'Badminton Association of England formed; first open championship (All England) in 1899.' },
          { year: '1934', event: 'International Badminton Federation (now BWF) established with 9 founding nations.' },
          { year: '1992', event: 'Badminton officially inducted into the Summer Olympic Games in Barcelona.' }
        ]
      },
      geography: {
        overview: 'Badminton is immensely popular across Asia and Northern Europe, with powerhouse nations dominating international podiums.',
        topRegions: ['India', 'China', 'Indonesia', 'Malaysia', 'Japan', 'South Korea', 'Denmark', 'England'],
        majorChampionships: ['Olympic Games', 'BWF World Championships', 'Thomas Cup & Uber Cup', 'All England Open Badminton Championships', 'Sudirman Cup']
      },
      rulesAndTactics: {
        dimensions: 'Court size: 13.4m × 6.1m (Doubles) / 5.18m (Singles). Net height: 1.55m at edges, 1.524m at center.',
        scoring: 'Best of 3 sets to 21 points with rally-point scoring (a point is scored on every rally).',
        tactics: [
          'Steep Smash: Executed from backcourt downward into open court space.',
          'Hairpin Net Shot: Rolling the shuttle right over the tape to force an upward lift.',
          'Deceptive Drop Shot: Mimicking a smash motion but softly floating the shuttle past the net.',
          'Attacking Clear: Pushing the opponent deep to exploit frontcourt gaps.'
        ]
      },
      campusLifeNote: 'Playing evening badminton under floodlights at IIT Palakkad offers the perfect blend of athletic intensity, lightning reflexes, and camaraderie after a long day of engineering calculations.'
    },

    cricket: {
      id: 'cricket',
      name: 'Cricket',
      emoji: '🏏',
      category: 'International Field & Batting Sport',
      tagline: 'The Gentleman’s Game — Masterclass in Strategy, Teamwork & Athletic Fortitude',
      color: 'blue',
      wikipediaUrl: 'https://en.wikipedia.org/wiki/Cricket',
      heroImage: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=1000&auto=format&fit=crop',
      quickStats: {
        origin: '16th Century (South-East England)',
        governingBody: 'International Cricket Council (ICC)',
        globalFanbase: '2.5+ Billion Viewers Worldwide',
        olympicReturn: 'Confirmed for Los Angeles 2028'
      },
      whyPlay: [
        {
          title: 'Full-Body Endurance & Sprint Aerobics',
          detail: 'Combines repeated 22-yard sprints between wickets, intense bowling strides, dynamic diving in the outfield, and multi-hour physical stamina.'
        },
        {
          title: 'Strategic Chess on Grass',
          detail: 'Every delivery is a duel involving atmospheric conditions, pitch deterioration, seam/swing angles, bowler run-ups, and field placement geometry.'
        },
        {
          title: 'Leadership, Pressure Handling & Composure',
          detail: 'Teaches mental resilience under tight run chases, decision-making as a captain or bowler in death overs, and collective team spirit.'
        },
        {
          title: 'Cultural Bond & Lifelong Teamwork',
          detail: 'Unites diverse backgrounds through shared passion, communication, celebration, and mutual respect on and off the pitch.'
        }
      ],
      history: {
        narrative: 'Cricket traces its documented history back to late 16th-century south-east England. By the 18th century, it became England’s national sport and spread globally across the British Empire. The Marylebone Cricket Club (MCC) framed the Laws of Cricket at Lord’s. Today, formats have evolved from classical 5-day Test matches to vibrant 50-over ODIs and high-octane 20-over T20 leagues like the IPL.',
        timeline: [
          { year: '1597', event: 'First documented court record referring to "creckett" in Guildford, Surrey.' },
          { year: '1787', event: 'Marylebone Cricket Club (MCC) founded and codifies official Laws of Cricket.' },
          { year: '1877', event: 'First official Test match played between Australia and England at Melbourne Cricket Ground.' },
          { year: '1975', event: 'Inaugural Men\'s Cricket World Cup held in England (won by the West Indies).' },
          { year: '2007', event: 'Inaugural ICC T20 World Cup launched, revolutionizing modern white-ball cricket.' }
        ]
      },
      geography: {
        overview: 'Cricket is the second most popular sport in the world, holding religious cultural status in South Asia and widespread followings across Oceania, Europe, and the Caribbean.',
        topRegions: ['India', 'Australia', 'England', 'Pakistan', 'South Africa', 'New Zealand', 'West Indies', 'Sri Lanka', 'Bangladesh', 'Afghanistan'],
        majorChampionships: ['ICC Men’s Cricket World Cup', 'ICC T20 World Cup', 'ICC World Test Championship', 'Indian Premier League (IPL)', 'The Ashes Series']
      },
      rulesAndTactics: {
        dimensions: 'Pitch length: 22 yards (20.12 m). Oval boundary radius: 65–85 meters from pitch center.',
        scoring: 'Runs scored by running between wickets or hitting boundaries (4 runs along ground, 6 runs over fence).',
        tactics: [
          'Reverse Swing & Seam Movement: Exploiting ball condition and air turbulence.',
          'Pinch Hitting & Powerplay Utilization: Taking aerial risks during fielding restrictions.',
          'Spin Variation & Drift: Deceiving batsmen via dip, turn, googlies, and arm balls.',
          'Field Setting Traps: Setting aggressive slips, short-leg catches, and deep sweeper cover.'
        ]
      },
      campusLifeNote: 'Inter-hostel matches and weekend cricket on the campus grounds at IIT Palakkad teach match awareness, teamwork, and the joy of a perfectly timed boundary shot.'
    },

    carrom: {
      id: 'carrom',
      name: 'Carrom',
      emoji: '🎯',
      category: 'Tabletop Precision & Physics Sport',
      tagline: 'The Master of Angles — Geometric Striking, Rebound Physics & Finger Dexterity',
      color: 'amber',
      wikipediaUrl: 'https://en.wikipedia.org/wiki/Carrom',
      heroImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop',
      quickStats: {
        origin: '18th/19th Century (Indian Subcontinent)',
        governingBody: 'International Carrom Federation (ICF)',
        boardSize: '74 cm × 74 cm Playing Surface',
        pointsSystem: '9 White, 9 Black, 1 Red Queen (3 Pts)'
      },
      whyPlay: [
        {
          title: 'Geometric Intuition & Applied Physics',
          detail: 'Directly reinforces practical mechanics: angle of incidence = angle of reflection, linear momentum transfer, friction modulation via boric powder, and spin vectors.'
        },
        {
          title: 'Micro-Muscle Finger Dexterity & Precision',
          detail: 'Refines fine motor control and tactile muscle memory across different striking stances: straight flick, scissor strike, thumb flick, and middle-finger strikes.'
        },
        {
          title: 'Patience & Calm Decision-Making Under Pressure',
          detail: 'One errant shot can clear the entire board for your opponent. Demands deep composure, defensive pocket blocking, and steady breathing.'
        },
        {
          title: 'Universal Indoor Accessibility',
          detail: 'Can be enjoyed by all age groups across hostel common rooms, family gatherings, and competitive clubs with zero weather constraints.'
        }
      ],
      history: {
        narrative: 'Carrom originated in the Indian subcontinent during the 18th and 19th centuries. Historical glass-surfaced carrom boards have been found in the royal palaces of Maharajahs in Patiala and southern India. In 1988, the International Carrom Federation (ICF) was formally established in Chennai (Madras), India, bringing standard tournament regulations to international competitions.',
        timeline: [
          { year: '1800s', event: 'Played widely across India and South Asia in royal courts and households.' },
          { year: '1958', event: 'All India Carrom Federation (AICF) founded to organize national rankings.' },
          { year: '1988', event: 'International Carrom Federation (ICF) established in Chennai, India.' },
          { year: '1991', event: 'First Carrom World Championship organized in Colombo, Sri Lanka.' },
          { year: 'Present', event: 'Played competitively across 20+ countries with world cups and global leagues.' }
        ]
      },
      geography: {
        overview: 'Carrom is universally beloved across South Asia and has spread rapidly to Europe, North America, and Southeast Asia.',
        topRegions: ['India', 'Sri Lanka', 'Maldives', 'Bangladesh', 'Nepal', 'Pakistan', 'UAE', 'United Kingdom', 'Germany', 'USA', 'Japan'],
        majorChampionships: ['ICF Carrom World Championship', 'Carrom World Cup', 'Asian Carrom Championship', 'US Open Carrom Championship']
      },
      rulesAndTactics: {
        dimensions: 'Smooth lacquered plywood board: 74 cm × 74 cm with 4 circular corner pockets.',
        scoring: 'White coins (1 pt), Black coins (1 pt), Red Queen (3 pts). Queen must be covered by pocketing another coin on the immediate next shot.',
        tactics: [
          'Bank / Rebound Shots: Striking against borders at precise rebound angles into pockets.',
          'Cut Shots: Slicing the target carrom coin at an acute angle while controlling striker momentum.',
          'Defensive Blocking: Parking coins behind opponent pockets to prevent clean finishes.',
          'Double Coin Pockets: Pocketing two carrom coins in a single stroke.'
        ]
      },
      campusLifeNote: 'Common room carrom matches at IIT Palakkad are legendary for friendly banter, intense Queen covers, and applying real physics to every pocket bank shot!'
    },

    chess: {
      id: 'chess',
      name: 'Chess',
      emoji: '♟️',
      category: 'The Ultimate Strategy Mind Sport',
      tagline: 'The Royal Game — 64 Squares, Infinite Possibilities & Multi-Move Foresight',
      color: 'purple',
      wikipediaUrl: 'https://en.wikipedia.org/wiki/Chess',
      heroImage: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=1000&auto=format&fit=crop',
      quickStats: {
        origin: '6th Century AD (Gupta Empire, India as Chaturanga)',
        governingBody: 'FIDE (Fédération Internationale des Échecs)',
        squaresCount: '64 Squares (8×8 Grid)',
        estimatedPositions: '10^120 (Shannon Number)'
      },
      whyPlay: [
        {
          title: 'Deep Spatial Reasoning & Cognitive Plasticity',
          detail: 'Scientific studies show chess increases neurogenesis and dendrite growth, dramatically improving memory, pattern recognition, and IQ.'
        },
        {
          title: 'Long-Range Strategic Planning & Foresight',
          detail: 'Trains the mind to evaluate branches of decision trees 5 to 10 moves ahead, assessing calculated risks, structural trade-offs, and opponent intent.'
        },
        {
          title: 'Discipline, Patience & Emotional Regulation',
          detail: 'Teaches absolute accountability: there is zero luck or dice roll. Every loss provides rigorous analytical feedback to improve your mental framework.'
        },
        {
          title: 'Algorithmic Problem-Solving for Engineers',
          detail: 'Cultivates the same logical recursion and optimization mindset utilized in computer science, mathematics, and structural civil design.'
        }
      ],
      history: {
        narrative: 'Chess originated in 6th-century India during the Gupta Empire as "Chaturanga", which symbolized the four divisions of the Indian military: infantry, cavalry, elephantry, and chariotry (pawns, knights, bishops, rooks). It traveled to Persia as "Shatranj", then through the Islamic Golden Age to medieval Europe. Around 1500 AD, the Queen and Bishop received their modern dominant powers. FIDE was founded in Paris in 1924, standardizing international chess rankings and World Championship cycles.',
        timeline: [
          { year: 'c. 600 AD', event: 'Chaturanga developed in India during the Gupta Empire.' },
          { year: 'c. 1000 AD', event: 'Spread across Persia and the Silk Road to Europe via Spain and Italy.' },
          { year: 'c. 1475 AD', event: 'Modern rules introduced in Europe, giving the Queen maximum mobility.' },
          { year: '1886', event: 'First official World Chess Championship match (Wilhelm Steinitz vs Johannes Zukertort).' },
          { year: '1924', event: 'FIDE founded in Paris; Chess Olympiad inaugurated.' },
          { year: '1997', event: 'Deep Blue defeats World Champion Garry Kasparov, ushering in the AI engine era.' }
        ]
      },
      geography: {
        overview: 'Played by more than 600 million people across 190+ countries, chess is recognized as an international mind sport by the International Olympic Committee.',
        topRegions: ['India', 'Russia', 'United States', 'China', 'Uzbekistan', 'Norway', 'Armenia', 'Azerbaijan', 'France', 'Poland'],
        majorChampionships: ['FIDE World Chess Championship', 'Chess Olympiad', 'Candidates Tournament', 'FIDE World Cup', 'Tata Steel Chess Tournament']
      },
      rulesAndTactics: {
        dimensions: '8×8 checkered board (64 squares: 32 light, 32 dark). 16 pieces per player (1 King, 1 Queen, 2 Rooks, 2 Bishops, 2 Knights, 8 Pawns).',
        scoring: 'Game ends by Checkmate (King under attack with no legal escape), Resignation, or Draw (Stalemate, 3-fold repetition, 50-move rule).',
        tactics: [
          'The Fork: A single piece (especially a Knight or Pawn) attacking two enemy pieces simultaneously.',
          'The Pin: Paralyzing an enemy piece because moving it exposes the King or Queen behind it.',
          'The Skewer: Attacking a high-value piece directly, forcing it to move and exposing a piece behind it.',
          'Pawn Structure Mastery: Creating passed pawns, controlling outposts, and king safety in the endgame.'
        ]
      },
      campusLifeNote: 'Analyzing grandmaster openings and playing rapid blitz games during study breaks sharpens mathematical clarity and tactical foresight for complex engineering challenges.'
    }
  };

  // Real-time Scroll Progress & Reveal Animations
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [isTejasLaunching, setIsTejasLaunching] = useState<boolean>(false);
  const [activeTejasQuote, setActiveTejasQuote] = useState<{ quote: string; author: string; mood: string } | null>(null);

  // Dynamic Fun & Inspiring Quotes pool for each Tejas climb
  const FUN_TEJAS_QUOTES = [
    { quote: "Engaging supersonic Mach 1.6 ascent! Keep your seatbelt fastened.", author: "Tejas LCA Avionics", mood: "⚡ Supersonic Climb" },
    { quote: "Gravity was just an optional parameter anyway. Back to the pinnacle!", author: "Md Danish", mood: "🚀 Physics Defied" },
    { quote: "Delta-wings locked, afterburners lit! Elevating your perspective to 30,000 ft.", author: "HAL Tejas Flight Control", mood: "✈️ Flight Mode" },
    { quote: "Code clean, think deep, fly high. Returning to HQ!", author: "IIT Palakkad Tech Desk", mood: "💡 High Altitude" },
    { quote: "Zero turbulence ahead. Climbing straight into innovation territory.", author: "Aero Dynamics Lab", mood: "✨ Smooth Ascent" },
    { quote: "You scrolled all the way down just to test this fighter jet, didn't you? Respect!", author: "Radar Station", mood: "🎯 Mission Accomplished" },
    { quote: "Recalculating trajectory... destination: The Beginning of Great Ideas.", author: "AI Co-Pilot", mood: "🌌 Starbound" },
    { quote: "Break sound barriers, not prod branches. Ascending now!", author: "DevOps Cockpit", mood: "🛠️ Sound Barrier" },
    { quote: "From bottom scroll to top summit in 0.8 seconds flat!", author: "Flight Log 2026", mood: "⏱️ Mach Speed" },
    { quote: "Why take the elevator when you've got an indigenous supersonic jet?", author: "Masum Raja", mood: "🔥 Indian Aviation Pride" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Intersection observer for smooth element entrance reveals
    const observerCallback: IntersectionObserverCallback = (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(el => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollToTop = () => {
    // Pick a random exciting fun quote different each time
    const randomIndex = Math.floor(Math.random() * FUN_TEJAS_QUOTES.length);
    setActiveTejasQuote(FUN_TEJAS_QUOTES[randomIndex]);
    setIsTejasLaunching(true);

    // Smooth smooth window scroll
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Reset launch trigger after soft blur display
    setTimeout(() => {
      setIsTejasLaunching(false);
    }, 600);

    // Auto dismiss quote banner softly after 3.8s
    setTimeout(() => {
      setActiveTejasQuote(null);
    }, 3800);
  };

  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      };
      setIstTime(new Intl.DateTimeFormat('en-IN', options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('mddanish4work@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('8298127124');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleCopyDraft = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedDraft(true);
    setTimeout(() => setCopiedDraft(false), 2500);
  };

  const getMentorshipEmailDraft = () => {
    const studentName = meetingForm.name.trim() || '[Your Full Name]';
    const studentEmail = meetingForm.email.trim() || '[Your Email Address]';
    const preferredSlot = meetingForm.preferredTime.trim() || '[e.g., Weekends 6-8 PM IST or Evening]';
    const focusArea = meetingForm.purpose || '1-on-1 Future Guidance & Mentorship';
    const questionNotes = meetingForm.notes.trim() || 'I would like to discuss my academic targets, preparation strategy for competitive exams, and future career pathway.';

    return {
      subject: `Request for 1-on-1 Mentorship Session: ${focusArea} (${studentName})`,
      body: `Hello Md Danish,\n\nI hope this email finds you well.\n\nI am reaching out to request a 1-on-1 mentorship and future guidance session with you regarding "${focusArea}".\n\nHere are my details:\n• Name: ${studentName}\n• Email: ${studentEmail}\n• Topic of Interest: ${focusArea}\n• Preferred Time Window (IST): ${preferredSlot}\n\nKey Questions / Goals for our session:\n${questionNotes}\n\nPlease let me know your availability for a Google Meet / Zoom session.\n\nThank you,\n${studentName}`
    };
  };

  const WhatsAppIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    // If an external endpoint like Formspree or Formbold is configured,
    // it will submit directly. In development / client preview, we handle state animation.
    const form = e.currentTarget;
    const isCustomEndpoint = form.action && !form.action.includes('YOUR_FORMSPREE_OR_FORMBOLD_API_ENDPOINT');
    
    if (!isCustomEndpoint) {
      e.preventDefault();
      setSubmitted(true);
      setTimeout(() => {
        setFormData({ name: '', email: '', subject: 'Collaboration / Inquiry', message: '' });
      }, 500);
    } else {
      setSubmitted(true);
    }
  };

  // Gallery items reflecting Danish's outdoor expeditions, Kerala heritage, and IIT campus life
  const galleryItems = [
    {
      title: "Western Ghats Mountain Peaks",
      location: "Palakkad Gap, Kerala",
      tag: "Nature Exploration",
      description: "Observing cloud formations and topography above the misty horizons.",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Forte Kochi Heritage Architecture",
      location: "Kochi, Kerala",
      tag: "Structural Heritage",
      description: "Analyzing colonial structural designs, timber framing, and enduring facade endurance.",
      image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Structural Engineering & Topography",
      location: "IIT Palakkad Campus",
      tag: "Civil Tech",
      description: "Surveying terrains, soil dynamics, and modern sustainable infrastructure design.",
      image: "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?q=80&w=1200&auto=format&fit=crop"
    },
    {
      title: "Green Canopy & Tropical Mist",
      location: "Silent Valley Foothills",
      tag: "Ecology & Flow",
      description: "Studying natural hydrological drainage paths and bio-mimetic structural patterns.",
      image: "https://images.unsplash.com/photo-1511497584788-87676104235f?q=80&w=1200&auto=format&fit=crop"
    }
  ];

  // NN-HUB Material Highlights
  const studyMaterials = [
    { name: "JEE Advanced Physics Formulas & Concepts", type: "PDF • High-Yield", downloads: "14.2k" },
    { name: "NEET Organic Chemistry Mindmaps", type: "Visual Guide", downloads: "19.8k" },
    { name: "Calculus & Coordinate Geometry Problem Banks", type: "IIT-JEE Level", downloads: "11.5k" },
    { name: "Daily Practice Problem (DPP) Sets with Solutions", type: "Target 2026/27", downloads: "25.1k" },
  ];

  return (
    <div className="min-h-screen bg-[#030303] text-zinc-100 font-sans selection:bg-purple-500 selection:text-white antialiased overflow-x-hidden relative bg-grid-pattern">
      
      {/* Real-time Dynamic Scroll Progress Bar */}
      <div 
        role="progressbar" 
        aria-valuenow={Math.round(scrollProgress)} 
        aria-valuemin={0} 
        aria-valuemax={100}
        className="fixed top-0 left-0 right-0 z-[100] h-[3.5px] bg-zinc-900/60 pointer-events-none"
      >
        <div 
          className="h-full bg-gradient-to-r from-purple-500 via-cyan-400 to-emerald-400 shadow-[0_0_12px_rgba(168,85,247,0.8)] transition-all duration-150 ease-out relative"
          style={{ width: `${scrollProgress}%` }}
        >
          {/* Glowing laser head on progress edge */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_#38bdf8] animate-ping opacity-75" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_8px_#ffffff]" />
        </div>
      </div>

      {/* Ambient Lighting Background Accents */}
      <div className="fixed top-[-15%] left-[-10%] w-[55vw] h-[55vw] bg-purple-900/15 rounded-full blur-[140px] pointer-events-none -z-10 animate-orb-float" />
      <div className="fixed bottom-[5%] right-[-10%] w-[50vw] h-[50vw] bg-blue-900/15 rounded-full blur-[140px] pointer-events-none -z-10 animate-orb-float" style={{ animationDelay: '3s' }} />
      <div className="fixed top-[40%] left-[30%] w-[35vw] h-[35vw] bg-emerald-900/10 rounded-full blur-[160px] pointer-events-none -z-10 animate-orb-float" style={{ animationDelay: '6s' }} />

      {/* Floating Top Navigation Pill */}
      <header className="sticky top-4 sm:top-6 z-50 max-w-6xl mx-auto px-3 sm:px-4">
        <nav className="glass-panel rounded-3xl sm:rounded-full px-3.5 sm:px-5 py-2.5 sm:py-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xl backdrop-blur-2xl border border-zinc-800/90 bg-zinc-950/85 transition-all duration-300 hover:border-zinc-700/80">
          <div className="flex items-center justify-between w-full sm:w-auto">
            <button
              type="button"
              onClick={() => triggerNavJourney(NAV_CONFIG[0])}
              className="flex items-center space-x-3 text-left group cursor-pointer"
            >
              <div className="relative">
                {/* Profile Avatar Thumbnail */}
                <div className="w-8 h-8 rounded-full ring-2 ring-purple-500/50 overflow-hidden bg-zinc-800 flex items-center justify-center group-hover:scale-105 transition-transform">
                  <img 
                    src={profileAvatarImg} 
                    alt="Md Danish Avatar" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-zinc-950 animate-pulse" />
              </div>
              <div>
                <span className="text-sm font-bold tracking-tight text-white group-hover:text-purple-300 transition-colors block leading-tight">Md Danish</span>
                <span className="text-[10px] font-mono text-zinc-400">IIT Palakkad</span>
              </div>
            </button>
          </div>

          {/* Restyled Professional Navigation Buttons with Integrated Journey Transitions */}
          <div className="flex items-center space-x-1 sm:space-x-1.5 overflow-x-auto max-w-full py-1 px-1 scrollbar-none">
            {NAV_CONFIG.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => triggerNavJourney(item)}
                className="group relative px-2.5 sm:px-3 py-1.5 rounded-xl sm:rounded-full bg-zinc-900/60 hover:bg-zinc-800/90 border border-zinc-800/80 hover:border-zinc-600 text-zinc-300 hover:text-white text-xs font-mono transition-all duration-300 flex items-center space-x-1.5 cursor-pointer shrink-0 shadow-sm active:scale-95"
                title={`${item.label} • Travel via ${item.vehicleName}`}
              >
                <span className="text-xs transition-transform duration-300 group-hover:scale-125 group-hover:rotate-6 inline-block">
                  {item.badgeEmoji}
                </span>
                <span className="font-medium tracking-tight group-hover:text-white">
                  {item.label}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 group-hover:bg-purple-400 transition-colors" />

                {/* Subtle Hover Glow Underline */}
                <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
              </button>
            ))}
          </div>

          {/* Clean Navigation Bar - focused on profile and section routes */}
        </nav>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24 relative z-10">
        
        {/* Status & Live Location Bar with Dynamic 1-Minute Situational Quote Rotator (10-Minute Loop) */}
        <section className="mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 py-2 px-1">
          <div 
            className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-zinc-400"
            onMouseEnter={() => setIsQuotePaused(true)}
            onMouseLeave={() => setIsQuotePaused(false)}
          >
            {/* Dynamic Situation Quote Pill (Changes every 1 minute, 10min loop of 10 unique situations) */}
            <span className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border backdrop-blur-md transition-all duration-500 shadow-md ${currentSituationalQuote.badgeStyle} ${currentSituationalQuote.borderStyle} ${currentSituationalQuote.accentGlow} group/quotebadge cursor-pointer`}>
              <span className="w-2 h-2 rounded-full bg-current animate-ping" />
              <span className="font-bold tracking-tight">{currentSituationalQuote.vibeTag}:</span>
              <span className="italic font-sans text-zinc-100 hidden sm:inline max-w-xs md:max-w-md truncate">
                {currentSituationalQuote.quote}
              </span>
              <span className="italic font-sans text-zinc-100 sm:hidden">
                {currentSituationalQuote.quote.slice(0, 32)}...
              </span>

              {/* 1-minute timer badge with pause indicator */}
              <span className="text-[10px] bg-black/40 px-2 py-0.5 rounded-full border border-white/10 text-zinc-300 flex items-center gap-1 font-mono shrink-0 ml-1">
                {isQuotePaused ? (
                  <span className="text-amber-300 font-bold">⏸ Paused</span>
                ) : (
                  <>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{quoteSecondsLeft}s</span>
                  </>
                )}
                <span className="text-zinc-500">•</span>
                <span className="text-zinc-400">#{activeQuoteIndex + 1}/10</span>
              </span>
            </span>

            {/* Quick Next/Prev Controls */}
            <div className="flex items-center space-x-1">
              <button
                type="button"
                onClick={handlePrevQuote}
                className="p-1.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer text-xs"
                title="Previous Situational Quote"
              >
                ◀
              </button>
              <button
                type="button"
                onClick={handleNextQuote}
                className="p-1.5 rounded-lg bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer text-xs"
                title="Next Situational Quote"
              >
                ▶
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-4 text-xs font-mono text-zinc-400 self-start lg:self-auto">
            <a 
              href={IIT_PKD_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 text-zinc-400 hover:text-purple-300 transition-colors cursor-pointer group/statloc"
              title="Navigate to IIT Palakkad on Google Maps"
            >
              <MapPin className="w-3.5 h-3.5 text-purple-400 group-hover/statloc:animate-bounce" />
              <span className="group-hover/statloc:underline">Palakkad, Kerala, IN</span>
              <ArrowUpRight className="w-3 h-3 text-zinc-500 group-hover/statloc:text-purple-300" />
            </a>
            <span className="text-zinc-700">•</span>
            <span className="flex items-center space-x-1 text-zinc-400">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              <span>{istTime || 'IST Time'}</span>
            </span>
          </div>
        </section>

        {/* Hero Section */}
        <section className="mb-14 reveal-on-scroll" id="about">
          <div className="flex flex-col items-start sm:items-center text-left sm:text-center justify-center gap-6 sm:mx-auto max-w-4xl">
            <div className="w-full flex flex-col items-start sm:items-center text-left sm:text-center">
              <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono mb-4 shadow-sm hover:border-purple-400 transition-colors sm:mx-auto">
                <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-spin" style={{ animationDuration: '8s' }} />
                <span>Civil Engineering @ IIT Palakkad</span>
              </div>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-4 font-outfit">
                <span className="text-gradient-hero hover:brightness-125 transition-all">
                  Md Danish
                </span>
              </h1>
              
              {/* Dynamic 1-Minute Situational Quote in Hero with Smooth Transition */}
              <div className="min-h-[4rem] sm:min-h-[3.5rem] flex items-center justify-center sm:mx-auto max-w-3xl">
                <p className="text-xl sm:text-2xl lg:text-3xl text-purple-300/90 font-serif italic font-light leading-relaxed transition-all duration-500 transform animate-in fade-in slide-in-from-bottom-2">
                  {currentSituationalQuote.quote}
                </p>
              </div>
              <p className="text-xs font-mono text-zinc-400 mt-2 flex items-center gap-1.5 justify-center">
                <span>{currentSituationalQuote.vibeTag}</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400">{currentSituationalQuote.authorOrContext}</span>
              </p>
            </div>

            {/* Quick Action CTA Pill Group with WhatsApp and NN-HUB */}
            <div className="flex flex-wrap items-center justify-start sm:justify-center gap-3.5 sm:mx-auto pt-2">
              <a 
                href={WHATSAPP_CHAT_URL}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-[#25D366] to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 font-bold text-sm shadow-xl shadow-emerald-600/30 transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0 btn-shine-effect group/wahero border border-emerald-300/60 cursor-pointer"
                title="Chat with Md Danish directly on WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4 fill-current transform group-hover/wahero:rotate-12 transition-transform" />
                <span>WhatsApp</span>
                <ArrowUpRight className="w-4 h-4 transform group-hover/wahero:translate-x-1 group-hover/wahero:-translate-y-1 transition-transform opacity-75" />
              </a>
              <a 
                href="https://t.me/JEE_NEET_NNHUB_OFFICIAL" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-6 py-3.5 rounded-2xl glass-panel hover:bg-blue-950/40 hover:border-blue-400/60 text-blue-300 hover:text-white font-medium text-sm transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-blue-950/20 group/nnhubtop"
              >
                <span>Join NN-HUB</span>
                <ArrowUpRight className="w-4 h-4 text-blue-400 group-hover/nnhubtop:translate-x-1 group-hover/nnhubtop:-translate-y-1 group-hover/nnhubtop:text-blue-200 transition-all" />
              </a>
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* BENTO GRID SYSTEM */}
        {/* ============================================================ */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          
          {/* ------------------------------------------------------------ */}
          {/* Bento Box 1 (Hero & Bio): Spans full width (2 Cols) */}
          {/* ------------------------------------------------------------ */}
          <div className="md:col-span-2 group relative rounded-3xl border border-zinc-800/90 bg-gradient-to-b from-zinc-900/70 via-zinc-900/50 to-zinc-950/90 p-8 sm:p-10 backdrop-blur-xl hover:border-purple-500/40 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-2xl reveal-on-scroll">
            {/* Subtle Gradient Glow Overlay */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/15 transition-colors duration-500" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/15 transition-colors duration-500" />
            
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center space-x-4">
                  {/* Glowing Profile Avatar Container */}
                  <div className="relative group/avatar cursor-pointer">
                    <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-indigo-500 to-emerald-500 rounded-2xl blur-sm opacity-70 group-hover/avatar:opacity-100 transition duration-500 animate-pulse" />
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-white/20 bg-zinc-900 shadow-xl">
                      <img 
                        src={profileAvatarImg} 
                        alt="Md Danish" 
                        className="w-full h-full object-cover transform group-hover/avatar:scale-110 transition-transform duration-500"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-purple-400 block mb-1">Civil Engineering Sophomore</span>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 flex items-center gap-2 font-outfit">
                      Md Danish
                      <span className="text-xs font-mono px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-400 border border-zinc-700 font-normal">IIT-PKD</span>
                    </h2>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="px-3.5 py-1.5 rounded-full bg-zinc-900/90 border border-zinc-800 text-[11px] font-mono text-zinc-300 flex items-center space-x-1.5 shadow-sm">
                    <GraduationCap className="w-3.5 h-3.5 text-purple-400 animate-bounce" />
                    <span>IIT Palakkad</span>
                  </div>
                </div>
              </div>

              {/* Bio Narrative */}
              <div className="space-y-3.5 text-zinc-200 font-inter leading-relaxed text-sm sm:text-base tracking-normal">
                <p className="font-inter text-zinc-200 leading-relaxed font-normal">
                  Pursuing an engineering degree at the <strong className="text-white font-semibold">Indian Institute of Technology Palakkad (IIT-PKD)</strong>. I balance the rigorous structural mechanics and mathematical precision of civil engineering with an obsession for digital media growth, content curation, and wide-ranging outdoor field expeditions.
                </p>
                <p className="font-inter text-zinc-300 text-sm sm:text-base leading-relaxed font-normal">
                  Whether analyzing load-bearing geometries, surveying topography across Kerala's Western Ghats, or distilling complex JEE/NEET concepts for thousands of aspiring students through <strong className="text-blue-400 font-semibold">NN-HUB</strong>, I bridge theory with real-world impact.
                </p>
              </div>
            </div>

            {/* Core Competencies Badges with interactive hover pops and detailed deep-dive views */}
            <div className="mt-8 pt-6 border-t border-zinc-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <button 
                type="button"
                onClick={() => setSelectedCompetencyId('structures')}
                className="p-3 rounded-xl bg-zinc-900/40 hover:bg-purple-950/40 border border-zinc-800/60 hover:border-purple-500/50 transition-all duration-300 group/comp cursor-pointer text-left block shadow-sm transform hover:-translate-y-0.5"
                title="Deep-dive into Structures & Civil Engineering Marvels"
              >
                <div className="flex items-center justify-between text-purple-400 mb-1">
                  <div className="flex items-center space-x-1.5">
                    <Building2 className="w-3.5 h-3.5 group-hover/comp:scale-125 transition-transform" />
                    <span className="font-semibold group-hover/comp:text-purple-300 transition-colors">Structures</span>
                  </div>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover/comp:opacity-100 transition-opacity" />
                </div>
                <span className="text-[11px] text-zinc-400 group-hover/comp:text-purple-200 transition-colors">Civil & Geotech ↗</span>
              </button>

              <a 
                href={TELEGRAM_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-zinc-900/40 hover:bg-blue-950/50 border border-zinc-800/60 hover:border-blue-500/50 transition-all duration-300 group/badge block shadow-sm transform hover:-translate-y-0.5"
                title="Open NN-HUB Telegram Channel"
              >
                <div className="flex items-center justify-between text-blue-400 mb-1">
                  <div className="flex items-center space-x-1.5">
                    <BookOpen className="w-3.5 h-3.5 group-hover/badge:scale-125 transition-transform" />
                    <span className="font-semibold group-hover/badge:text-blue-300 transition-colors">EdTech</span>
                  </div>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover/badge:opacity-100 transition-opacity" />
                </div>
                <span className="text-[11px] text-zinc-400 group-hover/badge:text-blue-200 transition-colors">NN-HUB Creator ↗</span>
              </a>

              <button 
                type="button"
                onClick={() => setSelectedCompetencyId('fieldwork')}
                className="p-3 rounded-xl bg-zinc-900/40 hover:bg-emerald-950/40 border border-zinc-800/60 hover:border-emerald-500/50 transition-all duration-300 group/comp cursor-pointer text-left block shadow-sm transform hover:-translate-y-0.5"
                title="Deep-dive into Fieldwork, Topography & Ghats Expeditions"
              >
                <div className="flex items-center justify-between text-emerald-400 mb-1">
                  <div className="flex items-center space-x-1.5">
                    <Mountain className="w-3.5 h-3.5 group-hover/comp:scale-125 transition-transform" />
                    <span className="font-semibold group-hover/comp:text-emerald-300 transition-colors">Fieldwork</span>
                  </div>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover/comp:opacity-100 transition-opacity" />
                </div>
                <span className="text-[11px] text-zinc-400 group-hover/comp:text-emerald-200 transition-colors">Nature & Terrain ↗</span>
              </button>

              <a 
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-zinc-900/40 hover:bg-red-950/50 border border-zinc-800/60 hover:border-red-500/50 transition-all duration-300 group/badge block shadow-sm transform hover:-translate-y-0.5"
                title="Open YouTube Channel @Md-DANISH-IITPKD"
              >
                <div className="flex items-center justify-between text-red-400 mb-1">
                  <div className="flex items-center space-x-1.5">
                    <Video className="w-3.5 h-3.5 group-hover/badge:scale-125 transition-transform" />
                    <span className="font-semibold group-hover/badge:text-red-300 transition-colors">Media</span>
                  </div>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover/badge:opacity-100 transition-opacity" />
                </div>
                <span className="text-[11px] text-zinc-400 group-hover/badge:text-red-200 transition-colors">YouTube Channel ↗</span>
              </a>
            </div>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* Bento Box 2: Telegram Community Card (1/2 Width of Row) */}
          {/* ------------------------------------------------------------ */}
          <div className="md:col-span-1 group relative rounded-3xl border border-blue-900/40 bg-gradient-to-b from-blue-950/30 via-zinc-900/60 to-zinc-950/90 p-8 backdrop-blur-xl hover:border-blue-500/60 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-[0_0_40px_rgba(59,130,246,0.06)] reveal-on-scroll">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <a 
                  href={TELEGRAM_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-blue-500/10 border border-blue-500/20 rounded-2xl text-blue-400 hover:scale-110 hover:bg-blue-500/25 transition-all duration-300 shadow-inner block"
                  title="Open Telegram Channel"
                >
                  {/* Telegram SVG Icon */}
                  <svg className="h-7 w-7 fill-current transform group-hover:rotate-6 transition-transform" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.94-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.37.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .34z"/>
                  </svg>
                </a>
                <div className="flex items-center space-x-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-full border border-blue-500/30 flex items-center gap-1.5 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse"></span>
                    Community Hub
                  </span>
                </div>
              </div>

              <div>
                <span className="text-xs font-mono text-blue-400 font-semibold tracking-wider uppercase block mb-1">
                  Telegram Network
                </span>
                <a 
                  href={TELEGRAM_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/title block"
                >
                  <h3 className="text-2xl font-extrabold text-zinc-100 group-hover/title:text-blue-300 transition-colors duration-300 mb-1">
                    NN-HUB
                  </h3>
                  <p className="text-xs font-mono text-blue-400 hover:underline mb-2">
                    @JEE_NEET_NNHUB_OFFICIAL
                  </p>
                </a>
                <p className="text-xs font-medium text-blue-200/80 mb-3">
                  STUDY MATERIAL [JEE & NEET]
                </p>
                <p className="text-xs text-zinc-400 font-light leading-relaxed mb-6">
                  Curated study resources, lecture notes, high-yield cheat sheets, and problem-solving masterclasses for aspiring engineers and medical aspirants.
                </p>

                {/* Quick stats counter (clickable to channel) */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  <a 
                    href={TELEGRAM_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-950/40 hover:bg-blue-900/50 border border-blue-900/30 hover:border-blue-500/50 rounded-xl p-2.5 transition-all duration-300 group/stat block transform hover:-translate-y-0.5"
                  >
                    <span className="text-base font-bold text-white group-hover/stat:text-blue-300 block">Active Hub</span>
                    <span className="text-[10px] font-mono text-blue-300">Daily Updates ↗</span>
                  </a>
                  <a 
                    href={TELEGRAM_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-950/40 hover:bg-blue-900/50 border border-blue-900/30 hover:border-blue-500/50 rounded-xl p-2.5 transition-all duration-300 group/stat block transform hover:-translate-y-0.5"
                  >
                    <span className="text-base font-bold text-white group-hover/stat:text-blue-300 block">Free Access</span>
                    <span className="text-[10px] font-mono text-blue-300">Notes & Mock Sets ↗</span>
                  </a>
                </div>
              </div>
            </div>

            <a 
              href={TELEGRAM_CHANNEL_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full flex items-center justify-between px-4 py-3.5 rounded-xl bg-blue-600/20 hover:bg-blue-600 border border-blue-500/30 hover:border-blue-400 text-blue-300 hover:text-white text-xs font-mono font-medium transition-all duration-300 group/btn shadow-md btn-shine-effect transform hover:-translate-y-0.5"
            >
              <span>Join @JEE_NEET_NNHUB_OFFICIAL</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
            </a>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* Bento Box 5: LinkedIn Professional Profile (1/2 Width of Row) */}
          {/* ------------------------------------------------------------ */}
          <div className="md:col-span-1 group relative rounded-3xl border border-sky-950/40 bg-gradient-to-b from-sky-950/20 via-zinc-900/60 to-zinc-950/90 p-8 backdrop-blur-xl hover:border-sky-500/50 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-[0_0_40px_rgba(14,165,233,0.05)] reveal-on-scroll">
            <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <div className="p-3.5 bg-sky-500/10 border border-sky-500/20 rounded-2xl text-sky-400 group-hover:scale-115 group-hover:bg-sky-500/25 transition-all duration-300 shadow-inner">
                  {/* LinkedIn SVG Icon */}
                  <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/30 flex items-center gap-1.5 animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                  Under Developing
                </span>
              </div>

              <div>
                <span className="text-xs font-mono text-sky-400 font-semibold tracking-wider uppercase block mb-1">
                  Professional Network
                </span>
                <h3 className="text-2xl font-extrabold text-zinc-100 group-hover:text-sky-300 transition-colors duration-300 mb-1">
                  LinkedIn
                </h3>
                <p className="text-xs font-mono text-zinc-400 mb-3">
                  Md Danish • IIT Palakkad
                </p>
                <p className="text-xs text-zinc-400 font-light leading-relaxed mb-5">
                  Professional profile is currently under active development. Connect soon for engineering research, academic projects, and collaborations.
                </p>

                <div className="p-3.5 rounded-2xl bg-sky-950/30 border border-sky-900/40 text-xs font-mono text-sky-200/90 flex items-center justify-between">
                  <span>Profile Status</span>
                  <span className="text-sky-400 font-semibold">Configuring Link</span>
                </div>
              </div>
            </div>

            <button 
              type="button"
              onClick={() => alert("LinkedIn profile link is currently under developing mode. It will be live soon!")}
              className="mt-6 w-full flex items-center justify-between px-4 py-3.5 rounded-xl bg-sky-600/20 hover:bg-sky-600 border border-sky-500/30 hover:border-sky-400 text-sky-300 hover:text-white text-xs font-mono font-medium transition-all duration-300 group/btn cursor-pointer btn-shine-effect transform hover:-translate-y-0.5"
            >
              <span>Connect on LinkedIn (In Dev)</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
            </button>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* Bento Box 3: YouTube Spotlight Card (1/2 Width of Row) */}
          {/* ------------------------------------------------------------ */}
          <div id="media" className="md:col-span-1 group relative rounded-3xl border border-red-950/50 bg-gradient-to-b from-red-950/20 via-zinc-900/60 to-zinc-950/90 p-8 backdrop-blur-xl hover:border-red-500/50 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-[0_0_40px_rgba(239,68,68,0.05)] scroll-mt-24 reveal-on-scroll">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <a 
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 hover:scale-115 hover:bg-red-500/25 transition-all duration-300 shadow-inner group-hover:rotate-3"
                  title="Visit YouTube Channel"
                >
                  {/* YouTube SVG Icon */}
                  <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.516 0-9.387.508a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.508 9.387.508 9.387.508s7.517 0 9.387-.508a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/30 flex items-center gap-1.5 shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                    Media Hub
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-red-400 font-semibold tracking-wider uppercase block mb-1">
                    Featured Video
                  </span>
                  {isPlayingVideo && (
                    <button 
                      onClick={() => setIsPlayingVideo(false)}
                      className="text-[10px] font-mono text-zinc-400 hover:text-red-400 underline transition-colors cursor-pointer"
                    >
                      Reset Player
                    </button>
                  )}
                </div>
                <h3 className="text-2xl font-extrabold text-zinc-100 group-hover:text-red-300 transition-colors duration-300 mb-1">
                  YouTube
                </h3>
                <a 
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-zinc-400 hover:text-red-400 transition-colors mb-4 block"
                >
                  @Md-DANISH-IITPKD
                </a>

                {/* Interactive In-Website Video Player with Direct Click-to-Play */}
                <div 
                  className="relative rounded-2xl overflow-hidden border border-red-900/40 hover:border-red-500/50 bg-zinc-950 aspect-video mb-4 shadow-lg cursor-pointer group/player transition-all duration-300"
                  onClick={() => setIsPlayingVideo(true)}
                >
                  {isPlayingVideo ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&rel=0`}
                      title="Md Danish - YouTube Video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <>
                      <img 
                        src={`https://img.youtube.com/vi/${YOUTUBE_VIDEO_ID}/hqdefault.jpg`} 
                        alt="YouTube Video Preview" 
                        onError={(e) => {
                          // Fallback thumbnail if YouTube CDN is restricted
                          (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=600&auto=format&fit=crop";
                        }}
                        className="w-full h-full object-cover opacity-75 group-hover/player:opacity-95 group-hover/player:scale-105 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent flex flex-col items-center justify-center">
                        <div className="w-14 h-14 rounded-full bg-red-600 text-white flex items-center justify-center shadow-2xl group-hover/player:scale-120 group-hover/player:bg-red-500 transition-all duration-300 ring-4 ring-red-500/30 animate-pulse">
                          <svg className="w-6 h-6 fill-current ml-0.5" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                          </svg>
                        </div>
                        <span className="mt-2.5 text-[11px] font-mono text-zinc-200 bg-black/70 px-2.5 py-0.5 rounded-full backdrop-blur-sm border border-white/10 group-hover/player:border-red-500/40 transition-colors">
                          Click to Play in Website
                        </span>
                      </div>
                      <div className="absolute bottom-2 left-3 right-3 flex items-center justify-between text-[10px] font-mono text-zinc-300 pointer-events-none">
                        <span>IIT Palakkad & Insights</span>
                        <span className="px-1.5 py-0.5 rounded bg-black/80 text-red-400 font-bold">HD Video</span>
                      </div>
                    </>
                  )}
                </div>

                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  Engineering journey, IIT life logs, nature tours around Kerala, and study insights.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <button 
                type="button"
                onClick={() => setIsPlayingVideo(true)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-red-600/20 hover:bg-red-600 border border-red-500/30 hover:border-red-400 text-red-300 hover:text-white text-xs font-mono font-medium transition-all duration-300 group/btn cursor-pointer btn-shine-effect transform hover:-translate-y-0.5"
              >
                <span>{isPlayingVideo ? "Playing Video in Website" : "Play Video in Website"}</span>
                <Video className="w-4 h-4 transform group-hover/btn:scale-120 transition-transform" />
              </button>

              <a 
                href={YOUTUBE_CHANNEL_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-zinc-900/60 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-600 text-zinc-400 hover:text-white text-[11px] font-mono transition-all duration-300 group/link"
              >
                <span>Visit Channel @Md-DANISH-IITPKD</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* Bento Box 4: Instagram Visual Stream (1/2 Width of Row) */}
          {/* ------------------------------------------------------------ */}
          <div className="md:col-span-1 group relative rounded-3xl border border-pink-950/40 bg-gradient-to-b from-pink-950/20 via-zinc-900/60 to-zinc-950/90 p-8 backdrop-blur-xl hover:border-pink-500/50 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-[0_0_40px_rgba(236,72,153,0.05)] reveal-on-scroll">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div>
              <div className="flex justify-between items-start mb-6">
                <a
                  href={INSTAGRAM_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 bg-pink-500/10 border border-pink-500/20 rounded-2xl text-pink-400 hover:scale-115 hover:bg-pink-500/25 transition-all duration-300 shadow-inner group-hover:-rotate-3"
                  title="Visit Instagram Profile"
                >
                  {/* Instagram SVG Icon */}
                  <svg className="h-7 w-7 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <span className="text-[10px] font-mono uppercase tracking-widest text-pink-400 bg-pink-500/10 px-2.5 py-1 rounded-full border border-pink-500/30">
                  Visual Stream
                </span>
              </div>

              <div>
                <span className="text-xs font-mono text-pink-400 font-semibold tracking-wider uppercase block mb-1">
                  Social Network
                </span>
                <h3 className="text-2xl font-extrabold text-zinc-100 group-hover:text-pink-300 transition-colors duration-300 mb-1">
                  Instagram
                </h3>
                <a 
                  href={INSTAGRAM_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-mono text-zinc-400 hover:text-pink-400 transition-colors mb-4 block"
                >
                  @md_danishmasum_raja
                </a>

                {/* Grid of Clickable Instagram Post Thumbnails */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {INSTAGRAM_POSTS.map((post, idx) => (
                    <a
                      key={post.id}
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/post relative aspect-square rounded-xl overflow-hidden bg-zinc-800 border border-zinc-700/60 hover:border-pink-500/60 shadow-md transition-all duration-300 hover:scale-105"
                      title={`Open Instagram Post ${idx + 1}`}
                    >
                      <img 
                        src={post.image} 
                        alt={`Instagram Post ${idx + 1}`} 
                        className="w-full h-full object-cover group-hover/post:scale-115 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/post:opacity-100 transition-opacity flex flex-col items-center justify-center p-1">
                        <ArrowUpRight className="w-4 h-4 text-white" />
                        <span className="text-[9px] font-mono text-pink-200 mt-0.5">Post {idx + 1}</span>
                      </div>
                      <div className="absolute bottom-1 left-1.5 px-1 py-0.5 rounded bg-black/70 text-[9px] font-mono text-zinc-300 group-hover/post:opacity-0 transition-opacity">
                        #{idx + 1}
                      </div>
                    </a>
                  ))}
                </div>
                <p className="text-[11px] font-mono text-zinc-500 mb-2">
                  Click any card to open the post directly on Instagram.
                </p>
              </div>
            </div>

            <a 
              href={INSTAGRAM_PROFILE_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="mt-6 w-full flex items-center justify-between px-4 py-3.5 rounded-xl bg-pink-600/20 hover:bg-pink-600 border border-pink-500/30 hover:border-pink-400 text-pink-300 hover:text-white text-xs font-mono font-medium transition-all duration-300 group/btn btn-shine-effect transform hover:-translate-y-0.5"
            >
              <span>Connect on Instagram</span>
              <ArrowUpRight className="w-4 h-4 transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
            </a>
          </div>

          {/* ------------------------------------------------------------ */}
          {/* Bento Box 6: Hobbies & Sports (Spans full 2 Cols) */}
          {/* ------------------------------------------------------------ */}
          <div className="md:col-span-2 group relative rounded-3xl border border-emerald-950/40 bg-gradient-to-b from-emerald-950/20 via-zinc-900/60 to-zinc-950/90 p-8 backdrop-blur-xl hover:border-emerald-500/50 transition-all duration-500 flex flex-col justify-between overflow-hidden shadow-[0_0_40px_rgba(16,185,129,0.05)] reveal-on-scroll">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                <div>
                  <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 mb-1">
                    <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
                    <span className="uppercase tracking-wider">Passions & Interests</span>
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-100">Sports & Strategic Hobbies</h3>
                </div>
                <span className="text-xs font-mono text-zinc-300 bg-zinc-900 border border-zinc-800 px-3.5 py-1 rounded-full w-fit shadow-xs">
                  Focus & Agility
                </span>
              </div>

              {/* 4 Hobbies Grid with Unique Card Pop Animations */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* 1. Badminton */}
                <button
                  type="button"
                  onClick={() => { setSelectedHobby('badminton'); setHobbyTab('why'); }}
                  className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800/90 hover:border-emerald-500/60 hover:bg-emerald-950/30 transition-all duration-300 group/hobby text-left cursor-pointer transform hover:-translate-y-1 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-xl shadow-inner group-hover/hobby:scale-125 group-hover/hobby:rotate-6 transition-transform">
                        🏸
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-zinc-100 group-hover/hobby:text-emerald-300 transition-colors flex items-center gap-1.5">
                          1. Badminton
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover/hobby:opacity-100 text-emerald-400 transition-opacity" />
                        </h4>
                        <span className="text-[10px] font-mono text-zinc-400">Agility & Reflexes</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Court Sport</span>
                  </div>
                  <p className="text-xs text-zinc-400 font-light mb-2">Fast-paced competitive rallies, smash physics, and stamina conditioning.</p>
                  <span className="text-[10px] font-mono text-emerald-400/90 group-hover/hobby:underline flex items-center gap-1">
                    Explore History, Rules & Wikipedia →
                  </span>
                </button>

                {/* 2. Cricket */}
                <button
                  type="button"
                  onClick={() => { setSelectedHobby('cricket'); setHobbyTab('why'); }}
                  className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800/90 hover:border-blue-500/60 hover:bg-blue-950/30 transition-all duration-300 group/hobby text-left cursor-pointer transform hover:-translate-y-1 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-xl shadow-inner group-hover/hobby:scale-125 group-hover/hobby:-rotate-6 transition-transform">
                        🏏
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-zinc-100 group-hover/hobby:text-blue-300 transition-colors flex items-center gap-1.5">
                          2. Cricket
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover/hobby:opacity-100 text-blue-400 transition-opacity" />
                        </h4>
                        <span className="text-[10px] font-mono text-zinc-400">Teamwork & Strategy</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">Field Sport</span>
                  </div>
                  <p className="text-xs text-zinc-400 font-light mb-2">Tactical game awareness, aerodynamics of seam/spin, and team spirit.</p>
                  <span className="text-[10px] font-mono text-blue-400/90 group-hover/hobby:underline flex items-center gap-1">
                    Explore History, Rules & Wikipedia →
                  </span>
                </button>

                {/* 3. Carrom */}
                <button
                  type="button"
                  onClick={() => { setSelectedHobby('carrom'); setHobbyTab('why'); }}
                  className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800/90 hover:border-amber-500/60 hover:bg-amber-950/30 transition-all duration-300 group/hobby text-left cursor-pointer transform hover:-translate-y-1 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xl shadow-inner group-hover/hobby:scale-125 group-hover/hobby:rotate-6 transition-transform">
                        🎯
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-zinc-100 group-hover/hobby:text-amber-300 transition-colors flex items-center gap-1.5">
                          3. Carrom
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover/hobby:opacity-100 text-amber-400 transition-opacity" />
                        </h4>
                        <span className="text-[10px] font-mono text-zinc-400">Precision & Striking</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">Board Game</span>
                  </div>
                  <p className="text-xs text-zinc-400 font-light mb-2">Angular rebound mechanics, fine motor strikes, and smooth pocketing.</p>
                  <span className="text-[10px] font-mono text-amber-400/90 group-hover/hobby:underline flex items-center gap-1">
                    Explore History, Rules & Wikipedia →
                  </span>
                </button>

                {/* 4. Chess */}
                <button
                  type="button"
                  onClick={() => { setSelectedHobby('chess'); setHobbyTab('why'); }}
                  className="p-4 rounded-2xl bg-zinc-900/70 border border-zinc-800/90 hover:border-purple-500/60 hover:bg-purple-950/30 transition-all duration-300 group/hobby text-left cursor-pointer transform hover:-translate-y-1 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-xl shadow-inner group-hover/hobby:scale-125 group-hover/hobby:-rotate-6 transition-transform">
                        ♟️
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-zinc-100 group-hover/hobby:text-purple-300 transition-colors flex items-center gap-1.5">
                          4. Chess
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover/hobby:opacity-100 text-purple-400 transition-opacity" />
                        </h4>
                        <span className="text-[10px] font-mono text-zinc-400">Logic & Foresight</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">Mind Sport</span>
                  </div>
                  <p className="text-xs text-zinc-400 font-light mb-2">Positional foresight, opening theories, and multi-move calculations.</p>
                  <span className="text-[10px] font-mono text-purple-400/90 group-hover/hobby:underline flex items-center gap-1">
                    Explore History, Rules & Wikipedia →
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-900 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-400">
              <span className="italic">"Balance between physical sports and analytical mind games."</span>
              <span className="text-emerald-400">#ActiveLifestyle #CampusLife</span>
            </div>
          </div>

        </section>

        {/* ============================================================ */}
        {/* SECTION: PURPOSE, KEY INITIATIVES & PROFESSIONAL PURSUITS */}
        {/* ============================================================ */}
        <section className="mb-20" id="initiatives">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono mb-3">
                <Heart className="w-3.5 h-3.5 text-purple-400" />
                <span>Life Mission & Impact Footprint</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Works, Endeavors & Passions
              </h2>
              <p className="text-sm text-zinc-400 max-w-2xl font-light mt-2">
                A reflection of what drives me: empowering students, social contribution through regular book donation camps, solitary world exploration, and accessible STEM education.
              </p>
            </div>
            
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                onClick={() => {
                  setMeetingBookingTab('draft');
                  setIsMeetingModalOpen(true);
                }}
                className="flex items-center space-x-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-mono text-xs font-semibold shadow-lg shadow-purple-500/20 transition-all transform hover:-translate-y-0.5 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Book 1-on-1 Mentorship</span>
              </button>

              <a
                href={WHATSAPP_CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-4 py-3 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-zinc-950 font-mono text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5 shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Chat</span>
              </a>
            </div>
          </div>

          {/* 4 Pillars of Work Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            
            {/* 1. Mentorship Card */}
            <div className="group relative rounded-3xl border border-zinc-800/90 bg-gradient-to-b from-purple-950/20 via-zinc-900/60 to-zinc-950/90 p-7 sm:p-8 backdrop-blur-xl hover:border-purple-500/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg shadow-purple-950/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3.5 bg-purple-500/10 border border-purple-500/20 rounded-2xl text-purple-400 text-xl font-bold shadow-inner">
                    🚀
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/30">
                    Impact: 50+ Mentored
                  </span>
                </div>
                <span className="text-xs font-mono text-purple-400 font-semibold tracking-wider uppercase block mb-1">
                  Youth & Career Guidance
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-100 group-hover:text-purple-300 transition-colors mb-2">
                  1. Future Mentorship & Strategic Counseling
                </h3>
                <p className="text-xs text-zinc-300 font-light leading-relaxed mb-4">
                  Personally guided and motivated 50+ students across critical educational forks—helping them discover their genuine passion, conquer competitive entrance bottlenecks (JEE/NEET/Boards), and build resilient life decision frameworks.
                </p>
                <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center justify-between mb-6">
                  <span>1-on-1 Strategy Session</span>
                  <span className="text-emerald-400 font-semibold">Available via Appointment</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={() => {
                    setMeetingBookingTab('draft');
                    setIsMeetingModalOpen(true);
                  }}
                  className="flex-1 flex items-center justify-center space-x-1.5 px-3.5 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono text-xs font-semibold shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer btn-shine-effect"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Draft Email / Book</span>
                </button>
                <a
                  href={WHATSAPP_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-1.5 px-3.5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-zinc-950 font-mono text-xs font-bold shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 shrink-0"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp ↗</span>
                </a>
                <button
                  onClick={() => setSelectedWorkId('mentorship')}
                  className="px-3.5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-750 text-zinc-300 hover:text-white font-mono text-xs transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  Details ↗
                </button>
              </div>
            </div>

            {/* 2. Book Donation & Need Support */}
            <div className="group relative rounded-3xl border border-zinc-800/90 bg-gradient-to-b from-amber-950/20 via-zinc-900/60 to-zinc-950/90 p-7 sm:p-8 backdrop-blur-xl hover:border-amber-500/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg shadow-amber-950/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3.5 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-400 text-xl font-bold shadow-inner">
                    📚
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
                    Quarterly Mission
                  </span>
                </div>
                <span className="text-xs font-mono text-amber-400 font-semibold tracking-wider uppercase block mb-1">
                  Social Welfare & Educational Equity
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-100 group-hover:text-amber-300 transition-colors mb-2">
                  2. Free Book Donation & Student Essentials Camp
                </h3>
                <p className="text-xs text-zinc-300 font-light leading-relaxed mb-4">
                  Organizing periodic educational aid drives every 3 months. Providing textbooks, stationery, and daily study essentials to underprivileged students, culminating in motivational seminars and grand celebration events.
                </p>
                <div className="space-y-2 mb-6">
                  <div className="p-2.5 rounded-xl bg-zinc-900/80 border border-zinc-800 text-xs font-mono flex items-center justify-between">
                    <span className="text-zinc-400">Last Edition:</span>
                    <span className="text-zinc-200">July 2026 (Completed)</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs font-mono flex items-center justify-between">
                    <span className="text-amber-300">Upcoming Grand Drive:</span>
                    <span className="text-amber-400 font-bold">December 2026</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <a
                  href="mailto:mddanish4work@gmail.com?subject=Join%20Book%20Donation%20Camp%20Mission%20December%202026"
                  className="flex-1 flex items-center justify-center space-x-2 px-3.5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-mono text-xs font-bold shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 btn-shine-effect"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Join Drive (Email)</span>
                </a>
                <a
                  href={WHATSAPP_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-1.5 px-3.5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-zinc-950 font-mono text-xs font-bold shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 shrink-0"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <button
                  onClick={() => setSelectedWorkId('books')}
                  className="px-3.5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-750 text-zinc-300 hover:text-white font-mono text-xs transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer"
                >
                  Details ↗
                </button>
              </div>
            </div>

            {/* 3. Solo Travel Expeditions & Kerala Mission */}
            <div className="group relative rounded-3xl border border-zinc-800/90 bg-gradient-to-b from-emerald-950/20 via-zinc-900/60 to-zinc-950/90 p-7 sm:p-8 backdrop-blur-xl hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg shadow-emerald-950/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 text-xl font-bold shadow-inner">
                    🧭
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                    Solo Wanderlust
                  </span>
                </div>
                <span className="text-xs font-mono text-emerald-400 font-semibold tracking-wider uppercase block mb-1">
                  Exploration & Topography
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-100 group-hover:text-emerald-300 transition-colors mb-2">
                  3. Solitary World Exploration & Expeditions
                </h3>
                <p className="text-xs text-zinc-300 font-light leading-relaxed mb-4">
                  Solo travel is my personal sanctuary—connecting with untamed terrain, civil architectures, and cultural heritage with minimal footprint and maximum introspection.
                </p>
                
                {/* Completed Trips Tags */}
                <div className="mb-4">
                  <span className="text-[11px] font-mono text-zinc-400 block mb-2 font-medium">Completed Expeditions & Places Explored:</span>
                  <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto pr-1">
                    {[
                      'Munnar 🏔️',
                      'Kochi ⛵',
                      'Palakkad 🌴',
                      'Thrissur 🏛️',
                      'Patna 📜',
                      'Banaras 🪔',
                      'New Delhi 🏛️',
                      'Bhopal 🌊',
                      'Ooty 🌲',
                      'Adiyogi 🧘‍♂️',
                      'Lucknow 🕌'
                    ].map((place, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-xl bg-zinc-900/90 border border-zinc-800 text-zinc-200 text-[11px] font-mono shadow-xs">
                        {place}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Upcoming Mission 1: Maharashtra Trip December */}
                <div className="space-y-2 mb-6">
                  <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs font-mono">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-amber-300 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                        Upcoming December: Maharashtra Trip
                      </span>
                      <span className="text-[10px] text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                        Limited 5 Seats
                      </span>
                    </div>
                    <p className="text-zinc-300 text-[11px] font-light leading-snug">
                      Planning an ultra-budget, curated group exploration to Maharashtra (only 5 people group). Mail or WhatsApp to join!
                    </p>
                  </div>

                  {/* Upcoming Mission 2: Kerala */}
                  <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-xs font-mono text-emerald-200">
                    <span className="font-bold text-emerald-300 block mb-0.5">Kerala Mission:</span>
                    <span className="text-[11px] font-light">Explore 100% of Kerala across all districts at the most affordable & cheapest budget.</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <a
                  href="mailto:mddanish4work@gmail.com?subject=Join%20Maharashtra%20Trip%20December%202026%20(5-Person%20Group)&body=Hi%20Danish,%20I%20am%20interested%20in%20joining%20the%20December%20Maharashtra%20budget%20trip!"
                  className="flex-1 flex items-center justify-center space-x-2 px-3.5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-mono text-xs font-bold shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 btn-shine-effect"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Join Trip (Email)</span>
                </a>
                <a
                  href={WHATSAPP_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-1.5 px-3.5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-zinc-950 font-mono text-xs font-bold shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 shrink-0"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
                <button
                  onClick={() => setSelectedWorkId('travel')}
                  className="px-3.5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-semibold shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 cursor-pointer flex items-center justify-center space-x-1 btn-shine-effect"
                >
                  <CompassIcon className="w-3.5 h-3.5" />
                  <span>Plans ↗</span>
                </button>
              </div>
            </div>

            {/* 4. Digital Educator & YouTube */}
            <div className="group relative rounded-3xl border border-zinc-800/90 bg-gradient-to-b from-red-950/20 via-zinc-900/60 to-zinc-950/90 p-7 sm:p-8 backdrop-blur-xl hover:border-red-500/50 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-lg shadow-red-950/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/10 rounded-full blur-2xl pointer-events-none" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3.5 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xl font-bold shadow-inner">
                    🎬
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-red-400 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/30">
                    Active Creator
                  </span>
                </div>
                <span className="text-xs font-mono text-red-400 font-semibold tracking-wider uppercase block mb-1">
                  Digital Media & Video Pedagogy
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-100 group-hover:text-red-300 transition-colors mb-2">
                  4. Concept Educator & Visual Content Creator
                </h3>
                <p className="text-xs text-zinc-300 font-light leading-relaxed mb-4">
                  Producing crisp, intuitive conceptual explainers, study hacks, and student guidance videos on YouTube and Telegram—demystifying tough physics, structural mechanics, and academic strategy.
                </p>
                <div className="p-3.5 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-xs font-mono text-zinc-300 flex items-center justify-between mb-6">
                  <span>YouTube Channel</span>
                  <span className="text-red-400 font-semibold">@Md-DANISH-IITPKD</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-mono text-xs font-semibold shadow-md transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 btn-shine-effect"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Watch Educational Videos ↗</span>
                </a>
                <a
                  href={TELEGRAM_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-3 rounded-xl bg-blue-600/20 hover:bg-blue-600 border border-blue-500/30 hover:border-blue-400 text-blue-300 hover:text-white font-mono text-xs transition-all duration-300 transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center space-x-1.5"
                >
                  <span>NN-HUB Notes</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>

          {/* ============================================================ */}
          {/* PROFESSIONAL SKILLS & TECHNICAL MASTERY ARSENAL */}
          {/* ============================================================ */}
          <div className="rounded-3xl border border-zinc-800/90 bg-gradient-to-b from-zinc-900/70 to-zinc-950/90 p-8 sm:p-10 backdrop-blur-xl" id="skills">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8 pb-6 border-b border-zinc-800">
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono mb-3">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>Engineering, Digital & Leadership Competencies</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Technical Arsenal & Professional Skills
                </h3>
                <p className="text-xs text-zinc-400 font-light mt-1">
                  Click any competency to inspect engineering workflow examples, project case studies, and business / internship collaboration avenues.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <a
                  href="mailto:mddanish4work@gmail.com?subject=Internship%20%2F%20Business%20Inquiry%20via%20Portfolio"
                  className="flex items-center space-x-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-semibold shadow-lg shadow-emerald-600/20 transition-all transform hover:-translate-y-0.5"
                >
                  <Mail className="w-4 h-4" />
                  <span>Internship / Business (Email)</span>
                </a>

                <a
                  href={WHATSAPP_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-zinc-950 font-mono text-xs font-bold shadow-lg shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* 6 Core Professional Skills Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              
              {/* Skill 1: AutoCAD */}
              <button
                type="button"
                onClick={() => setSelectedSkillId('autocad')}
                className="p-5 rounded-2xl bg-zinc-900/60 hover:bg-zinc-850 border border-zinc-800 hover:border-red-500/40 text-left transition-all duration-300 group/skill cursor-pointer shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold font-mono text-base group-hover/skill:scale-110 transition-transform">
                    CAD
                  </div>
                  <span className="text-[10px] font-mono text-red-400 bg-red-500/10 px-2 py-0.5 rounded border border-red-500/20">Drafting</span>
                </div>
                <h4 className="text-base font-bold text-zinc-100 group-hover/skill:text-red-300 transition-colors flex items-center justify-between">
                  <span>1. AutoCAD Precision Design</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover/skill:opacity-100 transition-opacity text-red-400" />
                </h4>
                <p className="text-xs text-zinc-400 font-light mt-1.5 mb-3">2D/3D structural drafting, architectural floor plans, geometric site layouts, and civil detailing.</p>
                <span className="text-[10px] font-mono text-zinc-500 group-hover/skill:text-red-400/90 flex items-center gap-1">
                  View Examples & Inquire →
                </span>
              </button>

              {/* Skill 2: STAAD.Pro */}
              <button
                type="button"
                onClick={() => setSelectedSkillId('staadpro')}
                className="p-5 rounded-2xl bg-zinc-900/60 hover:bg-zinc-850 border border-zinc-800 hover:border-blue-500/40 text-left transition-all duration-300 group/skill cursor-pointer shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold font-mono text-base group-hover/skill:scale-110 transition-transform">
                    STD
                  </div>
                  <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded border border-blue-500/20">Structural</span>
                </div>
                <h4 className="text-base font-bold text-zinc-100 group-hover/skill:text-blue-300 transition-colors flex items-center justify-between">
                  <span>2. STAAD.Pro Analysis</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover/skill:opacity-100 transition-opacity text-blue-400" />
                </h4>
                <p className="text-xs text-zinc-400 font-light mt-1.5 mb-3">Finite element modeling, seismic/wind load combinations, frame bending moment & shear analysis.</p>
                <span className="text-[10px] font-mono text-zinc-500 group-hover/skill:text-blue-400/90 flex items-center gap-1">
                  View Examples & Inquire →
                </span>
              </button>

              {/* Skill 3: Autodesk Revit */}
              <button
                type="button"
                onClick={() => setSelectedSkillId('revit')}
                className="p-5 rounded-2xl bg-zinc-900/60 hover:bg-zinc-850 border border-zinc-800 hover:border-cyan-500/40 text-left transition-all duration-300 group/skill cursor-pointer shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold font-mono text-base group-hover/skill:scale-110 transition-transform">
                    BIM
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">Modeling</span>
                </div>
                <h4 className="text-base font-bold text-zinc-100 group-hover/skill:text-cyan-300 transition-colors flex items-center justify-between">
                  <span>3. Autodesk Revit (BIM)</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover/skill:opacity-100 transition-opacity text-cyan-400" />
                </h4>
                <p className="text-xs text-zinc-400 font-light mt-1.5 mb-3">Building Information Modeling (BIM), parametric 3D elements, clash detection, and schedules.</p>
                <span className="text-[10px] font-mono text-zinc-500 group-hover/skill:text-cyan-400/90 flex items-center gap-1">
                  View Examples & Inquire →
                </span>
              </button>

              {/* Skill 4: Social Media Marketing */}
              <button
                type="button"
                onClick={() => setSelectedSkillId('marketing')}
                className="p-5 rounded-2xl bg-zinc-900/60 hover:bg-zinc-850 border border-zinc-800 hover:border-pink-500/40 text-left transition-all duration-300 group/skill cursor-pointer shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 font-bold font-mono text-base group-hover/skill:scale-110 transition-transform">
                    SMM
                  </div>
                  <span className="text-[10px] font-mono text-pink-400 bg-pink-500/10 px-2 py-0.5 rounded border border-pink-500/20">Growth</span>
                </div>
                <h4 className="text-base font-bold text-zinc-100 group-hover/skill:text-pink-300 transition-colors flex items-center justify-between">
                  <span>4. Social Media Growth & Branding</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover/skill:opacity-100 transition-opacity text-pink-400" />
                </h4>
                <p className="text-xs text-zinc-400 font-light mt-1.5 mb-3">Audience community building, algorithmic reach optimization, brand narrative, and Telegram funnels.</p>
                <span className="text-[10px] font-mono text-zinc-500 group-hover/skill:text-pink-400/90 flex items-center gap-1">
                  View Examples & Inquire →
                </span>
              </button>

              {/* Skill 5: Leadership & Event Management */}
              <button
                type="button"
                onClick={() => setSelectedSkillId('leadership')}
                className="p-5 rounded-2xl bg-zinc-900/60 hover:bg-zinc-850 border border-zinc-800 hover:border-amber-500/40 text-left transition-all duration-300 group/skill cursor-pointer shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-bold font-mono text-base group-hover/skill:scale-110 transition-transform">
                    LEAD
                  </div>
                  <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">Strategy</span>
                </div>
                <h4 className="text-base font-bold text-zinc-100 group-hover/skill:text-amber-300 transition-colors flex items-center justify-between">
                  <span>5. Strategic Leadership & Seminars</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover/skill:opacity-100 transition-opacity text-amber-400" />
                </h4>
                <p className="text-xs text-zinc-400 font-light mt-1.5 mb-3">Team coordination, organizing large-scale donation seminars, student mobilization, and mentorship.</p>
                <span className="text-[10px] font-mono text-zinc-500 group-hover/skill:text-amber-400/90 flex items-center gap-1">
                  View Examples & Inquire →
                </span>
              </button>

              {/* Skill 6: Part-Time Video Editing */}
              <button
                type="button"
                onClick={() => setSelectedSkillId('editing')}
                className="p-5 rounded-2xl bg-zinc-900/60 hover:bg-zinc-850 border border-zinc-800 hover:border-purple-500/40 text-left transition-all duration-300 group/skill cursor-pointer shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold font-mono text-base group-hover/skill:scale-110 transition-transform">
                    EDIT
                  </div>
                  <span className="text-[10px] font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded border border-purple-500/20">Post-Prod</span>
                </div>
                <h4 className="text-base font-bold text-zinc-100 group-hover/skill:text-purple-300 transition-colors flex items-center justify-between">
                  <span>6. Creative Video Post-Production</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover/skill:opacity-100 transition-opacity text-purple-400" />
                </h4>
                <p className="text-xs text-zinc-400 font-light mt-1.5 mb-3">High-retention video pacing, dynamic sound design, motion graphics, color correction, and YouTube thumbnails.</p>
                <span className="text-[10px] font-mono text-zinc-500 group-hover/skill:text-purple-400/90 flex items-center gap-1">
                  View Examples & Inquire →
                </span>
              </button>

            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* NN-HUB STUDY MATERIAL SPOTLIGHT SECTION */}
        {/* ============================================================ */}
        <section className="mb-20" id="community">
          <div className="rounded-3xl border border-blue-900/30 bg-gradient-to-b from-blue-950/20 via-zinc-900/40 to-zinc-950/80 p-8 sm:p-10 backdrop-blur-xl relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-mono mb-3">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Curated Academic Repository</span>
                </div>
                <h2 className="text-3xl font-extrabold text-white mb-2">
                  NN-HUB: JEE & NEET Resource Center
                </h2>
                <p className="text-sm text-zinc-400 max-w-2xl font-light">
                  Hand-crafted study roadmaps, conceptual shortcut sheets, and curated mock questions built to help students conquer competitive exams with clarity.
                </p>
              </div>

              <a 
                href="https://t.me/JEE_NEET_NNHUB_OFFICIAL" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-mono text-xs font-semibold shadow-lg shadow-blue-500/20 transition-all transform hover:-translate-y-0.5"
              >
                <span>Access Channel on Telegram</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Material Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {studyMaterials.map((mat, i) => (
                <a 
                  key={i} 
                  href="https://t.me/JEE_NEET_NNHUB_OFFICIAL" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="group/mat p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-blue-400 mb-2">
                      <span>{mat.type}</span>
                      <FileCheck className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                    <h4 className="text-sm font-semibold text-zinc-200 group-hover/mat:text-white transition-colors mb-4">
                      {mat.name}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400 pt-3 border-t border-zinc-800">
                    <span>{mat.downloads} Learners</span>
                    <span className="text-blue-400 flex items-center space-x-1 group-hover/mat:underline">
                      <span>View</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ============================================================ */}
        {/* FUNCTIONAL CONTACT & BACKEND FORM HUB */}
        {/* ============================================================ */}
        <section className="mb-16 reveal-on-scroll" id="contact">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Info Column: Spans 5 cols */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono mb-4">
                  <Mail className="w-3.5 h-3.5" />
                  <span>Direct Communication</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
                  Let's Build & Explore Together
                </h2>
                <p className="text-zinc-400 text-sm font-light leading-relaxed mb-8">
                  Whether you're interested in engineering collaborations, academic material sharing, content partnerships, or just want to chat about civil structures and nature expeditions—my inbox is always open.
                </p>

                {/* Direct Contact Cards */}
                <div className="space-y-4 mb-8">
                  <div className="p-4 rounded-2xl bg-zinc-900/50 border border-zinc-800/80 hover:border-purple-500/40 flex items-center justify-between transition-all duration-300 shadow-sm group/emailcard">
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20 group-hover/emailcard:scale-110 transition-transform">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">Primary Email</span>
                        <a 
                          href="mailto:mddanish4work@gmail.com" 
                          className="text-sm font-medium text-white hover:text-purple-400 transition-colors"
                        >
                          mddanish4work@gmail.com
                        </a>
                      </div>
                    </div>
                    <button 
                      onClick={handleCopyEmail}
                      className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-all transform hover:scale-110 active:scale-95 cursor-pointer"
                      title="Copy email address"
                    >
                      {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Direct WhatsApp Card with Phone Number & Copy */}
                  <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/40 hover:border-emerald-400 flex items-center justify-between transition-all duration-300 group/wacard shadow-sm hover:shadow-emerald-500/10">
                    <a
                      href={WHATSAPP_CHAT_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 flex-1 min-w-0"
                    >
                      <div className="p-2.5 rounded-xl bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/40 group-hover/wacard:scale-115 transition-transform shrink-0">
                        <WhatsAppIcon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <span className="text-[11px] font-mono uppercase tracking-wider text-emerald-300 block">Instant WhatsApp & Call</span>
                        <span className="text-sm font-bold text-white group-hover/wacard:text-emerald-300 transition-colors block truncate">
                          +91 8298127124
                        </span>
                      </div>
                    </a>

                    <div className="flex items-center space-x-2 shrink-0 ml-2">
                      <button
                        type="button"
                        onClick={handleCopyPhone}
                        className="p-2 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-all transform hover:scale-110 active:scale-95 cursor-pointer"
                        title="Copy WhatsApp Number"
                      >
                        {copiedPhone ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      </button>

                      <a
                        href={WHATSAPP_CHAT_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-mono text-emerald-400 bg-emerald-950/80 hover:bg-emerald-900/90 px-2.5 py-1.5 rounded-lg border border-emerald-500/30 flex items-center gap-1 transition-colors"
                      >
                        <span>Chat</span>
                        <ArrowUpRight className="w-3.5 h-3.5 group-hover/wacard:translate-x-0.5 group-hover/wacard:-translate-y-0.5 transition-transform" />
                      </a>
                    </div>
                  </div>

                  {/* Interactive IIT Palakkad Google Maps Navigation Card */}
                  <a
                    href={IIT_PKD_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-zinc-900/60 hover:bg-zinc-800/90 border border-zinc-800/80 hover:border-purple-500/50 flex items-center justify-between transition-all duration-300 group/mapcard cursor-pointer shadow-lg hover:shadow-purple-500/10 transform hover:-translate-y-0.5"
                    title="Click to view & navigate to IIT Palakkad on Google Maps"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/30 group-hover/mapcard:scale-115 group-hover/mapcard:bg-purple-500/20 group-hover/mapcard:text-purple-300 transition-all">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-purple-300 flex items-center gap-1.5">
                          <span>Campus Base & Navigation</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        </span>
                        <span className="text-sm font-semibold text-white group-hover/mapcard:text-purple-200 transition-colors block">
                          Indian Institute of Technology Palakkad, Kerala
                        </span>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-purple-300 bg-purple-950/80 group-hover/mapcard:bg-purple-900/90 px-2.5 py-1.5 rounded-xl border border-purple-500/40 flex items-center gap-1 shadow-sm shrink-0 ml-2 transition-colors">
                      <span>Navigate</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/mapcard:translate-x-0.5 group-hover/mapcard:-translate-y-0.5 transition-transform" />
                    </span>
                  </a>
                </div>
              </div>

              {/* Status Note */}
              <div className="p-4 rounded-2xl border border-zinc-800/60 bg-zinc-950/60 text-xs font-mono text-zinc-400">
                <div className="flex items-center space-x-2 text-zinc-300 mb-1">
                  <Clock className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
                  <span>Response Time: Typically within 24 hours</span>
                </div>
                <span>Direct inquiries routed straight to personal device.</span>
              </div>
            </div>

            {/* Right Form Column: Spans 7 cols */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-zinc-800/90 bg-gradient-to-b from-zinc-900/70 to-zinc-950/90 p-8 sm:p-10 backdrop-blur-xl shadow-2xl relative">
                
                {submitted ? (
                  <div className="py-12 px-4 text-center animate-fadeIn">
                    <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-emerald-500/10 animate-bounce">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Message Dispatched!</h3>
                    <p className="text-zinc-400 text-sm max-w-md mx-auto mb-6">
                      Thank you for reaching out, Md Danish has received your message and will review it promptly.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-mono transition-all transform hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-white mb-1">Send a Direct Message</h3>
                      <p className="text-xs text-zinc-400 font-light">
                        Fill out the form below or connect directly at <strong className="text-purple-300">mddanish4work@gmail.com</strong>
                      </p>
                    </div>

                    {/* Standard HTML Form with Formspree / Formbold endpoint placeholder */}
                    <form 
                      action="YOUR_FORMSPREE_OR_FORMBOLD_API_ENDPOINT" 
                      method="POST" 
                      onSubmit={handleFormSubmit}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                            Your Name *
                          </label>
                          <input 
                            type="text" 
                            name="name" 
                            required 
                            placeholder="e.g. Rahul Sharma"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-zinc-800 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/70 focus:ring-1 focus:ring-purple-500 transition-colors"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                            Email Address *
                          </label>
                          <input 
                            type="email" 
                            name="email" 
                            required 
                            placeholder="you@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-zinc-800 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/70 focus:ring-1 focus:ring-purple-500 transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                          Subject / Inquiry Type
                        </label>
                        <select 
                          name="subject"
                          value={formData.subject}
                          onChange={(e) => setFormData({...formData, subject: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-zinc-800 text-zinc-100 text-sm focus:outline-none focus:border-purple-500/70 focus:ring-1 focus:ring-purple-500 transition-colors"
                        >
                          <option value="Collaboration / Inquiry">Civil Engineering Project & Collaboration</option>
                          <option value="NN-HUB Resources">NN-HUB JEE / NEET Study Resource Inquiry</option>
                          <option value="YouTube & Media Collaboration">YouTube & Media Collaboration</option>
                          <option value="General Greetings">General Discussion / Student Connect</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                          Message Brief *
                        </label>
                        <textarea 
                          name="message" 
                          rows={4} 
                          required 
                          placeholder="Write your note, proposal, or question here..."
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                          className="w-full px-4 py-3 rounded-xl bg-zinc-950/80 border border-zinc-800 text-zinc-100 text-sm placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/70 focus:ring-1 focus:ring-purple-500 transition-colors resize-none"
                        />
                      </div>

                      <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="flex items-center space-x-3 text-[11px] font-mono text-zinc-400">
                          <span>🔒 Secure submission</span>
                          <span>•</span>
                          <a
                            href={WHATSAPP_CHAT_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-emerald-400 hover:text-emerald-300 hover:underline flex items-center gap-1 font-semibold transition-colors"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5" />
                            <span>Or Chat on WhatsApp</span>
                          </a>
                        </div>
                        <button 
                          type="submit" 
                          className="flex items-center space-x-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-mono font-semibold shadow-lg shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer w-full sm:w-auto justify-center btn-shine-effect group/sendbtn"
                        >
                          <span>Send Message</span>
                          <Send className="w-3.5 h-3.5 group-hover/sendbtn:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </form>
                  </>
                )}

              </div>
            </div>

          </div>
        </section>

        {/* ============================================================ */}
        {/* FOOTER */}
        {/* ============================================================ */}
        <footer className="pt-12 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500 reveal-on-scroll">
          <div>
            <span>© {new Date().getFullYear()} Md Danish (Masum Raja). All rights reserved.</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a 
              href="mailto:mddanish4work@gmail.com" 
              className="text-zinc-400 hover:text-purple-400 transition-colors flex items-center space-x-1 hover:scale-105 transform duration-200"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>mddanish4work@gmail.com</span>
            </a>
            <a 
              href={TELEGRAM_CHANNEL_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-400 hover:text-blue-400 transition-colors hover:scale-105 transform duration-200"
            >
              Telegram
            </a>
            <a 
              href={YOUTUBE_CHANNEL_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-400 hover:text-red-400 transition-colors hover:scale-105 transform duration-200"
            >
              YouTube
            </a>
            <a 
              href={INSTAGRAM_PROFILE_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-400 hover:text-pink-400 transition-colors hover:scale-105 transform duration-200"
            >
              Instagram
            </a>
            <button 
              onClick={() => alert("LinkedIn profile link is currently under developing mode. It will be live soon!")}
              className="text-zinc-400 hover:text-sky-400 transition-colors cursor-pointer hover:scale-105 transform duration-200"
            >
              LinkedIn <span className="text-[10px] text-amber-400">(In Dev)</span>
            </button>
          </div>
        </footer>

      </main>

      {/* Lightbox Modal for Gallery Preview */}
      {activeGalleryIndex !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActiveGalleryIndex(null)}
        >
          <div 
            className="max-w-3xl w-full glass-panel rounded-3xl p-4 overflow-hidden border border-white/20 bg-zinc-950/90 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-video rounded-2xl overflow-hidden mb-4">
              <img 
                src={galleryItems[activeGalleryIndex].image} 
                alt={galleryItems[activeGalleryIndex].title} 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-purple-400">{galleryItems[activeGalleryIndex].tag}</span>
                <h3 className="text-lg font-bold text-white">{galleryItems[activeGalleryIndex].title}</h3>
                <p className="text-xs text-zinc-400">{galleryItems[activeGalleryIndex].description}</p>
              </div>
              <button 
                onClick={() => setActiveGalleryIndex(null)}
                className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-200 text-xs font-mono hover:bg-zinc-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* COMPREHENSIVE HOBBIES & SPORTS ENCYCLOPEDIA MODAL */}
      {/* ============================================================ */}
      {selectedHobby && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
          onClick={() => setSelectedHobby(null)}
        >
          <div 
            className="max-w-4xl w-full max-h-[92vh] flex flex-col rounded-3xl border border-zinc-700/60 bg-gradient-to-b from-zinc-900 via-zinc-950 to-black text-zinc-100 shadow-2xl overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Quick-Switch Bar for all 4 Hobbies */}
            <div className="bg-zinc-950/90 border-b border-zinc-800/90 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20 backdrop-blur-md">
              <div className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-full">
                {(['badminton', 'cricket', 'carrom', 'chess'] as const).map((hobbyKey) => {
                  const h = HOBBIES_DATA[hobbyKey];
                  const isSelected = selectedHobby === hobbyKey;
                  return (
                    <button
                      key={hobbyKey}
                      onClick={() => setSelectedHobby(hobbyKey)}
                      className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer whitespace-nowrap ${
                        isSelected 
                          ? 'bg-zinc-100 text-zinc-950 font-bold shadow-md scale-105' 
                          : 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 border border-zinc-800'
                      }`}
                    >
                      <span>{h.emoji}</span>
                      <span>{h.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center space-x-2 ml-auto">
                <a
                  href={HOBBIES_DATA[selectedHobby].wikipediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-zinc-800/90 hover:bg-zinc-700 border border-zinc-700 text-[11px] font-mono text-zinc-200 hover:text-white transition-all shadow-sm group/wiki"
                  title="Open Wikipedia Encyclopedia Entry"
                >
                  <span className="font-serif font-bold text-xs">W</span>
                  <span>Wikipedia</span>
                  <ExternalLink className="w-3 h-3 text-zinc-400 group-hover/wiki:text-white" />
                </a>
                <button
                  onClick={() => setSelectedHobby(null)}
                  className="p-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Close Dialog (ESC)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
              
              {/* Sport Hero Banner & Identity */}
              <div className="relative rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-950 p-6 sm:p-8">
                <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url(${HOBBIES_DATA[selectedHobby].heroImage})` }} />
                <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/90 to-transparent" />
                
                <div className="relative z-10">
                  <div className="flex items-center space-x-2 text-xs font-mono mb-2">
                    <span className="px-2.5 py-1 rounded-full bg-zinc-800/80 border border-zinc-700 text-zinc-300">
                      {HOBBIES_DATA[selectedHobby].category}
                    </span>
                    <span className="text-zinc-500">•</span>
                    <span className="text-emerald-400">Sports & Cognitive Mastery</span>
                  </div>

                  <div className="flex items-center space-x-3 mb-2">
                    <span className="text-4xl sm:text-5xl">{HOBBIES_DATA[selectedHobby].emoji}</span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                      {HOBBIES_DATA[selectedHobby].name}
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-300 font-light max-w-2xl leading-relaxed mb-6">
                    {HOBBIES_DATA[selectedHobby].tagline}
                  </p>

                  {/* Quick Stats Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-zinc-800/80 text-xs font-mono">
                    {Object.entries(HOBBIES_DATA[selectedHobby].quickStats).map(([key, val], idx) => (
                      <div key={idx} className="p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800/90">
                        <span className="text-[10px] text-zinc-400 uppercase tracking-wider block mb-1">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </span>
                        <span className="text-xs font-bold text-zinc-100 block">{val}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sub-Section Navigation Tabs */}
              <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800 pb-3">
                <button
                  onClick={() => setHobbyTab('why')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                    hobbyTab === 'why'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-inner'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                  }`}
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>Why We Must Play</span>
                </button>

                <button
                  onClick={() => setHobbyTab('history')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                    hobbyTab === 'history'
                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40 shadow-inner'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>History & Origin</span>
                </button>

                <button
                  onClick={() => setHobbyTab('geography')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                    hobbyTab === 'geography'
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-inner'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>Geography & Global Spread</span>
                </button>

                <button
                  onClick={() => setHobbyTab('rules')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-mono font-medium transition-all ${
                    hobbyTab === 'rules'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-inner'
                      : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
                  }`}
                >
                  <Target className="w-3.5 h-3.5" />
                  <span>Rules & Master Tactics</span>
                </button>
              </div>

              {/* Tab 1: Why We Play (Physical, Cognitive & Psychological benefits) */}
              {hobbyTab === 'why' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                      <span>Scientific, Physical & Cognitive Benefits</span>
                    </h3>
                    <p className="text-xs text-zinc-400 font-light">
                      Why engaging in {HOBBIES_DATA[selectedHobby].name} develops crucial neuro-motor, analytical, and physical capabilities.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {HOBBIES_DATA[selectedHobby].whyPlay.map((item, idx) => (
                      <div key={idx} className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 hover:border-emerald-500/30 transition-all">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-xs flex items-center justify-center font-bold">
                            {idx + 1}
                          </span>
                          <h4 className="text-sm font-bold text-zinc-100">{item.title}</h4>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed font-light pl-9">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: History & Origin */}
              {hobbyTab === 'history' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Historical Origins & Evolution</h3>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed">
                      {HOBBIES_DATA[selectedHobby].history.narrative}
                    </p>
                  </div>

                  {/* Milestone Timeline */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-mono text-blue-400 uppercase tracking-wider mb-3">Key Chronological Milestones</h4>
                    {HOBBIES_DATA[selectedHobby].history.timeline.map((mile, idx) => (
                      <div key={idx} className="flex items-start space-x-4 p-3.5 rounded-2xl bg-zinc-900/50 border border-zinc-800/80">
                        <span className="px-3 py-1 rounded-xl bg-blue-500/10 text-blue-400 font-mono text-xs font-bold whitespace-nowrap border border-blue-500/20">
                          {mile.year}
                        </span>
                        <p className="text-xs text-zinc-300 font-light pt-1">{mile.event}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Geography & Global Reach */}
              {hobbyTab === 'geography' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Global Geography & Championships</h3>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed mb-4">
                      {HOBBIES_DATA[selectedHobby].geography.overview}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
                      <span className="text-xs font-mono text-purple-400 uppercase tracking-wider block mb-3 flex items-center gap-1.5">
                        <Globe className="w-3.5 h-3.5" />
                        Top Stronghold Nations
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {HOBBIES_DATA[selectedHobby].geography.topRegions.map((region, idx) => (
                          <span key={idx} className="px-3 py-1.5 rounded-xl bg-zinc-800/80 text-zinc-200 text-xs font-mono border border-zinc-700/60">
                            🌍 {region}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
                      <span className="text-xs font-mono text-purple-400 uppercase tracking-wider block mb-3 flex items-center gap-1.5">
                        <Trophy className="w-3.5 h-3.5" />
                        Premier World Championships
                      </span>
                      <ul className="space-y-2 text-xs text-zinc-300 font-light">
                        {HOBBIES_DATA[selectedHobby].geography.majorChampionships.map((champ, idx) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                            <span>{champ}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 4: Rules & Master Tactics */}
              {hobbyTab === 'rules' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
                      <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-2">Court / Board Specifications</span>
                      <p className="text-xs text-zinc-300 leading-relaxed font-light mb-4">
                        {HOBBIES_DATA[selectedHobby].rulesAndTactics.dimensions}
                      </p>
                      <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-2">Scoring & Victory Condition</span>
                      <p className="text-xs text-zinc-300 leading-relaxed font-light">
                        {HOBBIES_DATA[selectedHobby].rulesAndTactics.scoring}
                      </p>
                    </div>

                    <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800/80">
                      <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-3">Key Master Tactics</span>
                      <div className="space-y-2.5">
                        {HOBBIES_DATA[selectedHobby].rulesAndTactics.tactics.map((tac, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800/70 text-xs text-zinc-300 font-light">
                            {tac}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Campus Perspective Note */}
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 flex items-start space-x-3 text-xs">
                <span className="text-emerald-400 text-lg">💡</span>
                <div>
                  <span className="font-mono font-semibold text-emerald-300 block mb-1">
                    Md Danish's Perspective • IIT Palakkad Campus
                  </span>
                  <p className="text-zinc-300 font-light leading-relaxed italic">
                    "{HOBBIES_DATA[selectedHobby].campusLifeNote}"
                  </p>
                </div>
              </div>

              {/* Direct Wikipedia & External Deep-Dive Footer */}
              <div className="p-5 rounded-2xl bg-zinc-900/90 border border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-3 text-left">
                  <div className="w-10 h-10 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center font-serif text-xl font-bold text-white shadow-inner">
                    W
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-white">Explore Full Wikipedia Documentation</h5>
                    <p className="text-xs text-zinc-400 font-light">Read encyclopedic history, international tournament archives, and diagrams on Wikipedia.</p>
                  </div>
                </div>

                <a
                  href={HOBBIES_DATA[selectedHobby].wikipediaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-mono text-xs font-bold shadow-lg transition-all flex items-center space-x-2 shrink-0 group/btn"
                >
                  <span>Open Wikipedia</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </a>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 1-ON-1 MENTORSHIP & MEETING BOOKING MODAL */}
      {/* ============================================================ */}
      {isMeetingModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
          onClick={() => setIsMeetingModalOpen(false)}
        >
          <div 
            className="max-w-2xl w-full rounded-3xl border border-purple-500/40 bg-gradient-to-b from-zinc-900 via-zinc-950 to-black p-6 sm:p-8 text-zinc-100 shadow-2xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 text-lg shadow-inner">
                  📅
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Book 1-on-1 Mentorship & Future Guidance</h3>
                  <span className="text-[11px] font-mono text-purple-300">With Md Danish • IIT Palakkad</span>
                </div>
              </div>
              <button
                onClick={() => setIsMeetingModalOpen(false)}
                className="p-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Top Method Switcher */}
            <div className="flex rounded-2xl bg-zinc-950 p-1 border border-zinc-800 mb-5">
              <button
                type="button"
                onClick={() => setMeetingBookingTab('draft')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-mono font-medium transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                  meetingBookingTab === 'draft'
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Auto-Draft Email</span>
              </button>

              <button
                type="button"
                onClick={() => setMeetingBookingTab('whatsapp')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-mono font-medium transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                  meetingBookingTab === 'whatsapp'
                    ? 'bg-[#25D366] text-zinc-950 font-bold shadow-md'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp Chat</span>
              </button>

              <button
                type="button"
                onClick={() => setMeetingBookingTab('form')}
                className={`flex-1 py-2 px-3 rounded-xl text-xs font-mono font-medium transition-all flex items-center justify-center space-x-1.5 cursor-pointer ${
                  meetingBookingTab === 'form'
                    ? 'bg-zinc-800 text-white shadow-md'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <Send className="w-3.5 h-3.5" />
                <span>Direct Form</span>
              </button>
            </div>

            {/* TAB 1: AUTO-DRAFT EMAIL GENERATOR */}
            {meetingBookingTab === 'draft' && (
              <div className="space-y-4 text-xs">
                <div className="p-3 rounded-xl bg-purple-950/30 border border-purple-500/20 text-purple-200">
                  💡 <strong>Smart Email Drafter:</strong> Customize the quick fields below, then click <strong>"Copy Drafted Email"</strong> to paste into your Gmail/mail app or open it immediately in one click!
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-mono uppercase tracking-wider text-zinc-400 mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={meetingForm.name}
                      onChange={(e) => setMeetingForm({ ...meetingForm, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/70"
                    />
                  </div>

                  <div>
                    <label className="block font-mono uppercase tracking-wider text-zinc-400 mb-1">
                      Session Focus
                    </label>
                    <select
                      value={meetingForm.purpose}
                      onChange={(e) => setMeetingForm({ ...meetingForm, purpose: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-200 focus:outline-none focus:border-purple-500/70"
                    >
                      <option value="1-on-1 Future Guidance & Mentorship">Future Career & Mentorship</option>
                      <option value="JEE / NEET Preparation Strategy">JEE / NEET Prep Strategy</option>
                      <option value="Civil Engineering & Tech Advice">Civil Engineering & Skills</option>
                      <option value="General Academic Advice">General Academic Advice</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Preferred Time Slot (IST)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Saturday or Sunday Evening (6 - 8 PM IST)"
                    value={meetingForm.preferredTime}
                    onChange={(e) => setMeetingForm({ ...meetingForm, preferredTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/70"
                  />
                </div>

                <div>
                  <label className="block font-mono uppercase tracking-wider text-zinc-400 mb-1">
                    Questions / Challenges You'd Like to Discuss
                  </label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Managing class 12 revision alongside test series..."
                    value={meetingForm.notes}
                    onChange={(e) => setMeetingForm({ ...meetingForm, notes: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/70 resize-none"
                  />
                </div>

                {/* Drafted Email Preview Box */}
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950/90 p-3.5 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono border-b border-zinc-800 pb-2">
                    <span className="text-zinc-400">Recipient: <strong className="text-white">mddanish4work@gmail.com</strong></span>
                    <span className="text-purple-400 font-semibold">Live Generated Draft</span>
                  </div>

                  <div className="font-mono text-[11px] text-zinc-300 space-y-1 max-h-36 overflow-y-auto pr-1">
                    <p className="text-zinc-400"><strong>Subject:</strong> {getMentorshipEmailDraft().subject}</p>
                    <div className="whitespace-pre-line text-zinc-300 font-light pt-1">
                      {getMentorshipEmailDraft().body}
                    </div>
                  </div>
                </div>

                {/* Action Buttons for Draft */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => handleCopyDraft(`To: mddanish4work@gmail.com\nSubject: ${getMentorshipEmailDraft().subject}\n\n${getMentorshipEmailDraft().body}`)}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono font-semibold shadow-lg shadow-purple-500/20 transition-all cursor-pointer"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-300" />
                        <span>Copied to Clipboard!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Drafted Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={`mailto:mddanish4work@gmail.com?subject=${encodeURIComponent(getMentorshipEmailDraft().subject)}&body=${encodeURIComponent(getMentorshipEmailDraft().body)}`}
                    className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 font-mono font-semibold transition-all"
                  >
                    <Mail className="w-4 h-4 text-purple-400" />
                    <span>Open in Mail App ↗</span>
                  </a>
                </div>
              </div>
            )}

            {/* TAB 2: WHATSAPP INSTANT CHAT */}
            {meetingBookingTab === 'whatsapp' && (
              <div className="space-y-4 text-xs py-2">
                <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 text-zinc-200 space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-2xl bg-[#25D366]/20 border border-[#25D366]/40 flex items-center justify-center text-[#25D366]">
                      <WhatsAppIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Direct WhatsApp Connect</h4>
                      <span className="text-[11px] font-mono text-emerald-300">Fastest response: +91 8298127124</span>
                    </div>
                  </div>

                  <p className="text-zinc-300 font-light leading-relaxed">
                    You can directly initiate a chat with Md Danish on WhatsApp (<strong className="text-emerald-300 font-mono">+91 8298127124</strong>) to discuss your doubts, request session slots, or ask for guidance materials.
                  </p>

                  <div className="p-3 rounded-xl bg-zinc-950/80 border border-zinc-800 font-mono text-[11px] text-zinc-300 flex items-center justify-between gap-2">
                    <div>
                      <span className="text-zinc-500 block mb-0.5">WhatsApp Number / Link:</span>
                      <span className="text-emerald-400 font-bold">+91 8298127124</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyPhone}
                      className="px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white flex items-center gap-1 transition-all cursor-pointer shrink-0"
                    >
                      {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedPhone ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                <a
                  href={WHATSAPP_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 px-6 py-3.5 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-zinc-950 font-mono text-xs font-bold shadow-xl shadow-emerald-500/20 transition-all transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>Start WhatsApp Chat (+91 8298127124)</span>
                </a>
              </div>
            )}

            {/* TAB 3: DIRECT IN-APP FORM */}
            {meetingBookingTab === 'form' && (
              meetingSubmitted ? (
                <div className="py-8 text-center animate-in fade-in">
                  <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-400 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-1">Meeting Request Received!</h4>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto mb-5 leading-relaxed">
                    Thank you! Md Danish will review your schedule request and reply with a confirmed Google Meet / Zoom link and time slot via <strong className="text-purple-300">{meetingForm.email || 'your email'}</strong>.
                  </p>
                  <button
                    onClick={() => { setMeetingSubmitted(false); setIsMeetingModalOpen(false); }}
                    className="px-5 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 font-mono text-xs cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    setMeetingSubmitted(true);
                  }}
                  className="space-y-4 text-xs"
                >
                  <div>
                    <label className="block font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aman Verma"
                      value={meetingForm.name}
                      onChange={(e) => setMeetingForm({ ...meetingForm, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/70 focus:ring-1 focus:ring-purple-500"
                    />
                  </div>

                  <div>
                    <label className="block font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      Email Address (For Google Meet Link) *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@gmail.com"
                      value={meetingForm.email}
                      onChange={(e) => setMeetingForm({ ...meetingForm, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/70 focus:ring-1 focus:ring-purple-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                        Session Focus
                      </label>
                      <select
                        value={meetingForm.purpose}
                        onChange={(e) => setMeetingForm({ ...meetingForm, purpose: e.target.value })}
                        className="w-full px-3 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-200 focus:outline-none focus:border-purple-500/70"
                      >
                        <option value="1-on-1 Future Guidance & Mentorship">Future Career & Mentorship</option>
                        <option value="JEE / NEET Preparation Strategy">JEE / NEET Prep Strategy</option>
                        <option value="Civil Engineering & Tech Advice">Civil Engineering & Skills</option>
                        <option value="General Academic Advice">General Academic Advice</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                        Preferred Day / Time (IST)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Weekends 6-8 PM IST"
                        value={meetingForm.preferredTime}
                        onChange={(e) => setMeetingForm({ ...meetingForm, preferredTime: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/70"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono uppercase tracking-wider text-zinc-400 mb-1.5">
                      What specific question or bottleneck would you like to solve?
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Briefly describe your current situation or goals..."
                      value={meetingForm.notes}
                      onChange={(e) => setMeetingForm({ ...meetingForm, notes: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950 border border-zinc-800 text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/70 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setMeetingBookingTab('draft')}
                      className="text-[11px] font-mono text-zinc-400 hover:text-purple-300 underline cursor-pointer"
                    >
                      Or switch to Email Draft & Copy
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono font-semibold shadow-lg shadow-purple-500/20 transition-all cursor-pointer"
                    >
                      Submit Request
                    </button>
                  </div>
                </form>
              )
            )}
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* WORKS DEEP-DIVE MODAL */}
      {/* ============================================================ */}
      {selectedWorkId && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
          onClick={() => setSelectedWorkId(null)}
        >
          <div 
            className="max-w-2xl w-full rounded-3xl border border-zinc-750 bg-zinc-950 p-6 sm:p-8 text-zinc-100 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800">
              <span className="text-xs font-mono text-purple-400 uppercase tracking-wider">
                Endeavor Insight
              </span>
              <button
                onClick={() => setSelectedWorkId(null)}
                className="p-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedWorkId === 'mentorship' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">🚀</span>
                  <h3 className="text-2xl font-bold text-white">50+ Students Guided & Motivated</h3>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Over the past academic cycles, I have mentored over 50 students navigating the rigorous preparation for engineering and medical entrances (JEE/NEET), helping them overcome self-doubt, develop systematic revision cycles, and choose high-alignment career branches.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs">
                    <span className="font-bold text-purple-300 block mb-1">🎯 Goal Discovery</span>
                    <p className="text-zinc-400 font-light">Identifying strengths, clearing misconceptions, and building realistic long-term academic targets.</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs">
                    <span className="font-bold text-purple-300 block mb-1">🧠 Psychological Resilience</span>
                    <p className="text-zinc-400 font-light">Techniques to beat exam anxiety, maintain consistency, and overcome burnout during rigorous test series.</p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-purple-950/30 border border-purple-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                  <span>Want to discuss your future roadmap or seek guidance?</span>
                  <button
                    onClick={() => { setSelectedWorkId(null); setIsMeetingModalOpen(true); }}
                    className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-mono font-semibold shrink-0 cursor-pointer"
                  >
                    Book 1-on-1 Session
                  </button>
                </div>
              </div>
            )}

            {selectedWorkId === 'books' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">📚</span>
                  <h3 className="text-2xl font-bold text-white">Free Book Donation & Essentials Drive</h3>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Education should never be constrained by resource scarcity. Every 3 months, we organize a dedicated donation camp collecting and distributing standard textbooks, reference materials, notebooks, and study essentials to deserving students.
                </p>
                
                <div className="space-y-2.5 pt-1 text-xs">
                  <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-between">
                    <span className="text-zinc-400 font-mono">Previous Drive Edition:</span>
                    <span className="text-emerald-400 font-mono font-bold">July 2026 (Grand Success)</span>
                  </div>
                  <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/30 flex items-center justify-between">
                    <span className="text-amber-300 font-mono">Next Drive & Seminar Event:</span>
                    <span className="text-amber-400 font-mono font-bold">December 2026</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs">
                  <h5 className="font-bold text-white mb-1">Join the December 2026 Mission</h5>
                  <p className="text-zinc-400 font-light mb-3">
                    We welcome volunteers, book donors, and educational contributors to join our upcoming December 2026 drive.
                  </p>
                  <a
                    href="mailto:mddanish4work@gmail.com?subject=Join%20Book%20Donation%20Mission%20December%202026"
                    className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-mono font-bold"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Write to mddanish4work@gmail.com</span>
                  </a>
                </div>
              </div>
            )}

            {selectedWorkId === 'travel' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">🧭</span>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Solitary Travel & Field Expeditions</h3>
                    <span className="text-xs font-mono text-emerald-400">11+ Cities Explored • Budget & Cultural Topography</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Solo travel is an art of mindful curiosity. Travelling independently allows me to observe the subtleties of geographic gradients, historical civil monuments, vernacular timber/stone architecture, and local culture with minimal budget.
                </p>
                
                {/* Completed Expeditions Log */}
                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-emerald-400 uppercase tracking-wider font-semibold">
                      Completed Expeditions Logbook:
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400">11 Destinations</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-zinc-300">
                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-850">
                      <strong className="text-emerald-300">🏔️ Munnar:</strong> High-altitude tea hills & mist.
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-850">
                      <strong className="text-emerald-300">⛵ Kochi:</strong> Colonial port engineering & marine facades.
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-850">
                      <strong className="text-emerald-300">🌴 Palakkad:</strong> Western Ghats gap & lush paddy fields.
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-850">
                      <strong className="text-emerald-300">🏛️ Thrissur:</strong> Heritage structures & cultural core.
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-850">
                      <strong className="text-amber-300">📜 Patna:</strong> Ancient Pataliputra & historical heritage.
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-850">
                      <strong className="text-amber-300">🪔 Banaras:</strong> Spiritual ghats & timeless alleys.
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-850">
                      <strong className="text-blue-300">🏛️ New Delhi:</strong> Monumental Mughal & Lutyens geometry.
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-850">
                      <strong className="text-cyan-300">🌊 Bhopal:</strong> City of lakes & Upper Lake vistas.
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-850">
                      <strong className="text-emerald-300">🌲 Ooty:</strong> Nilgiri biosphere & mountain curves.
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-850">
                      <strong className="text-purple-300">🧘‍♂️ Adiyogi:</strong> Iconic consecrated sculpture & tranquility.
                    </div>
                    <div className="p-2.5 rounded-xl bg-zinc-950 border border-zinc-850">
                      <strong className="text-amber-300">🕌 Lucknow:</strong> Awadhi architectural grandeur & heritage.
                    </div>
                  </div>
                </div>

                {/* Upcoming Mission 1: Maharashtra Trip December */}
                <div className="p-4 rounded-2xl bg-amber-950/30 border border-amber-500/40 text-xs space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-300 flex items-center gap-1.5 text-sm">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping"></span>
                      Upcoming December 2026: Maharashtra Expedition
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 font-mono text-[10px] font-bold">
                      Strictly 5 People Group
                    </span>
                  </div>
                  <p className="text-zinc-300 font-light leading-relaxed">
                    We are organizing a curated, ultra-budget trip to Maharashtra in upcoming December. We are keeping it to an exclusive <strong>5-person group</strong> for maximum mobility, bonding, and cheapest travel costs. Limited seats available!
                  </p>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-amber-300/80">Interested in joining this 5-member team?</span>
                    <a
                      href="mailto:mddanish4work@gmail.com?subject=Join%20Maharashtra%20Trip%20December%202026%20(5-Person%20Group)&body=Hi%20Danish,%20I%20am%20interested%20in%20joining%20the%20December%20Maharashtra%20budget%20trip!"
                      className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-mono font-bold flex items-center space-x-1.5 shadow-md shrink-0"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Mail: mddanish4work@gmail.com</span>
                    </a>
                  </div>
                </div>

                {/* Upcoming Mission 2: Kerala Exploration */}
                <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 text-xs">
                  <span className="font-bold text-emerald-300 block mb-1">🌴 The 100% Kerala Exploration Mission</span>
                  <p className="text-zinc-300 font-light mb-3">
                    Exploring the entirety of Kerala across all 14 districts through ultra-budget, student-friendly public transit and eco-stays, documenting every hidden gem on Instagram.
                  </p>
                  <a
                    href={INSTAGRAM_PROFILE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-semibold"
                  >
                    <span>Follow Travel Stories on Instagram</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* STRUCTURES & FIELDWORK EXTRA PAGES / COMPREHENSIVE MODALS */}
      {/* ============================================================ */}
      {selectedCompetencyId && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
          onClick={() => setSelectedCompetencyId(null)}
        >
          <div 
            className="max-w-3xl w-full max-h-[92vh] flex flex-col rounded-3xl border border-zinc-700/80 bg-gradient-to-b from-zinc-900 via-zinc-950 to-black text-zinc-100 shadow-2xl overflow-hidden relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar Switcher */}
            <div className="bg-zinc-950/95 border-b border-zinc-800/90 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-20 backdrop-blur-md">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCompetencyId('structures')}
                  className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                    selectedCompetencyId === 'structures'
                      ? 'bg-purple-600 text-white font-bold shadow-md shadow-purple-600/30'
                      : 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 border border-zinc-800'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Structures & Civil</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedCompetencyId('fieldwork')}
                  className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-xl text-xs font-mono font-medium transition-all cursor-pointer ${
                    selectedCompetencyId === 'fieldwork'
                      ? 'bg-emerald-600 text-white font-bold shadow-md shadow-emerald-600/30'
                      : 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800 border border-zinc-800'
                  }`}
                >
                  <Mountain className="w-3.5 h-3.5" />
                  <span>Fieldwork & Terrain</span>
                </button>
              </div>

              <div className="flex items-center space-x-2 ml-auto">
                <button
                  onClick={() => setSelectedCompetencyId(null)}
                  className="p-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                  title="Close Dialog"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-6">
              
              {/* ---------------------------------------------------- */}
              {/* PAGE 1: STRUCTURES (CIVIL & GEOTECH) */}
              {/* ---------------------------------------------------- */}
              {selectedCompetencyId === 'structures' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  {/* Hero Card */}
                  <div className="p-6 rounded-3xl bg-gradient-to-br from-purple-950/40 via-zinc-900/80 to-zinc-950 border border-purple-500/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/30">
                        Engineering Core • IIT Palakkad
                      </span>
                      <span className="text-xs font-mono text-zinc-400">IS 456 & Geotech Lab</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
                      🏗️ Structures: Civil Engineering, Physics & Geotechnical Wizardry
                    </h2>
                    <p className="text-purple-200/90 font-serif italic text-sm mb-4">
                      “Architects dream up wild curves; Civil Engineers calculate the shear stress so gravity doesn’t throw hands!”
                    </p>

                    <div className="p-3.5 rounded-2xl bg-zinc-950/80 border border-zinc-800 text-xs text-zinc-300 font-light leading-relaxed">
                      At <strong>IIT Palakkad</strong>, structural engineering isn't just crunching formulas—it's understanding how megastructures negotiate with seismic shockwaves, wind shear vortexes, and stubborn soil mechanics.
                    </div>
                  </div>

                  {/* Funny & Crazy vs Professional Breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* The Crazy / Funny Perspective */}
                    <div className="p-5 rounded-2xl bg-zinc-900/70 border border-purple-500/20 space-y-3">
                      <div className="flex items-center space-x-2 text-purple-400 text-sm font-bold">
                        <span>🤪 The Unfiltered / Crazy Reality</span>
                      </div>
                      <ul className="text-xs text-zinc-300 space-y-2.5 font-light">
                        <li className="flex items-start gap-2">
                          <span className="text-purple-400 font-bold">💥</span>
                          <span><strong>Why Civil Engineers Don't Sleep:</strong> Because while software bugs cause an app crash, a structural bug brings down an actual 20-story building!</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-400 font-bold">☕</span>
                          <span><strong>Concrete Alchemy:</strong> Turning water, cement, gravel, and endless coffee into load-bearing monolithic slabs that outlive dynasties.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-purple-400 font-bold">⚖️</span>
                          <span><strong>Factor of Safety (FoS = 1.5):</strong> The divine buffer between "flawless mathematical optimization" and "someone parking a 40-ton tank in the living room".</span>
                        </li>
                      </ul>
                    </div>

                    {/* The High-Caliber Professional Perspective */}
                    <div className="p-5 rounded-2xl bg-zinc-900/70 border border-blue-500/20 space-y-3">
                      <div className="flex items-center space-x-2 text-blue-400 text-sm font-bold">
                        <span>🔬 The Rigorous Professional Arsenal</span>
                      </div>
                      <ul className="text-xs text-zinc-300 space-y-2.5 font-light">
                        <li className="flex items-start gap-2">
                          <span className="text-blue-400 font-bold">📊</span>
                          <span><strong>FEA & STAAD.Pro Modeling:</strong> Resolving high-order indeterminate truss systems, axial thrust, and torsional deformation.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-400 font-bold">🌍</span>
                          <span><strong>Geotechnical Soil Mechanics:</strong> Triaxial shear testing, Terzaghi bearing capacity, and slope stability analysis for hilly Kerala terrains.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-400 font-bold">📜</span>
                          <span><strong>IS Code Adherence:</strong> Designing limit state safety compliance conforming strictly with IS 456 (RCC), IS 800 (Steel), and IS 1893 (Earthquake).</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Deep-Dive Links & Official References */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-purple-400 uppercase tracking-wider">
                      Attached Curated Links & Deep-Dive Resources:
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a 
                        href="https://en.wikipedia.org/wiki/Structural_engineering" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-purple-950/40 border border-zinc-800 hover:border-purple-500/50 transition-all flex items-center justify-between text-xs group/link"
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className="w-7 h-7 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center font-bold">W</span>
                          <div>
                            <span className="font-bold text-white group-hover/link:text-purple-300 block">Structural Engineering Wiki</span>
                            <span className="text-[10px] text-zinc-400">Principles, Mechanics & History</span>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover/link:text-purple-300" />
                      </a>

                      <a 
                        href="https://iitpkd.ac.in/civil-engineering" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-purple-950/40 border border-zinc-800 hover:border-purple-500/50 transition-all flex items-center justify-between text-xs group/link"
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className="w-7 h-7 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">🎓</span>
                          <div>
                            <span className="font-bold text-white group-hover/link:text-emerald-300 block">IIT Palakkad Civil Dept</span>
                            <span className="text-[10px] text-zinc-400">Official Curriculum & Faculty</span>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover/link:text-emerald-300" />
                      </a>

                      <a 
                        href="https://en.wikipedia.org/wiki/Geotechnical_engineering" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-purple-950/40 border border-zinc-800 hover:border-purple-500/50 transition-all flex items-center justify-between text-xs group/link"
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className="w-7 h-7 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">⛰️</span>
                          <div>
                            <span className="font-bold text-white group-hover/link:text-blue-300 block">Geotechnical Engineering</span>
                            <span className="text-[10px] text-zinc-400">Subsurface Mechanics & Foundations</span>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover/link:text-blue-300" />
                      </a>

                      <a 
                        href="https://t.me/JEE_NEET_NNHUB_OFFICIAL" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-blue-950/40 border border-zinc-800 hover:border-blue-500/50 transition-all flex items-center justify-between text-xs group/link"
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className="w-7 h-7 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center font-bold">🚀</span>
                          <div>
                            <span className="font-bold text-white group-hover/link:text-blue-300 block">NN-HUB Physics Notes</span>
                            <span className="text-[10px] text-zinc-400">Mechanics & Solid Statics Cheat Sheets</span>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover/link:text-blue-300" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

              {/* ---------------------------------------------------- */}
              {/* PAGE 2: FIELDWORK (NATURE & TERRAIN) */}
              {/* ---------------------------------------------------- */}
              {selectedCompetencyId === 'fieldwork' && (
                <div className="space-y-6 animate-in fade-in duration-150">
                  {/* Hero Card */}
                  <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950/40 via-zinc-900/80 to-zinc-950 border border-emerald-500/30 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30">
                        Expedition & Surveying • Western Ghats
                      </span>
                      <span className="text-xs font-mono text-zinc-400">Topography & Field Physics</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
                      🌲 Fieldwork: Nature, Topography & Ghats Expeditions
                    </h2>
                    <p className="text-emerald-200/90 font-serif italic text-sm mb-4">
                      “If you want to understand engineering, open a textbook. If you want to understand reality, put your boots in the mud!”
                    </p>

                    <div className="p-3.5 rounded-2xl bg-zinc-950/80 border border-zinc-800 text-xs text-zinc-300 font-light leading-relaxed">
                      Situated at the doorstep of the <strong>Palakkad Gap</strong>—the legendary low mountain pass in the Western Ghats—our field expeditions combine total station surveying, hydraulic stream monitoring, and pure outdoor resilience.
                    </div>
                  </div>

                  {/* Funny & Crazy vs Professional Breakdown */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* The Crazy / Funny Perspective */}
                    <div className="p-5 rounded-2xl bg-zinc-900/70 border border-emerald-500/20 space-y-3">
                      <div className="flex items-center space-x-2 text-emerald-400 text-sm font-bold">
                        <span>🧗‍♂️ The Unfiltered / Crazy Survival Log</span>
                      </div>
                      <ul className="text-xs text-zinc-300 space-y-2.5 font-light">
                        <li className="flex items-start gap-2">
                          <span className="text-emerald-400 font-bold">🌿</span>
                          <span><strong>Leeches vs Engineers:</strong> The Kerala monsoon secret: leeches have an absolute PhD in sneaking past triple-layered socks!</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-emerald-400 font-bold">📐</span>
                          <span><strong>Total Station Tribulations:</strong> Spending 30 minutes leveling the optical plumb tribrach just for a sudden tropical gust to shake the tripod.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-emerald-400 font-bold">🎒</span>
                          <span><strong>Survival Kit:</strong> Topo sheet, prismatic compass, umbrella, 5 bottles of water, and unbreakable optimism.</span>
                        </li>
                      </ul>
                    </div>

                    {/* The High-Caliber Professional Perspective */}
                    <div className="p-5 rounded-2xl bg-zinc-900/70 border border-teal-500/20 space-y-3">
                      <div className="flex items-center space-x-2 text-teal-400 text-sm font-bold">
                        <span>🧭 Professional Topographical Precision</span>
                      </div>
                      <ul className="text-xs text-zinc-300 space-y-2.5 font-light">
                        <li className="flex items-start gap-2">
                          <span className="text-teal-400 font-bold">🛰️</span>
                          <span><strong>Geodetic & Total Station Traversing:</strong> Generating digital elevation models (DEM), contour gradients, and closed polygon adjustments.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-400 font-bold">💧</span>
                          <span><strong>Watershed & Hydrology Analysis:</strong> Tracing runoff catchments, stream discharge velocity, and flood-plain vulnerability mapping.</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-teal-400 font-bold">📸</span>
                          <span><strong>Visual Geo-Tagging:</strong> Blending photographic drone mapping and ground-truthing to capture authentic habitat dynamics.</span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Deep-Dive Links & Official References */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                      Attached Curated Links & Fieldwork Resources:
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <a 
                        href="https://en.wikipedia.org/wiki/Surveying" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-emerald-950/40 border border-zinc-800 hover:border-emerald-500/50 transition-all flex items-center justify-between text-xs group/link"
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className="w-7 h-7 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">W</span>
                          <div>
                            <span className="font-bold text-white group-hover/link:text-emerald-300 block">Surveying & Geodesy Wiki</span>
                            <span className="text-[10px] text-zinc-400">Total Stations, Triangulation & GPS</span>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover/link:text-emerald-300" />
                      </a>

                      <a 
                        href="https://en.wikipedia.org/wiki/Palakkad_Gap" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-emerald-950/40 border border-zinc-800 hover:border-emerald-500/50 transition-all flex items-center justify-between text-xs group/link"
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className="w-7 h-7 rounded-xl bg-teal-500/10 text-teal-400 flex items-center justify-center font-bold">🏞️</span>
                          <div>
                            <span className="font-bold text-white group-hover/link:text-teal-300 block">The Palakkad Gap</span>
                            <span className="text-[10px] text-zinc-400">Western Ghats Mountain Pass Ecology</span>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover/link:text-teal-300" />
                      </a>

                      <a 
                        href={INSTAGRAM_PROFILE_URL} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-pink-950/40 border border-zinc-800 hover:border-pink-500/50 transition-all flex items-center justify-between text-xs group/link"
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className="w-7 h-7 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center font-bold">📷</span>
                          <div>
                            <span className="font-bold text-white group-hover/link:text-pink-300 block">Fieldwork Visual Stream</span>
                            <span className="text-[10px] text-zinc-400">Real nature shots & terrain reels</span>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover/link:text-pink-300" />
                      </a>

                      <a 
                        href={IIT_PKD_MAPS_URL} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-amber-950/40 border border-zinc-800 hover:border-amber-500/50 transition-all flex items-center justify-between text-xs group/link"
                      >
                        <div className="flex items-center space-x-2.5">
                          <span className="w-7 h-7 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">📍</span>
                          <div>
                            <span className="font-bold text-white group-hover/link:text-amber-300 block">IIT Palakkad Coordinates</span>
                            <span className="text-[10px] text-zinc-400">View Terrain on Google Maps</span>
                          </div>
                        </div>
                        <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover/link:text-amber-300" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* PROFESSIONAL SKILL DEEP-DIVE & INQUIRY MODAL */}
      {/* ============================================================ */}
      {selectedSkillId && (
        <div 
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
          onClick={() => setSelectedSkillId(null)}
        >
          <div 
            className="max-w-2xl w-full rounded-3xl border border-zinc-750 bg-zinc-950 p-6 sm:p-8 text-zinc-100 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-zinc-800">
              <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
                Technical Competency Profile
              </span>
              <button
                onClick={() => setSelectedSkillId(null)}
                className="p-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Skill Content Customizations */}
            {selectedSkillId === 'autocad' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold font-mono">
                    CAD
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">AutoCAD Precision Drafting</h3>
                    <span className="text-xs font-mono text-red-400">2D Layouts, 3D Solids & Detailing</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Proficient in standard drafting protocols, layer management, dimension tolerances, structural cross-sections, and civil foundation layouts.
                </p>
                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs space-y-2">
                  <span className="font-mono text-zinc-300 font-bold block">Application Example & Case Study:</span>
                  <p className="text-zinc-400 font-light">
                    • Developed 2D multi-story residential floor plans including electrical conduit mapping and plumbing risers adhering to National Building Code (NBC).
                  </p>
                  <p className="text-zinc-400 font-light">
                    • Detailed reinforcement layout sheets for RCC continuous beams and isolated column footings.
                  </p>
                </div>
              </div>
            )}

            {selectedSkillId === 'staadpro' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold font-mono">
                    STD
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">STAAD.Pro Structural Analysis</h3>
                    <span className="text-xs font-mono text-blue-400">Finite Element & Load Combination Analysis</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Evaluating skeletal structural frames under complex dead loads, live loads, seismic response spectra (IS 1893), and wind vortex shedding (IS 875 Part 3).
                </p>
                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs space-y-2">
                  <span className="font-mono text-zinc-300 font-bold block">Application Example & Case Study:</span>
                  <p className="text-zinc-400 font-light">
                    • Modeled G+4 commercial space frame, extracting Bending Moment Diagrams (BMD), Shear Force Diagrams (SFD), and nodal deflections to prevent progressive collapse.
                  </p>
                  <p className="text-zinc-400 font-light">
                    • Steel truss optimization reducing overall steel tonnage by 12% while maintaining code compliance.
                  </p>
                </div>
              </div>
            )}

            {selectedSkillId === 'revit' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold font-mono">
                    BIM
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Autodesk Revit (BIM Architecture)</h3>
                    <span className="text-xs font-mono text-cyan-400">Parametric Modeling & Information Systems</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Building Information Modeling (BIM) for intelligent coordination across structural framing, curtain walls, material take-offs, and 3D architectural rendering.
                </p>
                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs space-y-2">
                  <span className="font-mono text-zinc-300 font-bold block">Application Example & Case Study:</span>
                  <p className="text-zinc-400 font-light">
                    • Generated unified BIM models with automatic schedule updates, floor area ratios, and structural beam-column clash resolution before site mobilization.
                  </p>
                </div>
              </div>
            )}

            {selectedSkillId === 'marketing' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 font-bold font-mono">
                    SMM
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Social Media Growth & Brand Architecture</h3>
                    <span className="text-xs font-mono text-pink-400">Community Funnels & Retention Algorithms</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  End-to-end community building, organic audience scaling, content strategy, and algorithmic distribution across Telegram, Instagram, and YouTube.
                </p>
                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs space-y-2">
                  <span className="font-mono text-zinc-300 font-bold block">Application Example & Case Study:</span>
                  <p className="text-zinc-400 font-light">
                    • Built and scaled NN-HUB on Telegram from scratch, creating a high-engagement hub with thousands of weekly material downloads.
                  </p>
                </div>
              </div>
            )}

            {selectedSkillId === 'leadership' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-bold font-mono">
                    LEAD
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Strategic Leadership & Event Coordination</h3>
                    <span className="text-xs font-mono text-amber-400">Team Alignment & Event Operations</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Directing cross-functional student teams, managing supply logistics for social drives, hosting motivational student seminars, and transparent stakeholder communication.
                </p>
                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs space-y-2">
                  <span className="font-mono text-zinc-300 font-bold block">Application Example & Case Study:</span>
                  <p className="text-zinc-400 font-light">
                    • Spearheaded the multi-tier Book Donation & Youth Motivation Camp (July 2026), orchestrating collection booths, verification, packaging, and distribution to dozens of students.
                  </p>
                </div>
              </div>
            )}

            {selectedSkillId === 'editing' && (
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 font-bold font-mono">
                    EDIT
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Creative Video Post-Production</h3>
                    <span className="text-xs font-mono text-purple-400">High-Retention Storytelling & Motion Graphics</span>
                  </div>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Crafting narrative-driven videos, rhythmic sound effects, motion graphics titles, color grading, and high-CTR thumbnail designs for digital platforms.
                </p>
                <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs space-y-2">
                  <span className="font-mono text-zinc-300 font-bold block">Application Example & Case Study:</span>
                  <p className="text-zinc-400 font-light">
                    • Edited full conceptual lectures and YouTube short-form reels with animated diagrams, subtitle synchronization, and dynamic zoom transitions.
                  </p>
                </div>
              </div>
            )}

            {/* Universal Internship & Business Inquiries Button inside every skill */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-zinc-900 to-zinc-950 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs mt-6">
              <div>
                <span className="font-bold text-white block">Hire or Collaborate on this Skill</span>
                <span className="text-zinc-400 font-light">Internships, freelance CAD modeling, video editing, or business inquiries.</span>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={`mailto:mddanish4work@gmail.com?subject=${encodeURIComponent(`Inquiry for ${selectedSkillId?.toUpperCase()} Collaboration / Internship`)}`}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold flex items-center space-x-1.5 shadow-md"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Email mddanish4work@gmail.com</span>
                </a>

                <a
                  href={WHATSAPP_CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-zinc-950 font-mono font-bold flex items-center space-x-1.5 shadow-md"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Floating WhatsApp Quick Action Button (Bottom-Right) */}
      <aside aria-label="WhatsApp Quick Connect" className="fixed bottom-6 right-6 z-40 flex items-center space-x-2 group/floatwa">
        <div className="opacity-0 group-hover/floatwa:opacity-100 transition-all duration-300 pointer-events-none bg-zinc-950/95 border border-emerald-500/40 text-zinc-100 text-xs font-mono py-1.5 px-3 rounded-xl shadow-xl whitespace-nowrap">
          💬 Chat with Md Danish on WhatsApp
        </div>

        <a
          href={WHATSAPP_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-zinc-950 flex items-center justify-center shadow-xl shadow-emerald-950/60 border-2 border-emerald-300/40 transform hover:scale-110 active:scale-95 transition-all duration-300"
          aria-label="Open WhatsApp Chat with Md Danish"
          title="Chat directly on WhatsApp"
        >
          <WhatsAppIcon className="w-7 h-7 fill-current" />
        </a>
      </aside>

      {/* ============================================================ */}
      {/* CINEMATIC VEHICLE JOURNEY TRANSITION OVERLAY */}
      {/* ============================================================ */}
      {journey.isActive && journey.config && (
        <div className="fixed inset-0 z-[100] flex flex-col justify-between p-4 sm:p-8 bg-zinc-950/90 backdrop-blur-2xl text-white select-none overflow-hidden animate-in fade-in duration-300">
          
          {/* Custom Animation Keyframes */}
          <style>{`
            @keyframes roadDash {
              0% { transform: translateX(0); }
              100% { transform: translateX(-120px); }
            }
            @keyframes railDash {
              0% { transform: translateX(0); }
              100% { transform: translateX(-160px); }
            }
            @keyframes cloudFlight {
              0% { transform: translateX(100vw); }
              100% { transform: translateX(-100vw); }
            }
            @keyframes bikeRumble {
              0%, 100% { transform: translateY(0px) rotate(0deg); }
              25% { transform: translateY(-3px) rotate(-0.5deg); }
              75% { transform: translateY(2px) rotate(0.5deg); }
            }
            @keyframes scorpioRumble {
              0%, 100% { transform: translateY(0px) rotate(0deg); }
              20% { transform: translateY(-4px) rotate(-0.8deg); }
              40% { transform: translateY(3px) rotate(0.4deg); }
              70% { transform: translateY(-2px) rotate(-0.3deg); }
            }
            @keyframes jetThrust {
              0%, 100% { transform: scaleX(1) scaleY(1); opacity: 0.95; }
              50% { transform: scaleX(1.35) scaleY(1.15); opacity: 1; filter: drop-shadow(0 0 15px #f97316); }
            }
            @keyframes shockwavePulse {
              0% { transform: scale(0.6); opacity: 1; }
              100% { transform: scale(2.4); opacity: 0; }
            }
            @keyframes wheelRotate {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}</style>

          {/* Top HUD Control Deck */}
          <div className="flex items-center justify-between z-20 border-b border-zinc-800/80 pb-3">
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400 border border-purple-500/30 flex items-center gap-2 text-xs font-mono">
                <Navigation className="w-4 h-4 animate-spin text-purple-400" />
                <span className="font-bold">WAYPOINT NAVIGATION</span>
              </div>
              <div className="hidden sm:block text-xs font-mono text-zinc-400">
                <span className="text-zinc-500">Destination:</span> <span className="text-white font-semibold">{journey.config.destinationTitle}</span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="hidden sm:flex items-center space-x-2 text-xs font-mono bg-zinc-900/80 border border-zinc-800 px-3 py-1.5 rounded-xl text-zinc-300">
                <Gauge className="w-3.5 h-3.5 text-emerald-400" />
                <span>Speed: <strong className="text-emerald-400">{journey.config.speedEstimate}</strong></span>
              </div>

              <button
                type="button"
                onClick={skipJourney}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-200 hover:text-white text-xs font-mono transition-colors border border-zinc-700 cursor-pointer"
                title="Skip travel animation"
              >
                <FastForward className="w-3.5 h-3.5 text-amber-400" />
                <span>Skip Jump</span>
              </button>
            </div>
          </div>

          {/* Center Stage: Multi-Phase Journey Animation */}
          <div className="my-auto flex flex-col items-center justify-center relative w-full max-w-4xl mx-auto py-6 z-10">
            
            {/* ---------------------------------------------------- */}
            {/* PHASE 1: MAN STANDING & THINKING 🤔 */}
            {/* ---------------------------------------------------- */}
            {journey.phase === 'thinking' && (
              <div className="flex flex-col items-center text-center animate-in zoom-in-95 duration-500 max-w-lg">
                
                {/* Character Avatar with Pulsing Radar Rings */}
                <div className="relative mb-6">
                  <div className="absolute -inset-4 rounded-full bg-purple-500/20 animate-ping pointer-events-none" />
                  <div className="absolute -inset-8 rounded-full border border-purple-500/20 animate-spin pointer-events-none" style={{ animationDuration: '6s' }} />
                  
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full ring-4 ring-purple-500/60 overflow-hidden shadow-2xl bg-zinc-900 relative">
                    <img 
                      src={profileAvatarImg} 
                      alt="Md Danish Thinking" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-1 right-1 text-2xl animate-bounce">
                      🤔
                    </div>
                  </div>
                </div>

                {/* Animated Thought Cloud Bubble */}
                <div className="relative p-5 rounded-2xl bg-zinc-900/90 border border-purple-500/40 text-zinc-100 shadow-2xl backdrop-blur-xl mb-4 max-w-md">
                  <div className="flex items-center justify-center space-x-2 text-purple-400 text-xs font-mono font-bold mb-1.5 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Mapping Trajectory</span>
                  </div>
                  <p className="text-base sm:text-lg font-serif italic text-white leading-snug">
                    "{journey.config.thoughtPrompt}"
                  </p>
                  
                  {/* Thought bubble pointer tail */}
                  <div className="w-3 h-3 bg-zinc-900 border-r border-b border-purple-500/40 rotate-45 mx-auto -mb-6 mt-3 transform translate-y-1"></div>
                </div>

                <div className="flex items-center space-x-2 text-xs font-mono text-zinc-400 mt-3">
                  <div className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
                  <span>Preparing ride: <strong className="text-amber-300">{journey.config.vehicleName}</strong>...</span>
                </div>
              </div>
            )}

            {/* ---------------------------------------------------- */}
            {/* PHASE 2: VEHICLE ACCELERATION IN TRANSIT 🚀 */}
            {/* ---------------------------------------------------- */}
            {journey.phase === 'accelerating' && (
              <div className="w-full flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500">
                
                {/* 1. ROYAL ENFIELD CRUISER BIKE 🏍️ */}
                {journey.config.vehicle === 'bike' && (
                  <div className="w-full max-w-xl flex flex-col items-center">
                    
                    {/* The Motorcycle Canvas */}
                    <div className="relative w-full h-44 sm:h-52 flex items-center justify-center" style={{ animation: 'bikeRumble 0.3s ease-in-out infinite' }}>
                      
                      {/* Headlight Dynamic Cone Beam */}
                      <div className="absolute left-[58%] top-[38%] w-[240px] h-[100px] bg-gradient-to-r from-amber-200/50 via-amber-400/20 to-transparent transform -rotate-6 blur-[8px] pointer-events-none rounded-r-full" />
                      
                      {/* Detailed Cruiser Bike SVG Illustration */}
                      <svg className="w-64 sm:w-80 h-auto drop-shadow-[0_15px_25px_rgba(168,85,247,0.4)]" viewBox="0 0 320 180" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Exhaust Smoke & Flame */}
                        <g className="animate-pulse">
                          <circle cx="45" cy="135" r="7" fill="#f97316" opacity="0.8" />
                          <circle cx="30" cy="130" r="10" fill="#fb923c" opacity="0.6" />
                          <circle cx="15" cy="125" r="14" fill="#a855f7" opacity="0.4" />
                          <path d="M70 135 L40 135" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
                        </g>

                        {/* Rear Wheel */}
                        <g style={{ transformOrigin: '75px 135px', animation: 'wheelRotate 0.25s linear infinite' }}>
                          <circle cx="75" cy="135" r="32" stroke="#27272a" strokeWidth="8" fill="#18181b" />
                          <circle cx="75" cy="135" r="26" stroke="#a855f7" strokeWidth="2" strokeDasharray="4 4" />
                          <circle cx="75" cy="135" r="10" fill="#71717a" />
                          <line x1="75" y1="109" x2="75" y2="161" stroke="#a1a1aa" strokeWidth="2" />
                          <line x1="49" y1="135" x2="101" y2="135" stroke="#a1a1aa" strokeWidth="2" />
                          <line x1="56" y1="116" x2="94" y2="154" stroke="#a1a1aa" strokeWidth="2" />
                          <line x1="56" y1="154" x2="94" y2="116" stroke="#a1a1aa" strokeWidth="2" />
                        </g>

                        {/* Front Wheel */}
                        <g style={{ transformOrigin: '245px 135px', animation: 'wheelRotate 0.25s linear infinite' }}>
                          <circle cx="245" cy="135" r="32" stroke="#27272a" strokeWidth="8" fill="#18181b" />
                          <circle cx="245" cy="135" r="26" stroke="#a855f7" strokeWidth="2" strokeDasharray="4 4" />
                          <circle cx="245" cy="135" r="10" fill="#71717a" />
                          <line x1="245" y1="109" x2="245" y2="161" stroke="#a1a1aa" strokeWidth="2" />
                          <line x1="219" y1="135" x2="271" y2="135" stroke="#a1a1aa" strokeWidth="2" />
                          <line x1="226" y1="116" x2="264" y2="154" stroke="#a1a1aa" strokeWidth="2" />
                          <line x1="226" y1="154" x2="264" y2="116" stroke="#a1a1aa" strokeWidth="2" />
                        </g>

                        {/* Frame, Engine & Chrome Exhaust */}
                        <path d="M75 135 L125 135 L150 95 L110 95 Z" fill="#3f3f46" stroke="#71717a" strokeWidth="2" />
                        <rect x="110" y="105" width="40" height="28" rx="4" fill="#52525b" stroke="#a1a1aa" strokeWidth="2" />
                        <line x1="114" y1="112" x2="146" y2="112" stroke="#27272a" strokeWidth="2" />
                        <line x1="114" y1="118" x2="146" y2="118" stroke="#27272a" strokeWidth="2" />
                        <line x1="114" y1="124" x2="146" y2="124" stroke="#27272a" strokeWidth="2" />
                        
                        {/* Chrome Exhaust Pipe */}
                        <path d="M140 128 L160 138 L70 138" stroke="#e4e4e7" strokeWidth="5" strokeLinecap="round" />

                        {/* Classic Teardrop Tank & Seat */}
                        <path d="M140 92 C140 75 185 75 200 92 L140 92 Z" fill="url(#tankGrad)" stroke="#c084fc" strokeWidth="2" />
                        <path d="M95 92 C105 88 135 88 145 92 L140 98 L95 98 Z" fill="#18181b" stroke="#52525b" strokeWidth="1.5" />

                        {/* Front Forks & Headlight */}
                        <line x1="245" y1="135" x2="205" y2="65" stroke="#a1a1aa" strokeWidth="5" strokeLinecap="round" />
                        <circle cx="218" cy="72" r="8" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
                        <line x1="205" y1="65" x2="195" y2="60" stroke="#71717a" strokeWidth="4" strokeLinecap="round" />

                        {/* Rider Silhouette with Helmet */}
                        <g>
                          <circle cx="160" cy="42" r="14" fill="#9333ea" stroke="#c084fc" strokeWidth="2" />
                          <rect x="162" y="38" width="10" height="7" rx="2" fill="#38bdf8" />
                          <path d="M150 56 C150 56 160 56 175 68 L195 62 L185 85 L145 88 Z" fill="#18181b" stroke="#7e22ce" strokeWidth="2" />
                          <path d="M145 88 L130 115 L145 130" stroke="#3b82f6" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
                          <line x1="170" y1="68" x2="200" y2="65" stroke="#18181b" strokeWidth="6" strokeLinecap="round" />
                        </g>

                        <defs>
                          <linearGradient id="tankGrad" x1="140" y1="75" x2="200" y2="92" gradientUnits="userSpaceOnUse">
                            <stop stopColor="#9333ea" />
                            <stop offset="1" stopColor="#4f46e5" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </div>

                    {/* High-Speed Asphalt Highway Road with Moving Dash Lines */}
                    <div className="w-full h-8 bg-zinc-900 rounded-full relative overflow-hidden border-t-2 border-purple-500/60 shadow-inner flex items-center mt-2">
                      <div 
                        className="w-[200%] h-1 bg-repeat-x flex"
                        style={{
                          backgroundImage: 'repeating-linear-gradient(90deg, #facc15 0px, #facc15 35px, transparent 35px, transparent 70px)',
                          animation: 'roadDash 0.35s linear infinite'
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* 2. MAHINDRA SCORPIO 4x4 EXPEDITION SUV 🚙 */}
                {journey.config.vehicle === 'scorpio' && (
                  <div className="w-full max-w-xl flex flex-col items-center">
                    
                    {/* The Scorpio SUV Canvas */}
                    <div className="relative w-full h-44 sm:h-52 flex items-center justify-center" style={{ animation: 'scorpioRumble 0.25s ease-in-out infinite' }}>
                      
                      {/* Matrix High-Beam Headlight Flash */}
                      <div className="absolute left-[62%] top-[40%] w-[260px] h-[110px] bg-gradient-to-r from-amber-400/50 via-orange-400/20 to-transparent transform -rotate-3 blur-[10px] pointer-events-none rounded-r-full" />
                      
                      {/* Scorpio SUV SVG */}
                      <svg className="w-72 sm:w-92 h-auto drop-shadow-[0_15px_30px_rgba(245,158,11,0.35)]" viewBox="0 0 360 170" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Dirt Particle Kick Plumes */}
                        <g className="animate-pulse">
                          <circle cx="50" cy="138" r="9" fill="#78350f" opacity="0.8" />
                          <circle cx="35" cy="130" r="12" fill="#92400e" opacity="0.6" />
                          <circle cx="20" cy="120" r="16" fill="#b45309" opacity="0.4" />
                          <circle cx="8" cy="110" r="18" fill="#d97706" opacity="0.2" />
                        </g>

                        {/* SUV Body Shell */}
                        <path d="M50 120 L50 70 L95 65 L150 35 L270 35 L300 70 L340 78 L345 120 L310 120 C310 100 270 100 270 120 L130 120 C130 100 90 100 90 120 Z" fill="#18181b" stroke="#f59e0b" strokeWidth="3" />
                        
                        {/* Roof Rack & Expedition Luggage */}
                        <rect x="130" y="24" width="130" height="8" rx="2" fill="#27272a" stroke="#d97706" strokeWidth="1.5" />
                        <rect x="145" y="14" width="35" height="10" rx="2" fill="#b45309" />
                        <rect x="190" y="12" width="45" height="12" rx="2" fill="#78350f" />
                        <line x1="140" y1="32" x2="140" y2="35" stroke="#f59e0b" strokeWidth="2" />
                        <line x1="250" y1="32" x2="250" y2="35" stroke="#f59e0b" strokeWidth="2" />

                        {/* Tinted Cabin Windows */}
                        <path d="M102 65 L148 40 L195 40 L195 65 Z" fill="#0284c7" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="1.5" />
                        <path d="M205 40 L265 40 L288 65 L205 65 Z" fill="#0284c7" fillOpacity="0.6" stroke="#38bdf8" strokeWidth="1.5" />

                        {/* Scorpio Signature Front Grille & Matrix Headlights */}
                        <rect x="330" y="78" width="15" height="18" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
                        <line x1="315" y1="88" x2="330" y2="88" stroke="#f59e0b" strokeWidth="2" />
                        
                        {/* Scorpio 4x4 Decal Stripe */}
                        <path d="M60 85 L280 85" stroke="#f59e0b" strokeWidth="3" strokeDasharray="12 4" />
                        <text x="70" y="80" fill="#f59e0b" fontSize="9" fontFamily="monospace" fontWeight="bold">SCORPIO 4X4</text>

                        {/* Off-Road Rugged Deep-Tread Tires */}
                        <g style={{ transformOrigin: '110px 120px', animation: 'wheelRotate 0.2s linear infinite' }}>
                          <circle cx="110" cy="120" r="26" stroke="#27272a" strokeWidth="8" fill="#09090b" />
                          <circle cx="110" cy="120" r="20" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 3" />
                          <circle cx="110" cy="120" r="8" fill="#71717a" />
                          <line x1="110" y1="98" x2="110" y2="142" stroke="#d4d4d8" strokeWidth="2" />
                          <line x1="88" y1="120" x2="132" y2="120" stroke="#d4d4d8" strokeWidth="2" />
                        </g>

                        <g style={{ transformOrigin: '290px 120px', animation: 'wheelRotate 0.2s linear infinite' }}>
                          <circle cx="290" cy="120" r="26" stroke="#27272a" strokeWidth="8" fill="#09090b" />
                          <circle cx="290" cy="120" r="20" stroke="#f59e0b" strokeWidth="2" strokeDasharray="3 3" />
                          <circle cx="290" cy="120" r="8" fill="#71717a" />
                          <line x1="290" y1="98" x2="290" y2="142" stroke="#d4d4d8" strokeWidth="2" />
                          <line x1="268" y1="120" x2="312" y2="120" stroke="#d4d4d8" strokeWidth="2" />
                        </g>
                      </svg>
                    </div>

                    {/* Offroad Terrain Ground Track */}
                    <div className="w-full h-8 bg-amber-950/40 rounded-full relative overflow-hidden border-t-2 border-amber-500/60 shadow-inner flex items-center mt-2">
                      <div 
                        className="w-[200%] h-2 bg-repeat-x"
                        style={{
                          backgroundImage: 'radial-gradient(circle, #f59e0b 2px, transparent 2px)',
                          backgroundSize: '24px 8px',
                          animation: 'roadDash 0.25s linear infinite'
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* 3. VANDE BHARAT HIGH SPEED EXPRESS TRAIN 🚆 */}
                {journey.config.vehicle === 'train' && (
                  <div className="w-full max-w-xl flex flex-col items-center">
                    
                    {/* The Bullet Train Canvas */}
                    <div className="relative w-full h-44 sm:h-52 flex items-center justify-center">
                      
                      {/* Overhead Pantograph Electric Cyan Sparks */}
                      <div className="absolute top-[8%] left-[45%] flex items-center space-x-1 animate-ping">
                        <Zap className="w-6 h-6 text-cyan-300" />
                      </div>

                      {/* Vande Bharat Bullet Train SVG */}
                      <svg className="w-72 sm:w-96 h-auto drop-shadow-[0_15px_30px_rgba(6,182,212,0.4)]" viewBox="0 0 380 150" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Overhead High-Voltage Pantograph */}
                        <path d="M160 38 L175 15 L205 15 L220 38" stroke="#38bdf8" strokeWidth="3" fill="none" />
                        <line x1="168" y1="15" x2="212" y2="15" stroke="#f8fafc" strokeWidth="4" />
                        
                        {/* Aerodynamic Bullet Train Body */}
                        <path d="M20 115 L20 45 L260 45 C310 45 350 75 375 115 Z" fill="#f8fafc" stroke="#0284c7" strokeWidth="3" />
                        
                        {/* Iconic Royal Blue & Orange Livery Stripe */}
                        <path d="M20 75 L280 75 C315 75 340 92 360 115 L20 115 Z" fill="#0369a1" />
                        <path d="M20 70 L280 70" stroke="#f97316" strokeWidth="4" />

                        {/* Driver Windshield */}
                        <path d="M295 50 C325 50 350 70 365 95 L310 95 L290 50 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                        
                        {/* Passenger Windows (Warm Interior Glow) */}
                        <rect x="40" y="55" width="30" height="15" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
                        <rect x="85" y="55" width="30" height="15" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
                        <rect x="130" y="55" width="30" height="15" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
                        <rect x="175" y="55" width="30" height="15" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />
                        <rect x="220" y="55" width="30" height="15" rx="3" fill="#fef08a" stroke="#ca8a04" strokeWidth="1" />

                        {/* Train Bogie Wheels */}
                        <g style={{ transformOrigin: '70px 125px', animation: 'wheelRotate 0.15s linear infinite' }}>
                          <circle cx="70" cy="125" r="16" fill="#1e293b" stroke="#64748b" strokeWidth="4" />
                          <circle cx="70" cy="125" r="6" fill="#38bdf8" />
                        </g>
                        <g style={{ transformOrigin: '110px 125px', animation: 'wheelRotate 0.15s linear infinite' }}>
                          <circle cx="110" cy="125" r="16" fill="#1e293b" stroke="#64748b" strokeWidth="4" />
                          <circle cx="110" cy="125" r="6" fill="#38bdf8" />
                        </g>
                        <g style={{ transformOrigin: '230px 125px', animation: 'wheelRotate 0.15s linear infinite' }}>
                          <circle cx="230" cy="125" r="16" fill="#1e293b" stroke="#64748b" strokeWidth="4" />
                          <circle cx="230" cy="125" r="6" fill="#38bdf8" />
                        </g>
                        <g style={{ transformOrigin: '270px 125px', animation: 'wheelRotate 0.15s linear infinite' }}>
                          <circle cx="270" cy="125" r="16" fill="#1e293b" stroke="#64748b" strokeWidth="4" />
                          <circle cx="270" cy="125" r="6" fill="#38bdf8" />
                        </g>
                      </svg>
                    </div>

                    {/* Dual High-Speed Rail Tracks */}
                    <div className="w-full h-8 bg-zinc-900 rounded-full relative overflow-hidden border-t-2 border-cyan-500/70 shadow-inner flex flex-col justify-center gap-1 mt-2">
                      <div 
                        className="w-[200%] h-1 bg-repeat-x"
                        style={{
                          backgroundImage: 'repeating-linear-gradient(90deg, #38bdf8 0px, #38bdf8 25px, transparent 25px, transparent 45px)',
                          animation: 'railDash 0.2s linear infinite'
                        }}
                      />
                      <div 
                        className="w-[200%] h-1 bg-repeat-x"
                        style={{
                          backgroundImage: 'repeating-linear-gradient(90deg, #38bdf8 0px, #38bdf8 25px, transparent 25px, transparent 45px)',
                          animation: 'railDash 0.2s linear infinite'
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* 4. BOEING 777 TRANS-CONTINENTAL FLIGHT ✈️ */}
                {journey.config.vehicle === 'plane' && (
                  <div className="w-full max-w-xl flex flex-col items-center">
                    
                    {/* The Aircraft Sky Canvas */}
                    <div className="relative w-full h-48 sm:h-56 flex items-center justify-center overflow-hidden">
                      
                      {/* Floating Cloud Streamers */}
                      <div className="absolute inset-0 pointer-events-none">
                        <div className="w-48 h-10 rounded-full bg-white/20 blur-md absolute top-4" style={{ animation: 'cloudFlight 2.2s linear infinite' }} />
                        <div className="w-64 h-12 rounded-full bg-pink-300/15 blur-lg absolute bottom-8" style={{ animation: 'cloudFlight 1.7s linear infinite 0.6s' }} />
                      </div>

                      {/* Jet Engine Turbofan Contrail Glow */}
                      <div className="absolute left-[10%] top-[55%] w-[160px] h-[18px] bg-gradient-to-r from-transparent via-pink-400/40 to-white/60 blur-[4px]" />

                      {/* Aeroplane SVG */}
                      <svg className="w-72 sm:w-96 h-auto drop-shadow-[0_20px_35px_rgba(236,72,153,0.35)] transform -rotate-3" viewBox="0 0 380 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Wingtip Navigation Strobe Beacons (Green on right, Red on left) */}
                        <circle cx="210" cy="18" r="4" fill="#22c55e" className="animate-ping" />
                        <circle cx="150" cy="135" r="4" fill="#ef4444" className="animate-ping" />

                        {/* Fuselage (Airframe) */}
                        <path d="M40 75 C40 60 80 55 280 55 C340 55 375 75 375 75 C375 75 340 95 280 95 C80 95 40 90 40 75 Z" fill="#f8fafc" stroke="#ec4899" strokeWidth="2.5" />
                        
                        {/* Cockpit Windshield */}
                        <path d="M340 68 C355 70 365 74 365 75 C365 76 355 80 340 82 Z" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />

                        {/* Passenger Window Belt */}
                        {Array.from({ length: 14 }).map((_, i) => (
                          <circle key={i} cx={90 + i * 16} cy="75" r="2.5" fill="#1e293b" />
                        ))}

                        {/* Vertical Tail Stabilizer */}
                        <path d="M45 75 L20 18 L60 18 L85 75 Z" fill="#ec4899" stroke="#be185d" strokeWidth="2" />
                        
                        {/* Swept Main Wings */}
                        <path d="M170 75 L210 20 L230 20 L210 75 Z" fill="#e2e8f0" stroke="#ec4899" strokeWidth="2" />
                        <path d="M140 75 L150 135 L170 135 L190 75 Z" fill="#cbd5e1" stroke="#ec4899" strokeWidth="2" />

                        {/* Dual Turbofan Jet Engines */}
                        <rect x="180" y="82" width="36" height="14" rx="4" fill="#334155" stroke="#f43f5e" strokeWidth="2" />
                        <ellipse cx="216" cy="89" rx="3" ry="6" fill="#fef08a" className="animate-pulse" />
                      </svg>
                    </div>

                    {/* Flight Horizon Altimeter Deck */}
                    <div className="w-full flex items-center justify-between text-xs font-mono text-pink-300 bg-pink-950/40 border border-pink-500/30 px-4 py-2 rounded-xl mt-1">
                      <span>ALT: 32,000 FT</span>
                      <span className="animate-pulse">CLIMBING TO DESTINATION ✈️</span>
                      <span>MACH 0.84</span>
                    </div>
                  </div>
                )}

                {/* 5. MACH-3 SUPERSONIC STEALTH FIGHTER JET 🚀 */}
                {journey.config.vehicle === 'fighterjet' && (
                  <div className="w-full max-w-xl flex flex-col items-center">
                    
                    {/* The Fighter Jet Arena */}
                    <div className="relative w-full h-48 sm:h-56 flex items-center justify-center">
                      
                      {/* Supersonic Prandtl-Glauert Vapor Shockwave Ring */}
                      <div 
                        className="absolute w-44 h-44 rounded-full border-4 border-cyan-400/80 pointer-events-none"
                        style={{ animation: 'shockwavePulse 0.45s ease-out infinite' }}
                      />

                      {/* Twin Screaming Plasma Afterburner Cones */}
                      <div className="absolute left-[12%] top-[46%] w-[120px] h-[30px] flex flex-col justify-center gap-2 pointer-events-none">
                        <div 
                          className="w-full h-3 rounded-l-full bg-gradient-to-l from-orange-500 via-amber-300 to-cyan-300 shadow-[0_0_20px_#f97316]"
                          style={{ animation: 'jetThrust 0.15s ease-in-out infinite' }}
                        />
                        <div 
                          className="w-full h-3 rounded-l-full bg-gradient-to-l from-orange-500 via-amber-300 to-cyan-300 shadow-[0_0_20px_#f97316]"
                          style={{ animation: 'jetThrust 0.15s ease-in-out infinite 0.05s' }}
                        />
                      </div>

                      {/* Tactical Stealth Fighter Jet SVG */}
                      <svg className="w-72 sm:w-96 h-auto drop-shadow-[0_20px_35px_rgba(244,63,94,0.5)]" viewBox="0 0 380 160" fill="none" xmlns="http://www.w3.org/2000/svg">
                        {/* Stealth Delta Wing Frame */}
                        <path d="M70 80 L150 15 L240 70 L365 80 L240 90 L150 145 L70 80 Z" fill="#09090b" stroke="#f43f5e" strokeWidth="2.5" />
                        
                        {/* Fuselage Spine & Cockpit Glass */}
                        <path d="M60 80 L350 80" stroke="#fda4af" strokeWidth="3" />
                        <ellipse cx="270" cy="80" rx="28" ry="7" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />

                        {/* Twin Canted Vertical Stabilizers */}
                        <path d="M90 80 L60 30 L110 40 L130 80 Z" fill="#18181b" stroke="#fb7185" strokeWidth="2" />
                        <path d="M90 80 L60 130 L110 120 L130 80 Z" fill="#18181b" stroke="#fb7185" strokeWidth="2" />

                        {/* Tactical HUD Lock-On Brackets */}
                        <g className="animate-spin" style={{ transformOrigin: '350px 80px', animationDuration: '4s' }}>
                          <circle cx="350" cy="80" r="14" stroke="#22c55e" strokeWidth="1.5" strokeDasharray="6 4" fill="none" />
                        </g>
                      </svg>
                    </div>

                    {/* Supersonic Telemetry Grid */}
                    <div className="w-full flex items-center justify-between text-xs font-mono text-rose-300 bg-rose-950/40 border border-rose-500/40 px-4 py-2 rounded-xl mt-1 shadow-lg">
                      <span className="flex items-center gap-1"><Flame className="w-3.5 h-3.5 text-orange-400" /> AFTERBURNER 100%</span>
                      <span className="font-bold text-white">💥 MACH 2.8+ SONIC BOOM</span>
                      <span>LOCK: INBOX</span>
                    </div>
                  </div>
                )}

                {/* Roaring Audio FX Soundwave Text */}
                <div className="mt-4 px-4 py-2 rounded-2xl bg-zinc-900/90 border border-white/15 text-center shadow-xl flex items-center space-x-2">
                  <Volume2 className="w-4 h-4 text-purple-400 animate-pulse" />
                  <span className="text-xs sm:text-sm font-mono font-bold tracking-wider text-purple-300">
                    {journey.config.soundFx}
                  </span>
                </div>

              </div>
            )}

            {/* ---------------------------------------------------- */}
            {/* PHASE 3: ARRIVED & LANDED 📍 */}
            {/* ---------------------------------------------------- */}
            {journey.phase === 'arrived' && (
              <div className="flex flex-col items-center text-center animate-in zoom-in-90 duration-300">
                <div className="w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 text-emerald-400 flex items-center justify-center text-3xl mb-3 animate-bounce shadow-2xl shadow-emerald-500/30">
                  ✓
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                  Arrived at {journey.config.destinationTitle}
                </h3>
                <p className="text-xs sm:text-sm font-mono text-emerald-400">
                  Landing completed • Focusing target sector...
                </p>
              </div>
            )}

          </div>

          {/* Bottom Telemetry Navigation Track */}
          <div className="w-full z-20 border-t border-zinc-800/80 pt-3">
            <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Fuel className="w-3.5 h-3.5 text-purple-400" />
                <span>Vehicle: <strong className="text-white">{journey.config.vehicleName}</strong></span>
              </span>
              <span>Transition Progress: <strong className="text-purple-400">{journey.progress}%</strong></span>
            </div>

            {/* Glowing Dynamic Track Bar */}
            <div className="w-full h-2.5 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 relative">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-emerald-400 transition-all duration-300 ease-out"
                style={{ width: `${journey.progress}%` }}
              />
            </div>
          </div>

        </div>
      )}

      {/* ============================================================ */}
      {/* FLOATING BOTTOM-RIGHT INTERACTIVE ACTIONS DOCK & TEJAS LAUNCH */}
      {/* ============================================================ */}
      
      {/* Soft Launch Backdrop Blur Overlay during Mach Climb */}
      {isTejasLaunching && (
        <div className="fixed inset-0 z-45 bg-purple-950/20 backdrop-blur-[6px] pointer-events-none transition-all duration-500 animate-fadeIn" />
      )}

      {/* Floating Supersonic Quote Card (Soft Launch Type) */}
      {activeTejasQuote && (
        <div className="fixed bottom-24 right-6 z-50 max-w-sm sm:max-w-md animate-soft-launch-blur pointer-events-auto">
          <div className="relative rounded-2xl bg-zinc-950/90 border border-purple-500/40 p-4 sm:p-5 shadow-2xl backdrop-blur-2xl text-left overflow-hidden ring-1 ring-white/10">
            {/* Ambient Background Gradient Flare */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/15 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/15 rounded-full blur-2xl pointer-events-none" />
            
            {/* Header / Mood Badge */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-purple-300 font-bold bg-purple-500/15 border border-purple-500/30 px-2 py-0.5 rounded-full">
                  {activeTejasQuote.mood}
                </span>
              </div>
              <button 
                onClick={() => setActiveTejasQuote(null)}
                className="text-zinc-500 hover:text-white text-xs font-mono p-1 transition-colors"
                title="Dismiss"
              >
                ✕
              </button>
            </div>

            {/* Inspiring / Fun Quote Content */}
            <p className="text-sm sm:text-base font-medium text-zinc-100 italic leading-relaxed mb-2 font-serif">
              "{activeTejasQuote.quote}"
            </p>

            {/* Author / Source Tag */}
            <div className="flex items-center justify-between pt-2 border-t border-zinc-800/80 text-[11px] font-mono text-zinc-400">
              <span className="flex items-center gap-1.5 text-purple-300">
                <span>✈️</span>
                <span>{activeTejasQuote.author}</span>
              </span>
              <span className="text-[10px] text-zinc-500">Mach 1.6 Climb</span>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
        {/* Tejas Fighter Jet Back-to-Top Rocket Button (Appears on Scroll) */}
        {showBackToTop && (
          <button
            type="button"
            onClick={scrollToTop}
            className={`w-14 h-14 rounded-2xl bg-zinc-900/90 hover:bg-gradient-to-t hover:from-purple-950 hover:to-zinc-900 border border-purple-500/40 hover:border-purple-400 text-purple-300 hover:text-white shadow-2xl backdrop-blur-xl flex flex-col items-center justify-center relative group/tejas cursor-pointer transition-all duration-300 transform hover:-translate-y-1.5 hover:scale-105 active:scale-95 btn-shine-effect shadow-purple-500/20 ${isTejasLaunching ? 'animate-tejas-takeoff' : ''}`}
            title="Ascend to Top (Tejas Supersonic Climb)"
            aria-label="Scroll back to top"
          >
            {/* Tejas Fighter Jet Supersonic SVG Icon */}
            <div className="relative flex items-center justify-center">
              <svg 
                className="w-7 h-7 fill-current transform group-hover/tejas:-translate-y-1 transition-all duration-300 text-purple-300 group-hover/tejas:text-white drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]" 
                viewBox="0 0 24 24"
              >
                {/* Tejas Light Combat Aircraft (LCA) Delta-Wing Silhouette */}
                <path d="M12 1.5L10 6L3 13.5L4 16L10.5 13.5L10.5 19L8.5 21L12 20L15.5 21L13.5 19L13.5 13.5L20 16L21 13.5L14 6L12 1.5Z" />
              </svg>

              {/* Supersonic Afterburner Thrust Flame Effect on Hover */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-3 bg-gradient-to-b from-cyan-400 via-orange-500 to-transparent rounded-full blur-[1px] opacity-0 group-hover/tejas:opacity-100 group-hover/tejas:scale-y-125 transition-all duration-300 animate-pulse" />
            </div>

            {/* Subtle trajectory arrow */}
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-purple-500/30 border border-purple-400/60 flex items-center justify-center text-[8px] text-purple-200 opacity-0 group-hover/tejas:opacity-100 transition-opacity">
              ▲
            </div>

            {/* Glowing Live Radar Indicator */}
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-purple-400 rounded-full animate-ping opacity-75 pointer-events-none" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full border border-purple-200 pointer-events-none" />
          </button>
        )}

        {/* Addu AI Chatbot Floating Trigger Button (In Between Tejas & WhatsApp) */}
        <button
          type="button"
          onClick={() => setIsAdduOpen(!isAdduOpen)}
          className={`w-14 h-14 rounded-2xl bg-gradient-to-tr from-purple-950 via-zinc-900 to-indigo-950 hover:from-purple-900 hover:to-indigo-900 border ${isAdduOpen ? 'border-purple-400 ring-2 ring-purple-500/50 text-white' : 'border-purple-500/50 hover:border-purple-400 text-purple-300 hover:text-white'} shadow-2xl backdrop-blur-xl flex flex-col items-center justify-center relative group/addu cursor-pointer transition-all duration-300 transform hover:-translate-y-1.5 hover:scale-105 active:scale-95 btn-shine-effect shadow-purple-500/25`}
          title="Chat with Addu AI Assistant"
          aria-label="Open Addu AI Assistant"
        >
          <div className="relative flex items-center justify-center">
            <Bot className="w-7 h-7 transform group-hover/addu:scale-110 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
          </div>
          <span className="text-[9px] font-mono font-bold tracking-tight text-purple-300 group-hover/addu:text-white -mt-0.5">
            Addu
          </span>
          {/* Live Glowing Status Indicator */}
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-400 rounded-full animate-ping opacity-75 pointer-events-none" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-zinc-950 pointer-events-none" />
        </button>

        {/* WhatsApp Floating Action Button */}
        <a
          href={WHATSAPP_CHAT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 rounded-2xl bg-[#25D366] hover:bg-[#20bd5a] text-zinc-950 shadow-2xl flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1.5 hover:scale-105 active:scale-95 relative group/wa shadow-[#25D366]/30 border border-emerald-300/40"
          title="Chat directly on WhatsApp (+91 9835824579)"
          aria-label="Direct WhatsApp Message"
        >
          <WhatsAppIcon className="w-7 h-7 fill-current transform group-hover/wa:rotate-12 transition-transform duration-300" />
          
          {/* Online green indicator pulse */}
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping opacity-75 pointer-events-none" />
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-300 rounded-full border-2 border-[#25D366] pointer-events-none" />
        </a>
      </div>

      {/* Interactive AI Chatbot: Addu */}
      <AdduChatbot isOpen={isAdduOpen} setIsOpen={setIsAdduOpen} />

    </div>
  );
}
