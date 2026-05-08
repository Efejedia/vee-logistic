import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Package, CheckCircle, Loader2, Clock } from 'lucide-react';

// 1. Define our rotating shipment data
const SHIPMENTS = [
  { id: "VEE-WARRI-770", status: "In-Transit", msg: "Arriving Today", color: "text-green-600", bg: "bg-green-50", delivered: false },
  { id: "VEE-UGH-442", status: "Delivered", msg: "Handed to Resident", color: "text-bottle-green", bg: "bg-green-100", delivered: true },
  { id: "VEE-LAG-109", status: "In-Transit", msg: "On the way to Hub", color: "text-blue-600", bg: "bg-blue-50", delivered: false }
];

export default function Tracking() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [trackingId, setTrackingId] = useState('');
  const [showStatus, setShowStatus] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  
  const currentData = SHIPMENTS[currentIdx];

  const startTrackingLoop = useCallback(() => {
    let index = 0;
    setShowStatus(false);
    setTrackingId('');

    // Typing speed
    const typingInterval = setInterval(() => {
      setTrackingId(currentData.id.slice(0, index));
      index++;
      
      if (index > currentData.id.length) {
        clearInterval(typingInterval);
        
        setTimeout(() => {
          setIsSearching(true);
          
          setTimeout(() => {
            setIsSearching(false);
            setShowStatus(true);
            
            // Wait 5s then move to the NEXT index and restart
            setTimeout(() => {
              setCurrentIdx((prev) => (prev + 1) % SHIPMENTS.length);
            }, 5000); 

          }, 1500);
        }, 1000);
      }
    }, 100);

    return typingInterval;
  }, [currentIdx, currentData.id]);

  useEffect(() => {
    const interval = startTrackingLoop();
    return () => clearInterval(interval);
  }, [currentIdx, startTrackingLoop]);

  return (
    <section id="tracking" className="bg-white py-24 px-6 min-h-[750px]">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        <div className="text-center mb-12">
          <h2 className="text-black text-4xl font-black uppercase mb-4 tracking-tighter">Real-Time Tracking</h2>
          <div className="h-1.5 w-20 bg-bottle-green mx-auto rounded-full"></div>
        </div>

        {/* Search Bar */}
        {/* Search Bar */}
        <div className="w-full max-w-2xl bg-gray-50 p-2 rounded-2xl border border-gray-200 flex flex-col md:flex-row items-center shadow-sm mb-12">
          <div className="flex items-center w-full flex-1">
            <div className="pl-4 text-gray-400">
              {isSearching ? <Loader2 className="animate-spin text-bottle-green" size={22}/> : <Search size={22}/>}
            </div>
            <input 
              type="text" 
              value={trackingId}
              readOnly 
              placeholder="Scanning network..."
              className="flex-1 bg-transparent px-4 py-4 text-black outline-none text-base md:text-lg font-medium"
            />
          </div>
          <button className="w-full md:w-auto bg-bottle-green text-white px-8 py-4 rounded-xl font-bold transition-all active:scale-95">
            {isSearching ? 'FOUND' : 'TRACK'}
          </button>
        </div>


        <AnimatePresence mode="wait">
          {showStatus && (
            <motion.div 
              key={currentData.id}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className="w-full bg-white border border-gray-100 shadow-[0_30px_60px_rgba(0,0,0,0.12)] rounded-3xl p-8 flex flex-col md:flex-row gap-8 items-center"
            >
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-bottle-green/10 p-3 rounded-full text-bottle-green"><Package size={24}/></div>
                  <div>
                    <p className="text-gray-400 text-sm font-bold uppercase tracking-tighter">Shipment ID</p>
                    <p className="text-black font-black text-2xl uppercase tracking-widest">{currentData.id}</p>
                  </div>
                </div>

                {/* Dynamic Status Tag */}
                <div className={`flex items-center gap-4 font-bold ${currentData.color} ${currentData.bg} w-fit px-5 py-2.5 rounded-full text-sm`}>
                  {currentData.delivered ? <CheckCircle size={18}/> : (
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-current"></span>
                    </span>
                  )}
                  <span>{currentData.status} • {currentData.msg}</span>
                </div>
              </div>

              {/* Dynamic Timeline */}
              <div className="flex-1 w-full space-y-4 border-l-2 border-gray-100 pl-8">
                {currentData.delivered ? (
                  <>
                    <TimelineItem status="Package Delivered" time="02:15 PM" location="Home Office" active />
                    <TimelineItem status="Out for Delivery" time="09:00 AM" location="Regional Hub" />
                  </>
                ) : (
                  <>
                    <TimelineItem status="In Transit" time="10:30 AM" location="Warri Hub" active />
                    <TimelineItem status="Package Picked Up" time="08:45 AM" location="Dispatch Center" />
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

const TimelineItem = ({ status, time, location, active = false }) => (
  <div className="relative">
    <div className={`absolute -left-[37px] top-1 w-4 h-4 rounded-full border-2 border-white ${active ? 'bg-bottle-green ring-4 ring-bottle-green/10' : 'bg-gray-300'}`}></div>
    <p className={`font-bold ${active ? 'text-black' : 'text-gray-400'}`}>{status}</p>
    <p className="text-xs text-gray-500">{time} • {location}</p>
  </div>
);
