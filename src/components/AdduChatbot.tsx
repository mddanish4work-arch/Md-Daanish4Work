import React, { useState, useEffect, useRef } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  RefreshCw, 
  Minimize2, 
  Maximize2,
  Flame,
  Zap,
  Check,
  Copy
} from 'lucide-react';

interface Message {
  id: string;
  sender: 'addu' | 'user';
  text: string;
  timestamp: string;
  isOutsiderWarning?: boolean;
  isSavage?: boolean;
}

// Get dynamic greeting based on current local time
export const getTimeBasedGreeting = (): string => {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 12) {
    return "Good morning! ☀️";
  } else if (hour >= 12 && hour < 17) {
    return "Good afternoon! 🌤️";
  } else if (hour >= 17 && hour < 22) {
    return "Good evening! 🌆";
  } else {
    return "Good night! 🌙";
  }
};

// Check if query is related to Danish / Portfolio
function isPortfolioRelated(query: string): boolean {
  const q = query.toLowerCase().trim();
  
  // Greetings / Bot meta questions
  const allowedMeta = [
    'hi', 'hello', 'hey', 'namaste', 'good morning', 'good afternoon', 'good evening', 'good night',
    'who are you', 'what is your name', 'kya hal hai', 'kaise ho', 'help', 'summary', 'summarize',
    'about', 'who is', 'addu', 'intro', 'options', 'guide', 'guide me'
  ];

  if (allowedMeta.some(meta => q === meta || q.startsWith(meta) || q.endsWith(meta))) {
    return true;
  }

  // Portfolio keywords
  const portfolioKeywords = [
    'danish', 'masum', 'raja', 'iit', 'palakkad', 'pkd', 'civil', 'engineering', 'nnhub', 'nn-hub',
    'telegram', 'youtube', 'instagram', 'linkedin', 'contact', 'email', 'phone', 'whatsapp', 'number',
    'portfolio', 'project', 'projects', 'skill', 'skills', 'cricket', 'gym', 'badminton', 'cycling',
    'hobby', 'hobbies', 'sports', 'books', 'donation', 'mentorship', 'travel', 'western ghats',
    'kerala', 'bihar', 'purnea', 'autocad', 'surveying', 'jee', 'neet', 'notes', 'study', 'education',
    'work', 'career', 'resume', 'experience', 'quote', 'bio', 'background', 'website', 'developer',
    'tejas', 'jet', 'student', 'degree', 'semester', 'course', 'reach out', 'hire', 'message'
  ];

  return portfolioKeywords.some(keyword => q.includes(keyword));
}

