import { motion } from 'motion/react';
import { ArrowRight, MessageSquare, Layout, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden z-10">
      
      {/* Background Decor */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-purple-600/10 blur-[100px]" />
        <div className="absolute top-[20%] -right-[10%] w-[30%] h-[50%] rounded-full bg-cyan-600/5 blur-[100px]" />
        
        {/* Particles / Grid */}
        <div className="absolute inset-0 bg-[url('https://transparenttextures.com/patterns/cubes.png')] opacity-[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col lg:flex-row items-center gap-16">
        
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-purple-500/30 text-purple-300 text-xs font-bold uppercase tracking-widest mb-8"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Premium Server Architecture</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6"
          >
            Professional <br />
            <span className="text-gradient">Discord Server</span> <br />
            Setup
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
          >
            We build clean, aesthetic, and powerful Discord servers for communities, creators, and teams. Fully customized. Free for a limited time.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <a 
              href="https://discord.gg/WuVFdVCteT" 
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full sm:w-auto px-8 py-4 bg-[#5865F2] hover:bg-[#4752C4] text-white font-bold rounded-xl transition-all duration-300 glow-purple flex items-center justify-center gap-2 overflow-hidden interactive"
            >
              <div className="absolute inset-0 w-1/2 h-full -skew-x-12 transform -translate-x-full bg-white/10 group-hover:translate-x-[250%] transition-transform duration-700 ease-out" />
              <MessageSquare className="w-5 h-5" />
              <span>Join Discord</span>
            </a>
            
            <a 
              href="#portfolio" 
              className="group w-full sm:w-auto px-8 py-4 glass border border-white/10 hover:border-white/30 hover:bg-white/5 text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 interactive"
            >
              <Layout className="w-5 h-5 text-gray-400 group-hover:text-cyan-400 transition-colors" />
              <span>View Portfolio</span>
              <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Floating Preview visual */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotateY: 20 }}
          animate={{ opacity: 1, x: 0, rotateY: 0 }}
          transition={{ duration: 1, delay: 0.5, type: 'spring' }}
          className="flex-1 hidden md:block perspective-1000"
        >
          <div className="relative w-full max-w-lg mx-auto transform-gpu rotate-y-[-10deg] rotate-x-[5deg] hover:rotate-y-0 hover:rotate-x-0 transition-all duration-700">
            {/* Fake Discord Window */}
            <div className="bg-[#1e1f22] rounded-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden glow-purple relative z-10 w-full h-80 flex flex-col">
              <div className="h-6 bg-[#2b2d31] flex items-center px-4 gap-1.5 border-b border-white/5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
              </div>
              <div className="flex flex-1 overflow-hidden">
                <div className="w-16 bg-[#1e1f22] border-r border-[#2b2d31] flex flex-col items-center py-3 gap-2">
                  <div className="w-10 h-10 rounded-[16px] bg-[#5865F2] flex items-center justify-center text-white font-bold shadow-md">S</div>
                  <div className="w-8 h-[2px] bg-[#2b2d31] rounded-full my-1" />
                  <div className="w-10 h-10 rounded-full bg-[#2b2d31] hover:rounded-[16px] transition-all duration-200 cursor-pointer" />
                  <div className="w-10 h-10 rounded-full bg-[#2b2d31] hover:rounded-[16px] transition-all duration-200 cursor-pointer" />
                </div>
                <div className="w-48 bg-[#2b2d31] p-4 hidden lg:block">
                  <div className="h-4 bg-white/10 rounded w-24 mb-6" />
                  <div className="space-y-3">
                    <div className="h-3 bg-white/5 rounded w-full" />
                    <div className="h-3 bg-white/5 rounded w-5/6" />
                    <div className="h-3 bg-purple-500/20 rounded w-4/6 border border-purple-500/30" />
                  </div>
                </div>
                <div className="flex-1 bg-[#313338] p-6 relative flex flex-col justify-end">
                   <div className="space-y-4 mb-4">
                     <div className="flex gap-3">
                       <div className="w-10 h-10 rounded-full bg-purple-500 shrink-0" />
                       <div className="space-y-2 flex-1">
                         <div className="flex items-center gap-2">
                           <div className="h-4 bg-purple-400 rounded w-20" />
                           <div className="h-3 justify-center text-xs bg-cyan-400/20 text-cyan-400 px-1 rounded inline-flex">ADMIN</div>
                         </div>
                         <div className="h-3 bg-white/20 rounded w-3/4" />
                         <div className="h-3 bg-white/20 rounded w-1/2" />
                       </div>
                     </div>
                   </div>
                   <div className="h-10 bg-[#383a40] rounded-lg mt-auto flex items-center px-4">
                      <div className="h-4 bg-white/10 rounded w-32" />
                   </div>
                </div>
              </div>
            </div>
            {/* Design accents */}
            <motion.div 
               animate={{ y: [0, -10, 0] }} 
               transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
               className="absolute -right-8 -top-8 w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-2xl opacity-60 blur-xl pointer-events-none" 
            />
            <motion.div 
               animate={{ y: [0, 15, 0] }} 
               transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
               className="absolute -left-10 -bottom-10 w-32 h-32 bg-gradient-to-tr from-purple-600 to-pink-500 rounded-full opacity-40 blur-xl pointer-events-none" 
            />
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
