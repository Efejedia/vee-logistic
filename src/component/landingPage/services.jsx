import React from 'react'
import { motion } from 'framer-motion' 

function Services() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} // Changed to 'y' for a smoother center entrance
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="flex flex-col items-center justify-center py-20 px-6 lg:px-20 text-center"
    >
      {/* 1. Bold Heading - Centralized with centered underline */}
      <div className="relative flex flex-col items-center mb-10" id="services">
        <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tight py-5">
          Our Premium Logistics
        </h2>
        <div className="h-2 w-32 bg-bottle-green mt-3 rounded-full"></div> 
      </div>

      {/* 2. Services Paragraph - Removed left border to centralize text properly */}
      <div className="max-w-4xl">
        <p className="text-gray-300 text-lg leading-relaxed">
          We deliver fast, reliable, and affordable logistics services across Warri and Ughelli, 
          providing seamless pickup and doorstep delivery solutions for businesses and individuals. 
          Our services include real-time delivery tracking, secure package handling, fleet monitoring, 
          warehouse and inventory management, e-commerce dispatch support, and professional rider operations. 
          With a dedicated dispatch team and 24/7 customer support, we are committed to ensuring safe, 
          timely, and efficient deliveries that keep your business and everyday logistics running smoothly.
        </p>
      </div>

      {/* 3. The Callout Line - Now matches the width of the paragraph */}
      <div className="mt-10 py-6 border-y border-gray-900 w-full max-w-4xl flex justify-center">
        <p className="text-bottle-green font-bold tracking-[0.3em] uppercase text-sm md:text-base">
          Reliable • Fast • Secure
        </p>
      </div>
    </motion.div>
  )
}

export default Services
