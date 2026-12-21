export const STORAGE_KEYS = {
  USERS: 'talentup_users',
  SESSION: 'talentup_session',
  POSTS: 'talentup_posts',
  CONNECTIONS: 'talentup_connections',
  REQUESTS: 'talentup_requests',
  HIRINGS: 'talentup_hirings',
  APPLICATIONS: 'talentup_applications',
  SEED_VERSION: 'talentup_seed_version',
};

export const SEED_VERSION = 'tn-v3';

const avatar = (seed, bg = '1f2937') =>
  `https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(seed)}&backgroundColor=${bg}&fontFamily=Arial&fontWeight=700`;

const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80`;
const portrait = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=80`;

export const seedUsers = [
  {
    id: 'u1',
    name: 'Karthik Subramani',
    email: 'aarav@talentup.demo',
    password: 'password123',
    accountType: 'Talent',
    profession: 'Short-Film Director',
    location: 'Chennai, Tamil Nadu',
    bio: 'Indie short-film director from Chennai, focused on intimate human stories and raw street visuals. Looking to collaborate with passionate Tamil crews.',
    skills: ['Direction', 'Screenwriting', 'Storyboarding', 'DaVinci Resolve'],
    experience: '4+ years · 9 short films',
    avatar: portrait('photo-1506794778202-cad84cf45f1d'),
    verified: false,
  },
  {
    id: 'u2',
    name: 'Priya Dharshini',
    email: 'riya@talentup.demo',
    password: 'password123',
    accountType: 'Talent',
    profession: 'Film Editor',
    location: 'Coimbatore, Tamil Nadu',
    bio: 'Editor who loves rhythm, silence, and sharp cuts. I shape raw footage into stories that breathe.',
    skills: ['Premiere Pro', 'After Effects', 'Sound Sync', 'Color Trim'],
    experience: '3+ years · 20+ projects',
    avatar: portrait('photo-1494790108377-be9c29b29330'),
    verified: false,
  },
  {
    id: 'u3',
    name: 'Suresh Kumar',
    email: 'kabir@talentup.demo',
    password: 'password123',
    accountType: 'Talent',
    profession: 'Cinematographer',
    location: 'Madurai, Tamil Nadu',
    bio: 'DOP obsessed with natural light and handheld emotion. Available for indie shorts and music videos across Tamil Nadu.',
    skills: ['Cinematography', 'Lighting', 'Camera Operation', 'Color Grading'],
    experience: '5+ years · Music videos & shorts',
    avatar: portrait('photo-1500648767791-00dcc994a43e'),
    verified: false,
  },
  {
    id: 'u4',
    name: 'Divya Bharathi',
    email: 'maya@talentup.demo',
    password: 'password123',
    accountType: 'Talent',
    profession: 'Actor',
    location: 'Tiruchirappalli, Tamil Nadu',
    bio: 'Theatre-trained actor transitioning into film. I bring honesty and range to every frame.',
    skills: ['Method Acting', 'Voice Modulation', 'Improvisation', 'Theatre'],
    experience: '6 years theatre · 5 short films',
    avatar: portrait('photo-1534528741775-53994a69daeb'),
    verified: false,
  },
  {
    id: 'u5',
    name: 'Vijay Anand',
    email: 'dev@talentup.demo',
    password: 'password123',
    accountType: 'Talent',
    profession: 'Assistant Director',
    location: 'Salem, Tamil Nadu',
    bio: 'AD who keeps sets calm and schedules tight. I love the chaos of indie filmmaking around Tamil Nadu.',
    skills: ['Scheduling', 'Script Breakdown', 'Set Management', 'Casting'],
    experience: '2+ years · 12 shoots',
    avatar: portrait('photo-1507003211169-0a1dd7228f2d'),
    verified: false,
  },
  {
    id: 'u6',
    name: 'Madras Frame Studios',
    email: 'studio@talentup.demo',
    password: 'password123',
    accountType: 'Production Team',
    profession: 'Production House',
    location: 'Chennai, Tamil Nadu',
    bio: 'An indie production team in Chennai backing bold short films and fresh voices. We hire, collaborate, and create.',
    skills: ['Production', 'Casting', 'Post-Production', 'Distribution'],
    experience: '10+ short films produced',
    avatar: avatar('Madras Frame Studios', 'b45309'),
    verified: true,
  },
];

