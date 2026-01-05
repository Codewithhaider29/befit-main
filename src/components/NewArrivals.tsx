
import { motion, type Variants } from "framer-motion";

const products = [
  {
    id: 1,
    name: "Stealth Hoodie",
    price: "$85.00",
    description: "Lightweight thermal control",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0y8k86nJAUGEVciFyR6PD5_wquhLbFHPDnqr-oExYUmy_9p8GwLwMLjVY8HM8JcSvgPdx7GegVoxB-d6ztzvn0RcEpf_CMemWW80umVHpq3vwS0EAHU8fNhtM2Ovt8ml6YWbw0swPyPz1VFaTdPUdF9C_54NVDVTSoTvTItT5N6RiXOP3udxFCPi4oXGIeA9bNdN0NpR1crUNC-P5FkJsG2jB86P7Ubnn3tmBUYTm6ghI7T9d4B5_0qsjK40bZbMvDhvws6ntS4Sj",
    isNew: true,
  },
  {
    id: 2,
    name: "Velocity Leggings",
    price: "$68.00",
    description: "High-compression fit",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBXKSHnHZylSeJS56-SQm9qCNkvhGMj60PscFeNt0GFO-P9JWIf5pNnhKGpCmer67qdtCdEvlsc1hpGh52_Xz559jGsQkGUPdB62c0atOgmX_qsIPcBymKauYcDJPfU-IrnTGfo7iiTNHPl7dTD7hAiRbFKAupNcrDyZ3RFh2B1voh2TE6cVMRc0caUX92p9hBkq0uNqqQkjwQTgN3nkVwwpg5f95Prol-eGIQfvTuX4Lz61naSvB93zU_ltvuCkd7p7KVXEXqHhjUG",
    isNew: false,
  },
  {
    id: 3,
    name: "Core Compression Tee",
    price: "$45.00",
    description: "Muscle support technology",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxkHC_NcvBPf0JGAXMNdKVyllvkfJhFL3_ISjnkvUdigpw5VzvU3x3e5IPjfrDV5eFrXVC7Clys4VE2F6qyCUAam0eym-h3p75FXpWpqhnjQNFSVUImP4czcRwQ5mrD09gJDoGkDOOl2xn_AiVvqrYcvdfI7HluI3rAxqxAvAQhQnJcTfmCcVHxxKf41wx6YyUcUuwEcc4hKQ7Cv-hmx1kPaPbs2cCxCDCHnbXVLhyZ2ccytms0rRm4rbjV6DVcYmFvY0cuI3EZ3yO",
    isNew: false,
  },
  {
    id: 4,
    name: "Aero Sports Bra",
    price: "$52.00",
    description: "Maximum breathability",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0Cc9L8WLXPP4nghJEUOe0b5HASTF3gcps1JRH2RQnGJNJPNNiOtQBLe1Ofwk_BNT0FOdFkIqPV43gcTTMUbgnp-Z_AoIX4_ZUtXRfVqdL54UBQS1ICVDeQQyOQDlOIOoZow3R8Xt6o1LK-DrV7sfKl99y9DPd-pI-IC7CZGd4wJduNv6L3ph1dQoAnUW_8dhNDZRChFL1qeLqltfoYa7lkbvx-gnmsu7sHkPRKxeTWHa_nvgcghkzvP9F_w1J_MDYPZQhMl2eLmwV",
    isNew: false,
  },
];

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function NewArrivals() {
  return (
    <section className="py-20 px-6 max-w-[1280px] mx-auto bg-black">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-white text-4xl font-black uppercase tracking-tighter italic">
            New <span className="text-primary">Arrivals</span>
          </h2>
          <p className="text-gray-400 mt-2 font-medium">
            Fresh gear to elevate your workout performance.
          </p>
        </motion.div>

        <motion.a
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          whileHover={{ x: 5 }}
          className="text-white text-sm font-bold border-b-2 border-primary pb-1 hover:text-primary transition-colors flex items-center gap-2"
          href="#"
        >
          View All Collections
          <span className="material-symbols-outlined text-sm">arrow_forward</span>
        </motion.a>
      </div>

      {/* Products Grid */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
      >
        {products.map((product) => (
          <motion.div
            key={product.id}
            variants={cardVariants}
            className="group flex flex-col gap-4"
          >
            {/* Image Container */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#111] cursor-pointer shadow-2xl">
              <motion.img
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                className="h-full w-full object-cover"
                src={product.image}
                alt={product.name}
              />
              
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Add to Cart Button */}
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-6 right-6 bg-primary text-black p-4 rounded-full opacity-0 translate-y-8 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 shadow-[0_0_20px_rgba(212,255,0,0.3)] z-10"
              >
                <span className="material-symbols-outlined font-bold">shopping_bag</span>
              </motion.button>

              {/* New Tag */}
              {product.isNew && (
                <div className="absolute top-5 left-5 bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-[10px] font-black text-white uppercase tracking-widest">
                  New Release
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="flex flex-col px-1">
              <div className="flex justify-between items-start">
                <h3 className="text-white font-bold text-xl group-hover:text-primary transition-colors duration-300">
                  {product.name}
                </h3>
              </div>
              <p className="text-gray-500 text-sm mt-1 font-medium italic">
                {product.description}
              </p>
              <p className="text-white text-lg font-black mt-3 tracking-tight">
                {product.price}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}