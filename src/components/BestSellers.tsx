"use client";

import { useRef } from "react";
import { motion } from "framer-motion";

// Interface define karna zaroori hai TypeScript ke liye
interface Product {
  id: number;
  name: string;
  price: string;
  description: string;
  image: string;
  tag: string | null;
}

const bestSellers: Product[] = [
  {
    id: 1,
    name: "Phantom Shorts",
    price: "$42.00",
    description: "Running essential",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByIlV8azWwRfOlY_CfQ9MvqxX_ucmCWlXTkc2G6Jo_RMgQlZ66mhvFipwE6x6-Gui0BCNb0XINoDyTfoX9qwVsCv3xBiMgpQsSjOdjRo9sFV9VKTpGEhxexBu40pgKKfExbnHZ9LJaIE4z5DtM2LjvaaYAXPpkq0k-8am6PbLo6MDXcQ2B1BVylni23-GddiCbWjWrqSe0EwrPspZYwQh3jXHl1HtTSecHF280uKIo6gmYcdYbwIJoVxbJRR4xsPTy-ZgA4tCsyRbW",
    tag: "#1 Rated",
  },
  {
    id: 2,
    name: "Pro-Grip Gloves",
    price: "$35.00",
    description: "Enhanced durability",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAX2FR9uHdqX0-mZlW0FcInzBmAat-x3piaB7YWXOqDET0pw2-j3Fd1XHFPJ-ged-pff8dKOkj3G5tX2Xe6FDDGr234XtI5Z0mCf0UXiY8E2099ufJyBvWkdslfsCsPyPHbKaq-JauTqb1oNW-VO0hyV1Ol8g4CBmWRWWc3mdKO1gGrVwJ3K42G5IfZfyZvzcq7MOXC1nCMaSqGHL5E7p47LNPdqoAOkm-K7TUQKCh-cM8KQsH_dYg8h-C0xHIlx9JB4BnZ32oDwJ9j",
    tag: null,
  },
  {
    id: 3,
    name: "Titan Tank",
    price: "$38.00",
    description: "Breathable mesh",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDMzbDKfpDClAWfsHpGahnNsQIsvNlbH1hXRIR3TLVMweWtAcg5sGwjhIDyRBblFstnH9Ert-3R06hTRQMn-iChz_uNbbi6-w5RgqM4rV8g6py6IV6b7dESiAvtotO9keGrKh-RWCeImnCNkSOgZ-CUMLQYY4UYq17C6byZiz0J8dMTId4WcwQJKpDJavwW7pNg8-ToXPLiSp8OJJnWTQx4q8P1ltqhr8bkxccLdEs4x3083lthcwxwsIp5mOsm472jAnsBNG5WiI7p",
    tag: null,
  },
  {
    id: 4,
    name: "Sprint Runners",
    price: "$120.00",
    description: "Ultra-lightweight",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBVql1a5W-oWHzvmsOgfUZj5m-eA5RTtTqnlmdewhqmz8EwGlhRno-PdOiqbUnOkDueuT6RVonrbjXXGjyW5BeBxqyVmi6SLNfqXSfuMcNvDrWConBJWHQ-wZVJbGsmEKzFejzi9jbI79-AatKQ1fz2Y8otw2dGI3mEQu2PinQFL3tNP6f-bXcZlTTflrnNTqBHO8cHSFvlllc_Ft4KEt01M4SImuYjK7Kb-Mfu0wBlqgIwP_4XdBtJ2nC6uUdSlhH4qX48UvcFaRG6",
    tag: "Trending",
  },
];

export default function BestSellers() {
  // 1. Fixed: scrollRef ko HTMLDivElement ki type di
  const scrollRef = useRef<HTMLDivElement>(null);

  // 2. Fixed: direction ko specific union type di
  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth > 768 ? 450 : 320;
      const scrollTo = direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;

      scrollRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="w-full py-16 bg-black overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="flex items-center justify-between mb-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white text-3xl md:text-4xl font-black uppercase italic tracking-tighter">
              Best <span className="text-primary underline decoration-primary/30 underline-offset-8">Sellers</span>
            </h2>
          </motion.div>

          <div className="flex gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scroll("left")}
              className="group size-12 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-white group-hover:text-primary">west</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => scroll("right")}
              className="group size-12 rounded-full border border-white/10 flex items-center justify-center hover:border-primary transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-white group-hover:text-primary">east</span>
            </motion.button>
          </div>
        </div>

        <motion.div
          ref={scrollRef}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          // Added 'hide-scrollbar' class for global CSS or Tailwind plugin
          className="flex gap-6 overflow-x-auto overflow-y-hidden pb-10 snap-x cursor-grab active:cursor-grabbing no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {bestSellers.map((item) => ( // 3. Fixed: 'index' remove kiya kyunki use nahi ho raha tha
            <motion.div
              key={item.id}
              whileHover={{ y: -10 }}
              className="min-w-[280px] md:min-w-[340px] snap-start group relative"
            >
              <div className="relative aspect-[4/5] rounded-2xl bg-[#0a0a0a] overflow-hidden mb-5 border border-white/5">
                <img
                  className="h-full w-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  src={item.image}
                  alt={item.name}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                
                {item.tag && (
                  <div className="absolute top-4 left-4 bg-primary px-3 py-1.5 rounded-lg shadow-[0_4px_20px_rgba(212,255,0,0.4)]">
                    <span className="text-black text-[10px] font-black uppercase tracking-widest">
                      {item.tag}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-[2px]">
                  <motion.button 
                    whileHover={{ scale: 1.1 }}
                    className="bg-white text-black px-6 py-2.5 rounded-full font-bold text-sm uppercase flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-sm">visibility</span>
                    Quick View
                  </motion.button>
                </div>
              </div>

              <div className="flex justify-between items-end px-1">
                <div>
                  <h3 className="text-white font-bold text-xl mb-1 group-hover:text-primary transition-colors italic">
                    {item.name}
                  </h3>
                  <p className="text-gray-500 text-sm font-medium tracking-wide">
                    {item.description}
                  </p>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-primary font-black text-lg">{item.price}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* 4. Fixed: 'jsx' error hatane ke liye standard Tailwind classes use ki upar */}
      {/* Agar styled-jsx use karna hai toh check karein ki wo installed hai, warna Tailwind classes best hain */}
    </section>
  );
}