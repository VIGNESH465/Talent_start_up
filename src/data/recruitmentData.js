export const HIRING_PIPELINE_DATA = [
  { month: 'Jul', applicants: 142, interviews: 38, hired: 8 },
  { month: 'Aug', applicants: 168, interviews: 46, hired: 11 },
  { month: 'Sep', applicants: 195, interviews: 54, hired: 14 },
  { month: 'Oct', applicants: 224, interviews: 61, hired: 17 },
  { month: 'Nov', applicants: 256, interviews: 72, hired: 21 },
  { month: 'Dec', applicants: 290, interviews: 84, hired: 25 },
];

export const DEPARTMENT_DISTRIBUTION = [
  { department: 'Engineering', openRoles: 18, filled: 42 },
  { department: 'Product', openRoles: 7, filled: 15 },
  { department: 'Design', openRoles: 5, filled: 11 },
  { department: 'Operations', openRoles: 9, filled: 24 },
  { department: 'People & HR', openRoles: 4, filled: 10 },
];

export const FEATURED_OPENINGS = [
  {
    id: 'role-01',
    title: 'Senior Frontend Engineer',
    department: 'Engineering',
    location: 'Remote (US / EU)',
    type: 'Full-time',
    salary: '$135k – $165k',
    applicants: 48,
    status: 'Active',
  },
  {
    id: 'role-02',
    title: 'Product Operations Manager',
    department: 'Operations',
    location: 'Austin, TX · Hybrid',
    type: 'Full-time',
    salary: '$115k – $140k',
    applicants: 31,
    status: 'Active',
  },
  {
    id: 'role-03',
    title: 'Talent Acquisition Partner',
    department: 'People & HR',
    location: 'Chicago, IL · Hybrid',
    type: 'Full-time',
    salary: '$95k – $118k',
    applicants: 27,
    status: 'Urgent',
  },
  {
    id: 'role-04',
    title: 'UX Systems Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    salary: '$120k – $145k',
    applicants: 39,
    status: 'Active',
  },
];

export const TECH_STACK_TABLE = [
  { tech: 'HTML, CSS, JavaScript', purpose: 'Web fundamentals' },
  { tech: 'React.js', purpose: 'Build frontend components' },
  { tech: 'Vite', purpose: 'Create and run React project' },
  { tech: 'Tailwind CSS', purpose: 'Website styling' },
  { tech: 'React Router', purpose: 'Navigate between pages' },
  { tech: 'shadcn/ui', purpose: 'Reusable UI components' },
  { tech: 'Axios', purpose: 'Connect frontend to backend' },
  { tech: 'React Hook Form', purpose: 'Handle forms' },
  { tech: 'Zod', purpose: 'Validate user input' },
  { tech: 'Lucide React', purpose: 'Icons' },
  { tech: 'Recharts', purpose: 'Dashboard charts' },
];

export const INITIAL_COMMENTS = [
  {
    id: 'cmt-1',
    author: 'Hannah Patel',
    role: 'Candidate · Frontend Engineer',
    rating: 5,
    category: 'Candidate Experience',
    comment:
      'The application steps were crystal clear. Seeing my interview stage updates and timeline expectations removed all the guesswork.',
    createdAt: '2 days ago',
    helpfulCount: 19,
    verified: true,
  },
  {
    id: 'cmt-2',
    author: 'David Morales',
    role: 'Hiring Manager · Engineering',
    rating: 5,
    category: 'Recruiter Workflow',
    comment:
      'Having applicant pipeline charts and structured candidate feedback in one neat dashboard cut our time-to-offer from 34 days to 19 days.',
    createdAt: '5 days ago',
    helpfulCount: 14,
    verified: true,
  },
  {
    id: 'cmt-3',
    author: 'Nadia Al-Mansoor',
    role: 'People Operations Lead',
    rating: 4,
    category: 'Platform Usability',
    comment:
      'Very clean interface with zero clutter. New interviewers on our panel learned how to submit scorecards in less than five minutes.',
    createdAt: '1 week ago',
    helpfulCount: 11,
    verified: true,
  },
  {
    id: 'cmt-4',
    author: 'Liam O’Connor',
    role: 'Candidate · Product Analyst',
    rating: 5,
    category: 'Candidate Experience',
    comment:
      'Communication throughout the process was fast and respectful. Even the technical assessment instructions were thoughtfully laid out.',
    createdAt: '2 weeks ago',
    helpfulCount: 8,
    verified: true,
  },
];
