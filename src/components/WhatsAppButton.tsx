"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const WhatsAppButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Only show notification on Home page and if NOT on mobile
    if (pathname === "/" && window.innerWidth >= 768) {
      const timer = setTimeout(() => {
        setShowNotification(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  const handleWhatsAppClick = () => {
    window.open(getWhatsAppUrl(), "_blank");
  };

  const handlePhoneClick = () => {
    window.location.href = "tel:+917978874959";
  };

  const handleMainWhatsAppClick = () => {
    if (window.innerWidth < 768) {
      handleWhatsAppClick();
    } else {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-end gap-3 md:gap-4">
      {/* Chat Popup - Hidden on Mobile */}
      <AnimatePresence>
        {(isOpen || showNotification) && (
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.8 }}
            className="hidden md:block w-72 sm:w-80 overflow-hidden rounded-3xl border border-white/10 bg-[#0B0011]/90 backdrop-blur-2xl shadow-2xl mb-1"
          >
            {/* Header */}
            <div className="bg-linear-to-r from-purple-600 to-indigo-600 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center border border-white/20">
                       <img src="/images/logo-1.png" alt="Logo" className="w-8 h-8 object-contain rounded-full" />
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0B0011]" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Vanurmedia Support</h4>
                    <span className="text-[10px] text-purple-100 flex items-center gap-1">
                      <div className="w-1 h-1 bg-purple-100 rounded-full animate-pulse" />
                      Online • Typical reply: Instant
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => { setIsOpen(false); setShowNotification(false); }}
                  className="p-1 hover:bg-white/10 rounded-full px-1 py-1 transition-colors text-white"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 pt-4">
              <div className="bg-white/5 rounded-2xl rounded-tr-none p-4 border border-white/5">
                <p className="text-gray-300 text-sm leading-relaxed">
                  Hi there! 👋 <br />
                  Ready to transform your business with <span className="text-purple-400 font-bold">Next-Gen AI & Tech</span>?
                </p>
                <div className="mt-2 text-[10px] text-gray-500 text-right">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="p-4 pt-0">
              <button
                onClick={handleWhatsAppClick}
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white py-3 rounded-2xl font-bold text-sm transition-all shadow-lg hover:shadow-[#25D366]/20 active:scale-95"
              >
                <Send size={16} />
                <span>Start Rapid Chat</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col items-end gap-3 md:gap-4">
        {/* Phone Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handlePhoneClick}
          className="h-11 w-11 md:h-14 md:w-14 bg-[#007AFF] hover:bg-[#0056B3] text-white rounded-full flex items-center justify-center shadow-2xl group transition-all duration-300"
          aria-label="Call us"
        >
          <Phone className="h-5 w-5 md:h-7 md:w-7 transition-transform group-hover:rotate-12" />
          <span className="hidden md:block absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-gray-900/90 backdrop-blur-md text-white text-xs font-medium px-4 py-2 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[10px] group-hover:translate-x-0 pointer-events-none border border-white/10 text-left leading-snug max-w-[220px]">
            <span className="block font-bold text-purple-200">+91 79788 74959</span>
            <span className="block text-[10px] text-gray-300 mt-0.5">Mon–Sat, 10 AM–7 PM IST</span>
          </span>
        </motion.button>

        {/* Main WhatsApp Toggle Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleMainWhatsAppClick}
          aria-label="Chat on WhatsApp"
          className="relative h-11 w-11 md:h-14 md:w-14 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full flex items-center justify-center shadow-2xl group transition-all duration-300"
        >
          <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-20" />
          
          {/* WhatsApp Icon */}
          <svg className="h-6 w-6 md:h-7 md:w-7 text-white" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
          <span className="hidden md:block absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-gray-900/90 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[10px] group-hover:translate-x-0 pointer-events-none border border-white/10">
            Chat on WhatsApp
          </span>
        </motion.button>
      </div>
    </div>
  );
};

export default WhatsAppButton;
