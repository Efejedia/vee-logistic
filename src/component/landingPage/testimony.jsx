import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { Quote } from 'lucide-react';

// Import Swiper styles
// Import Swiper core and module styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';


const reviews = [
  { name: "Blessing Okoro", role: "Vendor", text: "VeeLogistic is the most reliable in Warri! My customers get their goods same day.", img: "https://randomuser.me" },
  { name: "Tari Ebi", role: "Business Owner", text: "My packages always arrive on time. The tracking is so accurate. 10/10.", img: "https://randomuser.me" },
  { name: "Oghenero J.", role: "Customer", text: "Best delivery service in Ughelli. No stories, just pure efficiency.", img: "https://randomuser.me" },
  { name: "Efe Grace", role: "E-commerce", text: "They handles my fragile items with so much care. Highly recommended!", img: "https://randomuser.me" },
  { name: "Victor A.", role: "Regular User", text: "Fast and affordable. I don't use any other dispatch service.", img: "https://randomuser.me" },
  { name: "Ufuoma P.", role: "Store Manager", text: "The team is very professional. They make business easy for us.", img: "https://randomuser.me" },
  { name: "Kelvin O.", role: "Tech Lead", text: "Impressive tracking system. Real-time updates like I've never seen before.", img: "https://randomuser.me" },
  { name: "Amaka W.", role: "Chef", text: "My food deliveries are always fresh and fast. Thank you VeeLogistic!", img: "https://randomuser.me" },
];

export const Testimonials = () => {
  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-black text-4xl font-black uppercase mb-4 tracking-tighter">Customer Stories</h2>
          <div className="h-1.5 w-20 bg-bottle-green mx-auto rounded-full"></div>
        </div>

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={1} // Default for mobile
          centeredSlides={true}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            // When window width is >= 768px (Desktop)
            768: {
              slidesPerView: 2,
              centeredSlides: false,
            },
          }}
          className="pb-16"
        >
          {reviews.map((rev, i) => (
            <SwiperSlide key={i}>
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 shadow-xl relative min-h-[250px] flex flex-col justify-between group hover:border-bottle-green transition-all duration-300">
                <Quote className="text-bottle-green/10 absolute top-6 right-6" size={50} />
                
                <p className="text-gray-700 italic text-lg leading-relaxed relative z-10">
                  "{rev.text}"
                </p>

                <div className="flex items-center gap-4 mt-8">
                  <img 
                    src={rev.img} 
                    alt={rev.name} 
                    className="w-14 h-14 rounded-full object-cover border-2 border-bottle-green"
                  />
                  <div>
                    <p className="font-black text-black uppercase tracking-wide">{rev.name}</p>
                    <p className="text-bottle-green text-xs font-bold uppercase">{rev.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Custom CSS for Swiper pagination colors to match your brand */}
      <style>{`
        .swiper-pagination-bullet-active {
          background: #00332B !important;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
