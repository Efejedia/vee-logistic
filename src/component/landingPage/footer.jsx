import React from 'react';
// import { Mail, Phone, MapPin, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-gray-900 pt-16 pb-8 px-6 lg:px-20 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
        {/* Brand Section */}
        <div className="flex flex-col gap-4">
          <h2 className="text-2xl font-bold">Vee<span className="text-bottle-green">Logistic</span></h2>
          <p className="text-gray-400 text-sm">Reliable, fast, and secure logistics solutions in Delta State.</p>
        </div>
        {/* Navigation */}
        <div className="flex flex-col gap-4">
          <h4 className="text-lg font-bold text-bottle-green">Navigation</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li><a href="#services">Services</a></li>
            <li><a href="#tracking">Tracking</a></li>
          </ul>
        </div>
        {/* Contact */}
        <div className="flex flex-col gap-4">
          <h4 className="text-lg font-bold text-bottle-green">Contact</h4>
          <div className="space-y-2 text-sm text-gray-400">
            <p className="flex items-center gap-2"> info@veelogistic.com</p>
            <p className="flex items-center gap-2"> Warri / Ughelli</p>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-gray-600 pt-8 border-t border-gray-900">
        © {new Date().getFullYear()} VeeLogistic. All rights reserved.
      </div>
    </footer>
  );
}
