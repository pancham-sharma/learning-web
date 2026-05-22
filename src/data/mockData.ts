export interface Course {
  id: string;
  title: string;
  subject: string;
  teacherId: string;
  rating: number;
  duration: string;
  enrolledStudents: number;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  bestseller: boolean;
  progress: number; // default mock progress for enrolled state
  thumbnail: string;
  description: string;
  curriculum: {
    chapter: string;
    duration: string;
    lessons: string[];
  }[];
}

export interface Teacher {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  students: number;
  coursesCount: number;
  isOnline: boolean;
  followed: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  comment: string;
  videoThumb: string;
  verified: boolean;
}

export interface QuizQuestion {
  id: string;
  type: 'mcq' | 'multi-select' | 'code';
  question: string;
  options?: string[];
  correctAnswer: string | string[]; // For MCQ string, for multi-select array, for code the validation string
  codeSnippet?: string;
  hint?: string;
}

export interface Quiz {
  id: string;
  title: string;
  subject: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  durationMinutes: number;
  questions: QuizQuestion[];
  xpReward: number;
}

export const TEACHERS: Teacher[] = [
  {
    id: 't1',
    name: 'Dr. Evelyn Vance',
    role: 'Lead AI Scientist & Professor',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    rating: 4.9,
    students: 124500,
    coursesCount: 6,
    isOnline: true,
    followed: false
  },
  {
    id: 't2',
    name: 'Marcus Chen',
    role: 'Senior Full Stack Engineer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 4.8,
    students: 89400,
    coursesCount: 8,
    isOnline: false,
    followed: true
  },
  {
    id: 't3',
    name: 'Sarah Jenkins',
    role: 'Cybersecurity Threat Analyst',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    rating: 4.95,
    students: 45200,
    coursesCount: 4,
    isOnline: true,
    followed: false
  },
  {
    id: 't4',
    name: 'David Miller',
    role: 'Cloud Solutions Architect',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 4.7,
    students: 73000,
    coursesCount: 5,
    isOnline: false,
    followed: false
  }
];

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Deep Learning & Neural Networks Masterclass',
    subject: 'AI',
    teacherId: 't1',
    rating: 4.9,
    duration: '24h 45m',
    enrolledStudents: 42100,
    level: 'Advanced',
    bestseller: true,
    progress: 65,
    thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=500&auto=format&fit=crop&q=80',
    description: 'Master the foundations of deep learning, build artificial neural networks, and deploy machine learning models using PyTorch and TensorFlow.',
    curriculum: [
      {
        chapter: 'Introduction to Artificial Neural Networks',
        duration: '3h 15m',
        lessons: ['What is Deep Learning?', 'Perceptrons and Activation Functions', 'Forward Propagation Mechanics']
      },
      {
        chapter: 'Training Networks: Backpropagation & Optimization',
        duration: '5h 40m',
        lessons: ['Loss Functions Demystified', 'Gradient Descent and variants', 'Backpropagation step-by-step calculus']
      },
      {
        chapter: 'Convolutional Neural Networks (CNNs) for Vision',
        duration: '8h 20m',
        lessons: ['Convolution operations', 'Pooling layers and architectures (ResNet, VGG)', 'Object detection implementation']
      },
      {
        chapter: 'Transformers & Large Language Models (LLMs)',
        duration: '7h 30m',
        lessons: ['Self-attention mechanism', 'The Encoder-Decoder architecture', 'Fine-tuning GPT models locally']
      }
    ]
  },
  {
    id: 'c2',
    title: 'Python for Data Science & Predictive Analytics',
    subject: 'Python',
    teacherId: 't2',
    rating: 4.8,
    duration: '18h 30m',
    enrolledStudents: 68500,
    level: 'Beginner',
    bestseller: true,
    progress: 25,
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500&auto=format&fit=crop&q=80',
    description: 'Learn Python programming from scratch and dive deep into data analysis, statistical operations, visual reporting, and predictive algorithms using Pandas and NumPy.',
    curriculum: [
      {
        chapter: 'Python Basics & Coding Fundamentals',
        duration: '4h 10m',
        lessons: ['Variables and Data Types', 'Loops, Conditionals, and Functions', 'Object-Oriented Programming (OOP) in Python']
      },
      {
        chapter: 'Data Wrangling with Pandas & NumPy',
        duration: '5h 50m',
        lessons: ['NumPy Arrays and Vectorized operations', 'Pandas DataFrames and Series', 'Cleaning missing data datasets']
      },
      {
        chapter: 'Data Visualization & Insight Mining',
        duration: '4h 20m',
        lessons: ['Plotting with Matplotlib & Seaborn', 'Customizing charts for presentation', 'Exploratory Data Analysis (EDA)']
      },
      {
        chapter: 'Introduction to Machine Learning (Scikit-Learn)',
        duration: '4h 10m',
        lessons: ['Supervised learning algorithms', 'Linear and Logistic Regression', 'Evaluating accuracy score and confusion matrix']
      }
    ]
  },
  {
    id: 'c3',
    title: 'React 19 & Next.js 15: Production-Ready Apps',
    subject: 'React',
    teacherId: 't2',
    rating: 4.9,
    duration: '22h 15m',
    enrolledStudents: 54100,
    level: 'Intermediate',
    bestseller: false,
    progress: 0,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&auto=format&fit=crop&q=80',
    description: 'Build enterprise-grade single-page and server-side rendered web applications using React Server Components, Server Actions, and Next.js App Router.',
    curriculum: [
      {
        chapter: 'Deep Dive: React Hook Mechanics',
        duration: '4h 30m',
        lessons: ['useState & useEffect Under the Hood', 'Custom Hook architecture', 'Performance tuning with useMemo & useCallback']
      },
      {
        chapter: 'Next.js App Router & Layout System',
        duration: '6h 15m',
        lessons: ['File-based routing & nested layouts', 'Dynamic routing parameters', 'Route handlers & APIs']
      },
      {
        chapter: 'React Server Components (RSC) & Server Actions',
        duration: '7h 00m',
        lessons: ['RSC vs Client Components architecture', 'Fetching data on the server', 'Server Actions for form submissions and mutations']
      },
      {
        chapter: 'Global State Management & Testing',
        duration: '4h 30m',
        lessons: ['Zustand for lightweight state', 'Integration testing with Vitest', 'Deploying to Vercel production edge']
      }
    ]
  },
  {
    id: 'c4',
    title: 'Ethical Hacking & Modern Cyber Security',
    subject: 'Cyber Security',
    teacherId: 't3',
    rating: 4.95,
    duration: '30h 10m',
    enrolledStudents: 31200,
    level: 'Advanced',
    bestseller: true,
    progress: 80,
    thumbnail: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500&auto=format&fit=crop&q=80',
    description: 'Learn pentesting methodologies, security protocols, network forensics, encryption practices, and protect architectures from advanced threat incursions.',
    curriculum: [
      {
        chapter: 'Networking Fundamentals & Vulnerability Scans',
        duration: '6h 30m',
        lessons: ['TCP/IP stack details', 'Port scanning and banner grabbing using Nmap', 'Identifying exploit entry vectors']
      },
      {
        chapter: 'Web Application Exploitation & Protection',
        duration: '8h 50m',
        lessons: ['OWASP Top 10 vulnerabilities', 'SQL Injection (SQLi) attacks & defenses', 'Cross-Site Scripting (XSS) remediation']
      },
      {
        chapter: 'Cryptography & Data Shielding Protocols',
        duration: '7h 40m',
        lessons: ['Symmetric vs Asymmetric encryption', 'Setting up SSL/TLS custom proxies', 'Zero Trust architectures']
      },
      {
        chapter: 'Incident Response & Network Forensics',
        duration: '7h 10m',
        lessons: ['Analyzing PCAP files in Wireshark', 'Log auditing practices', 'Setting up intrusion prevention systems (IPS)']
      }
    ]
  },
  {
    id: 'c5',
    title: 'AWS Certified Solutions Architect Training',
    subject: 'Cloud',
    teacherId: 't4',
    rating: 4.7,
    duration: '28h 50m',
    enrolledStudents: 49000,
    level: 'Intermediate',
    bestseller: false,
    progress: 5,
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&auto=format&fit=crop&q=80',
    description: 'Deploy highly-available, secure, fault-tolerant cloud architectures on Amazon Web Services (AWS) and prepare fully for the SAA-C03 Certification Exam.',
    curriculum: [
      {
        chapter: 'AWS IAM & Core VPC Architectures',
        duration: '7h 20m',
        lessons: ['Identity & Access Management policies', 'Designing custom subnets, gateways, and routing tables', 'Network ACLs vs Security Groups']
      },
      {
        chapter: 'Elastic Compute (EC2) & Auto-Scaling groups',
        duration: '6h 40m',
        lessons: ['EC2 instance types and pricing plans', 'Application Load Balancers setup', 'Configuring auto-scaling rules']
      },
      {
        chapter: 'Cloud Storage & Databases (S3, RDS, DynamoDB)',
        duration: '8h 10m',
        lessons: ['S3 storage tiers and bucket policies', 'RDS multi-AZ vs Read Replicas', 'Serverless NoSQL using DynamoDB']
      },
      {
        chapter: 'Serverless Architectures & Monitoring',
        duration: '6h 40m',
        lessons: ['AWS Lambda & API Gateway integrations', 'CloudWatch alerts and CloudTrail logs', 'Architecting for high performance and low cost']
      }
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'm1',
    name: 'Sarah Connor',
    role: 'Machine Learning Engineer at OpenAI',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    comment: 'The Deep Learning course on LearnifyAI was a complete game-changer. The interactive AI assistant explained complex backpropagation mathematics with visual code models instantly. Recommended to my entire tech team.',
    videoThumb: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=80',
    verified: true
  },
  {
    id: 'm2',
    name: 'Arjun Mehta',
    role: 'Frontend Developer',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&auto=format&fit=crop&q=80',
    rating: 5,
    comment: 'I transitioned from basic HTML/CSS to React and NextJS within 3 months! The gamified dashboard kept me motivated every day. The streak calendar is addictive, and the AI roadmap helped me target my weaknesses.',
    videoThumb: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&auto=format&fit=crop&q=80',
    verified: true
  },
  {
    id: 'm3',
    name: 'Elena Rostova',
    role: 'Cybersecurity Analyst',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&auto=format&fit=crop&q=80',
    rating: 4.8,
    comment: 'The quizzes are incredible! The active code environment tests you on real security flaws. The results display details of which topics are weak and provide personalized modules to revise immediately.',
    videoThumb: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=500&auto=format&fit=crop&q=80',
    verified: true
  }
];

