"use client";

import { motion } from "framer-motion";

export default function Footer() {
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
        duration: 0.6,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <footer className="bg-[#050505] border-t border-white/5 pt-20 pb-10">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="max-w-[1280px] mx-auto px-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="flex flex-col gap-6">
            <div className="flex items-center gap-2 group cursor-pointer">
              <span className="material-symbols-outlined text-primary text-4xl group-hover:rotate-12 transition-transform duration-300" style={{ fontVariationSettings: "'FILL' 1" }}>
                bolt
              </span>
              <h2 className="text-white text-3xl font-black italic tracking-tighter">
                BeFit
              </h2>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed max-w-[240px]">
              Empowering your fitness journey with high-performance apparel engineered for the relentless.
            </p>
            {/* Social Links */}
            <div className="flex gap-4 mt-2">
              {["Instagram", "Twitter", "YouTube"].map((platform) => (
                <motion.a
                  key={platform}
                  whileHover={{ scale: 1.2, backgroundColor: "#d4ff00", color: "#000" }}
                  className="size-10 rounded-full bg-white/5 flex items-center justify-center text-white transition-colors border border-white/10"
                  href="#"
                >
                  <span className="text-[10px] font-black uppercase tracking-tighter">
                    {platform.charAt(0)}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Shop Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-white font-bold mb-6 uppercase tracking-[0.2em] text-xs">Shop</h4>
            <ul className="flex flex-col gap-4 text-gray-500 text-sm font-medium">
              {["New Arrivals", "Men's Collection", "Women's Collection", "Accessories", "Gift Cards"].map((link) => (
                <li key={link}>
                  <a className="hover:text-primary hover:translate-x-1 transition-all inline-block" href="#">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-white font-bold mb-6 uppercase tracking-[0.2em] text-xs">Support</h4>
            <ul className="flex flex-col gap-4 text-gray-500 text-sm font-medium">
              {["Help Center", "Returns & Exchanges", "Shipping Info", "Size Guide", "Contact Us"].map((link) => (
                <li key={link}>
                  <a className="hover:text-primary hover:translate-x-1 transition-all inline-block" href="#">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter Section */}
          <motion.div variants={itemVariants} className="bg-white/[0.03] p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 size-20 bg-primary/10 blur-3xl rounded-full" />
            <h4 className="text-white font-bold mb-4 uppercase tracking-[0.2em] text-xs">Stay in the loop</h4>
            <p className="text-gray-500 text-sm mb-6">
              Subscribe for exclusive drops and 15% off your first order.
            </p>
            <form className="flex flex-col gap-3">
              <input
                className="w-full bg-black border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-all placeholder:text-gray-700"
                placeholder="email@example.com"
                type="email"
              />
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(212,255,0,0.2)" }}
                whileTap={{ scale: 0.98 }}
                className="bg-primary text-black font-black uppercase py-3 rounded-xl tracking-widest text-xs transition-colors cursor-pointer"
                type="button"
              >
                Join the Club
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-600 text-[10px] uppercase tracking-[0.3em] font-bold">
            © 2026 BeFit Performance. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a className="text-gray-600 text-[10px] uppercase tracking-[0.2em] font-bold hover:text-white transition-colors" href="#">Privacy</a>
            <a className="text-gray-600 text-[10px] uppercase tracking-[0.2em] font-bold hover:text-white transition-colors" href="#">Terms</a>
            <a className="text-gray-600 text-[10px] uppercase tracking-[0.2em] font-bold hover:text-white transition-colors" href="#">Accessibility</a>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}