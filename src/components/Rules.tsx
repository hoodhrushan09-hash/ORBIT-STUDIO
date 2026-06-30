import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, AlertCircle } from 'lucide-react';

const rules = [
  {
    title: "Free Service (For Now)",
    content: "We are currently building our portfolio, so standard discord setups are 100% free. Tipping is appreciated but never required for standard builds."
  },
  {
    title: "No Scam or Malicious Servers",
    content: "We will not build servers designed for crypto scams, malicious activities, phishing, or bypassing Discord Terms of Service. All requests are vetted."
  },
  {
    title: "No NSFW Servers",
    content: "We do not accept commissions for 18+/NSFW focused community servers at this time in order to maintain a broad portfolio."
  },
  {
    title: "Respect the Staff",
    content: "Our builders dedicate their free time to making your server great. Disrespect, extreme impatience, or rude behavior will result in a cancelled commission."
  },
  {
    title: "Timeline & Large Projects",
    content: "Most servers are completed within 1-3 days. However, massive communities requiring heavy bot configurations or 50+ channels may take longer."
  }
];

export default function Rules() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="rules" className="py-24 relative z-10 bg-[#15161A]">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="flex flex-col items-center text-center mb-12">
          <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mb-4 border border-purple-500/20">
            <AlertCircle className="w-6 h-6 text-purple-400" />
          </div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Terms & <span className="text-gradient">Conditions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 text-lg"
          >
            Please read our guidelines before submitting a request.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3"
        >
          {rules.map((rule, index) => {
            const isOpen = openIndex === index;

            return (
              <div 
                key={index} 
                className="bg-[#1e1f22] border border-white/5 rounded-xl overflow-hidden interactive"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none hover:bg-white/[0.02] transition-colors"
                >
                  <span className={`font-bold text-lg ${isOpen ? 'text-white' : 'text-gray-300'}`}>
                    {rule.title}
                  </span>
                  <ChevronDown 
                    className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-purple-400' : ''}`} 
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 text-gray-400 leading-relaxed font-light border-t border-white/5 pt-4">
                        {rule.content}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
