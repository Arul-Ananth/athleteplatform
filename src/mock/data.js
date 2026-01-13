import { generateMetrics, generateTalentScore, generateWeekPlan } from './generators';

export const trendingSports = [
  'Track Sprint',
  'Swimming',
  'Basketball',
  'Cricket',
  'Football',
  'Badminton',
  'Table Tennis',
  'Volleyball'
];

export const mockUsers = [
  {
    id: 'u1',
    role: 'athlete',
    name: 'Aarav Patel',
    location: 'Chennai, IN',
    sportsInterests: ['Track Sprint', 'Badminton'],
    isVerified: true,
    verificationStatus: 'Verified'
  },
  {
    id: 'u2',
    role: 'coach',
    name: 'Coach Mira Singh',
    location: 'Mumbai, IN',
    sportsInterests: ['Basketball'],
    isVerified: false,
    verificationStatus: 'Pending'
  },
  {
    id: 'u3',
    role: 'athlete',
    name: 'Kavya Rao',
    location: 'Bengaluru, IN',
    sportsInterests: ['Swimming'],
    isVerified: true,
    verificationStatus: 'Verified'
  },
  {
    id: 'u4',
    role: 'athlete',
    name: 'Dev Sharma',
    location: 'Delhi, IN',
    sportsInterests: ['Football'],
    isVerified: false,
    verificationStatus: 'Pending'
  },
  {
    id: 'u5',
    role: 'coach',
    name: 'Coach Elena Park',
    location: 'Hyderabad, IN',
    sportsInterests: ['Track Sprint', 'Cricket'],
    isVerified: true,
    verificationStatus: 'Verified'
  }
];

export const mockCurrentUser = mockUsers[0];

const metricsSprint = generateMetrics('Track Sprint');
const metricsSwim = generateMetrics('Swimming');

export const mockVideos = [
  {
    id: 'v1',
    userId: 'u1',
    sport: 'Track Sprint',
    title: '100m heat - lane 4',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    createdAt: '2025-01-18',
    aiScore: generateTalentScore(metricsSprint),
    confidence: 0.86,
    metrics: metricsSprint
  },
  {
    id: 'v2',
    userId: 'u3',
    sport: 'Swimming',
    title: '200m butterfly session',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    createdAt: '2025-01-16',
    aiScore: generateTalentScore(metricsSwim),
    confidence: 0.79,
    metrics: metricsSwim
  }
];

export const mockGoalWeek = generateWeekPlan();

export const mockFeedPosts = [
  {
    id: 'p1',
    authorId: 'u1',
    text: 'New PB in 100m today. Working on block starts!',
    createdAt: '2025-01-19',
    sports: ['Track Sprint'],
    media: null
  },
  {
    id: 'p2',
    authorId: 'u5',
    text: 'Looking for verified sprinters for a relay camp next month.',
    createdAt: '2025-01-19',
    sports: ['Track Sprint'],
    media: null
  }
];

export const mockMessages = [
  {
    id: 'm1',
    fromUser: 'u5',
    toUser: 'u1',
    text: 'Great acceleration off the blocks. Want to discuss training plan?',
    createdAt: '2025-01-19 10:24',
    reportedFlag: false
  },
  {
    id: 'm2',
    fromUser: 'u1',
    toUser: 'u5',
    text: 'Absolutely, coach. I am free after 5pm.',
    createdAt: '2025-01-19 10:27',
    reportedFlag: false
  }
];
