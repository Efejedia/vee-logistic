import React from 'react';
import { motion } from 'framer-motion';
import { Search, ChevronRight } from 'lucide-react';
import bikeImg from '../../assets/images/delivery-bike.png'; // Make sure to have an image in this path or update accordingly

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] flex items-center overflow-hidden px-6 lg:px-20">
      <div className="relative min-h-screen flex items-center overflow-hidden px-6 lg:px-20 pt-32 lg:pt-24">
        
        {/* LEFT SIDE: TEXT CONTENT */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight">
            Fastest Delivery <br /> 
            <span className="text-bottle-green">In Your City</span>
          </h1>
          <p className="text-gray-400 mt-6 text-lg max-w-md">
            Seamless logistics solutions for your business. Track your shipments in real-time with VeeLogistic.
          </p>
          
          {/* Tracking Input Bar */}
          <div className="mt-10 flex bg-white/5 p-2 rounded-full border border-gray-800 backdrop-blur-sm max-w-md">
            <input 
              type="text" 
              placeholder="Enter Tracking ID..." 
              className="bg-transparent flex-1 px-4 outline-none text-white"
            />
            <button className="bg-bottle-green hover:bg-forest-dark text-white p-3 rounded-full transition-all">
              <Search size={20} />
            </button>
          </div>
        </motion.div>

        {/* RIGHT SIDE: ANIMATED ILLUSTRATION */}
        <div className="relative flex justify-center items-center overflow-hidden py-20 h-[500px]">
  {/* 1. Background Glow */}
  <div className="absolute w-72 h-72 bg-bottle-green/20 blur-[120px] rounded-full" />

  {/* 2. THE ROAD (Slower and positioned perfectly under the bike) */}
  <div className="absolute bottom-[20%] w-full h-[2px] bg-gray-900 overflow-hidden">
    <motion.div 
      className="flex w-[200%]"
      animate={{ x: ["0%", "-50%"] }}
      transition={{ 
        duration: 2.5, // Increased from 0.5 to 2.5 for a smoother, slower drive
        repeat: Infinity, 
        ease: "linear" 
      }}
    >
      <div className="w-full flex justify-around">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="w-12 h-[2px] bg-gray-700 shadow-[0_0_10px_rgba(255,255,255,0.1)]" />
        ))}
      </div>
    </motion.div>
  </div>

  {/* 3. THE BIKE (Lowered to touch the road) */}
  <motion.div
    initial={{ x: 100, opacity: 0 }}
    whileInView={{ x: 0, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1, type: "spring" }}
    className="relative z-10 mt-0" // Added margin top to push it down closer to the road
  >
    <motion.img 
      src={bikeImg} 
      alt="Delivery Rider"
      className="w-full max-w-md lg:max-w-lg drop-shadow-2xl"
      animate={{ 
        y: [0, -3, 0], // Reduced bounce height for realism
      }}
      transition={{ 
        duration: 0.4, // Slower vibration to match the slower road
        repeat: Infinity, 
        ease: "easeInOut" 
      }}
    />
    
    {/* Contact Shadow - makes the bike look like it's touching the ground */}
    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-40 h-2 bg-black/60 blur-md rounded-full -z-10" />
  </motion.div>

  {/* 4. WIND LINES (Slower as well) */}
  <div className="absolute inset-0 pointer-events-none">
    {[...Array(3)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute h-[1px] bg-bottle-green/30"
        style={{ width: 100, top: `${40 + i * 10}%`, right: -100 }}
        animate={{ x: [-200, 800], opacity: [0, 1, 0] }}
        transition={{ 
          duration: 2, // Slower wind lines
          repeat: Infinity, 
          delay: i * 0.5,
          ease: "linear"
        }}
      />
    ))}
  </div>
</div>

      </div>
    </section>
  );
}
