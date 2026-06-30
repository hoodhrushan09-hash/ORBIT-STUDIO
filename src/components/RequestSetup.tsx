import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Rocket, Send, CheckCircle2, AlertCircle } from 'lucide-react';

const SERVER_TYPES = [
  "Gaming",
  "Community",
  "Creator / YouTube",
  "Business",
  "School / Study",
  "Other"
];

const THEMES = [
  "Dark Purple Neon",
  "Minimal Black",
  "Gaming RGB",
  "Clean Professional",
  "Custom"
];

const FEATURES_LIST = [
  "Roles & Permissions",
  "Moderation Bots",
  "Ticket System",
  "Verification",
  "Welcome System",
  "Auto Roles",
  "Logging",
  "Giveaways",
  "Custom Channels"
];

export default function RequestSetup() {
  const [formData, setFormData] = useState({
    name: '',
    discord: '',
    serverType: SERVER_TYPES[0],
    theme: THEMES[0],
    notes: ''
  });
  
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFeatureToggle = (feature: string) => {
    setSelectedFeatures(prev => 
      prev.includes(feature) ? prev.filter(f => f !== feature) : [...prev, feature]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name.trim() || !formData.discord.trim() || !formData.serverType) {
      setErrorMsg('Please fill out all required fields.');
      setStatus('error');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    const payload = {
      embeds: [
        {
          title: "🆕 New Setup Request",
          color: 10181046, // Purple
          fields: [
            { name: "👤 Name", value: formData.name, inline: true },
            { name: "💬 Discord Username", value: formData.discord, inline: true },
            { name: "🏗 Server Type", value: formData.serverType, inline: false },
            { name: "🎨 Theme", value: formData.theme, inline: false },
            { name: "⚙ Features required", value: selectedFeatures.length > 0 ? selectedFeatures.join(", ") : "None specified", inline: false },
            { name: "📝 Notes", value: formData.notes.trim() ? formData.notes : "No notes provided.", inline: false }
          ],
          footer: {
            text: "Submitted from Setup Studio Website"
          },
          timestamp: new Date().toISOString()
        }
      ]
    };

    try {
      // Send the request to your backend API instead of Discord directly
      const response = await fetch('/api/request-setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      setStatus('success');
      setFormData({ name: '', discord: '', serverType: SERVER_TYPES[0], theme: THEMES[0], notes: '' });
      setSelectedFeatures([]);
    } catch (error) {
      console.error(error);
      setErrorMsg('Failed to submit request. Please try again.');
      setStatus('error');
    }
  };

  return (
    <section id="request-setup" className="py-24 relative z-10 overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 right-[20%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10"
          >
            <Rocket className="w-8 h-8 text-purple-400" />
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tight"
          >
            Request <span className="text-gradient">Setup</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Tell us what kind of Discord server you want, and we’ll review your request.
          </motion.p>
        </div>

        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6, delay: 0.2 }}
           className="bg-[#1e1f22]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/5 relative z-10 shadow-2xl glass"
        >
          {status === 'success' ? (
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="py-12 flex flex-col items-center text-center space-y-4"
             >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                   <CheckCircle2 className="w-10 h-10 text-green-400" />
                </div>
                <h3 className="text-3xl font-bold text-white">Request submitted successfully!</h3>
                <p className="text-gray-400 max-w-md">We’ll contact you soon on Discord to discuss your setup request.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-6 px-8 py-3 glass border border-white/10 hover:bg-white/5 hover:border-white/30 text-white font-medium rounded-xl transition-all duration-300"
                >
                  Submit Another
                </button>
             </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {status === 'error' && (
                 <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-4 flex items-center gap-3 text-red-200">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <p className="text-sm font-medium">{errorMsg}</p>
                 </div>
              )}

              {/* Personal Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 ml-1">Full Name <span className="text-purple-400">*</span></label>
                  <input 
                    type="text" 
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="John Doe" 
                    className="w-full bg-[#0f1014] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans text-sm interactive"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-300 ml-1">Discord Username <span className="text-purple-400">*</span></label>
                  <input 
                    type="text" 
                    name="discord"
                    value={formData.discord}
                    onChange={handleInputChange}
                    required
                    placeholder="username#0000" 
                    className="w-full bg-[#0f1014] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all font-sans text-sm interactive"
                  />
                </div>
              </div>

              {/* Preferences */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300 ml-1">Server Type <span className="text-purple-400">*</span></label>
                    <select 
                      name="serverType"
                      value={formData.serverType}
                      onChange={handleInputChange}
                      className="w-full bg-[#0f1014] border border-white/10 rounded-xl px-4 py-3 text-gray-300 focus:outline-none focus:border-purple-500 transition-all font-sans interactive appearance-none cursor-pointer"
                    >
                      {SERVER_TYPES.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300 ml-1">Theme Preference</label>
                    <select 
                      name="theme"
                      value={formData.theme}
                      onChange={handleInputChange}
                      className="w-full bg-[#0f1014] border border-white/10 rounded-xl px-4 py-3 text-gray-300 focus:outline-none focus:border-cyan-500 transition-all font-sans interactive appearance-none cursor-pointer"
                    >
                      {THEMES.map(theme => (
                        <option key={theme} value={theme}>{theme}</option>
                      ))}
                    </select>
                 </div>
              </div>

              {/* Features Toggle Grid */}
              <div className="space-y-3">
                 <label className="text-sm font-medium text-gray-300 ml-1">Required Features</label>
                 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {FEATURES_LIST.map(feature => (
                       <div 
                         key={feature}
                         onClick={() => handleFeatureToggle(feature)}
                         className={`px-4 py-3 rounded-xl border cursor-pointer transition-all duration-300 flex items-center gap-3 interactive select-none ${
                           selectedFeatures.includes(feature) 
                             ? 'bg-purple-500/10 border-purple-500/50 text-white' 
                             : 'bg-[#0f1014] border-white/5 text-gray-400 hover:border-white/20 hover:text-gray-200'
                         }`}
                       >
                         <div className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                            selectedFeatures.includes(feature) 
                              ? 'bg-purple-500 border-purple-500' 
                              : 'border-gray-600'
                         }`}>
                           {selectedFeatures.includes(feature) && <GoCheckIcon />}
                         </div>
                         <span className="text-sm font-medium">{feature}</span>
                       </div>
                    ))}
                 </div>
              </div>

              {/* Text Area */}
              <div className="space-y-2">
                 <label className="text-sm font-medium text-gray-300 ml-1">Extra Notes</label>
                 <textarea 
                   name="notes"
                   rows={4}
                   value={formData.notes}
                   onChange={handleInputChange}
                   placeholder="Tell us anything else about your server..." 
                   className="w-full bg-[#0f1014] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all font-sans text-sm resize-none interactive"
                 />
              </div>

              <button 
                type="submit"
                disabled={status === 'loading'}
                className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#8b5cf6] to-[#6366f1] hover:from-[#7c3aed] hover:to-[#4f46e5] text-white text-lg font-bold rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)] interactive flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed mx-auto"
              >
                {status === 'loading' ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    🚀 Submit Request
                    <Send className="w-5 h-5 ml-1 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function GoCheckIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 3L4.5 8.5L2 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
