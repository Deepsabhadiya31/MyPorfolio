import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Send, 
  RotateCcw, 
  Bot, 
  Cpu, 
  Info,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { 
  CHATBOT_AUTOMATION_PROJECT 
} from '../../data/automations';
import { WorkflowNodeFlow } from './WorkflowNodeFlow';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  intentTag?: string;
}

interface TelegramChatbotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_PROMPTS = [
  'Hello',
  'What services do you offer?',
  'How does this work?',
  'Contact support',
  'Help',
];

export const TelegramChatbotModal: React.FC<TelegramChatbotModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(0);
  const [inputText, setInputText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [currentIntent, setCurrentIntent] = useState<string>('IDLE');

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'bot',
      text: '👋 Hello! I am the automated customer support assistant simulation powered by an n8n workflow pipeline.\n\nHow can I help you today? You can select a suggested query below or type any question!',
      timestamp: '11:40 AM',
      intentTag: 'GREETING_INIT',
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const idCounterRef = useRef(10);
  const getMsgId = (prefix: string) => `${prefix}-${++idCounterRef.current}`;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const clearChat = () => {
    setInputText('');
    setIsTyping(false);
    setActiveNodeIndex(0);
    setCurrentIntent('IDLE');
    setMessages([
      {
        id: getMsgId('init'),
        sender: 'bot',
        text: '👋 Chat cleared. I am ready for your next query! Select a prompt below or type your message.',
        timestamp: 'Just now',
        intentTag: 'RESET',
      },
    ]);
  };

  // Keyword-matching response evaluator simulating n8n switch logic
  const evaluateQuery = (rawQuery: string): { reply: string; intent: string } => {
    const q = rawQuery.toLowerCase().trim();

    if (q.includes('hello') || q.includes('hi') || q.includes('hey') || q.includes('greetings')) {
      return {
        reply:
          '👋 Greetings! Welcome to our automated support channel. I can assist you with service catalog details, workflow architectures, or connecting you with a human specialist. What would you like to know?',
        intent: 'INTENT // GREETING',
      };
    }

    if (q.includes('service') || q.includes('offer') || q.includes('product') || q.includes('feature')) {
      return {
        reply:
          '💼 We specialize in end-to-end workflow automation:\n\n1. Telegram & Discord Bot Automation\n2. Real-time Google Sheets & Database Persistence\n3. Webhook Ingestion & API Pipelines\n4. Cloud Deployments with n8n and Replit\n\nAsk "How does this work?" for a technical breakdown!',
        intent: 'INTENT // SERVICES_FAQ',
      };
    }

    if (q.includes('how does this work') || q.includes('how it works') || q.includes('workflow') || q.includes('n8n') || q.includes('architecture')) {
      return {
        reply:
          '⚙️ WORKFLOW ARCHITECTURE:\n\n1. Telegram Webhook: Incoming message triggers an n8n webhook.\n2. Processing Node: Strips whitespace, standardizes casing, and extracts tokens.\n3. Switch Node: Routes query matching defined intent patterns.\n4. Response Node: Formats markdown reply and dispatches via Telegram Bot API.\n\nAll executed without external heavy AI costs!',
        intent: 'INTENT // WORKFLOW_EXPLANATION',
      };
    }

    if (q.includes('contact') || q.includes('support') || q.includes('agent') || q.includes('human') || q.includes('ticket')) {
      return {
        reply:
          '📞 Escalation Pathway:\n\nIn a production n8n workflow, asking for support triggers an escalation branch that:\n• Opens a priority ticket\n• Dispatches a webhook to a Discord/Slack developer room\n• Sends an email summary to the support inbox\n\nYou can also contact the developer directly via the portfolio contact section!',
        intent: 'INTENT // SUPPORT_ESCALATION',
      };
    }

    if (q.includes('help') || q.includes('command') || q.includes('menu')) {
      return {
        reply:
          '💡 Available Navigation Topics:\n\n• "What services do you offer?" — Explore core capabilities\n• "How does this work?" — Inspect n8n workflow mechanics\n• "Contact support" — Test human escalation branching\n• Or type any custom question to test our fallback node!',
        intent: 'INTENT // HELP_MENU',
      };
    }

    // Fallback for unknown questions
    return {
      reply:
        `🤖 [Fallback Routing Node]: Thanks for asking "${rawQuery}".\n\nIn this automated workflow simulation, this query did not match a predefined tier-1 FAQ branch, so n8n triggers the graceful fallback handler. Try selecting "What services do you offer?" or "How does this work?" above!`,
      intent: 'INTENT // FALLBACK_DEFAULT',
    };
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: getMsgId('u'),
      sender: 'user',
      text,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Node 0: Telegram Message -> Node 1: n8n Trigger
    setActiveNodeIndex(0);

    setTimeout(() => {
      setActiveNodeIndex(1); // n8n Trigger
    }, 200);

    setTimeout(() => {
      setActiveNodeIndex(2); // Message Processing
      const { reply, intent } = evaluateQuery(text);
      setCurrentIntent(intent);

      setTimeout(() => {
        setActiveNodeIndex(3); // Response Logic

        setTimeout(() => {
          setActiveNodeIndex(4); // Telegram Reply
          setIsTyping(false);

          setMessages((prev) => [
            ...prev,
            {
              id: getMsgId('b'),
              sender: 'bot',
              text: reply,
              timestamp: 'Just now',
              intentTag: intent,
            },
          ]);
        }, 350);
      }, 350);
    }, 300);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-8 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-md"
          aria-hidden="true"
        />

        {/* Modal Window */}
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-chatbot-title"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-4xl bg-[#141419] border-2 border-[#FF4655] clip-chamfer shadow-[0_0_50px_rgba(255,70,85,0.25)] z-10 max-h-[92vh] flex flex-col overflow-hidden my-auto"
        >
          {/* Header Bar */}
          <div className="p-4 sm:p-5 bg-[#1B1B22] border-b border-[#303038] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#FF4655] clip-badge" />
              <span className="font-mono-tactical text-xs font-bold text-[#FF4655] tracking-widest uppercase">
                {CHATBOT_AUTOMATION_PROJECT.number} // CHATBOT SIMULATION
              </span>
              <span className="text-[#303038]">//</span>
              <span className="text-xs font-mono-tactical text-[#10B981] font-semibold hidden sm:inline">
                {CHATBOT_AUTOMATION_PROJECT.disclaimer}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 bg-[#141419] hover:bg-[#FF4655] text-[#A1A1AA] hover:text-white border border-[#303038] hover:border-[#FF4655] clip-badge transition-colors"
              aria-label="Close Chatbot Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-4 sm:p-6 space-y-5 overflow-y-auto flex-grow custom-scrollbar">
            
            {/* Title & Tagline */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 bg-[#FF4655]/15 border border-[#FF4655] text-[#FF4655] font-mono-tactical text-xs font-bold clip-badge">
                  {CHATBOT_AUTOMATION_PROJECT.badge}
                </span>
                <span className="px-2.5 py-0.5 bg-[#1B1B22] border border-[#303038] text-[#A1A1AA] font-mono-tactical text-xs clip-badge">
                  {CHATBOT_AUTOMATION_PROJECT.disclaimer}
                </span>
              </div>
              <h2
                id="modal-chatbot-title"
                className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wider text-[#F5F5F5]"
              >
                {CHATBOT_AUTOMATION_PROJECT.title}
              </h2>
              <p className="font-display font-bold text-sm sm:text-base text-[#FF4655] uppercase tracking-wide mt-1">
                {CHATBOT_AUTOMATION_PROJECT.tagline}
              </p>
            </div>

            {/* Disclaimer & Explanation Banner */}
            <div className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge flex items-start gap-2.5 text-xs text-[#A1A1AA]">
              <Info className="w-4 h-4 text-[#FF4655] shrink-0 mt-0.5" />
              <p className="font-light leading-relaxed">
                <strong className="text-[#F5F5F5] font-semibold">Simulation Note:</strong> This is an interactive frontend demonstration of an n8n chatbot workflow. It uses pattern matching and predefined decision branches to simulate serverless responses without calling live third-party APIs.
              </p>
            </div>

            {/* Live Animated Workflow Pipeline Visualizer */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono-tactical">
                <span className="text-[#F5F5F5] font-bold uppercase flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[#FF4655]" />
                  <span>n8n WORKFLOW PIPELINE // NODE HIGHLIGHT</span>
                </span>
                <span className="text-[#10B981] font-bold">
                  {currentIntent}
                </span>
              </div>
              <WorkflowNodeFlow
                nodes={CHATBOT_AUTOMATION_PROJECT.nodes}
                activeNodeIndex={activeNodeIndex}
                isComplete={!isTyping && activeNodeIndex === 4}
              />
            </div>

            {/* Telegram Chat Container */}
            <div className="bg-[#111116] border border-[#303038] clip-badge overflow-hidden flex flex-col h-[420px] shadow-lg">
              
              {/* Telegram Header */}
              <div className="p-3 bg-[#1B1B22] border-b border-[#303038] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-[#2AABEE]/20 border border-[#2AABEE]/60 flex items-center justify-center text-white">
                    <Bot className="w-5 h-5 text-[#2AABEE]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#F5F5F5] font-display uppercase tracking-wide flex items-center gap-1.5">
                      <span>Support Assistant Bot</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    </div>
                    <div className="text-[10px] font-mono-tactical text-[#2AABEE]">
                      @automated_support_bot · bot
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={clearChat}
                  className="px-2.5 py-1 bg-[#141419] hover:bg-[#303038] text-[#A1A1AA] hover:text-white border border-[#303038] font-mono-tactical text-[11px] clip-badge transition-colors flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>CLEAR CHAT</span>
                </button>
              </div>

              {/* Messages Body */}
              <div className="p-4 space-y-3 overflow-y-auto flex-grow custom-scrollbar bg-[#0D0D11]">
                {messages.map((msg) => {
                  const isBot = msg.sender === 'bot';
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isBot ? 'items-start' : 'items-end'}`}
                    >
                      <div
                        className={`max-w-[85%] p-3 rounded-lg text-xs leading-relaxed whitespace-pre-line ${
                          isBot
                            ? 'bg-[#1B1B22] border border-[#303038] text-[#E4E4E7]'
                            : 'bg-[#FF4655] text-white font-medium'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <div className="flex items-center gap-2 text-[9px] font-mono-tactical text-[#71717A] mt-0.5 px-1">
                        <span>{msg.timestamp}</span>
                        {msg.intentTag && (
                          <span className="text-[#FF4655]/80">[{msg.intentTag}]</span>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-center gap-1.5 p-2 bg-[#1B1B22] border border-[#303038] rounded-md w-fit">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4655] animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4655] animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF4655] animate-bounce [animation-delay:0.4s]" />
                    <span className="text-[10px] font-mono-tactical text-[#A1A1AA] ml-1">
                      Routing intent in n8n...
                    </span>
                  </div>
                )}

                <div ref={chatEndRef} />
              </div>

              {/* Suggested Prompts Bar */}
              <div className="px-3 py-2 bg-[#141419] border-t border-[#303038] flex items-center gap-1.5 overflow-x-auto custom-scrollbar">
                <span className="text-[10px] font-mono-tactical text-[#71717A] uppercase shrink-0 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#FF4655]" />
                  <span>SUGGESTED:</span>
                </span>
                {SUGGESTED_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSendMessage(prompt)}
                    className="px-2.5 py-1 bg-[#1B1B22] hover:bg-[#FF4655] text-[#A1A1AA] hover:text-white border border-[#303038] hover:border-[#FF4655] text-[11px] font-mono-tactical rounded-sm whitespace-nowrap transition-colors shrink-0 cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              {/* Chat Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputText);
                }}
                className="p-2.5 bg-[#1B1B22] border-t border-[#303038] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a message (e.g., 'Hello', 'What services do you offer?')..."
                  className="flex-grow bg-[#141419] border border-[#303038] focus:border-[#FF4655] text-xs text-[#F5F5F5] px-3 py-2 rounded-sm outline-none transition-colors"
                />
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="p-2 bg-[#FF4655] hover:bg-[#ff2b3d] text-white disabled:opacity-40 clip-btn transition-all"
                  aria-label="Send Message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

            {/* Architecture Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="p-4 bg-[#1B1B22] border border-[#303038] clip-badge space-y-2">
                <span className="text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider block">
                  WORKFLOW DECISION STEPS:
                </span>
                <ul className="space-y-1.5 text-xs text-[#A1A1AA] font-light">
                  {CHATBOT_AUTOMATION_PROJECT.workflowExplanation.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4655] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-[#1B1B22] border border-[#303038] clip-badge space-y-2">
                <span className="text-xs font-mono-tactical text-[#10B981] font-bold uppercase tracking-wider block">
                  TECHNOLOGIES & ADVANTAGES:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {CHATBOT_AUTOMATION_PROJECT.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-[#141419] border border-[#303038] text-[11px] font-mono-tactical text-[#F5F5F5] clip-badge"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-[#71717A] font-light leading-relaxed pt-2">
                  High-speed sub-second reply latencies, 100% predictable decision-tree execution, and seamless integration with Telegram's chat ecosystem.
                </p>
              </div>
            </div>

          </div>

          {/* Modal Footer Bar */}
          <div className="p-4 sm:p-5 bg-[#1B1B22] border-t border-[#303038] flex items-center justify-between shrink-0">
            <span className="text-xs font-mono-tactical text-[#71717A] hidden sm:inline">
              PRESS ESC OR CLICK OUTSIDE TO CLOSE
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={clearChat}
                className="px-4 py-2 bg-[#141419] hover:bg-[#22222A] text-[#A1A1AA] hover:text-[#F5F5F5] border border-[#303038] font-display font-bold text-xs uppercase clip-btn transition-colors"
              >
                CLEAR CHAT
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 bg-[#FF4655] hover:bg-[#ff2b3d] text-white font-display font-bold text-xs uppercase clip-btn transition-colors shadow-sm"
              >
                CLOSE LAB
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
