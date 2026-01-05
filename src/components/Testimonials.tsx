"use client";

import { motion, type Variants } from "framer-motion";

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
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
    <motion.section 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={containerVariants}
      className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-[#0a0a0a] border border-white/5 p-8 md:p-16 rounded-[2rem] relative overflow-hidden"
    >
      {/* Animated Background Glow */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3] 
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-[100px] -mr-20 -mt-20 pointer-events-none" 
      />

      {/* Left Content */}
      <div className="flex flex-col justify-center gap-8 relative z-10">
        <motion.div variants={itemVariants}>
          <h2 className="text-white text-4xl md:text-6xl font-black uppercase italic leading-[0.9] tracking-tighter">
            Trusted by <br />
            <span className="text-primary drop-shadow-[0_0_15px_rgba(212,255,0,0.3)]">Elite Athletes</span>
          </h2>
          <p className="text-gray-400 text-lg mt-6 max-w-md font-medium leading-relaxed">
            Join 15,000+ professionals who trust our gear for their daily grind. 
            Built for the relentless.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div variants={itemVariants} className="flex items-center gap-10">
          <div className="flex flex-col">
            <span className="text-4xl font-black text-white italic tracking-tighter">15K+</span>
            <span className="text-xs uppercase tracking-[0.2em] text-gray-500 font-bold mt-1">Global Reviews</span>
          </div>
          <div className="w-px h-12 bg-white/10"></div>
          <div className="flex flex-col">
            <span className="text-4xl font-black text-white italic tracking-tighter">4.9</span>
            <div className="flex text-primary mt-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Content - Testimonial Cards */}
      <div className="flex flex-col gap-6 relative z-10">
        {/* Card 1 */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -5, borderColor: "rgba(212,255,0,0.4)" }}
          className="bg-white/[0.03] backdrop-blur-md p-8 rounded-2xl border border-white/10 transition-all duration-300 shadow-2xl"
        >
          <div className="flex text-primary mb-4">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            ))}
          </div>
          <p className="text-gray-200 text-lg italic mb-6 leading-relaxed font-medium">
            "The compression gear is absolutely top-tier. I've washed my leggings 50 times and they still fit like day one."
          </p>
          <div className="flex items-center gap-4">
            <div className="relative">
              <img className="w-12 h-12 rounded-full object-cover border-2 border-primary/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbv1B9303BWqrtNfVSWLBuZrTKsL4TNvu4ijHaP4ToLa9M1WN2n9MmB_iDLVJE7AhvXYmewFCBBxlgJw3ONMlZ89MdMJnlrNEwLw1knVzZHbKM4QCHHU8Ppi836d4w9o65omVprYoVx976Z7wm0c527RkK4YEhg02TBYWjl2XtbBe00fJ4DNnGq4ACqYaKU80q63u1huN6MmS9TaihwK1W9U9cCitfUazms0skvqqlmsfOnKhHN_o-vNZgRfnkEhRAdCGutVXmhICG" alt="Sarah" />
              <div className="absolute -bottom-1 -right-1 bg-primary size-4 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-[10px] text-black font-bold">check</span>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold text-base tracking-tight">Sarah Jenkins</h4>
              <p className="text-primary/70 text-xs font-bold uppercase tracking-widest">CrossFit Trainer</p>
            </div>
          </div>
        </motion.div>

        {/* Card 2 - Offset for UX design flow */}
        <motion.div 
          variants={itemVariants}
          whileHover={{ y: -5, borderColor: "rgba(212,255,0,0.4)" }}
          className="bg-white/[0.03] backdrop-blur-md p-8 rounded-2xl border border-white/10 md:ml-12 transition-all duration-300 shadow-2xl"
        >
          <div className="flex text-primary mb-4">
            {[...Array(5)].map((_, i) => (
              <span key={i} className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            ))}
          </div>
          <p className="text-gray-200 text-lg italic mb-6 leading-relaxed font-medium">
            "Finally found a hoodie that moves with me. The cut is perfect for lifting and the style is clean enough for street wear."
          </p>
          <div className="flex items-center gap-4">
            <div className="relative">
              <img className="w-12 h-12 rounded-full object-cover border-2 border-primary/20" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5k-iJ0LLBm0n-gdacIMwT1HrHVuoQ-cVNJEbt983VfUMCarTvpxb_worWrm8LdS_SiK0xXQYDjtb1FJWaQan58IqgvC9TKQ36uuOUv5BJSCKy1wWMJCZgV7fNPSxVxfVjmdl7uU2IpgW9YfILuNZ_3Jne_pwcf9wXXhaiqZLIQSU77P1DkM96xZjnZUaOIOmybnm-fUwqxjVaYIjrcDt5J-gnlv7icvQ4grjRlwiMiXWWLI2BaxGDSTtQf3sXAkF6cW7yMJF79xr0" alt="Marcus" />
              <div className="absolute -bottom-1 -right-1 bg-primary size-4 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-[10px] text-black font-bold">check</span>
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold text-base tracking-tight">Marcus Reid</h4>
              <p className="text-primary/70 text-xs font-bold uppercase tracking-widest">Pro Athlete</p>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}