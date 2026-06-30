import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';

const portfolioItems = [
  {
    id: 1,
    name: "Nebula Gaming Hub",
    type: "Gaming Community",
    description: "A dark cosmic-themed gaming server with LFG channels, dynamic voice, and leveling.",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: 2,
    name: "Pixel Creators",
    type: "Artist Collective",
    description: "An aesthetic showcase server for digital artists with portfolio forums and strict anti-theft rules.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: 3,
    name: "Tech Founders DAO",
    type: "Web3 / Tech Team",
    description: "Professional minimalist layout with private investor zones and automated news feeds.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800&h=500"
  },
  {
    id: 4,
    name: "LoFi Study Lounge",
    type: "Social Hangout",
    description: "Cozy, warm aesthetic featuring 24/7 music bots, pomodoro timers, and diary channels.",
    image: "https://images.unsplash.com/photo-1516280440502-8692284ce404?auto=format&fit=crop&q=80&w=800&h=500"
  }
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-24 relative z-10 bg-[#15161A]">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-3xl md:text-5xl font-bold mb-4"
            >
              Recent <span className="text-gradient">Projects</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-gray-400 max-w-lg text-lg"
            >
              A glimpse into the aesthetic worlds we've built for our clients.
            </motion.p>
          </div>
          
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            href="#contact"
            className="inline-flex items-center gap-2 text-purple-400 font-medium hover:text-cyan-400 transition-colors interactive"
          >
            Start Your Project <ExternalLink className="w-4 h-4" />
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolioItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden glass border border-white/5 cursor-pointer interactive"
            >
              {/* Image Container with Zoom */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-black/40 z-10 group-hover:bg-black/10 transition-colors duration-500" />
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
                
                {/* Server Type Badge */}
                <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-bold tracking-wider text-white">
                  {item.type}
                </div>
              </div>

              {/* Content Panel */}
              <div className="p-6 bg-gradient-to-t from-[#1e1f22] to-[#1e1f22]/90 relative z-20 border-t border-white/5 transform group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                  {item.name}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
