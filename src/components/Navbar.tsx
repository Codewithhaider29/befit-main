import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  const { scrollY } = useScroll();
  
  // Dynamic background opacity based on scroll
  const backgroundColor = useTransform(
    scrollY,
    [0, 50],
    ["rgba(18, 18, 18, 0)", "rgba(18, 18, 18, 0.95)"]
  );
  
  const borderBottom = useTransform(
    scrollY,
    [0, 50],
    ["1px solid rgba(255, 255, 255, 0)", "1px solid rgba(255, 255, 255, 0.1)"]
  );

  const [hoveredTab, setHoveredTab] = useState(null);

  return (
    <motion.header
      style={{ backgroundColor, borderBottom }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
    >
      <div className="flex items-center justify-between px-6 py-4 max-w-[1280px] mx-auto w-full">
        
        {/* Logo Section */}
        <motion.a 
          href="#" 
          className="group relative"
          whileHover="hover"
        >
          <div className="flex items-center gap-2 select-none">
            <motion.div 
              className="size-8 text-primary flex items-center justify-center"
              variants={{
                hover: { rotate: 12, scale: 1.1 }
              }}
            >
              <span
                className="material-symbols-outlined text-4xl"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                bolt
              </span>
            </motion.div>

            <h2 className="text-white text-2xl font-black tracking-tighter font-display italic">
              BeFit
            </h2>
          </div>
        </motion.a>

        {/* Desktop Navigation with Hover Indicator */}
        <nav className="hidden md:flex items-center gap-2" onMouseLeave={() => setHoveredTab(null)}>
          {["Men", "Women", "Accessories"].map((item) => (
            <a
              key={item}
              href="#"
              onMouseEnter={() => setHoveredTab(item as any)}
              className="relative px-4 py-2 text-white text-sm font-bold uppercase tracking-widest z-10"
            >
              {item}
              {hoveredTab === item && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-white/5 rounded-lg -z-10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              {/* Animated Underline */}
              <motion.div 
                className="absolute bottom-0 left-4 right-4 h-[2px] bg-primary"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: hoveredTab === item ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              />
            </a>
          ))}
        </nav>

        {/* Icons Section */}
        <div className="flex items-center gap-2">
          {["search", "shopping_bag", "account_circle"].map((icon, i) => (
            <motion.button
              key={icon}
              whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.05)" }}
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-full text-white transition-colors hover:text-primary
                ${i === 2 ? "hidden sm:block" : ""}`}
            >
              <span className="material-symbols-outlined">{icon}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.header>
  );
}