// Generate intelligent contextual response for portfolio queries
function generatePortfolioResponse(query: string): string {
  const q = query.toLowerCase().trim();

  // Pure Greeting
  if (['hi', 'hello', 'hey', 'namaste', 'good morning', 'good afternoon', 'good evening', 'good night', 'addu', 'who are you'].some(g => q === g || q.startsWith(g))) {
    return `${getTimeBasedGreeting()} I'm here to guide you.\n\nAsk me anything about Md Danish's Civil Engineering journey at **IIT Palakkad**, his community **NN-HUB**, technical skills, sports, or how to contact him!`;
  }

  // Summary request
  if (q.includes('summar') || q.includes('overview') || q.includes('everything') || q.includes('who is danish') || q.includes('who is he')) {
    return `⚡ **Comprehensive Summary of Md Danish (Masum Raja)**:\n\n` +
      `🎓 **Academic Background**: Civil Engineering student at the prestigious **IIT Palakkad (IIT-PKD)**.\n` +
      `🚀 **Initiative**: Founder of **NN-HUB**, an academic community helping JEE & NEET students with curated notes, test series, and strategy sessions.\n` +
      `🛠️ **Core Skills**: Structural load analysis, surveying & geomatics, AutoCAD, digital community operations, and technical video storytelling.\n` +
      `🏏 **Athletics & Fitness**: Cricket (pace bowling), gym training, badminton, and Western Ghats cycling expeditions.\n` +
      `📞 **Get in Touch**: Direct WhatsApp (+91 8298127124) or Email (mddanish4work@gmail.com).`;
  }

  // IIT Palakkad / College / Education
  if (q.includes('iit') || q.includes('college') || q.includes('study') || q.includes('civil') || q.includes('degree') || q.includes('palakkad')) {
    return `🎓 **Education & Academic Profile**:\n\n` +
      `• **Institute**: Indian Institute of Technology Palakkad (IIT-PKD)\n` +
      `• **Department**: Civil Engineering\n` +
      `• **Focus Areas**: Structural load analysis, fluid mechanics, surveying & geomatics, and computer-aided design.\n` +
      `• **Philosophy**: "Looking deep into nature to understand everything better."`;
  }

  // NN-HUB & Telegram
  if (q.includes('nnhub') || q.includes('nn-hub') || q.includes('telegram') || q.includes('jee') || q.includes('neet') || q.includes('notes')) {
    return `🚀 **NN-HUB Official Community**:\n\n` +
      `Danish founded **NN-HUB** to provide quality study resources for thousands of JEE & NEET aspirants across India.\n\n` +
      `• **What it offers**: Hand-picked physics/chemistry/maths notes, daily problem sets, mock test series, and strategy guides.\n` +
      `• **Telegram Link**: [t.me/JEE_NEET_NNHUB_OFFICIAL](https://t.me/JEE_NEET_NNHUB_OFFICIAL)`;
  }

  // Contact / Phone / Email / WhatsApp / Reach out
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('whatsapp') || q.includes('reach') || q.includes('message') || q.includes('hire')) {
    return `📬 **How to Connect with Md Danish**:\n\n` +
      `• 💬 **WhatsApp**: [+91 8298127124](https://wa.me/918298127124)\n` +
      `• ✉️ **Email**: mddanish4work@gmail.com\n` +
      `• 💼 **LinkedIn**: [linkedin.com/in/md-danish-785368310](https://linkedin.com/in/md-danish-785368310)\n` +
      `• 📸 **Instagram**: [@masumraja91](https://instagram.com/masumraja91)\n` +
      `• 📺 **YouTube**: [@mddanish4work](https://youtube.com/@mddanish4work)`;
  }

  // Skills & Technical arsenal
  if (q.includes('skill') || q.includes('tools') || q.includes('tech') || q.includes('autocad') || q.includes('survey')) {
    return `🛠️ **Technical & Professional Skills**:\n\n` +
      `1. **Structural Analysis**: Beam deflections, stress tensors, equilibrium mechanics.\n` +
      `2. **Geomatics & Surveying**: Total Station, digital theodolites, topographic leveling.\n` +
      `3. **AutoCAD & Drafting**: Orthographic projection, 2D/3D spatial modeling.\n` +
      `4. **Community Building**: Telegram ecosystem management & growth scaling.\n` +
      `5. **Media Production**: Technical video editing, scripting, and audience engagement.`;
  }

  // Sports, Gym, Hobbies, Cricket
  if (q.includes('sport') || q.includes('hobby') || q.includes('hobbies') || q.includes('cricket') || q.includes('gym') || q.includes('badminton') || q.includes('cycling') || q.includes('travel')) {
    return `🏏 **Sports, Fitness & Outdoor Pursuits**:\n\n` +
      `• **Cricket**: Sharp seam & pace bowler, power hitter in the middle-order.\n` +
      `• **Gym & Calisthenics**: Progressive overload, daily discipline, and strength routines.\n` +
      `• **Badminton**: Fast-paced smash & agility drills.\n` +
      `• **Solo Travel & Cycling**: Traverses steep Western Ghats trails around Palakkad gap.`;
  }

  // Socials / YouTube / Instagram
  if (q.includes('youtube') || q.includes('instagram') || q.includes('social') || q.includes('video')) {
    return `🌐 **Digital Footprint & Channels**:\n\n` +
      `• **YouTube**: [@mddanish4work](https://youtube.com/@mddanish4work) — Academic insights & campus life\n` +
      `• **Instagram**: [@masumraja91](https://instagram.com/masumraja91) — Field captures & daily stories\n` +
      `• **Telegram**: [@JEE_NEET_NNHUB_OFFICIAL](https://t.me/JEE_NEET_NNHUB_OFFICIAL) — 5K+ community members`;
  }

  // Default fallback for general related question
  return `${getTimeBasedGreeting()} I'm here to guide you.\n\nMd Danish (Masum Raja) is a Civil Engineering undergraduate at **IIT Palakkad**, creator of **NN-HUB**, and an active fitness enthusiast.\n\nYou can explore his projects, check his social channels, or message him directly on WhatsApp (+91 8298127124)!`;
}

