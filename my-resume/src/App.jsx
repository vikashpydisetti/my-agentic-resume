import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal, 
  Cpu, 
  Code, 
  Database, 
  Layout, 
  Award, 
  Briefcase, 
  GraduationCap, 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink,
  ChevronRight,
  Maximize2,
  Minimize2,
  Power,
  Search,
  Command,
  Shield,
  Zap,
  Activity,
  MessageSquare,
  Send,
  Download,
  Copy,
  Check,
  X
} from 'lucide-react';

// --- Components ---

const Typewriter = ({ text, delay = 30, onComplete }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prev => prev + text[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, delay);
      return () => clearTimeout(timeout);
    } else if (onComplete) {
      onComplete();
    }
  }, [currentIndex, delay, text, onComplete]);

  return <span>{currentText}</span>;
};

const SkillBadge = ({ name, level }) => (
  <div className="flex items-center justify-between bg-slate-800/50 border border-slate-700 p-2 rounded mb-2 hover:border-cyan-500 transition-colors group print:border-slate-300 print:bg-white">
    <span className="text-slate-300 font-mono text-sm group-hover:text-cyan-400 print:text-black">{name}</span>
    <div className="flex gap-1 print:hidden">
      {[...Array(5)].map((_, i) => (
        <div 
          key={i} 
          className={`h-1.5 w-1.5 rounded-full ${i < level ? 'bg-cyan-500 shadow-[0_0_5px_rgba(6,182,212,0.5)]' : 'bg-slate-700'}`}
        />
      ))}
    </div>
  </div>
);

const ProjectCard = ({ title, desc, tech, metrics }) => (
  <div className="bg-slate-900 border border-slate-800 p-5 rounded-lg hover:border-cyan-500/50 transition-all duration-300 group relative overflow-hidden print:bg-white print:border-slate-300 print:text-black">
    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 transition-opacity print:hidden">
      <Code size={40} className="text-cyan-500" />
    </div>
    <h3 className="text-xl font-bold text-slate-100 mb-2 font-mono flex items-center gap-2 print:text-black">
      <Zap size={16} className="text-yellow-500 print:text-black" /> {title}
    </h3>
    <p className="text-slate-400 text-sm mb-4 leading-relaxed print:text-slate-700">{desc}</p>
    
    {metrics && (
      <div className="mb-4 bg-cyan-900/20 p-2 rounded border-l-2 border-cyan-500 print:bg-slate-100 print:border-slate-400">
        <p className="text-cyan-300 text-xs font-mono print:text-black">{metrics}</p>
      </div>
    )}

    <div className="flex flex-wrap gap-2 mt-auto">
      {tech.map((t, i) => (
        <span key={i} className="text-xs font-mono px-2 py-1 bg-slate-800 text-slate-400 rounded border border-slate-700 print:bg-slate-100 print:text-black print:border-slate-300">
          {t}
        </span>
      ))}
    </div>
  </div>
);

