'use client';

import { useState } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-secondary hover:bg-secondary-light text-primary p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 group"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
        <span className="absolute right-full mr-4 bg-primary text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap hidden md:block">
          Need legal help?
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-80 md:w-96 bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100"
          >
            {/* Header */}
            <div className="bg-primary p-4 flex items-center space-x-3">
              <div className="bg-secondary p-2 rounded-full">
                <Bot className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm">AI Legal Assistant</h3>
                <p className="text-gray-400 text-xs">Always here to help</p>
              </div>
            </div>

            {/* Content */}
            <div className="h-80 p-6 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-2">
                <Bot className="h-8 w-8 text-secondary" />
              </div>
              <h4 className="text-primary font-bold text-lg">Coming Soon!</h4>
              <p className="text-gray-600 text-sm">
                Our AI Legal Assistant feature will be available soon to help you with preliminary legal advice and lawyer matching.
              </p>
              <div className="bg-secondary/10 p-3 rounded-lg border border-secondary/20">
                <p className="text-primary text-xs font-medium">
                  Stay tuned for updates!
                </p>
              </div>
            </div>

            {/* Input Placeholder */}
            <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center space-x-2">
              <div className="flex-1 bg-white border border-gray-200 rounded-full px-4 py-2 text-sm text-gray-400">
                Type your legal query...
              </div>
              <button className="bg-gray-200 text-gray-400 p-2 rounded-full cursor-not-allowed">
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Chatbot;