interface AdduChatbotProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export const AdduChatbot: React.FC<AdduChatbotProps> = ({ isOpen, setIsOpen }) => {
  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [inputQuery, setInputQuery] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [outsiderStrikeCount, setOutsiderStrikeCount] = useState<number>(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'addu',
      text: `${getTimeBasedGreeting()} I'm here to guide you.\n\nAsk me anything about Md Danish, his Civil Engineering journey at **IIT Palakkad**, **NN-HUB**, skills, or how to contact him.`,
      timestamp: 'Just now'
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto scroll to bottom of messages
  useEffect(() => {
    if (isOpen && !isMinimized) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isMinimized, isTyping]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 200);
    }
  }, [isOpen, isMinimized]);

  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputQuery('');
    setIsTyping(true);

    // Check if query is related or outsider
    const isRelated = isPortfolioRelated(query);

    setTimeout(() => {
      let botReplyText = '';
      let isWarning = false;
      let isSavage = false;
      let newStrike = outsiderStrikeCount;

      if (isRelated) {
        // Valid query - reset outsider strike count
        newStrike = 0;
        setOutsiderStrikeCount(0);
        botReplyText = generatePortfolioResponse(query);
      } else {
        // Outsider / Unrelated query!
        newStrike = outsiderStrikeCount + 1;
        setOutsiderStrikeCount(newStrike);

        if (newStrike >= 2) {
          // Continuous outsider query -> Savage exact trigger requested by user!
          botReplyText = "chala ja bsdk";
          isSavage = true;
        } else {
          // First outsider query -> Funny busy/ex warning requested by user!
          botReplyText = "I'm busy or i will ignore you like your ex if you ask ousider questions.. 💅\n\nAsk me something about Danish, IIT Palakkad, NN-HUB, or his projects!";
          isWarning = true;
        }
      }

      const botMsg: Message = {
        id: `addu-${Date.now()}`,
        sender: 'addu',
        text: botReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isOutsiderWarning: isWarning,
        isSavage: isSavage
      };

      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 500);
  };

  const handleQuickPrompt = (promptText: string) => {
    handleSendMessage(promptText);
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleResetChat = () => {
    setOutsiderStrikeCount(0);
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'addu',
        text: `${getTimeBasedGreeting()} I'm here to guide you.\n\n✨ Chat history cleared. What would you like to explore about Danish's work?`,
        timestamp: 'Just now'
      }
    ]);
  };

  if (!isOpen) return null;

  return (
    <div 
      className={`fixed z-50 transition-all duration-300 shadow-2xl backdrop-blur-2xl bg-zinc-950/95 border border-purple-500/40 rounded-3xl overflow-hidden flex flex-col ${
        isMinimized
          ? 'bottom-24 right-6 w-80 h-16'
          : 'bottom-24 right-4 sm:right-6 sm:w-[420px] h-[580px] max-h-[85vh]'
      }`}
      style={{ boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(168,85,247,0.2)' }}
    >
      {/* Header Bar */}
      <div className="px-4 py-3.5 bg-gradient-to-r from-purple-950/90 via-zinc-900/90 to-zinc-950/90 border-b border-purple-500/30 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 rounded-xl bg-purple-600/30 border border-purple-400/50 flex items-center justify-center text-purple-200 shadow-inner">
            <Bot className="w-5 h-5 text-purple-300" />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-zinc-950" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="text-sm font-bold text-white font-outfit">Addu AI</h3>
              <span className="text-[9px] font-mono font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.5 rounded-full">
                Online
              </span>
            </div>
            <p className="text-[10px] text-zinc-400 font-mono">
              Md Danish's Portfolio Intelligence
            </p>
          </div>
        </div>

        {/* Header Action Controls */}
        <div className="flex items-center space-x-1">
          <button
            onClick={handleResetChat}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors cursor-pointer"
            title="Reset conversation"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800/80 transition-colors cursor-pointer"
            title={isMinimized ? 'Expand' : 'Minimize'}
          >
            {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-950/40 transition-colors cursor-pointer"
            title="Close chat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Message Feed Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs sm:text-sm custom-scrollbar bg-gradient-to-b from-zinc-950/40 via-zinc-900/20 to-zinc-950/60">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl p-3.5 transition-all shadow-md relative group ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-br-xs'
                      : msg.isSavage
                      ? 'bg-rose-950/90 border border-rose-500/80 text-rose-200 font-mono font-bold tracking-wide rounded-bl-xs shadow-rose-900/40 text-base'
                      : msg.isOutsiderWarning
                      ? 'bg-amber-950/80 border border-amber-500/60 text-amber-200 rounded-bl-xs font-medium'
                      : 'bg-zinc-900/90 border border-zinc-800/90 text-zinc-100 rounded-bl-xs ring-1 ring-white/5'
                  }`}
                >
                  {/* Copy Helper for bot messages */}
                  {msg.sender === 'addu' && (
                    <button
                      onClick={() => handleCopyText(msg.id, msg.text)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-zinc-400 hover:text-white p-1 rounded bg-zinc-800/80 cursor-pointer"
                      title="Copy response"
                    >
                      {copiedId === msg.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  )}

                  {/* Content formatted */}
                  <div className="whitespace-pre-line leading-relaxed font-inter">
                    {msg.text}
                  </div>

                  {/* Timestamp & metadata */}
                  <div className="mt-1 flex items-center justify-end space-x-1.5 text-[9px] font-mono text-zinc-400 opacity-80">
                    {msg.isSavage && <Flame className="w-3 h-3 text-rose-400 animate-bounce" />}
                    {msg.isOutsiderWarning && <Zap className="w-3 h-3 text-amber-400" />}
                    <span>{msg.timestamp}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Typing Animation */}
            {isTyping && (
              <div className="flex items-center space-x-2 p-3 rounded-2xl bg-zinc-900/80 border border-zinc-800 text-purple-300 w-24">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Interactive Quick Prompts Carousel */}
          <div className="px-3 py-2 bg-zinc-900/60 border-t border-zinc-800/80 flex items-center gap-1.5 overflow-x-auto custom-scrollbar no-scrollbar">
            <button
              onClick={() => handleQuickPrompt("⚡ Summarize Danish's entire profile")}
              className="shrink-0 flex items-center space-x-1 text-[11px] font-mono font-medium px-2.5 py-1 rounded-full bg-purple-950/70 border border-purple-500/40 text-purple-300 hover:bg-purple-900 hover:text-white transition-all cursor-pointer"
            >
              <Sparkles className="w-3 h-3 text-purple-400" />
              <span>⚡ Summarize All</span>
            </button>
            <button
              onClick={() => handleQuickPrompt("🎓 What does Danish study at IIT Palakkad?")}
              className="shrink-0 text-[11px] font-mono px-2.5 py-1 rounded-full bg-zinc-900/80 border border-zinc-750 text-zinc-300 hover:text-white hover:border-zinc-500 transition-all cursor-pointer"
            >
              🎓 IIT Palakkad
            </button>
            <button
              onClick={() => handleQuickPrompt("🚀 Tell me about NN-HUB community")}
              className="shrink-0 text-[11px] font-mono px-2.5 py-1 rounded-full bg-blue-950/70 border border-blue-500/40 text-blue-300 hover:bg-blue-900 hover:text-white transition-all cursor-pointer"
            >
              🚀 NN-HUB
            </button>
            <button
              onClick={() => handleQuickPrompt("📞 How can I contact or hire Danish?")}
              className="shrink-0 text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 hover:bg-emerald-900 hover:text-white transition-all cursor-pointer"
            >
              💬 WhatsApp
            </button>
            <button
              onClick={() => handleQuickPrompt("Who is the president of France?")}
              className="shrink-0 text-[11px] font-mono px-2.5 py-1 rounded-full bg-rose-950/40 border border-rose-500/30 text-rose-300 hover:bg-rose-900/80 transition-all cursor-pointer"
              title="Test outsider response"
            >
              🧪 Test Outsider Question
            </button>
          </div>

          {/* Chat Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-3 bg-zinc-950 border-t border-zinc-800/90 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              placeholder="Ask Addu about Danish, IIT-PKD, NN-HUB..."
              className="flex-1 bg-zinc-900/90 border border-zinc-750/90 focus:border-purple-500 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none transition-all"
            />
            <button
              type="submit"
              disabled={!inputQuery.trim()}
              className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 disabled:hover:bg-purple-600 text-white font-medium shadow-lg shadow-purple-600/30 transition-all cursor-pointer"
              title="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </>
      )}
    </div>
  );
};
