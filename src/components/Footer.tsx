import React, { useState } from 'react';
import { Hammer, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

function Modal({ isOpen, onClose, title, children }: { isOpen: boolean, onClose: () => void, title: string, children: React.ReactNode }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 text-left">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            onClick={onClose}
            className="absolute inset-0 bg-[#0f1014]/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl bg-[#1e1f22] border border-white/10 rounded-2xl shadow-2xl overflow-hidden max-h-[80vh] flex flex-col"
          >
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h3 className="text-xl font-bold text-white tracking-tight">{title}</h3>
              <button 
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto overflow-x-hidden space-y-6 text-sm text-gray-300 font-light leading-relaxed">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function Footer() {
  const [activeModal, setActiveModal] = useState<'privacy' | 'tos' | null>(null);

  return (
    <footer className="py-8 border-t border-white/5 bg-[#0f1014] relative z-10">
      <div className="max-w-7xl mx-auto px-6 text-center flex flex-col items-center justify-center gap-4">
        <div className="flex items-center gap-2 text-gray-500 hover:text-purple-400 transition-colors">
          <Hammer className="w-4 h-4" />
          <span className="font-medium tracking-wide">
            •⟪ Built by <span className="text-white">Setup Studio</span> ⟫•
          </span>
        </div>
        
        <div className="flex items-center gap-6 mt-2">
          <button 
            onClick={() => setActiveModal('privacy')} 
            className="text-xs text-gray-600 hover:text-cyan-400 font-medium transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <span className="text-gray-800 text-xs">•</span>
          <button 
            onClick={() => setActiveModal('tos')} 
            className="text-xs text-gray-600 hover:text-purple-400 font-medium transition-colors cursor-pointer"
          >
            Terms of Service
          </button>
        </div>

        <p className="text-xs text-gray-600 font-mono mt-4">
          © {new Date().getFullYear()} Setup Studio. All rights reserved.
        </p>
      </div>

      <Modal isOpen={activeModal === 'privacy'} onClose={() => setActiveModal(null)} title="Privacy Policy">
        <div>
          <h4 className="text-white font-medium mb-2 text-base">Introduction</h4>
          <p>Setup Studio respects your privacy. This Privacy Policy outlines how we collect, handle, and store your data when you interact with our website and services.</p>
        </div>
        <div>
          <h4 className="text-white font-medium mb-2 text-base">Data Collection & Usage</h4>
          <p>While using our site, particularly our interactive review forms and direct requests, we may ask you to provide certain personally identifiable information that can be used to contact or identify you, such as your name, Discord handle, or project role.</p>
          <ul className="list-disc pl-5 mt-2 space-y-1">
            <li>To display public testimonials and credit your feedback.</li>
            <li>To contact you regarding community setup requests on Discord.</li>
            <li>To improve our automation pipelines and service operations.</li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-medium mb-2 text-base">Data Security</h4>
          <p>We value your trust in providing us your Personal Information. We do not sell, rent, or share any gathered information with third-party data brokers. Your reviews and requests are securely processed and temporarily stored strictly for operational and communication use.</p>
        </div>
        <div>
          <h4 className="text-white font-medium mb-2 text-base">Discord Application Integrity</h4>
          <p>All bots, webhooks, and automations integrated by us into your Discord servers adhere strictly to Discord's Official Developer Terms of Service and Privacy frameworks. We never request or store sensitive end-user passwords.</p>
        </div>
      </Modal>

      <Modal isOpen={activeModal === 'tos'} onClose={() => setActiveModal(null)} title="Terms of Service">
        <div>
          <h4 className="text-white font-medium mb-2 text-base">1. Acceptance of Terms</h4>
          <p>By engaging with Setup Studio for Discord server creation, integration, or management, you agree to abide by these Terms of Service.</p>
        </div>
        <div>
          <h4 className="text-white font-medium mb-2 text-base">2. Scope of Service</h4>
          <p>Setup Studio builds, designs, and automates Discord communities. Upon approval and delivery, ownership of the resulting server is permanently transferred to the client. We bear no liability for daily community moderation or user misbehavior post-transfer unless separately contracted.</p>
        </div>
        <div>
          <h4 className="text-white font-medium mb-2 text-base">3. Discord Terms of Service Compliance</h4>
          <p>Clients are solely responsible for ensuring their communities comply with Discord's Official Terms of Service and Community Guidelines. We will not fulfill requests involving NSFW content outside permitted gated zones, illicit activities, or explicit ToS violations.</p>
        </div>
        <div>
          <h4 className="text-white font-medium mb-2 text-base">4. Revisions and Modifications</h4>
          <p>Our community builds include specific feedback and revision phases. Once ownership is handed over and the project is marked complete, any significant structural changes, bot migrations, or permission overhauls requested by the client may incur additional time or cost scopes.</p>
        </div>
      </Modal>
    </footer>
  );
}
