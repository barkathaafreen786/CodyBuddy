import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot, GraduationCap } from "lucide-react";
import { Problem } from "@/data/problems";

export function AIAssistant({ problem }: { problem: Problem }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: "user" | "ai", text: string}[]>([]);
  const [input, setInput] = useState("");
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  // Initialize welcome message when a new problem loads
  useEffect(() => {
    setMessages([
      { role: "ai", text: `Hi! I'm Cody Buddy. Do you need a hint or a visual explanation for "${problem.title}"? ` }
    ]);
  }, [problem.id]);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    // Add user message
    const newMessages = [...messages, { role: "user", text: input }] as {role: "user" | "ai", text: string}[];
    setMessages(newMessages);
    setInput("");

    // Call backend API Tutor
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newMessages,
          problemContext: problem
        }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: data.role || "ai", text: data.text }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: "ai", text: "I'm having trouble connecting to my server right now." }]);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 w-14 h-14 bg-black text-white hover:bg-gray-800 transition-colors shadow-xl flex items-center justify-center font-serif font-bold text-xl border-2 border-white z-50 ${isOpen ? 'scale-0' : 'scale-100'}`}
        style={{ borderRadius: '4px' }}
      >
        CB
      </button>

      {/* Slide-out Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 20, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 w-96 max-h-[600px] h-[80vh] bg-white border border-gray-300 shadow-2xl flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="h-14 bg-black text-white flex items-center justify-between px-4 shrink-0">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-5 h-5" />
                <span className="font-bold tracking-wide text-sm">Cody Buddy Teacher</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-800 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-md p-3 text-sm ${
                    msg.role === "user" 
                      ? "bg-black text-white" 
                      : "bg-white border border-gray-200 text-black shadow-sm"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={endOfMessagesRef} />
            </div>

            {/* Input Form */}
            <div className="p-3 bg-white border-t border-gray-200">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="flex items-center gap-2"
              >
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask Cody Buddy for a hint..."
                  className="flex-1 bg-gray-100 border border-transparent focus:border-gray-300 focus:bg-white text-black text-sm rounded-sm px-4 py-2.5 outline-none transition-colors"
                />
                <button 
                  type="submit"
                  disabled={!input.trim()}
                  className="w-10 h-10 bg-black text-white flex items-center justify-center rounded-sm hover:bg-gray-800 disabled:opacity-50 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