export const QUIZZES: Quiz[] = [
  {
    id: 'q1',
    title: 'Python Core & Data Wrangling Quiz',
    subject: 'Python',
    difficulty: 'Beginner',
    durationMinutes: 10,
    xpReward: 150,
    questions: [
      {
        id: 'q1_1',
        type: 'mcq',
        question: 'Which of the following data types in Python is mutable?',
        options: ['Tuple', 'String', 'List', 'Integer'],
        correctAnswer: 'List',
        hint: 'Consider which objects allow you to change their contents in-place, e.g., using append() or item assignment.'
      },
      {
        id: 'q1_2',
        type: 'multi-select',
        question: 'Which of the following are valid ways to create a dictionary in Python? (Select all that apply)',
        options: [
          'd = {}',
          'd = dict()',
          'd = { "key": "value" }',
          'd = dict([("key", "value")])'
        ],
        correctAnswer: ['d = {}', 'd = dict()', 'd = { "key": "value" }', 'd = dict([("key", "value")])'],
        hint: 'In Python, dict constructors take map objects, sequence items of length 2, or literal curly brackets.'
      },
      {
        id: 'q1_3',
        type: 'code',
        question: 'Write a Python function `double_number(x)` that returns twice the value of input `x`.',
        correctAnswer: 'def double_number(x):\n    return x * 2',
        codeSnippet: '# Complete the function:\ndef double_number(x):\n    ',
        hint: 'Use the return keyword and multiply the parameter x by 2.'
      }
    ]
  },
  {
    id: 'q2',
    title: 'Deep Learning & Neural Network Basics',
    subject: 'AI',
    difficulty: 'Advanced',
    durationMinutes: 15,
    xpReward: 300,
    questions: [
      {
        id: 'q2_1',
        type: 'mcq',
        question: 'What mathematical function is commonly used to resolve the Vanishing Gradient problem in Deep Neural Networks?',
        options: ['Sigmoid', 'Hyperbolic Tangent (tanh)', 'Rectified Linear Unit (ReLU)', 'Step Function'],
        correctAnswer: 'Rectified Linear Unit (ReLU)',
        hint: 'Think of an activation function whose derivative remains 1 for all positive values, preventing gradient shrinkage.'
      },
      {
        id: 'q2_2',
        type: 'code',
        question: 'Complete the python numpy statement to calculate the Sigmoid activation function of input matrix z: `1 / (1 + e^-z)`. Use numpy as `np`.',
        correctAnswer: '1 / (1 + np.exp(-z))',
        codeSnippet: 'import numpy as np\n\ndef sigmoid(z):\n    return ',
        hint: 'Use np.exp(-z) to compute exponential operations.'
      }
    ]
  }
];

