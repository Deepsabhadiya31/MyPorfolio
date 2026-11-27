import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Send, 
  RotateCcw, 
  FileSpreadsheet, 
  Bot, 
  Check, 
  Cpu, 
  Info,
  CheckCircle2,
  Play
} from 'lucide-react';
import { 
  RESTAURANT_AUTOMATION_PROJECT, 
  INITIAL_SHEET_ROWS, 
  type SheetRow 
} from '../../data/automations';
import { WorkflowNodeFlow } from './WorkflowNodeFlow';

interface Message {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  options?: string[];
}

interface RestaurantBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MENU_ITEMS = [
  { name: 'Margherita Pizza', price: '$14' },
  { name: 'Truffle Burger', price: '$18' },
  { name: 'Spicy Ramen', price: '$16' },
  { name: 'Caesar Salad', price: '$12' },
];

export const RestaurantBookingModal: React.FC<RestaurantBookingModalProps> = ({
  isOpen,
  onClose,
}) => {
  // Step state: 0 = welcome/name, 1 = item, 2 = quantity, 3 = type, 4 = contact, 5 = confirm, 6 = done
  const [step, setStep] = useState<number>(0);
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(0);
  const [inputText, setInputText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [sheetRows, setSheetRows] = useState<SheetRow[]>(INITIAL_SHEET_ROWS);

  // Form draft state
  const [orderDraft, setOrderDraft] = useState<{
    customerName: string;
    foodItem: string;
    quantity: number;
    orderType: 'Delivery' | 'Pickup';
    contact: string;
  }>({
    customerName: '',
    foodItem: '',
    quantity: 1,
    orderType: 'Delivery',
    contact: '',
  });

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'm1',
      sender: 'bot',
      text: '👋 Welcome to Bella Roma Kitchen! I am an automated ordering bot powered by n8n. What is your name?',
      timestamp: 'Just now',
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

  const resetDemo = () => {
    setStep(0);
    setActiveNodeIndex(0);
    setInputText('');
    setIsTyping(false);
    setSheetRows(INITIAL_SHEET_ROWS);
    setOrderDraft({
      customerName: '',
      foodItem: '',
      quantity: 1,
      orderType: 'Delivery',
      contact: '',
    });
    setMessages([
      {
        id: 'm1',
        sender: 'bot',
        text: '👋 Welcome to Bella Roma Kitchen! I am an automated ordering bot powered by n8n. What is your name?',
        timestamp: 'Just now',
      },
    ]);
  };

  const handleUserInput = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: getMsgId('u'),
      sender: 'user',
      text,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);
    setActiveNodeIndex(1); // Telegram Bot

    // Bot processing flow according to current step
    setTimeout(() => {
      setIsTyping(false);

      if (step === 0) {
        // Name captured
        setOrderDraft((d) => ({ ...d, customerName: text }));
        setStep(1);
        setActiveNodeIndex(2); // n8n workflow
        setMessages((prev) => [
          ...prev,
          {
            id: getMsgId('b'),
            sender: 'bot',
            text: `Pleasure to meet you, ${text}! What delicious dish would you like to order today?`,
            timestamp: 'Just now',
            options: MENU_ITEMS.map((i) => i.name),
          },
        ]);
      } else if (step === 1) {
        // Item captured
        setOrderDraft((d) => ({ ...d, foodItem: text }));
        setStep(2);
        setActiveNodeIndex(2);
        setMessages((prev) => [
          ...prev,
          {
            id: getMsgId('b'),
            sender: 'bot',
            text: `Great choice (${text})! How many portions would you like?`,
            timestamp: 'Just now',
            options: ['1', '2', '3', '4'],
          },
        ]);
      } else if (step === 2) {
        // Quantity captured
        const qty = parseInt(text, 10) || 1;
        setOrderDraft((d) => ({ ...d, quantity: qty }));
        setStep(3);
        setActiveNodeIndex(2);
        setMessages((prev) => [
          ...prev,
          {
            id: getMsgId('b'),
            sender: 'bot',
            text: `Got it: ${qty} order(s). Would you prefer Delivery or Pickup?`,
            timestamp: 'Just now',
            options: ['Delivery', 'Pickup'],
          },
        ]);
      } else if (step === 3) {
        // Type captured
        const type = text.toLowerCase().includes('pick') ? 'Pickup' : 'Delivery';
        setOrderDraft((d) => ({ ...d, orderType: type }));
        setStep(4);
        setActiveNodeIndex(3); // Validate Order
        setMessages((prev) => [
          ...prev,
          {
            id: getMsgId('b'),
            sender: 'bot',
            text: `Please enter your mobile contact number for delivery/order status alerts:`,
            timestamp: 'Just now',
          },
        ]);
      } else if (step === 4) {
        // Contact captured -> Show summary
        setOrderDraft((d) => ({ ...d, contact: text }));
        setStep(5);
        setActiveNodeIndex(3); // Validate Order
        setMessages((prev) => [
          ...prev,
          {
            id: getMsgId('b'),
            sender: 'bot',
            text: `📋 ORDER SUMMARY:\n• Customer: ${orderDraft.customerName}\n• Item: ${orderDraft.foodItem} (Qty: ${orderDraft.quantity})\n• Method: ${orderDraft.orderType}\n• Contact: ${text}\n\nShall I confirm and push this order to our kitchen spreadsheet?`,
            timestamp: 'Just now',
            options: ['Confirm Order ✅', 'Cancel Order ❌'],
          },
        ]);
      } else if (step === 5) {
        // Confirmation handling
        if (text.toLowerCase().includes('confirm') || text.toLowerCase().includes('yes')) {
          completeOrder();
        } else {
          setMessages((prev) => [
            ...prev,
            {
              id: getMsgId('b'),
              sender: 'bot',
              text: 'Order cancelled. Click "Reset Demo" below to restart anytime.',
              timestamp: 'Just now',
            },
          ]);
          setStep(6);
        }
      }
    }, 600);
  };

  const completeOrder = () => {
    // Progress nodes: 3 (Validate) -> 4 (Sheets) -> 5 (Confirm)
    setActiveNodeIndex(4); // Google Sheets
    const newOrderId = `#ORD-${1040 + sheetRows.length + 1}`;

    setTimeout(() => {
      const newRow: SheetRow = {
        orderId: newOrderId,
        customerName: orderDraft.customerName || 'Alex Chen',
        foodItem: orderDraft.foodItem || 'Truffle Burger',
        quantity: orderDraft.quantity || 2,
        orderType: orderDraft.orderType || 'Delivery',
        contact: orderDraft.contact || '+1-555-0199',
        status: 'Received',
        timestamp: 'Just now',
        isNew: true,
      };

      setSheetRows((prev) => [newRow, ...prev]);
      setActiveNodeIndex(5); // Confirmation message
      setStep(6);

      setMessages((prev) => [
        ...prev,
        {
          id: getMsgId('b'),
          sender: 'bot',
          text: `🎉 SUCCESS! Your order ${newOrderId} has been logged in Google Sheets via n8n! The kitchen has received your ticket and is preparing your meal.`,
          timestamp: 'Just now',
        },
      ]);
    }, 800);
  };

  // One-click quick demo runner
  const runAutoSimulation = () => {
    resetDemo();
    const demoName = 'Jordan Lee';
    const demoItem = 'Truffle Burger';
    const demoQty = 2;
    const demoType: 'Delivery' | 'Pickup' = 'Delivery';
    const demoContact = '+1-555-0188';

    setOrderDraft({
      customerName: demoName,
      foodItem: demoItem,
      quantity: demoQty,
      orderType: demoType,
      contact: demoContact,
    });

    setMessages([
      {
        id: 'm1',
        sender: 'bot',
        text: '👋 Welcome to Bella Roma Kitchen! I am an automated ordering bot powered by n8n. What is your name?',
        timestamp: 'Just now',
      },
      {
        id: 'u1',
        sender: 'user',
        text: demoName,
        timestamp: 'Just now',
      },
      {
        id: 'b2',
        sender: 'bot',
        text: `Pleasure to meet you, ${demoName}! What delicious dish would you like to order today?`,
        timestamp: 'Just now',
      },
      {
        id: 'u2',
        sender: 'user',
        text: `${demoItem} (${demoQty}) via ${demoType}`,
        timestamp: 'Just now',
      },
      {
        id: 'b3',
        sender: 'bot',
        text: `📋 ORDER SUMMARY:\n• Customer: ${demoName}\n• Item: ${demoItem} (Qty: ${demoQty})\n• Method: ${demoType}\n• Contact: ${demoContact}\n\nOrder validated by n8n logic node! Appending to Google Sheets...`,
        timestamp: 'Just now',
      },
    ]);

    setActiveNodeIndex(4);
    setTimeout(() => {
      const newOrderId = `#ORD-${1040 + sheetRows.length + 1}`;
      const newRow: SheetRow = {
        orderId: newOrderId,
        customerName: demoName,
        foodItem: demoItem,
        quantity: demoQty,
        orderType: demoType,
        contact: demoContact,
        status: 'Received',
        timestamp: 'Just now',
        isNew: true,
      };
      setSheetRows((prev) => [newRow, ...prev]);
      setActiveNodeIndex(5);
      setStep(6);
      setMessages((prev) => [
        ...prev,
        {
          id: `b4`,
          sender: 'bot',
          text: `🎉 SUCCESS! Order ${newOrderId} has been written into Google Sheets and kitchen alert dispatched!`,
          timestamp: 'Just now',
        },
      ]);
    }, 900);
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
          aria-labelledby="modal-automation-title"
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="relative w-full max-w-5xl bg-[#141419] border-2 border-[#FF4655] clip-chamfer shadow-[0_0_50px_rgba(255,70,85,0.25)] z-10 max-h-[92vh] flex flex-col overflow-hidden my-auto"
        >
          {/* Header Bar */}
          <div className="p-4 sm:p-5 bg-[#1B1B22] border-b border-[#303038] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 bg-[#FF4655] clip-badge" />
              <span className="font-mono-tactical text-xs font-bold text-[#FF4655] tracking-widest uppercase">
                {RESTAURANT_AUTOMATION_PROJECT.number} // WORKFLOW SIMULATOR
              </span>
              <span className="text-[#303038]">//</span>
              <span className="text-xs font-mono-tactical text-[#10B981] font-semibold hidden sm:inline">
                {RESTAURANT_AUTOMATION_PROJECT.disclaimer}
              </span>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 bg-[#141419] hover:bg-[#FF4655] text-[#A1A1AA] hover:text-white border border-[#303038] hover:border-[#FF4655] clip-badge transition-colors"
              aria-label="Close Automation Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Body */}
          <div className="p-4 sm:p-6 space-y-6 overflow-y-auto flex-grow custom-scrollbar">
            
            {/* Title & Tagline */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 bg-[#FF4655]/15 border border-[#FF4655] text-[#FF4655] font-mono-tactical text-xs font-bold clip-badge">
                  {RESTAURANT_AUTOMATION_PROJECT.badge}
                </span>
                <span className="px-2.5 py-0.5 bg-[#1B1B22] border border-[#303038] text-[#A1A1AA] font-mono-tactical text-xs clip-badge">
                  {RESTAURANT_AUTOMATION_PROJECT.disclaimer}
                </span>
              </div>
              <h2
                id="modal-automation-title"
                className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wider text-[#F5F5F5]"
              >
                {RESTAURANT_AUTOMATION_PROJECT.title}
              </h2>
              <p className="font-display font-bold text-sm sm:text-base text-[#FF4655] uppercase tracking-wide mt-1">
                {RESTAURANT_AUTOMATION_PROJECT.tagline}
              </p>
            </div>

            {/* Disclaimer & Explanation Banner */}
            <div className="p-3 bg-[#1B1B22] border border-[#303038] clip-badge flex items-start gap-2.5 text-xs text-[#A1A1AA]">
              <Info className="w-4 h-4 text-[#FF4655] shrink-0 mt-0.5" />
              <p className="font-light leading-relaxed">
                <strong className="text-[#F5F5F5] font-semibold">Simulated Architecture:</strong> This interactive demo simulates how an n8n webhook listener receives customer orders from a Telegram bot, processes and validates inputs, and appends rows to a Google Sheets database in real time without external API keys.
              </p>
            </div>

            {/* Live Animated Workflow Pipeline Visualizer */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-mono-tactical">
                <span className="text-[#F5F5F5] font-bold uppercase flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-[#FF4655]" />
                  <span>n8n WORKFLOW PIPELINE // REAL-TIME EXECUTION</span>
                </span>
                <span className="text-[#10B981] font-bold">
                  {step === 6 ? 'STATUS: WORKFLOW SUCCESS ✅' : `ACTIVE STEP: 0${activeNodeIndex + 1}`}
                </span>
              </div>
              <WorkflowNodeFlow
                nodes={RESTAURANT_AUTOMATION_PROJECT.nodes}
                activeNodeIndex={activeNodeIndex}
                isComplete={step === 6}
              />
            </div>

            {/* Interactive Workbench: 2 Columns (Telegram Chat + Google Sheets Live Table) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column: Telegram Customer Interface (7 Cols) */}
              <div className="lg:col-span-6 flex flex-col bg-[#111116] border border-[#303038] clip-badge overflow-hidden h-[460px] shadow-lg">
                {/* Telegram Header */}
                <div className="p-3 bg-[#1B1B22] border-b border-[#303038] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#2AABEE]/20 border border-[#2AABEE]/60 flex items-center justify-center text-white font-bold text-sm">
                      <Bot className="w-5 h-5 text-[#2AABEE]" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#F5F5F5] font-display uppercase tracking-wide flex items-center gap-1.5">
                        <span>Bella Roma Bot</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                      </div>
                      <div className="text-[10px] font-mono-tactical text-[#2AABEE]">
                        @bellaromabot · bot
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={runAutoSimulation}
                      className="px-2.5 py-1 bg-[#FF4655]/15 hover:bg-[#FF4655] text-[#FF4655] hover:text-white border border-[#FF4655]/50 font-mono-tactical text-[10px] font-bold clip-badge transition-colors flex items-center gap-1"
                      title="Run automated 1-click test"
                    >
                      <Play className="w-3 h-3" />
                      <span>QUICK TEST</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetDemo}
                      className="p-1 bg-[#141419] hover:bg-[#303038] text-[#A1A1AA] hover:text-white border border-[#303038] clip-badge transition-colors"
                      title="Reset chat demo"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  </div>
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

                          {/* Quick selection options */}
                          {msg.options && (
                            <div className="flex flex-wrap gap-1.5 mt-2.5 pt-2 border-t border-white/10">
                              {msg.options.map((opt) => (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() => handleUserInput(opt)}
                                  className="px-2.5 py-1 bg-[#141419] hover:bg-[#FF4655] text-[#F5F5F5] hover:text-white border border-[#303038] hover:border-[#FF4655] text-[11px] font-mono-tactical rounded-sm transition-all"
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                        <span className="text-[9px] font-mono-tactical text-[#71717A] mt-0.5 px-1">
                          {msg.timestamp}
                        </span>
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
                        n8n processing...
                      </span>
                    </div>
                  )}

                  <div ref={chatEndRef} />
                </div>

                {/* Input Footer */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleUserInput(inputText);
                  }}
                  className="p-2.5 bg-[#1B1B22] border-t border-[#303038] flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={
                      step === 6
                        ? 'Order complete! Click Reset to order again.'
                        : 'Type your message or select an option above...'
                    }
                    disabled={step === 6}
                    className="flex-grow bg-[#141419] border border-[#303038] focus:border-[#FF4655] text-xs text-[#F5F5F5] px-3 py-2 rounded-sm outline-none transition-colors disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!inputText.trim() || step === 6}
                    className="p-2 bg-[#FF4655] hover:bg-[#ff2b3d] text-white disabled:opacity-40 clip-btn transition-all"
                    aria-label="Send Message"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>

              {/* Right Column: Google Sheets Real-Time Preview (6 Cols) */}
              <div className="lg:col-span-6 flex flex-col bg-[#141419] border border-[#303038] clip-badge overflow-hidden h-[460px] shadow-lg">
                {/* Sheets Header */}
                <div className="p-3 bg-[#1B1B22] border-b border-[#303038] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono-tactical text-[#10B981]">
                    <FileSpreadsheet className="w-4 h-4 text-[#10B981]" />
                    <span className="font-bold text-[#F5F5F5]">GOOGLE SHEETS // RESTAURANT_ORDERS_2026</span>
                  </div>
                  <span className="text-[10px] font-mono-tactical text-[#A1A1AA] bg-[#141419] px-2 py-0.5 border border-[#303038] clip-badge">
                    {sheetRows.length} ROWS
                  </span>
                </div>

                {/* Formula Bar */}
                <div className="px-3 py-1.5 bg-[#0D0D11] border-b border-[#303038] text-[10px] font-mono-tactical text-[#71717A] flex items-center gap-2">
                  <span className="text-[#FF4655] font-bold">fx</span>
                  <span className="text-[#A1A1AA]">
                    =FILTER(Orders!A2:G, Orders!G2:G="Received")
                  </span>
                </div>

                {/* Spreadsheet Table Container */}
                <div className="overflow-x-auto overflow-y-auto flex-grow custom-scrollbar">
                  <table className="w-full text-left border-collapse text-[11px] font-mono-tactical">
                    <thead>
                      <tr className="bg-[#1B1B22] text-[#A1A1AA] border-b border-[#303038]">
                        <th className="p-2.5 font-bold border-r border-[#303038]/60">ORDER ID</th>
                        <th className="p-2.5 font-bold border-r border-[#303038]/60">CUSTOMER</th>
                        <th className="p-2.5 font-bold border-r border-[#303038]/60">ITEM</th>
                        <th className="p-2.5 font-bold border-r border-[#303038]/60 text-center">QTY</th>
                        <th className="p-2.5 font-bold border-r border-[#303038]/60">TYPE</th>
                        <th className="p-2.5 font-bold border-r border-[#303038]/60">CONTACT</th>
                        <th className="p-2.5 font-bold">STATUS</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#303038]/50">
                      {sheetRows.map((row) => (
                        <tr
                          key={row.orderId}
                          className={`transition-colors duration-500 ${
                            row.isNew
                              ? 'bg-[#10B981]/20 font-bold text-[#F5F5F5]'
                              : 'hover:bg-[#1B1B22]/60 text-[#D4D4D8]'
                          }`}
                        >
                          <td className="p-2.5 text-[#FF4655] border-r border-[#303038]/50">
                            {row.orderId}
                          </td>
                          <td className="p-2.5 text-[#F5F5F5] border-r border-[#303038]/50 font-medium">
                            {row.customerName}
                          </td>
                          <td className="p-2.5 border-r border-[#303038]/50">
                            {row.foodItem}
                          </td>
                          <td className="p-2.5 text-center border-r border-[#303038]/50">
                            {row.quantity}
                          </td>
                          <td className="p-2.5 border-r border-[#303038]/50">
                            <span className={`px-1.5 py-0.5 rounded-xs text-[10px] ${
                              row.orderType === 'Delivery' 
                                ? 'bg-[#2AABEE]/15 text-[#2AABEE]' 
                                : 'bg-[#F59E0B]/15 text-[#F59E0B]'
                            }`}>
                              {row.orderType}
                            </span>
                          </td>
                          <td className="p-2.5 text-[#A1A1AA] border-r border-[#303038]/50">
                            {row.contact}
                          </td>
                          <td className="p-2.5">
                            <span className="flex items-center gap-1 text-[#10B981]">
                              <Check className="w-3 h-3 text-[#10B981]" />
                              <span>{row.status}</span>
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Sheets Status Footer */}
                <div className="p-2 bg-[#1B1B22] border-t border-[#303038] flex items-center justify-between text-[10px] font-mono-tactical text-[#71717A]">
                  <span>TAB // Orders_Active</span>
                  <span className="text-[#10B981]">SYNC // AUTO-SAVED VIA n8n</span>
                </div>
              </div>

            </div>

            {/* Architecture & Workflow Detailed Explanation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-[#1B1B22] border border-[#303038] clip-badge space-y-2">
                <span className="text-xs font-mono-tactical text-[#FF4655] font-bold uppercase tracking-wider block">
                  HOW n8n ORCHESTRATES THIS:
                </span>
                <ul className="space-y-1.5 text-xs text-[#A1A1AA] font-light">
                  {RESTAURANT_AUTOMATION_PROJECT.workflowExplanation.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FF4655] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 bg-[#1B1B22] border border-[#303038] clip-badge space-y-2">
                <span className="text-xs font-mono-tactical text-[#10B981] font-bold uppercase tracking-wider block">
                  TECH STACK & INTEGRATIONS:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {RESTAURANT_AUTOMATION_PROJECT.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-[#141419] border border-[#303038] text-[11px] font-mono-tactical text-[#F5F5F5] clip-badge"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-[#71717A] font-light leading-relaxed pt-2">
                  Eliminates manual ordering overhead, guarantees structured database storage, and improves customer turnaround time to seconds.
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
                onClick={resetDemo}
                className="px-4 py-2 bg-[#141419] hover:bg-[#22222A] text-[#A1A1AA] hover:text-[#F5F5F5] border border-[#303038] font-display font-bold text-xs uppercase clip-btn transition-colors"
              >
                RESET SIMULATION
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
