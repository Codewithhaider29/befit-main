import { motion, type Variants } from "framer-motion";

export default function Hero() {
  // Animation Variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section className="relative h-[100vh] w-full flex items-center justify-center overflow-hidden bg-black">
      {/* Background Video with Subtle Zoom */}
      <motion.div 
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <video
          className="w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="https://lh3.googleusercontent.com/aida-public/AB6AXuCPlQHbYREem0OFF7buMPIdTAYOgDSi7JWK4nlys_RbLI3hRPRUwrRfeagGOgHs18H7Pd0v4Ev8bUroiOIfg9ya8QFLGebgspA6xh4Ou5ZEfFqga_jbxAvMeDgIUq04YbRpumEs8Ar5KZJ7ejtcpAhio6Xqcv1Er5_U0uwoDACIPFDaI5OAtJlCdgrAcHLuTxSi4HxDCQrPb0VTydnaOrGrKWqnahZtL74znKWXnw3PJwqkZBd1-ifNfR0dyLscTgx2plwdkFw1pVHL"
        >
          <source src="/v1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </motion.div>

      {/* Optimized Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-black/20 to-black/60" />
      <div className="absolute inset-0 bg-black/40" />

      {/* Main Content Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 px-6 max-w-[1280px] w-full flex flex-col items-start gap-6 mt-16"
      >
        {/* Animated Subtitle */}
        <motion.span 
          variants={itemVariants}
          className="text-primary font-bold tracking-[0.3em] uppercase text-xs md:text-sm"
        >
          Premium Athletic Gear
        </motion.span>

        {/* Animated Heading */}
        <motion.h1 
          variants={itemVariants}
          className="text-white text-5xl md:text-7xl lg:text-9xl font-black leading-[0.85] font-display italic tracking-tighter max-w-5xl"
        >
          UNLEASH YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500">
            POTENTIAL
          </span>
        </motion.h1>

        {/* Animated Paragraph */}
        <motion.p 
          variants={itemVariants}
          className="text-gray-300 text-lg md:text-xl max-w-xl font-medium leading-relaxed"
        >
          Engineered for the elite. Designed for the relentless. Experience the
          next evolution in performance apparel.
        </motion.p>

        {/* Animated CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary hover:bg-[#b0db05] text-black h-14 px-10 rounded-lg font-bold uppercase tracking-wide transition-colors flex items-center gap-2 cursor-pointer shadow-lg shadow-primary/20"
          >
            Shop Men
            <span className="material-symbols-outlined text-xl">arrow_forward</span>
          </motion.button>

          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-transparent border-2 border-white/30 text-white h-14 px-10 rounded-lg font-bold uppercase tracking-wide transition-all cursor-pointer backdrop-blur-sm"
          >
            Shop Women
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Decorative Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 font-bold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}