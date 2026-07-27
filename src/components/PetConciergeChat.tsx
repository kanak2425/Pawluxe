import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, PawPrint, Bot, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/audio';

export const PetConciergeChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: 'bot' | 'user'; text: string }[]>([
    {
      sender: 'bot',
      text: 'Woof & Hello! 🐾 I am your PawLuxe Pet Concierge. How can I help you choose the best grooming service or spa package today?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;
    const userText = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInput('');
    setIsTyping(true);
    soundEngine.playBubblePop();

    setTimeout(() => {
      let botResponse = "That's a wonderful question! For optimal coat health and fluffiness, we recommend our Full Grooming or Luxury Bath sessions every 4-6 weeks.";

      const query = userText.toLowerCase();
      if (query.includes('price') || query.includes('cost') || query.includes('how much')) {
        botResponse = "Our individual services start at $20 for Ear Cleaning, $25 for Nail Trims, $55 for Luxury Baths, and $85 for Full Grooming! We also offer VIP Memberships with 20% savings!";
      } else if (query.includes('cat') || query.includes('feline')) {
        botResponse = "We have a specialized, quiet Feline Suite with soundproofing and cat pheromone diffusers led by our certified Feline Master Groomer Marcus!";
      } else if (query.includes('shed') || query.includes('hair') || query.includes('fur')) {
        botResponse = "Our De-Shedding Ultra Treatment uses a fur-loosening hydrobath and FURminator undercoat blowouts to reduce shedding up to 90%!";
      } else if (query.includes('puppy') || query.includes('pup')) {
        botResponse = "Our Puppy Grooming Intro ($45) is specially tailored for pups under 6 months to build positive, happy memories with gentle baths and treats!";
      } else if (query.includes('location') || query.includes('hours') || query.includes('where')) {
        botResponse = "We are located at 142 Luxe Boulevard, Suite 100! Open Mon-Sat 8:00 AM - 7:00 PM and Sun 9:00 AM - 5:00 PM.";
      }

      setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
      setIsTyping(false);
      soundEngine.playChime();
    }, 1000);
  };

  return (
    <>
      {/* Floating Widget Launcher Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="group relative p-4 rounded-full bg-gradient-to-tr from-[#5AB8FF] via-[#63D8B4] to-[#FF9E80] text-white shadow-2xl shadow-sky-500/40 hover:scale-105 transition-transform cursor-pointer flex items-center justify-center"
        >
          <div className="relative">
            <Bot size={28} />
            <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-white animate-pulse" />
          </div>
        </button>
      </div>

      {/* Concierge Dialog Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-[28px] bg-white border border-gray-100 shadow-2xl overflow-hidden flex flex-col"
            style={{ maxHeight: '500px' }}
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <PawPrint size={18} className="text-white fill-white/20" />
                </div>
                <div>
                  <h3 className="font-bold text-sm">PawLuxe Pet Concierge</h3>
                  <p className="text-[10px] text-sky-100 font-medium">Online &bull; Instant Spa Advice</p>
                </div>
              </div>

              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-white/20 rounded-full cursor-pointer">
                <X size={18} />
              </button>
            </div>

            {/* Chat History */}
            <div className="p-4 flex-1 overflow-y-auto space-y-3 bg-[#FAFAF8] text-xs">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[#5AB8FF] text-white rounded-br-none font-medium'
                        : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="p-3 rounded-2xl bg-white border border-gray-200 text-gray-400 font-medium italic animate-pulse">
                    PawLuxe Concierge is typing... 🐾
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-white border-t border-gray-100 flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask about grooming, cat care, prices..."
                className="flex-1 px-4 py-2.5 rounded-full border border-gray-200 text-xs focus:outline-none focus:border-[#5AB8FF]"
              />
              <button
                onClick={handleSend}
                className="p-2.5 rounded-full bg-gradient-to-r from-[#5AB8FF] to-[#63D8B4] text-white cursor-pointer hover:shadow-md"
              >
                <Send size={14} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