export const seedPosts = [
  {
    id: 'p1',
    authorId: 'u1',
    kind: 'showcase',
    type: 'image',
    media: photo('photo-1485846234645-a62644f84728'),
    caption: 'Director\'s showcase: Wrapped our latest short "Chai & Silence" this weekend in Chennai. Grateful for a crew that believed in a tiny story with a big heart. #ShortFilm #TamilShortFilm #DirectorLife',
    createdAt: '2026-05-08T10:30:00Z',
    likes: ['u2', 'u3', 'u4', 'u6'],
    shares: 6,
    comments: [
      { id: 'c1', authorId: 'u2', text: 'The frames look beautiful! Can\'t wait to see the final cut.', createdAt: '2026-05-08T11:00:00Z' },
      { id: 'c2', authorId: 'u4', text: 'Loved being on this set. Amazing energy!', createdAt: '2026-05-08T12:15:00Z' },
    ],
  },
  {
    id: 'p2',
    authorId: 'u3',
    kind: 'showcase',
    type: 'image',
    media: photo('photo-1492691527719-9d1e07e534b4'),
    caption: 'Cinematography reel moment: Golden hour in Madurai is my favorite co-director. Shot this on a handheld rig with zero budget and a lot of passion. 🎬 #Cinematography #DOP #TamilNadu',
    createdAt: '2026-05-07T16:45:00Z',
    likes: ['u1', 'u5'],
    shares: 3,
    comments: [
      { id: 'c3', authorId: 'u1', text: 'This lighting is unreal, Suresh!', createdAt: '2026-05-07T17:00:00Z' },
    ],
  },
  {
    id: 'p3',
    authorId: 'u2',
    kind: 'showcase',
    type: 'image',
    media: photo('photo-1574717024653-61fd2cf4d44d'),
    caption: 'Editor\'s desk: Late-night edit sessions hit different. 14 hours in the timeline and the story is finally clicking. #FilmEditor #PostProduction #Coimbatore',
    createdAt: '2026-05-06T22:10:00Z',
    likes: ['u1', 'u3', 'u6'],
    shares: 4,
    comments: [
      { id: 'c4', authorId: 'u6', text: 'We need this energy on our next project. Great work!', createdAt: '2026-05-06T22:40:00Z' },
    ],
  },
  {
    id: 'p4',
    authorId: 'u4',
    kind: 'showcase',
    type: 'image',
    media: photo('photo-1503095396549-807759245b35'),
    caption: 'Actor portfolio: From stage to screen — rehearsing for a new short-film audition in Trichy. Every character teaches me something new. #Actor #ShortFilm #Audition',
    createdAt: '2026-05-05T09:20:00Z',
    likes: ['u1', 'u2', 'u5'],
    shares: 2,
    comments: [],
  },
  {
    id: 'p6',
    authorId: 'u5',
    kind: 'showcase',
    type: 'image',
    media: photo('photo-1598899134739-24c46f58b8c0'),
    caption: 'Assistant Director notes: wrapped a 2-day schedule with zero overruns in Salem. Call sheets, crowd control, and calm sets — that\'s the AD life. Open for next short-film shoot. #AssistantDirector #ADLife #TamilNadu',
    createdAt: '2026-05-04T18:30:00Z',
    likes: ['u1', 'u3', 'u6'],
    shares: 1,
    comments: [
      { id: 'c6', authorId: 'u1', text: 'Vijay, you kept that set running like clockwork!', createdAt: '2026-05-04T19:00:00Z' },
    ],
  },
  {
    id: 'p5',
    authorId: 'u6',
    kind: 'hiring',
    type: 'image',
    media: photo('photo-1478720568477-152d9b164e26'),
    caption: 'Hiring announcement: Madras Frame Studios is looking for a Film Editor for our next Chennai short drama. Check the Hiring tab for role details and apply before the deadline. 🎥 #Hiring #TamilShortFilm',
    createdAt: '2026-05-04T14:00:00Z',
    likes: ['u1', 'u2', 'u3', 'u4', 'u5'],
    shares: 8,
    comments: [
      { id: 'c5', authorId: 'u5', text: 'Love this initiative. Just shared my portfolio!', createdAt: '2026-05-04T14:30:00Z' },
    ],
  },
];

export const seedConnections = [
  { userId: 'u1', connectedTo: 'u2' },
  { userId: 'u2', connectedTo: 'u1' },
  { userId: 'u1', connectedTo: 'u3' },
  { userId: 'u3', connectedTo: 'u1' },
  { userId: 'u2', connectedTo: 'u6' },
  { userId: 'u6', connectedTo: 'u2' },
];

export const seedRequests = [
  { id: 'r1', fromId: 'u4', toId: 'u1', status: 'pending', createdAt: '2026-05-08T08:00:00Z' },
  { id: 'r2', fromId: 'u5', toId: 'u1', status: 'pending', createdAt: '2026-05-07T13:00:00Z' },
];

export const seedHirings = [
  {
    id: 'h1',
    postedBy: 'u6',
    projectName: 'The Last Light',
    hiringRole: 'Film Editor',
    description: 'Looking for a sharp editor for a 15-minute drama short. Must be comfortable with emotional pacing and sound design sync.',
    location: 'Chennai, Tamil Nadu (On-site)',
    startDate: '2026-06-01',
    endDate: '2026-06-20',
    deadline: '2026-05-25',
    createdAt: '2026-05-06T09:00:00Z',
  },
  {
    id: 'h2',
    postedBy: 'u6',
    projectName: 'Midnight Run',
    hiringRole: 'Cinematographer',
    description: 'Night-shoot short thriller. Need a DOP experienced with low-light setups and handheld sequences.',
    location: 'Coimbatore, Tamil Nadu',
    startDate: '2026-06-10',
    endDate: '2026-06-18',
    deadline: '2026-05-28',
    createdAt: '2026-05-07T11:00:00Z',
  },
];

export const seedApplications = [
  { id: 'a1', hiringId: 'h1', applicantId: 'u2', message: 'I have edited 20+ short projects and love emotional drama. Would love to collaborate.', createdAt: '2026-05-07T10:00:00Z' },
];