const ChatBot = ({ profile }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', text: "Hello! I am Vikash's AI Assistant. Ask me anything about his experience or skills." }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  const questions = [
    { label: "Why should we hire Vikash?", answer: "Vikash brings a rare combination of Full Stack reliability and cutting-edge Agentic AI expertise. He has won multiple innovation awards (beating 172 ideas!) and has architected enterprise-scale AI gateways." },
    { label: "Tell me about Agentic AI.", answer: "Vikash specializes in Multi-agent workflows, tool calling, and structured LLM reasoning. He built 'SmartOps Guardian', an autonomous agent that prevents incidents before they happen." },
    { label: "What is his tech stack?", answer: "He is proficient in Python, Django, FastAPI for backend AI services, and React.js for frontend interfaces. He uses Vector DBs (pgvector) and RAG pipelines for semantic intelligence." },
    { label: "How can I contact him?", answer: `You can reach him at ${profile.contact.email} or call +91 ${profile.contact.phone}. He is currently based in ${profile.contact.location}.` }
  ];

  const handleQuestion = (q) => {
    setMessages(prev => [...prev, { type: 'user', text: q.label }]);
    setIsTyping(true);
    
    setTimeout(() => {
      setMessages(prev => [...prev, { type: 'bot', text: q.answer }]);
      setIsTyping(false);
    }, 1000);
  };

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <div className="fixed bottom-6 right-6 z-50 print:hidden flex flex-col items-end">
      {isOpen && (
        <div className="bg-slate-900 border border-cyan-500/50 rounded-lg shadow-2xl w-80 mb-4 overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
          <div className="bg-slate-800 p-3 border-b border-slate-700 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-bold text-white">Vikash AI Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-white"><Minimize2 size={16}/></button>
          </div>
          
          <div ref={scrollRef} className="h-64 overflow-y-auto p-4 space-y-4 bg-slate-950/50">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-2 rounded-lg text-sm ${
                  m.type === 'user' 
                    ? 'bg-cyan-600 text-white rounded-tr-none' 
                    : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-800 text-slate-200 p-2 rounded-lg rounded-tl-none border border-slate-700 text-xs flex gap-1 items-center">
                  <span className="animate-bounce">●</span>
                  <span className="animate-bounce delay-100">●</span>
                  <span className="animate-bounce delay-200">●</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-2 bg-slate-900 border-t border-slate-800 grid grid-cols-1 gap-2">
            {questions.map((q, i) => (
              <button 
                key={i} 
                onClick={() => handleQuestion(q)}
                disabled={isTyping}
                className="text-left text-xs px-3 py-2 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded transition-colors border border-slate-700/50 truncate"
              >
                ➜ {q.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="h-14 w-14 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.5)] hover:scale-110 transition-transform group focus:outline-none"
      >
        {isOpen ? <X className="text-white" /> : <MessageSquare className="text-white fill-white/20" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
        )}
      </button>
    </div>
  );
};

const CopyField = ({ label, value, icon: Icon }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    // Fallback method for iFrame environments where navigator.clipboard is blocked
    const textArea = document.createElement("textarea");
    textArea.value = value;
    
    // Ensure it's not visible but part of the DOM to allow selection
    textArea.style.position = "fixed";
    textArea.style.left = "-9999px";
    textArea.style.top = "0";
    document.body.appendChild(textArea);
    
    textArea.focus();
    textArea.select();
    
    try {
      const successful = document.execCommand('copy');
      if (successful) {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch (err) {
      console.error('Fallback: Unable to copy', err);
    }
    
    document.body.removeChild(textArea);
  };

  return (
    <div className="group relative">
      <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-700 p-3 rounded-lg hover:border-cyan-500/50 transition-colors group-hover:bg-slate-800/80">
        <div className="p-2 bg-slate-800 rounded text-cyan-400 group-hover:text-cyan-300 group-hover:bg-cyan-900/20 transition-colors">
          <Icon size={18} />
        </div>
        <div className="flex-1 overflow-hidden">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">{label}</p>
          <p className="text-slate-200 font-mono text-sm truncate">{value}</p>
        </div>
        <button 
          onClick={handleCopy}
          className="p-2 text-slate-500 hover:text-green-400 transition-colors focus:outline-none"
          title="Copy to clipboard"
        >
          {copied ? <Check size={16} /> : <Copy size={16} />}
        </button>
      </div>
    </div>
  );
};

const TerminalLine = ({ text, color = "text-slate-300" }) => (
  <div className={`font-mono text-sm ${color} mb-1 flex`}>
    <span className="text-green-500 mr-2">➜</span>
    <span className="mr-2 text-cyan-500">~</span>
    <span>{text}</span>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [bootSequence, setBootSequence] = useState(true);
  const [terminalLines, setTerminalLines] = useState([]);
  const bottomRef = useRef(null);

  // Resume Data
  const profile = {
    name: "VIKASH PYDISETTI",
    role: "Senior Software Engineer",
    subRole: "Full Stack & Agentic AI Specialist",
    contact: {
      phone: "9182138492",
      email: "vikaspydisetti00@gmail.com",
      location: "Bangalore, India",
      linkedin: "linkedin.com/in/vikash-pydisetti", 
      github: "github.com/vikash-ai"
    }
  };

  const skills = {
    ai: [
      { name: "Agentic AI Arch", level: 5 },
      { name: "RAG & Embeddings", level: 5 },
      { name: "LLM Reasoning", level: 5 },
      { name: "Vector DBs", level: 4 },
      { name: "Prompt Eng.", level: 5 }
    ],
    backend: [
      { name: "Python / Django", level: 5 },
      { name: "FastAPI", level: 5 },
      { name: "PostgreSQL", level: 4 },
      { name: "Microservices", level: 4 },
      { name: "Linux / DevOps", level: 4 }
    ],
    frontend: [
      { name: "React.js", level: 5 },
      { name: "JavaScript", level: 5 },
      { name: "UI/UX Design", level: 4 },
      { name: "Redux", level: 4 }
    ]
  };

  const experience = [
    {
      company: "CGI",
      role: "Senior Software Engineer - Full Stack & AI",
      period: "Sep 2021 - Present",
      highlights: [
        "Architected Unified AI Gateway for agent execution & intelligent LLM routing.",
        "Built SmartOps Guardian (Best Idea Winner): Proactive incident prevention agent.",
        "Implemented Semantic Incident Search using PostgreSQL + pgvector.",
        "Automated RCA using LLM summarization, reducing triage effort significantly."
      ]
    }
  ];

  const projects = [
    {
      title: "SmartOps Guardian",
      desc: "Agentic AI solution for predictive operations. Prevents incidents before they occur using autonomous remediation agents.",
      tech: ["Agentic AI", "Python", "LLMs"],
      metrics: "🏆 Winner: Best Idea Award (1st/172)"
    },
    {
      title: "SmartOps Data Genie",
      desc: "Natural Language Interface for operational data. Allows users to query complex datasets using plain English.",
      tech: ["NLP", "RAG", "React"],
      metrics: "🌟 Top 10 Finalist"
    },
    {
      title: "Unified AI Gateway",
      desc: "Centralized hub managing embeddings, retrieval, and LLM routing for enterprise AlOps platforms.",
      tech: ["FastAPI", "Vector DB", "Docker"]
    },
    {
      title: "Crystal (5G Anomaly)",
      desc: "5G Network monitoring platform with real-time anomaly detection workflows and visualization dashboards.",
      tech: ["React", "Django", "Data Viz"]
    }
  ];

  // Dynamic Favicon Generation
  useEffect(() => {
    const setFavicon = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');

      // Draw Gradient Background (matching from-cyan-500 to-blue-600)
      const gradient = ctx.createLinearGradient(0, 0, 64, 64);
      gradient.addColorStop(0, '#06b6d4');
      gradient.addColorStop(1, '#2563eb');
      
      // Draw Square
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);

      // Draw Text "VP"
      ctx.fillStyle = 'white';
      ctx.font = 'bold 32px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('VP', 32, 34);

      const link = document.querySelector("link[rel~='icon']") || document.createElement('link');
      link.type = 'image/x-icon';
      link.rel = 'shortcut icon';
      link.href = canvas.toDataURL();
      document.getElementsByTagName('head')[0].appendChild(link);
    };

    setFavicon();
  }, []);

  // Boot Sequence Simulation
  useEffect(() => {
    const sequence = [
      "Initializing Agentic Kernel...",
      "Loading Neural Modules...",
      "Bypassing Security Firewalls...",
      "Analyzing Biometric Signature...",
      "Identity Verified: VIKASH PYDISETTI",
      "Mounting File System...",
      "Access Granted."
    ];
    
    let delay = 0;
    sequence.forEach((line, index) => {
      setTimeout(() => {
        setTerminalLines(prev => [...prev, line]);
        if (index === sequence.length - 1) {
          setTimeout(() => setBootSequence(false), 800);
        }
      }, delay);
      delay += 500;
    });
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalLines]);

  const handleDownload = () => {
    // NOTE: For this to work, place your PDF file named 'resume.pdf' 
    // in the 'public' folder of your React/Vite project.
    const link = document.createElement('a');
    link.href = '/resume.pdf'; 
    link.download = 'Vikash_Pydisetti_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (bootSequence) {
    return (
      <div className="h-screen w-full bg-black text-green-500 font-mono p-10 flex flex-col justify-end relative overflow-hidden">
         {/* Fake Scan Line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-green-500/50 shadow-[0_0_20px_rgba(34,197,94,0.8)] animate-[scan_3s_ease-in-out_infinite]"></div>
        
        <div className="z-10">
          {terminalLines.map((line, i) => (
            <div key={i} className="mb-2 opacity-80">&gt; {line}</div>
          ))}
          <div ref={bottomRef} />
          <div className="animate-pulse mt-4">_</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-500/30 overflow-x-hidden print:bg-white print:text-black">
      
      {/* Styles for Printing and Global Overrides */}
      <style>{`
        @media print {
          @page { margin: 1cm; size: A4; }
          body { -webkit-print-color-adjust: exact; background: white !important; color: black !important; }
          .print\\:hidden { display: none !important; }
          .print\\:bg-white { background-color: white !important; }
          .print\\:text-black { color: black !important; }
          .print\\:border-slate-300 { border-color: #cbd5e1 !important; }
          nav { display: none !important; }
        }
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
        
        /* FIX: Force background color to prevent white flashes */
        body, html {
          background-color: #020617; /* Matches slate-950 */
        }
        
        /* Custom Fade In Up Animation */
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
        }
      `}</style>

      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-40 h-16 flex items-center justify-between px-4 sm:px-6 print:hidden">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded flex items-center justify-center font-bold text-white shrink-0">
            VP
          </div>
          <div className="hidden md:block">
            <h1 className="text-sm font-bold text-white tracking-wider">VIKASH.SYSTEM</h1>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] text-green-500 font-mono">ONLINE // AGENT ACTIVE</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2 sm:gap-4 items-center">
          <button 
            onClick={handleDownload}
            className="flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-mono bg-slate-800 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/10 transition-all whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          >
             <Download size={14} /> <span className="hidden sm:inline">DOWNLOAD RESUME</span>
          </button>

          <div className="flex bg-slate-800 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-md text-sm transition-all focus:outline-none ${activeTab === 'dashboard' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <Layout size={14} /> <span className="hidden sm:inline">GUI</span>
            </button>
            <button 
              onClick={() => setActiveTab('terminal')}
              className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-md text-sm transition-all focus:outline-none ${activeTab === 'terminal' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            >
              <Terminal size={14} /> <span className="hidden sm:inline">CLI</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto print:pt-4 print:pb-0">
        
        {/* Header Section */}
        <header className="mb-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center print:grid-cols-1 print:gap-4 print:mb-8">
          <div>
            <div className="inline-block px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-xs font-mono mb-4 print:hidden">
              v2.1.0 SYSTEM_READY
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight print:text-black">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 print:text-black print:bg-none">
                {profile.name}
              </span>
            </h1>
            <h2 className="text-xl md:text-2xl text-slate-400 mb-6 font-light flex items-center gap-3 print:text-slate-700">
              <Code className="text-purple-500 print:hidden" /> 
              Full Stack Engineer 
              <span className="text-slate-600">|</span> 
              <Cpu className="text-cyan-500 print:hidden" />
              Agentic AI Specialist
            </h2>
            <p className="text-slate-400 leading-relaxed max-w-lg mb-8 border-l-4 border-cyan-500 pl-4 print:text-slate-700">
              Specializing in building <strong>Autonomous Agents</strong>, <strong>RAG Pipelines</strong>, and scalable <strong>Full Stack Architectures</strong>. 
              Currently architecting the future of AIOps at CGI.
            </p>
            
            {/* Contact Grid - Improved Visibility */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 print:hidden">
              <CopyField label="Mobile Uplink" value={profile.contact.phone} icon={Phone} />
              <CopyField label="Neural Net (Email)" value={profile.contact.email} icon={Mail} />
              <div className="flex items-center gap-3 bg-slate-900/50 border border-slate-700 p-3 rounded-lg sm:col-span-2">
                <div className="p-2 bg-slate-800 rounded text-purple-400"><MapPin size={18} /></div>
                <div className="text-slate-300 text-sm">{profile.contact.location}</div>
              </div>
            </div>

            {/* Print Only Contact Info */}
            <div className="hidden print:block text-sm text-slate-600 mb-6 font-mono">
              <p>Email: {profile.contact.email} | Phone: {profile.contact.phone}</p>
              <p>Location: {profile.contact.location}</p>
            </div>
          </div>

          <div className="relative hidden lg:block print:hidden">
            {/* Visual Abstract Art for AI */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl blur-3xl opacity-20 animate-pulse"></div>
            <div className="relative bg-slate-900 border border-slate-700 rounded-xl p-6 font-mono text-sm shadow-2xl">
              <div className="flex gap-2 mb-4 border-b border-slate-800 pb-4">
                <div className="h-3 w-3 rounded-full bg-red-500"></div>
                <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                <div className="h-3 w-3 rounded-full bg-green-500"></div>
                <span className="ml-auto text-slate-500 text-xs">agent_manifest.json</span>
              </div>
              <pre className="text-green-400 overflow-x-hidden">
                <code>
{`{
  "agent_id": "VIKASH-001",
  "status": "OPERATIONAL",
  "clearance": "L5_ADMIN",
  "capabilities": [
    "Multi-agent Workflows",
    "Tool Orchestration",
    "Semantic Search",
    "Auto-Remediation"
  ],
  "mission": "Revolutionizing AIOps",
  "awards": [
    "Best Idea: SmartOps Guardian",
    "Star Award for Excellence"
  ]
}`}
                </code>
              </pre>
            </div>
          </div>
        </header>

        {activeTab === 'dashboard' ? (
          <div className="animate-fade-in-up">
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 print:hidden">
              <div className="bg-slate-900/50 p-4 rounded border border-slate-800 flex flex-col items-center justify-center text-center hover:bg-slate-800 transition-colors">
                <span className="text-3xl font-bold text-white mb-1">4+</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest">Years Exp</span>
              </div>
              <div className="bg-slate-900/50 p-4 rounded border border-slate-800 flex flex-col items-center justify-center text-center hover:bg-slate-800 transition-colors">
                <span className="text-3xl font-bold text-cyan-400 mb-1">2</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest">Innovation Awards</span>
              </div>
               <div className="bg-slate-900/50 p-4 rounded border border-slate-800 flex flex-col items-center justify-center text-center hover:bg-slate-800 transition-colors">
                <span className="text-3xl font-bold text-purple-400 mb-1">172</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest">Ideas Beaten</span>
              </div>
              <div className="bg-slate-900/50 p-4 rounded border border-slate-800 flex flex-col items-center justify-center text-center hover:bg-slate-800 transition-colors">
                <span className="text-3xl font-bold text-green-400 mb-1">10+</span>
                <span className="text-xs text-slate-500 uppercase tracking-widest">AI Projects</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              
              {/* Left Column: Skills */}
              <div className="space-y-8 print:break-inside-avoid">
                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 print:text-black">
                    <Cpu size={20} className="text-cyan-500 print:text-black" /> Neural Capacities (AI)
                  </h3>
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 print:bg-white print:border-slate-300">
                    {skills.ai.map((s, i) => <SkillBadge key={i} {...s} />)}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 print:text-black">
                    <Database size={20} className="text-purple-500 print:text-black" /> Backend Systems
                  </h3>
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 print:bg-white print:border-slate-300">
                    {skills.backend.map((s, i) => <SkillBadge key={i} {...s} />)}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 print:text-black">
                    <Layout size={20} className="text-pink-500 print:text-black" /> Frontend Interface
                  </h3>
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 print:bg-white print:border-slate-300">
                    {skills.frontend.map((s, i) => <SkillBadge key={i} {...s} />)}
                  </div>
                </div>
              </div>

              {/* Right Column: Experience & Projects */}
              <div className="md:col-span-2 space-y-10">
                
                {/* Experience */}
                <section className="print:break-inside-avoid">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 print:text-black">
                    <Briefcase className="text-cyan-500 print:text-black" /> Mission Logs
                  </h3>
                  
                  {experience.map((job, i) => (
                    <div key={i} className="relative pl-8 border-l-2 border-slate-800 hover:border-cyan-500 transition-colors pb-10 last:pb-0 print:border-slate-300">
                      <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-slate-900 border-2 border-cyan-500 print:bg-black print:border-black"></div>
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                        <h4 className="text-xl font-bold text-white print:text-black">{job.role}</h4>
                        <span className="text-sm font-mono text-cyan-400 bg-cyan-950/30 px-2 py-1 rounded print:bg-slate-100 print:text-black print:border print:border-slate-300">{job.period}</span>
                      </div>
                      <h5 className="text-lg text-slate-400 mb-4 print:text-slate-700">{job.company}</h5>
                      <ul className="space-y-3">
                        {job.highlights.map((point, j) => (
                          <li key={j} className="text-slate-300 text-sm flex gap-3 print:text-slate-700">
                            <span className="text-cyan-500 mt-1 print:text-black">▹</span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>

                {/* Projects */}
                <section className="print:break-inside-avoid">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2 print:text-black">
                    <Activity className="text-green-500 print:text-black" /> Deployed Artifacts
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects.map((p, i) => (
                      <ProjectCard key={i} {...p} />
                    ))}
                  </div>
                </section>

                {/* Education & Awards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 print:break-inside-avoid">
                  <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800 print:bg-white print:border-slate-300 print:text-black">
                     <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 print:text-black">
                      <GraduationCap className="text-yellow-500 print:text-black" /> Education
                    </h3>
                    <div className="mb-4">
                      <h4 className="font-bold text-slate-200 print:text-black">B.Tech Electronics & Comm.</h4>
                      <p className="text-sm text-slate-400 print:text-slate-700">NIT Puducherry (2017-2021)</p>
                      <p className="text-xs text-slate-500 mt-1 print:text-slate-600">GPA: 7.40</p>
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-xl border border-slate-700 relative overflow-hidden print:bg-white print:border-slate-300 print:text-black print:bg-none">
                     <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 relative z-10 print:text-black">
                      <Award className="text-orange-500 print:text-black" /> Honors
                    </h3>
                    <ul className="space-y-3 relative z-10">
                      <li className="text-sm text-slate-300 flex items-start gap-2 print:text-slate-700">
                        <Award size={16} className="text-yellow-500 shrink-0 mt-0.5 print:text-black" />
                        <span><strong>Best Idea Award 2023</strong> (1st/172) for SmartOps Guardian</span>
                      </li>
                      <li className="text-sm text-slate-300 flex items-start gap-2 print:text-slate-700">
                        <Award size={16} className="text-cyan-500 shrink-0 mt-0.5 print:text-black" />
                        <span><strong>Star Award</strong> for Emerging Excellence</span>
                      </li>
                      <li className="text-sm text-slate-300 flex items-start gap-2 print:text-slate-700">
                         <Award size={16} className="text-purple-500 shrink-0 mt-0.5 print:text-black" />
                        <span><strong>Best Performing Team 2023</strong></span>
                      </li>
                    </ul>
                  </div>
                </div>

              </div>
            </div>
          </div>
        ) : (
          <div className="bg-black border border-slate-700 rounded-lg p-6 font-mono text-sm min-h-[600px] shadow-2xl relative print:hidden animate-fade-in-up">
            <div className="absolute top-4 right-4 text-slate-600 select-none">BASH</div>
            <div className="space-y-4">
              <TerminalLine text="whoami" />
              <div className="text-slate-400 pl-6 mb-4 break-all whitespace-pre-wrap">
                uid=1001(vikash) gid=1001(developer) groups=1001(developer),27(sudo),133(ai_agents)
              </div>

              <TerminalLine text="cat /var/log/skills.log | grep 'Expert'" />
              <div className="text-green-400 pl-6 mb-4">
                &gt; FOUND: Agentic AI Architectures<br/>
                &gt; FOUND: RAG & Vector Embeddings<br/>
                &gt; FOUND: FastAPI Microservices<br/>
                &gt; FOUND: React.js & Redux
              </div>

              <TerminalLine text="./run_projects.sh --list" />
              <div className="pl-6 mb-4">
                <table className="w-full max-w-2xl text-slate-300 text-left">
                  <thead>
                    <tr className="border-b border-slate-700 text-slate-500">
                      <th className="pb-2">ID</th>
                      <th className="pb-2">NAME</th>
                      <th className="pb-2">STATUS</th>
                      <th className="pb-2">TECH</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="py-1 text-slate-500">001</td>
                      <td className="py-1 text-cyan-400">SmartOps Guardian</td>
                      <td className="py-1 text-green-500">DEPLOYED</td>
                      <td className="py-1">Python/AI</td>
                    </tr>
                    <tr>
                      <td className="py-1 text-slate-500">002</td>
                      <td className="py-1 text-cyan-400">Data Genie</td>
                      <td className="py-1 text-green-500">DEPLOYED</td>
                      <td className="py-1">NLP/RAG</td>
                    </tr>
                     <tr>
                      <td className="py-1 text-slate-500">003</td>
                      <td className="py-1 text-cyan-400">Unified AI Gateway</td>
                      <td className="py-1 text-yellow-500">BUILDING</td>
                      <td className="py-1">FastAPI</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <TerminalLine text="curl -X GET api/contact" />
              <div className="text-yellow-300 pl-6">
                {`{
  "email": "vikaspydisetti00@gmail.com",
  "phone": "+91 9182138492",
  "status": "Open to opportunities"
}`}
              </div>
              
              <div className="mt-8 flex items-center">
                <span className="text-green-500 mr-2">➜</span>
                <span className="mr-2 text-cyan-500">~</span>
                <span className="w-2 h-4 bg-slate-500 animate-pulse"></span>
              </div>
            </div>
          </div>
        )}
        
        <footer className="mt-20 border-t border-slate-800 pt-8 text-center text-slate-500 text-sm print:hidden">
          <p>System Architecture by Vikash Pydisetti © {new Date().getFullYear()}</p>
          <p className="text-xs mt-2 opacity-50">Built with React + Tailwind + Lucide</p>
        </footer>
      </div>

      {/* Floating Chat Agent */}
      <ChatBot profile={profile} />

    </div>
  );
}