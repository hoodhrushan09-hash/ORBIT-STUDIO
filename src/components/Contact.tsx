import { motion } from 'motion/react';
import { MessageSquare } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative z-10 overflow-hidden flex flex-col items-center justify-center text-center">
      
      {/* Glow Behind */}
      <div className="absolute bottom-[-20%] right-[10%] w-[500px] h-[500px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[-20%] left-[10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold mb-6 tracking-tight"
        >
          Ready to Upgrade <br />
          <span className="text-gradient">Your Community?</span>
        </motion.h2>
        <motion.p 
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6, delay: 0.1 }}
           className="text-gray-400 text-lg md:text-xl mb-10 leading-relaxed font-light"
        >
          Skip the forms and waitlists. Join our Discord server, open a ticket, and let's start building something epic right now.
        </motion.p>
        
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6, delay: 0.2 }}
           className="flex flex-col sm:flex-row justify-center gap-4"
        >
           <a href="https://discord.gg/WuVFdVCteT" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-10 py-5 bg-[#5865F2] hover:bg-[#4752C4] text-white text-lg font-bold rounded-2xl transition-all duration-300 glow-purple interactive z-20">
              <MessageSquare className="w-6 h-6" />
              Join Discord Server
           </a>
        </motion.div>
      </div>
    </section>
  );
}
