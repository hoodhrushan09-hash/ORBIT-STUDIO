import { motion } from 'motion/react';
import { Loader2 } from 'lucide-react';

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0f1014]"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="relative">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            className="absolute inset-0 rounded-full border-t-2 border-r-2 border-purple-500 opacity-50 blur-sm mix-blend-screen scale-110"
          />
          <Loader2 className="w-12 h-12 text-purple-500 animate-spin" />
        </div>
        
        <h1 className="text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-400">
          ORBIT STUDIO
        </h1>
        <motion.div 
          className="h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full mt-2"
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          transition={{ duration: 1.5, delay: 0.2, ease: "easeInOut" }}
        />
        <p className="text-sm text-gray-500 font-mono mt-2 uppercase tracking-widest">
          Initializing Workspace...
        </p>
      </motion.div>
    </motion.div>
  );
}
