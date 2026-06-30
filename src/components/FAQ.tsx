import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "Do I get full ownership of the server?",
    answer: "Yes. Once the build is complete and approved, we transfer the Discord 'Server Ownership' crown directly to your account. We retain no administrative privileges unless you explicitly hire us for ongoing management."
  },
  {
    question: "How does the setup and transfer process work?",
    answer: "We typically build the server from scratch on our own accounts to avoid disrupting your current community. Once finished and approved, we invite you, transfer ownership via Server Settings, and hand over the keys."
  },
  {
    question: "How long does a standard project take?",
    answer: "Standard templates and simple communities usually take 1-3 days. Highly customized servers requiring complex bot configurations, economy systems, or ticket pipelines may take 3-7 days depending on our queue."
  },
  {
    question: "Can you revamp my existing server instead?",
    answer: "Absolutely. We can restructure an existing server. You'll need to temporarily grant us an Administrator role while we reorganize channels, update permissions, and integrate new bots."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative z-10 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12 flex flex-col items-center">
          <div className="w-12 h-12 bg-cyan-500/10 rounded-full flex items-center justify-center mb-4 border border-cyan-500/20">
            <HelpCircle className="w-6 h-6 text-cyan-400" />
          </div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-4 tracking-tight"
          >
            Frequently Asked <span className="text-gradient">Questions</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Everything you need to know about our process, timelines, and ownership.
          </motion.p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;

            return (
              <div 
                key={index} 
                className="bg-[#1e1f22]/60 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden interactive hover:border-cyan-500/20 transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-6 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className={`font-bold text-lg pr-8 ${isOpen ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400' : 'text-gray-200'}`}>
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-white/5 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-cyan-500/20' : ''}`}>
                    <ChevronDown className={`w-5 h-5 ${isOpen ? 'text-cyan-400' : 'text-gray-400'}`} />
                  </div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-gray-400 leading-relaxed font-light mt-2 border-t border-white/5 pt-4">
                        {faq.answer}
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
