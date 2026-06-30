import { motion } from 'motion/react';
import { CheckCircle2, Zap, Palette, Lock, HeartHandshake } from 'lucide-react';

const reasons = [
  {
    title: "Clean & Modern Design",
    description: "Every channel, role, and category is meticulously spaced and styled for maximum aesthetic appeal.",
    icon: <Palette className="w-5 h-5" />,
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    title: "Fast Delivery",
    description: "We work efficiently to get your server up and running within days, not weeks.",
    icon: <Zap className="w-5 h-5" />,
    color: "text-cyan-400",
    bg: "bg-cyan-400/10"
  },
  {
    title: "Custom Aesthetic Layouts",
    description: "No cookie-cutter templates. Your server layout is custom-designed based on your specific vibe.",
    icon: <CheckCircle2 className="w-5 h-5" />,
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    title: "Secure Permissions",
    description: "We lock down your server structurally so raids, nukes, and permission exploits are impossible.",
    icon: <Lock className="w-5 h-5" />,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10"
  },
  {
    title: "Friendly Service",
    description: "We communicate clearly throughout the entire setup process. Your satisfaction is our priority.",
    icon: <HeartHandshake className="w-5 h-5" />,
    color: "text-pink-400",
    bg: "bg-pink-400/10"
  }
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 relative z-10 overflow-hidden">
      {/* Background flare */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/5 rounded-full blur-[80px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="flex-1 lg:pr-12">
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-bold mb-6"
            >
              Why Choose <br className="hidden md:block" />
              <span className="text-gradient">Setup Studio?</span>
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-400 text-lg mb-8 leading-relaxed"
            >
              Building a Discord server takes hours of tedious configuration. One wrong permission flip can ruin your community. We eliminate the stress by handing you a fully finished, battle-tested, and gorgeous server.
            </motion.p>

            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: 0.2 }}
               className="inline-block p-[1px] rounded-full bg-gradient-to-r from-purple-500 to-cyan-500"
            >
               <div className="px-6 py-2 bg-[#1e1f22] rounded-full">
                  <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">100+ Servers Built Successfully</span>
               </div>
            </motion.div>
          </div>

          <div className="flex-1 w-full space-y-4">
            {reasons.map((reason, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex items-start gap-4 p-5 rounded-2xl bg-[#1e1f22] border border-white/5 hover:border-purple-500/30 transition-colors duration-300 group interactive"
              >
                <div className={`p-3 rounded-xl ${reason.bg} ${reason.color} shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  {reason.icon}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white mb-1">{reason.title}</h4>
                  <p className="text-sm text-gray-400 leading-relaxed">{reason.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
