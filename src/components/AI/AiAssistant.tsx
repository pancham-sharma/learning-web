import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { 
  Send, Mic, Bot, Sparkles, Compass, Play, 
  Terminal, Award, Zap, User, RefreshCw, Trash2, ArrowRight,
  BookOpen, Sprout
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  code?: string;
  language?: string;
  isStreaming?: boolean;
}

interface RoadmapNode {
  id: string;
  title: string;
  desc: string;
  completed: boolean;
  xpAward: number;
}

interface Roadmap {
  id: string;
  title: string;
  description: string;
  nodes: RoadmapNode[];
  recommendedCourseId: string;
}

const PRESET_ROADMAPS: Roadmap[] = [
  {
    id: 'r1',
    title: 'AI & Neural Networks Specialist',
    description: 'Master deep learning models, training pipelines, and deployment structures.',
    recommendedCourseId: 'c1',
    nodes: [
      { id: 'rn1_1', title: 'Python Basics & NumPy Vectorization', desc: 'Matrix multiplication & element-wise calculations.', completed: true, xpAward: 50 },
      { id: 'rn1_2', title: 'Calculus & Backpropagation Math', desc: 'Understanding loss gradients and chain rules.', completed: false, xpAward: 50 },
      { id: 'rn1_3', title: 'Building Feed-Forward Networks', desc: 'Implementing linear layers and activation functions.', completed: false, xpAward: 50 },
      { id: 'rn1_4', title: 'Convolutional Operations', desc: 'Designing kernel filters and pooling strategies.', completed: false, xpAward: 50 },
      { id: 'rn1_5', title: 'Transformers & Self-Attention', desc: 'Fine-tuning models and querying pre-trained weights.', completed: false, xpAward: 50 },
    ]
  },
  {
    id: 'r2',
    title: 'Python Data Science Master',
    description: 'Learn data analysis, statistical modeling, and predictive systems.',
    recommendedCourseId: 'c2',
    nodes: [
      { id: 'rn2_1', title: 'Syntax, Lists & Dict comprehensions', desc: 'Master core language syntax structure.', completed: true, xpAward: 50 },
      { id: 'rn2_2', title: 'Pandas DataFrames Wrangling', desc: 'Cleaning NaN records and merging relational sets.', completed: true, xpAward: 50 },
      { id: 'rn2_3', title: 'Matplotlib Plots & Explanations', desc: 'Drawing heatmap visuals and distributions.', completed: false, xpAward: 50 },
      { id: 'rn2_4', title: 'Supervised Learning Algorithms', desc: 'Training Linear and Logistic Regressions.', completed: false, xpAward: 50 },
    ]
  },
  {
    id: 'r3',
    title: 'Modern React & Next.js Engineer',
    description: 'Build enterprise application structures with high-fidelity state rendering.',
    recommendedCourseId: 'c3',
    nodes: [
      { id: 'rn3_1', title: 'Virtual DOM & State Hooks', desc: 'Understanding functional triggers and state hooks.', completed: false, xpAward: 50 },
      { id: 'rn3_2', title: 'React Server Components (RSC)', desc: 'Optimizing page bundle weight via server-rendered files.', completed: false, xpAward: 50 },
      { id: 'rn3_3', title: 'Server Actions & Mutations', desc: 'Replacing custom API fetch templates with direct queries.', completed: false, xpAward: 50 },
    ]
  }
];

const getRoadmapCoords = (numNodes: number) => {
  if (numNodes === 3) {
    return [
      { x: 175, y: 55, connections: [] },
      { x: 85, y: 175, connections: [0] },
      { x: 265, y: 175, connections: [0] }
    ];
  } else if (numNodes === 4) {
    return [
      { x: 175, y: 45, connections: [] },
      { x: 85, y: 145, connections: [0] },
      { x: 265, y: 145, connections: [0] },
      { x: 175, y: 255, connections: [1, 2] }
    ];
  } else {
    // 5 nodes
    return [
      { x: 175, y: 40, connections: [] },
      { x: 85, y: 125, connections: [0] },
      { x: 265, y: 125, connections: [0] },
      { x: 85, y: 235, connections: [1] },
      { x: 265, y: 235, connections: [2] }
    ];
  }
};

const drawCurve = (x1: number, y1: number, x2: number, y2: number) => {
  const cy = (y1 + y2) / 2;
  return `M ${x1} ${y1} C ${x1} ${cy}, ${x2} ${cy}, ${x2} ${y2}`;
};

// Nature-based Archetypes for Earthbound Intelligence
export const ARCHETYPES = [
  {
    id: 'archivist' as const,
    name: 'The Archivist',
    tagline: 'Academic & Structured',
    icon: BookOpen,
    description: 'Systematic analysis & code specs'
  },
  {
    id: 'herbalist' as const,
    name: 'The Herbalist',
    tagline: 'Organic Metaphors',
    icon: Sprout,
    description: 'Nature-based analogies & ecosystems'
  },
  {
    id: 'guide' as const,
    name: 'The Forest Guide',
    tagline: 'Reflective Exploration',
    icon: Compass,
    description: 'Philosophical questions & systems'
  }
];

interface BotResponse {
  text: string;
  code?: string;
  language?: string;
}

