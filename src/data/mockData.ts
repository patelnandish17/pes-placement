
export type CompanyCategory = 'Marquee' | 'SuperDream' | 'Dream' | 'Regular';

export interface Company {
  id: string;
  name: string;
  logo: string;
  category: CompanyCategory;
  established: number;
  nature: string;
  employees: string;
  hq: string;
  description: string;
  tabs: { [key: string]: any };
  skills: { [skillSet: string]: { [level: number]: string[] } };
  rounds: HiringRound[];
  innovx: InnovXData;
}

export interface HiringRound {
  id: number;
  name: string;
  type: 'Aptitude' | 'Coding' | 'Hackathon' | 'HR' | 'Managerial' | 'Technical';
  mode: 'Online' | 'On-Campus' | 'Client Office';
  skills: {
    name: string;
    topics: string[];
    questions: string[];
  }[];
}

export interface InnovXData {
  trends: { title: string; description: string; icon: string }[];
  competitors: { name: string; logo: string; focus: string }[];
  roadmap: { title: string; narrative: string; bullets: string[] }[];
  projects: {
    tier1: Project[];
    tier2: Project[];
    tier3: Project[];
  };
}

export interface Project {
  title: string;
  problem: string;
  useCases: string;
  tech: string[];
  impact: string;
}

export const SKILL_SETS = [
  "Coding",
  "Data Structures and Algorithms",
  "Aptitude and Problem Solving",
  "Communication Skills",
  "Object-Oriented Programming and Design",
  "AI Native Engineering",
  "SQL and Design",
  "System Design and Architecture",
  "DevOps and Cloud",
  "Software Engineering",
  "Computer Networking",
  "Operating System"
];

export const BLOOM_CODES = {
  CO: "Comprehension",
  AP: "Application",
  AN: "Analysis",
  EV: "Evaluation",
  CR: "Creation"
};

// Generating mock data for a few companies
export const companies: Company[] = [
  {
    id: 'google',
    name: 'Google',
    logo: 'https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png',
    category: 'Marquee',
    established: 1998,
    nature: 'Product-Based',
    employees: '150,000+',
    hq: 'Mountain View, USA',
    description: 'A global leader in search, advertising, cloud computing, and AI.',
    tabs: {
      "Overview": "Google is an American multinational technology company that specializes in Internet-related services and products.",
      "Technology Stack": "Massive scale systems using C++, Java, Python, and Go. Leaders in AI/ML with TensorFlow.",
      "Culture & Values": "Focus on the user and all else will follow. Healthy disregard for the impossible."
    },
    skills: {
      "Coding": { 1: ["Basic Syntax", "I/O"], 5: ["Complexity Analysis", "Recursion"], 10: ["Low-level Optimization"] },
      "Data Structures and Algorithms": { 1: ["Arrays", "Lists"], 5: ["Trees", "Graphs"], 10: ["Advanced DP", "Flows"] }
    },
    rounds: [
      {
        id: 1,
        name: 'Technical Coding I',
        type: 'Technical',
        mode: 'Online',
        skills: [
          { name: 'DSA', topics: ['Trees', 'Graphs'], questions: ['Invert a Binary Tree', 'BFS on Matrix'] }
        ]
      }
    ],
    innovx: {
      trends: [{ title: 'Generative AI', description: 'Transforming search with LLMs', icon: 'zap' }],
      competitors: [{ name: 'Microsoft', logo: '', focus: 'Cloud, OS, AI' }],
      roadmap: [{ title: 'AI First', narrative: 'Integrating AI into every workspace', bullets: ['Gemini', 'Vertex AI'] }],
      projects: {
        tier1: [{ title: 'Personalized Query Assistant', problem: 'Search intent', useCases: 'E-commerce', tech: ['Python'], impact: 'Better conversion' }],
        tier2: [],
        tier3: []
      }
    }
  },
  {
    id: 'amazon',
    name: 'Amazon',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
    category: 'Marquee',
    established: 1994,
    nature: 'Product-Based',
    employees: '1,500,000+',
    hq: 'Seattle, USA',
    description: 'E-commerce, cloud computing, digital streaming, and artificial intelligence.',
    tabs: {},
    skills: {},
    rounds: [],
    innovx: { trends: [], competitors: [], roadmap: [], projects: { tier1: [], tier2: [], tier3: [] } }
  },
  {
    id: 'tcs',
    name: 'TCS',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Tata_Consultancy_Services_Logo.svg',
    category: 'Regular',
    established: 1968,
    nature: 'Service-Based',
    employees: '600,000+',
    hq: 'Mumbai, India',
    description: 'Leading global IT services, consulting, and business solutions organization.',
    tabs: {},
    skills: {},
    rounds: [],
    innovx: { trends: [], competitors: [], roadmap: [], projects: { tier1: [], tier2: [], tier3: [] } }
  }
];

export const globalSkillMatrix = companies.map(c => ({
  companyId: c.id,
  companyName: c.name,
  category: c.category,
  skills: {
    "Coding": { rating: 9, bloom: "EV" as const },
    "Data Structures and Algorithms": { rating: 9, bloom: "EV" as const },
    "Aptitude and Problem Solving": { rating: 8, bloom: "AN" as const }
  }
}));
