import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, MessageSquarePlus, Send, CheckCircle2 } from 'lucide-react';

const initialReviews = [
  {
    id: 1,
    name: "Marcus T.",
    role: "Web3 Community Manager",
    text: "The automation and bot integration they provided transformed how we manage our 50k+ member community. Moderation is now seamless, and the custom ticket system handles support flawlessly. Exceptional professionalism.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d"
  },
  {
    id: 2,
    name: "Elena V.",
    role: "Brand Director",
    text: "Handing over our community architecture to Setup Studio was the best decision. Their custom automation suites, elegant role hierarchies, and aesthetic server layouts established instantaneous trust with our audience.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=a04258a2462d826712d"
  },
  {
    id: 3,
    name: "David Chen",
    role: "Lead Game Developer",
    text: "We needed a secure hub for alpha testers with automated bug-reporting channels and rigid permissions. Setup Studio built us a robust, scalable space. Huge time saver for our engineering team.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
  }
];

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState(initialReviews);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Form State
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !text) return;

    const newReview = {
      id: Date.now(),
      name,
      role: role || "Verified Client",
      text,
      rating,
      avatar: `https://i.pravatar.cc/150?u=${Date.now()}`
    };

    // Add to the front of the list
    setReviewsList([newReview, ...reviewsList]);
    setIsSubmitted(true);
    
    // Reset form after a delay to show success state
    setTimeout(() => {
      setShowForm(false);
      setIsSubmitted(false);
      setName('');
      setRole('');
      setText('');
      setRating(5);
    }, 2000);
  };

  return (
    <section id="reviews" className="py-24 relative z-10 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Client <span className="text-gradient">Success</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Don't just take our word for it. Here's what community leaders say.
          </motion.p>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <AnimatePresence>
            {reviewsList.map((review, index) => (
              <motion.div
                layout
                key={review.id}
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index < 3 ? index * 0.1 : 0 }}
                className="bg-[#1e1f22] p-8 rounded-2xl border border-white/5 relative group hover:border-purple-500/30 transition-all duration-300 interactive flex flex-col h-full"
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-white/5 group-hover:text-purple-500/10 transition-colors" />
                
                <div className="flex items-center gap-1 mb-6 text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-gray-700'}`} 
                    />
                  ))}
                </div>

                <p className="text-gray-300 italic mb-8 relative z-10 leading-relaxed font-light flex-grow">
                  "{review.text}"
                </p>

                <div className="flex items-center gap-4 mt-auto">
                  <img 
                    src={review.avatar} 
                    alt={review.name} 
                    className="w-12 h-12 rounded-full ring-2 ring-purple-500/30"
                  />
                  <div>
                    <h4 className="text-white font-bold text-sm">{review.name}</h4>
                    <p className="text-xs text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 font-medium">
                      {review.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Add Review Section */}
        <div className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            {!showForm ? (
              <motion.div 
                key="btn"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex justify-center"
              >
                <button 
                  onClick={() => setShowForm(true)}
                  className="flex items-center gap-2 px-6 py-3 glass border border-white/10 hover:bg-white/5 hover:border-purple-500/50 text-white font-medium rounded-full transition-all duration-300 interactive group"
                >
                  <MessageSquarePlus className="w-4 h-4 text-purple-400 group-hover:rotate-12 transition-transform" />
                  Leave a Review
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="form"
                initial={{ opacity: 0, height: 0, scale: 0.95 }}
                animate={{ opacity: 1, height: 'auto', scale: 1 }}
                exit={{ opacity: 0, height: 0, scale: 0.95 }}
                className="bg-[#1e1f22] border border-white/10 rounded-2xl p-6 md:p-8 glass shadow-2xl relative overflow-hidden"
              >
                {isSubmitted ? (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center py-8 text-center"
                  >
                    <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-6 h-6 text-green-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Review Published!</h3>
                    <p className="text-gray-400 text-sm">Thank you for sharing your experience.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">Share Your Experience</h3>
                      <button 
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="text-xs text-gray-500 hover:text-white transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                    
                    {/* Star Rating */}
                    <div className="flex flex-col items-center py-2">
                      <p className="text-xs text-gray-400 mb-2 font-medium uppercase tracking-wider">Rate Our Service</p>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            onClick={() => setRating(star)}
                            className="focus:outline-none transition-transform hover:scale-110 interactive p-1"
                          >
                            <Star 
                              className={`w-8 h-8 transition-colors duration-200 ${
                                star <= (hoverRating || rating) 
                                  ? 'fill-yellow-400 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]' 
                                  : 'text-gray-700'
                              }`} 
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input 
                        type="text" 
                        required
                        placeholder="Your Name" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-[#0f1014] border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-all font-sans text-sm"
                      />
                      <input 
                        type="text" 
                        placeholder="Project Role (Optional)" 
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full bg-[#0f1014] border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 transition-all font-sans text-sm"
                      />
                    </div>
                    
                    <textarea 
                      required
                      rows={3}
                      placeholder="How was your experience working with Setup Studio?" 
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      className="w-full bg-[#0f1014] border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-all font-sans text-sm resize-none"
                    />

                    <button 
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold rounded-xl transition-all duration-300 shadow-lg interactive"
                    >
                      Post Review
                      <Send className="w-4 h-4 ml-1" />
                    </button>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