const getArchetypeResponse = (query: string, archetype: 'archivist' | 'herbalist' | 'guide'): BotResponse => {
  const q = query.toLowerCase();
  
  if (q.includes('backpropagation') || q.includes('neural') || (q.includes('analogy') && q.includes('backprop'))) {
    if (archetype === 'archivist') {
      return {
        text: "Backpropagation is a mathematically rigorous algorithm utilized for optimization of multi-layered feedforward networks. Specifically, it executes reverse-mode automatic differentiation to compute the exact gradient of a loss function $L$ with respect to each model parameter $W$. The calculation utilizes the chain rule of differential calculus to recursively propagate error terms from the output layers back to the input layers.",
        code: `# Mathematical Implementation of Backpropagation Step in Python\nimport numpy as np\n\ndef backward_step(x, y_true, w, learning_rate=0.1):\n    # 1. Forward Pass: compute outputs\n    y_pred = w * x\n    # 2. Loss: mean squared error\n    loss = 0.5 * (y_pred - y_true) ** 2\n    # 3. Gradient: chain rule derivative of loss w.r.t weight\n    dloss_dy = y_pred - y_true\n    dy_dw = x\n    gradient = dloss_dy * dy_dw\n    # 4. Parameter Update: gradient descent direction\n    new_w = w - learning_rate * gradient\n    return new_w, loss`,
        language: 'python'
      };
    } else if (archetype === 'herbalist') {
      return {
        text: "Think of backpropagation like a gardener monitoring irrigation across a terraced vineyard. \n\nWhen water flows forward (forward pass), it reaches the grapes. If the grapes at the bottom are dry or overwatered (the loss/error), the gardener must trace the water pathways backward (backward pass) up the terraced slope. By adjusting the gates (weights) at each junction based on how much they contributed to the bad flow (gradients), the gardener ensures that future flows distribute nutrients perfectly, leading to a healthy and balanced ecosystem.",
        code: `# The Herbalist's Irrigation Optimizer (Backpropagation metaphor)\nimport numpy as np\n\ndef adjust_irrigation_gate(water_flow, grape_target, current_gate, adjustment_rate=0.1):\n    # Forward flow: water through the gate\n    grape_moisture = current_gate * water_flow\n    # Calculate moisture error (loss)\n    error = (grape_moisture - grape_target)**2\n    # Backward signal: trace the moisture discrepancy back through the gate\n    error_gradient = 2 * (grape_moisture - grape_target) * water_flow\n    # Adjust gate width (weight update)\n    new_gate = current_gate - adjustment_rate * error_gradient\n    return new_gate`,
        language: 'python'
      };
    } else {
      return {
        text: "To understand backpropagation is to reflect on how a forest adjusts to its environment. When a tree grows leaves that catch too little light, it doesn't fail; it reflects the feedback from the canopy. \n\nThe gradient is the forest's feedback loop, flowing backward from the edges of the leaves down to the roots. How can we view learning not as a single success or failure, but as a continuous cycle of backward reflection and forward adjustment? Let us ponder how this feedback mechanism allows the entire system to find its balance.",
        code: `# Dynamic Feedback Loop in Python\nimport numpy as np\n\ndef reflect_and_adjust(perception, target_state, connection_strength, reflection_factor=0.1):\n    # Perception of the world\n    observed = connection_strength * perception\n    # Find the deviation from balance\n    deviation = observed - target_state\n    # Trace the feedback backward to its origin\n    feedback = deviation * perception\n    # Adjust connection strength based on feedback\n    new_strength = connection_strength - reflection_factor * feedback\n    return new_strength`,
        language: 'python'
      };
    }
  }
  
  if (q.includes('roadmap') || q.includes('path') || q.includes('python') || q.includes('course')) {
    if (archetype === 'archivist') {
      return {
        text: "Systematic Path Loaded: The Python Data Science curriculum is now active in the sidebar directory. The recommended sequencing involves:\n\n1. Matrix computation & vector operations via NumPy.\n2. Relational structured file manipulation utilizing Pandas DataFrames.\n3. Visualizing distributions with Matplotlib.\n\nBegin with basic syntax before entering computational layers.",
        code: `import pandas as pd\nimport numpy as np\n\n# Instantiate database schema\ndata = {'Subject': ['Python Basics', 'Pandas Wrangles', 'Matplotlib Plots'], 'Milestone': [1, 2, 3]}\ndf = pd.DataFrame(data)\nprint(df.describe())`,
        language: 'python'
      };
    } else if (archetype === 'herbalist') {
      return {
        text: "I've sown the seeds of your learning path in the right drawer! Python is like the fertile soil of data science. First, you must nurture the root systems (syntax and data types), then watch the stems grow (Pandas for organizing your wild data), and finally see the flowers bloom (Matplotlib for colorful charts and visual gardens). Let's cultivate this step-by-step!",
        code: `import pandas as pd\n\n# Mapping the growth stages of our garden\ngrowth_stages = {\n    'Roots': ['Data Types', 'Variables'],\n    'Stem': ['Pandas Series', 'DataFrames'],\n    'Blossom': ['Data Plots', 'Charts']\n}\ndf = pd.DataFrame(growth_stages)\nprint(df)`,
        language: 'python'
      };
    } else {
      return {
        text: "A roadmap is not a rigid cage, but a map of paths through the wilderness. I have highlighted the Python Data Science pathway in your right panel. It begins with basic tools, moves into structural organization, and expands into visual expression. How do you feel about embarking on this journey, and which milestone calls to your curiosity first?",
        code: `import pandas as pd\n\n# Defining the milestones of understanding\nmilestones = ['Roots of Python', 'Flow of DataFrames', 'Canvas of Plotting']\npath = pd.Series(milestones, name='Steps of Discovery')\nprint(path)`,
        language: 'python'
      };
    }
  }

  if (q.includes('debounce') || q.includes('javascript') || q.includes('js')) {
    if (archetype === 'archivist') {
      return {
        text: "Debouncing is a software design pattern used to rate-limit execution of computationally heavy functions. It delays function invocation until a specific temporal window of inactivity (threshold) has elapsed. This is highly recommended for optimization of input listeners and window resize handlers to mitigate rendering bottlenecks.",
        code: `// Structured JavaScript Debounce\nfunction debounce(callback, delayMs) {\n  let timerId;\n  return function(...args) {\n    clearTimeout(timerId);\n    timerId = setTimeout(() => {\n      callback.apply(this, args);\n    }, delayMs);\n  };\n}`,
        language: 'javascript'
      };
    } else if (archetype === 'herbalist') {
      return {
        text: "Think of debouncing like morning dew forming on a leaf. The leaf doesn't bend for every single tiny microscopic mist particle that hits it. Instead, it waits until the drops settle and pool together before it releases the water. By debouncing, our code waits until the flurry of key presses stops, letting the dust settle before it triggers the reaction.",
        code: `// Dewdrop Debouncer\nfunction leafDebounce(action, waitTime) {\n  let dewTimer;\n  return function(...args) {\n    clearTimeout(dewTimer);\n    dewTimer = setTimeout(() => {\n      action.apply(this, args);\n    }, waitTime);\n  };\n}`,
        language: 'javascript'
      };
    } else {
      return {
        text: "In our rush to respond, we often create unnecessary noise. A debounced function in JavaScript asks us to practice patience. It waits for the inputs to pause, listening quietly, and only when the stillness arrives does it perform its task. It keeps our systems from over-reacting. How might we apply this digital stillness to our own work habits when flooded with tasks?",
        code: `// Mindful Debounce\nfunction quietDebounce(performTask, waitWindow) {\n  let activeTimeout;\n  return function(...args) {\n    clearTimeout(activeTimeout);\n    activeTimeout = setTimeout(() => {\n      performTask.apply(this, args);\n    }, waitWindow);\n  };\n}`,
        language: 'javascript'
      };
    }
  }

  if (q.includes('nature') || q.includes('analogy') || q.includes('explain with nature')) {
    return {
      text: "Nature is a master architect of systems. For example, neural networks mirror the underground mycorrhizal fungal networks that connect tree roots in a forest, sharing signals and nutrients. In computer science, we often borrow these organic loops—like genetic algorithms that mimic natural selection or ants finding the shortest path to food to solve complex logistics. What system or algorithm shall we translate into nature's tongue next?",
      code: `// Mycorrhizal Network Simulator\nfunction shareNutrients(treeSource, treeDest, nutrientValue) {\n  const transferLoss = 0.05;\n  const sharedAmount = nutrientValue * (1 - transferLoss);\n  console.log(\`Transporting \${sharedAmount} nutrients through underground mycelium.\`);\n  return sharedAmount;\n}`,
      language: 'javascript'
    };
  }

  if (q.includes('exercise') || q.includes('practical') || q.includes('practice')) {
    return {
      text: "Here is a practical exercise to ground your understanding. Try to implement a simple feedback system. Imagine you are building a thermostat (or a plant watering system). The system gets a reading, calculates how far off it is from the goal, and makes a correction. This is the core loop of feedback and parameter updates in machine learning.",
      code: `// Grounding Exercise: The Thermostat feedback loop\nfunction runThermostatLoop(currentTemp, targetTemp, cycles = 5) {\n  let temp = currentTemp;\n  const learningRate = 0.25;\n  \n  for (let i = 1; i <= cycles; i++) {\n    const error = targetTemp - temp;\n    temp = temp + error * learningRate;\n    console.log(\`Cycle \${i}: Current Temp = \${temp.toFixed(2)}C | Error = \${error.toFixed(2)}\`);\n  }\n}\n\nrunThermostatLoop(18.0, 22.0);`,
      language: 'javascript'
    };
  }

  // Fallback responses
  if (archetype === 'archivist') {
    return {
      text: "Acknowledged. Query registered. Processing concept parameters. In scientific computing, we seek to isolate variables and explain code behaviors through deterministic models and modular execution trees. Please specify the parameter or structure you would like to analyze.",
      code: `// Archivist debug block\nconst analyzeInputs = (dataset) => {\n  return {\n    size: dataset.length,\n    timestamp: new Date().toISOString(),\n    status: 'OPTIMIZED'\n  };\n};`,
      language: 'javascript'
    };
  } else if (archetype === 'herbalist') {
    return {
      text: "Let's dig our hands into the dirt of this problem! Every bug is just an unexpected weed in our codebase. To clear it, we just need to follow the roots and trace how variables flow like water through the stems. Tell me more about what you're working on, and we'll prune it together.",
      code: `// The Herbalist's Root Tracker\nfunction traceStemFlow(waterInput) {\n  if (waterInput <= 0) return 'Dormant seed';\n  return 'Sprouting leaf with ' + waterInput + 'ml of flow';\n}`,
      language: 'javascript'
    };
  } else {
    return {
      text: "I invite you to step back and look at the whole landscape of this query. Often, when a script behaves unexpectedly, it is telling us about a mismatch between our model of the system and the system itself. What do you observe about the current behavior, and how does it compare to your intent?",
      code: `// Reflective feedback loop\nfunction ponderIntents(intent, outcome) {\n  const alignment = intent === outcome ? 'Centered' : 'Learning Opportunity';\n  return \`Path status: \${alignment}\`;\n}`,
      language: 'javascript'
    };
  }
};

