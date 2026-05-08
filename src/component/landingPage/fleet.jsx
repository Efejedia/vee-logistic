import react from 'react';
import { motion } from 'framer-motion';
import { Bike, Truck, Package } from 'lucide-react';

const vehicles = [
  { type: "Express Bike", detail: "Fastest for small parcels", icon: <Bike size={32}/> },
  { type: "Delivery Van", detail: "Secure medium shipments", icon: <Package size={32}/> },
  { type: "Heavy Truck", detail: "Bulk & interstate haulage", icon: <Truck size={32}/> }
];

export const Fleet = () => (
  <section id="fleet" className="bg-[#0A0A0A] py-24 px-6 text-center">
    <h2 className="text-white text-4xl font-black uppercase mb-10">Our Fleet</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      {vehicles.map((v, i) => (
        <motion.div 
          key={i} 
          whileHover={{ y: -10 }}
          className="bg-white/5 border border-gray-900 p-10 rounded-3xl hover:border-bottle-green transition-all"
        >
          <div className="text-bottle-green mb-6 flex justify-center">{v.icon}</div>
          <h3 className="text-xl font-bold text-white">{v.type}</h3>
          <p className="text-gray-500 mt-2">{v.detail}</p>
        </motion.div>
      ))}
    </div>
  </section>
);