export const LEADERBOARD = [
  { rank: 1, name: 'Alex Honnold', xp: 14200, avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&auto=format&fit=crop&q=80', badge: 'Apex Achiever' },
  { rank: 2, name: 'Clara Oswald', xp: 12100, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&auto=format&fit=crop&q=80', badge: 'Week Warrior' },
  { rank: 3, name: 'Devon Ke Dev', xp: 9550, avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=80&auto=format&fit=crop&q=80', badge: 'Perfect Score' },
  { rank: 4, name: 'Sarah Connor (You)', xp: 8250, avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80', badge: 'Bookworm' },
  { rank: 5, name: 'Ben Tennyson', xp: 7100, avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&auto=format&fit=crop&q=80', badge: 'Graduate' }
];

export const BADGES = [
  { id: 'b1', name: 'Week Warrior', description: 'Maintain a 7-day learning streak', icon: '🔥', unlocked: true, date: 'May 12, 2026' },
  { id: 'b2', name: 'Perfect Score', description: 'Scored 100% on any AI-generated Quiz', icon: '🏆', unlocked: true, date: 'May 15, 2026' },
  { id: 'b3', name: 'Bookworm', description: 'Spend 10+ hours reading transcripts/notes', icon: '📚', unlocked: false },
  { id: 'b4', name: 'Graduate', description: 'Complete a full curriculum course', icon: '🎓', unlocked: false }
];