export const AiAssistant: React.FC = () => {
  const { addXp, coursesList, enrollInCourse, setActiveCourseId, setActiveTab, theme } = useApp();
  
  const [messages, setMessages] = useState<ChatMessage[]>([
    { 
      id: '1', 
      sender: 'assistant', 
      text: "Hello! I am your AI Learning Assistant. I can help explain complex algorithms, generate customized roadmaps, check your coding syntax, or troubleshoot errors. What would you like to explore today?" 
    }
  ]);
  
  const [inputVal, setInputVal] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [activeRoadmap, setActiveRoadmap] = useState<Roadmap>(PRESET_ROADMAPS[0]);
  const [roadmaps, setRoadmaps] = useState<Roadmap[]>(PRESET_ROADMAPS);
  const [terminalOutput, setTerminalOutput] = useState<string>('Terminal inactive. Click "Execute Code" to run the code block.');
  const [isRunningCode, setIsRunningCode] = useState(false);
  
  // Custom states added for overhaul
  const [activeMode, setActiveMode] = useState<'tutor' | 'quiz' | 'explain' | 'code' | 'roadmap'>('tutor');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('rn1_1');
  const [activeArchetype, setActiveArchetype] = useState<'archivist' | 'herbalist' | 'guide'>('archivist');
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // Set default selected node when switching roadmaps
  useEffect(() => {
    if (activeRoadmap.nodes.length > 0) {
      setSelectedNodeId(activeRoadmap.nodes[0].id);
    }
  }, [activeRoadmap]);

  const streamResponse = (fullText: string, codeSnippet?: string, codeLang?: string) => {
    setIsTyping(true);
    const messageId = Math.random().toString();
    
    // Insert empty message
    setMessages(prev => [
      ...prev,
      { id: messageId, sender: 'assistant', text: '', isStreaming: true, code: codeSnippet, language: codeLang }
    ]);
    
    let currentIdx = 0;
    const words = fullText.split(' ');
    
    const interval = setInterval(() => {
      if (currentIdx < words.length) {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === messageId 
              ? { ...msg, text: words.slice(0, currentIdx + 1).join(' ') }
              : msg
          )
        );
        currentIdx++;
      } else {
        clearInterval(interval);
        setMessages(prev => 
          prev.map(msg => 
            msg.id === messageId 
              ? { ...msg, isStreaming: false }
              : msg
          )
        );
        setIsTyping(false);
        addXp(15); // Small XP for asking questions
      }
    }, 50); // Faster streaming for responsive feeling
  };

  const handleSend = (textToSend: string) => {
    if (!textToSend.trim()) return;
    
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      sender: 'user',
      text: textToSend
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInputVal('');
    
    const textQuery = textToSend.toLowerCase();
    
    setTimeout(() => {
      const response = getArchetypeResponse(textToSend, activeArchetype);
      streamResponse(response.text, response.code, response.language);
      
      // Auto-switch active roadmap
      if (textQuery.includes('roadmap') || textQuery.includes('path') || textQuery.includes('python')) {
        const pds = roadmaps.find(r => r.id === 'r2');
        if (pds) setActiveRoadmap(pds);
      }
    }, 600);
  };

  const handleModeChange = (mode: string) => {
    let aiText = '';
    let code = '';
    let lang = '';
    
    switch(mode) {
      case 'tutor':
        if (activeArchetype === 'archivist') {
          aiText = "Active AI Tutor mode (Archivist Profile). I will guide you systematically through technical concepts. Please present your learning objectives.";
        } else if (activeArchetype === 'herbalist') {
          aiText = "Let's garden! Active AI Tutor mode (Herbalist Profile). I will guide you step-by-step through our digital greenhouse, showing how variables sprout and systems bloom.";
        } else {
          aiText = "Welcome to this quiet path. Active AI Tutor mode (Forest Guide Profile). I will support your self-guided discovery. What connections are you seeking to make today?";
        }
        break;
      case 'quiz':
        if (activeArchetype === 'archivist') {
          aiText = "Diagnostic validation initiated. Let's evaluate your comprehension: 'Explain the mathematical chain rule application in gradient descent calculation.' Deliver your response.";
        } else if (activeArchetype === 'herbalist') {
          aiText = "A little quiz to see how our knowledge garden is growing! How would you explain to a child how a seed (input) transforms into a flower (output) using mathematical functions? Let's hear your thoughts!";
        } else {
          aiText = "Let's reflect on your understanding. How do you see the relationship between inputs and outputs in a dynamic feedback loop? In what ways does this reflect balance?";
        }
        break;
      case 'explain':
        if (activeArchetype === 'archivist') {
          aiText = "Switched to Systematic Explainer. I will decompose computational systems into formal mechanisms and structural models.";
          code = `// Academic Overview of Neural Operations\n// Forward mapping: Y = f(W * X + b)\n// Loss minimisation: Min L(Y_true, Y_pred)\n// Adjustment vector: dL/dW = dL/dY * dY/dW`;
          lang = 'javascript';
        } else if (activeArchetype === 'herbalist') {
          aiText = "Switched to Organic Explainer. Let's look at neural networks as a forest mycelium network! Trees share nutrients and warning signals. If a signal isn't delivered correctly, the connection decays.";
          code = `// Nature Analogy: Nutrient Flow\n// Roots = inputs\n// Trunk paths = network layers\n// Fruit quality = prediction correctness\n// Pruning pathways = backpropagation updating weights`;
          lang = 'javascript';
        } else {
          aiText = "Switched to Reflective Explainer. Let us examine how learning occurs not through memorization, but through active loops of action, observation, feedback, and adaptation.";
          code = `// Reflective Systems Concept\n// Action: entity interacts with environment\n// Perception: feedback signals are generated\n// Adjustment: state updates to align with ambient conditions`;
          lang = 'javascript';
        }
        break;
      case 'code':
        if (activeArchetype === 'archivist') {
          aiText = "Sandbox Code Debugger active. Please present your compiler traceback or syntax errors for analysis.";
          code = `function analyzeSyntax(inputs, weightMatrix) {\n  // Deterministic matrix calculation\n  const outputs = inputs.map((val, idx) => val * weightMatrix[idx]);\n  console.log("Calculated vectors:", outputs);\n  return outputs;\n}\n\nanalyzeSyntax([1.0, 2.0], [0.5, 1.5]);`;
          lang = 'javascript';
        } else if (activeArchetype === 'herbalist') {
          aiText = "Let's check the roots of your code! Paste your bug, and we'll prune away the bad twigs so the main branch can grow strong and healthy.";
          code = `function checkSproutHealth(waterLevel, soilPh) {\n  // Garden sanity check\n  const isHealthy = waterLevel > 5 && soilPh < 7.5;\n  console.log("Seedling status healthy:", isHealthy);\n  return isHealthy;\n}\n\ncheckSproutHealth(8, 6.8);`;
          lang = 'javascript';
        } else {
          aiText = "Sandbox active. Let's look at this script as a flow of energy. Where is the flow getting blocked, and what is it trying to tell us about the system structure?";
          code = `function exploreFlow(inputFlow, feedbackFactor) {\n  // Pondering output balance\n  const systemBalance = inputFlow * feedbackFactor;\n  console.log("Current system balance level:", systemBalance);\n  return systemBalance;\n}\n\nexploreFlow(100, 0.05);`;
          lang = 'javascript';
        }
        break;
      case 'roadmap':
        aiText = "Roadmap Explorer selected! Take a look at the interactive SVG tree diagram on the right drawer. Click any node to expand its milestone details, check completed states, and enroll in recommended masterclasses.";
        break;
    }
    
    setMessages(prev => [
      ...prev,
      {
        id: Math.random().toString(),
        sender: 'assistant',
        text: aiText,
        code: code || undefined,
        language: lang || undefined
      }
    ]);
  };

  const handleVoiceInput = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }
    
    setIsRecording(true);
    // Simulate speaking
    setTimeout(() => {
      setInputVal("Explain backpropagation mechanics in a python function");
      setIsRecording(false);
    }, 2500);
  };

  const executeCodeMock = (code: string) => {
    setIsRunningCode(true);
    setTerminalOutput('Compiling code files...');
    
    setTimeout(() => {
      if (code.includes('update_weights')) {
        setTerminalOutput(`[Python Compiler v3.10.4 - Success]\n>>> Running file 'backpropagation.py'\n\nOld Weight: 0.800 | New Weight: 0.740\nGradient updated! Backpropagation successfully adjusted the model parameters.\nProcess finished with exit code 0`);
      } else if (code.includes('pandas')) {
        setTerminalOutput(`[Python Compiler v3.10.4 - Success]\n>>> Running file 'dataframe_wrangling.py'\n\nDataFrame Overview:\n   Subject  Enrolled\n0       AI       120\n1    React        95\n2    Cyber        80\nTotal Enrolled: 295\n\nProcess finished with exit code 0`);
      } else if (code.includes('debounce')) {
        setTerminalOutput(`[NodeJS v18.16 - Output]\n>>> Running sandbox script...\nDebounced function executed successfully!\nCall execution delayed by 200ms.\nProcess finished with exit code 0`);
      } else {
        setTerminalOutput(`[NodeJS v18.16 - Output]\n>>> Running sandbox script...\nCalculated Reward: 75 XP!\n\nProcess finished with exit code 0`);
      }
      setIsRunningCode(false);
    }, 1200);
  };

  const toggleNodeCompletion = (nodeId: string) => {
    setActiveRoadmap(prev => {
      const updatedNodes = prev.nodes.map(node => {
        if (node.id === nodeId) {
          const completed = !node.completed;
          if (completed) {
            addXp(node.xpAward);
          }
          return { ...node, completed };
        }
        return node;
      });
      
      // Update in local state list too
      setRoadmaps(rPrev => rPrev.map(r => r.id === prev.id ? { ...r, nodes: updatedNodes } : r));
      
      return { ...prev, nodes: updatedNodes };
    });
  };

  const recommendedCourse = coursesList.find(c => c.id === activeRoadmap.recommendedCourseId);

  // Map active roadmap nodes to coords
  const nodeCoords = getRoadmapCoords(activeRoadmap.nodes.length);
  const nodesWithCoords = activeRoadmap.nodes.map((node, idx) => {
    const coord = nodeCoords[idx] || { x: 175, y: 50 + idx * 60, connections: [] };
    return {
      ...node,
      x: coord.x,
      y: coord.y,
      connections: coord.connections
    };
  });

  const selectedNode = activeRoadmap.nodes.find(n => n.id === selectedNodeId) || activeRoadmap.nodes[0];

  const MODES = [
    { id: 'tutor', label: 'Tutor', icon: Bot },
    { id: 'quiz', label: 'Quiz', icon: Award },
    { id: 'explain', label: 'Explain', icon: Sparkles },
    { id: 'code', label: 'Code', icon: Terminal },
    { id: 'roadmap', label: 'Roadmap', icon: Compass }
  ];

  return (
    <div className="w-full min-h-[calc(100vh-80px)] px-4 py-6 md:px-8 max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
      <style>{`
        @keyframes svgDash {
          to {
            stroke-dashoffset: -20;
          }
        }
        .animate-svg-dash {
          stroke-dasharray: 6, 4;
          animation: svgDash 1.2s linear infinite;
        }
        .node-spring-hover {
          transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), r 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .node-spring-hover:hover {
          transform: scale(1.18);
        }
        @keyframes voiceWave {
          0%, 100% {
            transform: scaleY(0.4);
          }
          50% {
            transform: scaleY(1.3);
          }
        }
        .animate-wave {
          animation: voiceWave 0.8s ease-in-out infinite;
          transform-origin: bottom;
        }
      `}</style>

      {/* LEFT COLUMN: AI Chat & Console Sandbox */}
      <div className="flex-1 flex flex-col gap-6">
        
        {/* Chat Interface Header (Parchment Card Style) */}
        <div className="bg-glass border border-glass rounded-3xl p-6 shadow-xl flex flex-col gap-4 animate-scale-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-violet-600/15 border border-violet-500/35 flex items-center justify-center text-violet-600 dark:text-violet-400 relative">
                <Bot className="w-6 h-6" />
                <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-slate-900 rounded-full animate-pulse" />
              </div>
              <div>
                <h3 className="text-display-md text-slate-950 dark:text-slate-50 font-display flex items-center gap-2">
                  Earthbound AI Companion
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Select a mentor below to customize your focus tutoring style
                </p>
              </div>
            </div>
            <button 
              onClick={() => setMessages([{ id: '1', sender: 'assistant', text: "Chat refreshed. How can I help you learn today?" }])}
              className="p-2.5 hover:bg-slate-200 dark:hover:bg-slate-800/40 text-slate-550 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl border border-transparent hover:border-glass transition-all"
              title="Clear Chat History"
            >
              <Trash2 className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Archetype Selector Interface */}
          <div className="border-t border-glass pt-4 flex flex-col gap-2">
            <span className="text-[10px] font-bold text-violet-600 dark:text-violet-400 uppercase tracking-wider">Select AI Mentor Archetype</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {ARCHETYPES.map((arch) => {
                const Icon = arch.icon;
                const isSelected = activeArchetype === arch.id;
                return (
                  <button
                    key={arch.id}
                    onClick={() => {
                      setActiveArchetype(arch.id);
                      const greetings = {
                        archivist: "I am The Archivist. I have structured our analytical parameters. What computational models or algorithms shall we systematically review?",
                        herbalist: "Greetings, friend! I am The Herbalist. Let's trace how data flows like water through forest streams and how networks grow like root systems. What shall we plant today?",
                        guide: "Welcome to this quiet space. I am The Forest Guide. Let's look at our studies as a connected ecosystem and find the hidden paths of understanding. What shall we reflect on?"
                      };
                      setMessages(prev => [
                        ...prev,
                        {
                          id: Math.random().toString(),
                          sender: 'assistant',
                          text: greetings[arch.id]
                        }
                      ]);
                      addXp(5); // Small interaction XP
                    }}
                    className={`p-3 rounded-2xl border text-left flex flex-col gap-1 transition-all ${
                      isSelected 
                        ? 'bg-violet-600/10 dark:bg-violet-500/10 border-violet-500/80 text-slate-950 dark:text-slate-50 ring-2 ring-violet-500/20'
                        : 'bg-slate-100/40 dark:bg-slate-900/30 border-glass text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon className={`w-4 h-4 ${isSelected ? 'text-violet-600 dark:text-violet-400' : 'text-slate-500'}`} />
                      <span className="font-semibold text-xs text-slate-900 dark:text-slate-100">{arch.name}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">
                      {arch.description}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Chat Interface Container */}
        <div className="bg-glass border border-glass rounded-3xl flex flex-col h-[500px] shadow-2xl relative overflow-hidden animate-scale-in">
          {/* Mode Switcher Pills */}
          <div className="px-4 py-2 bg-slate-100/40 dark:bg-slate-950/20 border-b border-glass">
            <div className="relative grid grid-cols-5 bg-slate-200/50 dark:bg-slate-950/30 p-1 rounded-xl border border-glass gap-1 shrink-0">
              {/* Sliding highlight background */}
              <div 
                className="absolute top-1 bottom-1 bg-gradient-to-r from-violet-600/20 to-indigo-600/20 border border-violet-500/30 rounded-lg transition-all duration-300 ease-spring hidden md:block"
                style={{
                  width: 'calc(20% - 6px)',
                  left: `calc(${MODES.findIndex(m => m.id === activeMode) * 20}% + 3px)`,
                }}
              />
              
              {MODES.map((mode) => {
                const Icon = mode.icon;
                const isActive = activeMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    onClick={() => {
                      setActiveMode(mode.id as any);
                      handleModeChange(mode.id);
                    }}
                    className={`relative z-10 py-1.5 px-2 rounded-lg flex flex-col md:flex-row items-center justify-center gap-1 text-[10px] md:text-xs font-semibold transition-all duration-300 ${
                      isActive 
                        ? 'text-violet-700 dark:text-white bg-violet-600/15 border border-violet-500/20 md:bg-transparent md:border-transparent' 
                        : 'text-slate-600 dark:text-slate-450 hover:text-slate-800 dark:hover:text-slate-200'
                    }`}
                  >
                    <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-violet-600 dark:text-violet-400' : ''}`} />
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-xs border ${
                  msg.sender === 'user' 
                    ? 'bg-indigo-600/30 border-indigo-500/30 text-indigo-650 dark:text-indigo-400' 
                    : 'bg-violet-600/30 border-violet-500/30 text-violet-600 dark:text-violet-400'
                }`}>
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div className="flex flex-col gap-2">
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-indigo-650/15 dark:bg-indigo-600/20 border border-indigo-500/30 rounded-tr-none text-slate-900 dark:text-slate-100 shadow-lg shadow-indigo-950/10'
                      : 'bg-slate-100 dark:bg-slate-900/40 border border-glass rounded-tl-none text-slate-800 dark:text-slate-200 shadow-lg shadow-slate-950/20'
                  }`}>
                    <p className="whitespace-pre-line">{msg.text}</p>
                    
                    {/* Embedded Code Snippet */}
                    {msg.code && !msg.isStreaming && (
                      <div className="mt-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-200/50 dark:bg-slate-950 overflow-hidden font-mono text-xs text-left">
                        <div className="px-3 py-1.5 bg-slate-300/70 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center text-slate-700 dark:text-slate-400">
                          <span>{msg.language === 'python' ? 'backpropagation.py' : 'script.js'}</span>
                          <span className="text-[10px] uppercase font-bold text-violet-600 dark:text-violet-400">{msg.language}</span>
                        </div>
                        <pre className="p-3 overflow-x-auto text-slate-900 dark:text-violet-300/90 leading-5">
                          <code>{msg.code}</code>
                        </pre>
                        <div className="p-2 bg-slate-300/40 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                          <button
                            onClick={() => executeCodeMock(msg.code || '')}
                            className="px-3 py-1 bg-violet-600 hover:bg-violet-500 active:scale-95 text-white font-medium rounded flex items-center gap-1.5 text-xs transition-all shadow-md shadow-violet-900/20"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" /> Execute Code
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-3 max-w-[80%] mr-auto items-center">
                <div className="w-8 h-8 rounded-full bg-violet-600/20 border border-violet-500/20 flex items-center justify-center text-violet-600 dark:text-violet-400 animate-pulse">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="flex gap-1 bg-slate-100 dark:bg-slate-900/40 border border-glass px-4 py-3 rounded-2xl rounded-tl-none">
                  <span className="w-2 h-2 bg-violet-600 dark:bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-violet-600 dark:bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-violet-600 dark:bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div className="px-4 py-2 bg-slate-100/60 dark:bg-slate-900/40 border-t border-glass flex gap-2 overflow-x-auto scrollbar-none shrink-0">
            <button 
              onClick={() => handleSend("Explain backpropagation with a nature analogy")} 
              className="px-3 py-1 bg-slate-200 hover:bg-slate-350 dark:bg-slate-800 dark:hover:bg-slate-700/60 rounded-full text-xs text-slate-700 dark:text-slate-300 border border-glass shrink-0 transition-colors"
            >
              🍃 Explain with nature analogy
            </button>
            <button 
              onClick={() => handleSend("Give a practical exercise on feedback loops")} 
              className="px-3 py-1 bg-slate-200 hover:bg-slate-350 dark:bg-slate-800 dark:hover:bg-slate-700/60 rounded-full text-xs text-slate-700 dark:text-slate-300 border border-glass shrink-0 transition-colors"
            >
              🪵 Give a practical exercise
            </button>
            <button 
              onClick={() => handleSend("Explain backpropagation systematically")} 
              className="px-3 py-1 bg-slate-200 hover:bg-slate-350 dark:bg-slate-800 dark:hover:bg-slate-700/60 rounded-full text-xs text-slate-700 dark:text-slate-300 border border-glass shrink-0 transition-colors"
            >
              🎓 Archivist definition
            </button>
          </div>

          {/* Input Panel */}
          <div className="p-4 border-t border-glass bg-slate-100/80 dark:bg-slate-900/40 flex items-center gap-3">
            <div className="flex-1 relative flex items-center">
              <input
                type="text"
                placeholder={isRecording ? "Listening to voice input..." : "Ask the AI tutor a question..."}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend(inputVal)}
                disabled={isRecording}
                className="w-full py-3 pl-4 pr-16 bg-slate-50 dark:bg-slate-950/40 border border-glass rounded-xl text-sm focus:outline-none focus:border-violet-500 text-slate-900 dark:text-white placeholder-slate-500 disabled:opacity-50"
              />
              
              {/* Voice pulse indicator waveform */}
              {isRecording ? (
                <div className="absolute right-3 flex items-center gap-1 bg-red-500/10 dark:bg-red-500/20 border border-red-500/25 px-2.5 py-1 rounded-lg">
                  <div className="flex items-end gap-0.5 h-3.5 w-8 justify-center">
                    {[1, 2, 3, 4, 5].map((i) => {
                      const heights = [6, 12, 8, 14, 6];
                      return (
                        <span 
                          key={i} 
                          className="w-[3px] bg-red-500 rounded-full animate-wave"
                          style={{
                            height: `${heights[i - 1]}px`,
                            animationDelay: `${i * 100}ms`,
                            animationDuration: `${0.5 + (i % 3) * 0.15}s`
                          }}
                        />
                      );
                    })}
                  </div>
                  <span className="text-[9px] text-red-400 font-bold uppercase tracking-wider pl-0.5">Rec</span>
                </div>
              ) : (
                <button
                  onClick={handleVoiceInput}
                  className="absolute right-3 p-1.5 text-slate-450 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800/40 rounded-lg transition-colors"
                  title="Simulate Voice Input"
                >
                  <Mic className="w-4.5 h-4.5" />
                </button>
              )}
            </div>
            
            <button
              onClick={() => handleSend(inputVal)}
              disabled={!inputVal.trim() || isRecording}
              className="p-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 disabled:opacity-40 disabled:pointer-events-none rounded-xl text-white font-medium shadow-md shadow-violet-900/20 transition-all active:scale-95"
            >
              <Send className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        {/* Live Code Compilation Sandbox */}
        <div className="bg-glass border border-glass rounded-3xl p-5 flex flex-col gap-4 shadow-xl">
          <div className="flex justify-between items-center border-b border-glass pb-3">
            <div className="flex items-center gap-2">
              <Terminal className="w-5 h-5 text-violet-600 dark:text-violet-400" />
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm">Sandbox Console Output</h3>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">Status: Ready</span>
            </div>
          </div>
          
          <div className="w-full bg-slate-100 dark:bg-slate-950 rounded-xl p-4 font-mono text-xs min-h-[120px] text-slate-850 dark:text-slate-350 relative overflow-hidden border border-slate-200 dark:border-slate-850">
            {isRunningCode && (
              <div className="absolute inset-0 bg-slate-100/80 dark:bg-slate-950/80 flex items-center justify-center gap-2">
                <RefreshCw className="w-4 h-4 text-violet-650 dark:text-violet-400 animate-spin" />
                <span className="text-slate-500 dark:text-slate-400">Executing sandbox modules...</span>
              </div>
            )}
            <pre className="whitespace-pre-wrap leading-6">{terminalOutput}</pre>
          </div>
          
          <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1.5 bg-slate-100/50 dark:bg-slate-900/40 p-2.5 rounded-lg border border-glass animate-scale-in">
            <Zap className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 shrink-0" />
            <span>Click any code block's <strong>"Execute Code"</strong> button in the chat above to view runtime statistics.</span>
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: Interactive SVG Roadmap & Node Info */}
      <div className="w-full lg:w-96 flex flex-col gap-6">
        
        {/* Roadmap Picker */}
        <div className="bg-glass border border-glass rounded-3xl p-5 shadow-xl flex flex-col gap-4 animate-scale-in">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-violet-600 dark:text-violet-400" />
            <h3 className="font-semibold text-slate-900 dark:text-white">Active Roadmap Path</h3>
          </div>
          
          <div className="grid grid-cols-1 gap-2">
            {roadmaps.map((r) => (
              <button
                key={r.id}
                onClick={() => setActiveRoadmap(r)}
                className={`p-3 rounded-xl border text-left transition-all ${
                  activeRoadmap.id === r.id
                    ? 'bg-gradient-to-r from-violet-900/20 to-indigo-900/20 border-violet-500/50 text-slate-905 dark:text-white shadow-md'
                    : 'bg-slate-100/40 dark:bg-slate-950/20 border-glass text-slate-700 dark:text-slate-300 hover:bg-slate-150 dark:hover:bg-slate-800/30'
                }`}
              >
                <div className="font-medium text-sm flex items-center gap-1.5">
                  {r.title}
                  {activeRoadmap.id === r.id && <Sparkles className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">{r.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Highly Premium SVG Roadmap Tree */}
        <div className="bg-glass border border-glass rounded-3xl p-5 shadow-xl flex-1 flex flex-col gap-4 animate-scale-in">
          <div className="border-b border-glass pb-3">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-violet-600 dark:text-violet-400">Interactive Tree</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                {activeRoadmap.nodes.filter(n => n.completed).length}/{activeRoadmap.nodes.length} Completed
              </span>
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-base truncate">{activeRoadmap.title}</h4>
          </div>

          {/* Interactive SVG Tree Area */}
          <div className="bg-slate-100/40 dark:bg-slate-950/40 rounded-2xl border border-glass p-2 relative flex justify-center items-center h-[300px]">
            <svg 
              className="w-full h-full"
              viewBox="0 0 350 310"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* SVG Connectors Links with Dashoffset Animation */}
              {nodesWithCoords.map((node) => 
                node.connections.map((parentIdx) => {
                  const parentNode = nodesWithCoords[parentIdx];
                  const isCompletedLink = parentNode.completed && node.completed;
                  return (
                    <path
                      key={`${parentNode.id}-${node.id}`}
                      d={drawCurve(parentNode.x, parentNode.y, node.x, node.y)}
                      fill="none"
                      stroke={isCompletedLink ? '#10B981' : theme === 'light' ? 'rgba(40,56,39,0.3)' : 'rgba(108, 99, 255, 0.4)'}
                      strokeWidth={isCompletedLink ? "3.5" : "2"}
                      className={isCompletedLink ? "" : "animate-svg-dash"}
                      style={{
                        strokeDasharray: isCompletedLink ? 'none' : '6 4',
                        opacity: isCompletedLink ? 0.9 : 0.6,
                        transition: 'stroke 0.4s ease, stroke-width 0.4s ease'
                      }}
                    />
                  );
                })
              )}

              {/* SVG Nodes */}
              {nodesWithCoords.map((node, idx) => {
                const isCompleted = node.completed;
                const isSelected = selectedNodeId === node.id;
                
                const nodeColor = isCompleted 
                  ? '#10B981' 
                  : isSelected 
                  ? '#6C63FF' 
                  : theme === 'light' 
                  ? 'rgba(40,56,39,0.06)' 
                  : 'rgba(255,255,255,0.08)';

                const strokeColor = isCompleted 
                  ? '#10B981' 
                  : isSelected 
                  ? '#A78BFA' 
                  : theme === 'light'
                  ? 'rgba(40,56,39,0.2)'
                  : 'rgba(108,99,255,0.3)';

                return (
                  <g 
                    key={node.id} 
                    onClick={() => setSelectedNodeId(node.id)}
                    className="node-spring-hover cursor-pointer"
                    style={{
                      transform: isSelected ? 'scale(1.15)' : 'scale(1)',
                      transformOrigin: `${node.x}px ${node.y}px`,
                      transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}
                  >
                    {/* Shadow / Aura */}
                    <circle 
                      cx={node.x} 
                      cy={node.y} 
                      r={isSelected ? 26 : 20} 
                      fill={isCompleted ? '#10B981' : '#6C63FF'} 
                      opacity={isSelected ? 0.25 : 0.08}
                      className="transition-all duration-300"
                    />

                    {/* Outer border circle */}
                    <circle 
                      cx={node.x} 
                      cy={node.y} 
                      r={18} 
                      fill={nodeColor}
                      stroke={strokeColor} 
                      strokeWidth={isSelected ? 3 : 2}
                      className="transition-all duration-300"
                    />

                    {/* Check or Number Text */}
                    {isCompleted ? (
                      <path 
                        d={`M ${node.x - 4} ${node.y} L ${node.x - 1} ${node.y + 3} L ${node.x + 4} ${node.y - 3}`}
                        stroke="#FFFFFF" 
                        strokeWidth="2.5" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                      />
                    ) : (
                      <text 
                        x={node.x} 
                        y={node.y + 3.5} 
                        fill={isSelected ? '#FFFFFF' : theme === 'light' ? '#444842' : '#A1A1AA'} 
                        fontSize="10" 
                        fontWeight="bold" 
                        textAnchor="middle"
                        className="font-mono"
                      >
                        {idx + 1}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Quick floating node tag indicator */}
            <div className="absolute bottom-3 left-3 bg-slate-100/80 dark:bg-slate-950/80 border border-glass px-2.5 py-1 rounded-md text-[10px] text-slate-500 dark:text-slate-400 font-medium">
              💡 Click nodes to inspect details
            </div>
          </div>

          {/* Selected Node Details Drawer */}
          {selectedNode && (
            <div className="p-4 rounded-xl border border-glass bg-slate-100/55 dark:bg-slate-900/30 flex flex-col gap-3 animate-fade-up">
              <div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-violet-600 dark:text-violet-400 uppercase font-mono tracking-wide">
                    Milestone Selected
                  </span>
                  <button 
                    onClick={() => toggleNodeCompletion(selectedNode.id)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border transition-all ${
                      selectedNode.completed 
                        ? 'bg-green-500/20 border-green-500/30 text-green-600 dark:text-green-400'
                        : 'bg-violet-600/10 border-violet-500/20 text-violet-600 dark:text-violet-400 hover:bg-violet-600/20'
                    }`}
                  >
                    {selectedNode.completed ? 'Completed' : 'Mark Complete'}
                  </button>
                </div>
                <h5 className="font-bold text-slate-900 dark:text-slate-100 mt-1.5 text-sm">{selectedNode.title}</h5>
                <p className="text-xs text-slate-650 dark:text-slate-400 mt-1 leading-relaxed">{selectedNode.desc}</p>
              </div>

              <div className="flex items-center justify-between bg-slate-200/40 dark:bg-slate-950/40 p-2 rounded-lg text-xs">
                <span className="text-slate-500 dark:text-slate-400">Bonus reward:</span>
                <span className="font-bold text-amber-600 dark:text-amber-400 flex items-center gap-0.5">
                  <Zap className="w-3.5 h-3.5 fill-current" /> +{selectedNode.xpAward} XP
                </span>
              </div>

              {recommendedCourse && (
                <button
                  onClick={() => {
                    enrollInCourse(recommendedCourse.id);
                    setActiveCourseId(recommendedCourse.id);
                    setActiveTab('course-detail');
                  }}
                  className="w-full py-2 bg-violet-600 hover:bg-violet-500 text-white rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1 shadow-md shadow-violet-900/15"
                >
                  Start Learning Course <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

export default AiAssistant;
