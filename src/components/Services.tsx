import { motion } from 'motion/react';
import { LayoutDashboard, Users, ShieldCheck, Mail, Bot, Settings, Rocket, Layers } from 'lucide-react';

const services = [
  {
    icon: <LayoutDashboard className="w-6 h-6" />,
    title: "Full Server Design",
    description: "Start-to-finish layout conceptualization and aesthetic design tailored to your niche.",
    color: "from-purple-500 to-indigo-500",
    glow: "group-hover:shadow-[0_0_20px_rgba(139,92,246,0.3)]"
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Channel Organization",
    description: "Cleanly structured categories and channels with aesthetic spacing, fonts, and emojis.",
    color: "from-blue-400 to-cyan-500",
    glow: "group-hover:shadow-[0_0_20px_rgba(56,189,248,0.3)]"
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Roles & Permissions",
    description: "Hierarchical role setup combining aesthetic colors with iron-clad permission security.",
    color: "from-green-400 to-emerald-600",
    glow: "group-hover:shadow-[0_0_20px_rgba(74,222,128,0.3)]"
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Moderation Setup",
    description: "Automated filters, anti-spam, and moderation logging to keep your community safe.",
    color: "from-red-400 to-orange-500",
    glow: "group-hover:shadow-[0_0_20px_rgba(248,113,113,0.3)]"
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Ticket Systems",
    description: "Private support ticket pipelines for staff to communicate seamlessly with members.",
    color: "from-yellow-400 to-amber-600",
    glow: "group-hover:shadow-[0_0_20px_rgba(250,204,21,0.3)]"
  },
  {
    icon: <Bot className="w-6 h-6" />,
    title: "Bot Integration",
    description: "Configuration of essential bots (Dyno, MEE6, Carl, Arcane) perfectly tailored.",
    color: "from-cyan-400 to-blue-600",
    glow: "group-hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: "Welcome Systems",
    description: "Custom aesthetic welcome messages, rule agreements, and auto-role gates.",
    color: "from-pink-400 to-rose-600",
    glow: "group-hover:shadow-[0_0_20px_rgba(244,114,182,0.3)]"
  },
  {
    icon: <Settings className="w-6 h-6" />,
    title: "Custom Solutions",
    description: "Levelling systems, economy, custom embeds, webhooks, and private staff zones.",
    color: "from-gray-300 to-gray-500",
    glow: "group-hover:shadow-[0_0_20px_rgba(156,163,175,0.3)]"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            What We <span className="text-gradient">Deliver</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Everything you need to launch a successful community, configured to perfection.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group bg-[#1e1f22] border border-white/5 rounded-2xl p-6 hover:bg-[#2b2d31] transition-all duration-300 interactive ${service.glow}`}
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} p-px mb-6 shadow-lg transform group-hover:-translate-y-2 transition-transform duration-300`}>
                <div className="w-full h-full bg-[#1e1f22] rounded-xl flex items-center justify-center">
                  <div className="bg-clip-text text-transparent bg-gradient-to-br from-white to-white/70">
                    {/* Render icon by cloning and setting classes */}
                    <div className="text-white drop-shadow-md">{service.icon}</div>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
