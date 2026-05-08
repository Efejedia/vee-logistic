import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default Leaflet icons in React
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const locations = [
  { name: "Warri Hub", coords: [5.5442, 5.7603], desc: "Main Dispatch Center" },
  { name: "Ughelli Hub", coords: [5.5002, 5.9938], desc: "Regional Pickup Point" }
];

export default function MapSection() {
  return (
    <section id="location" className="bg-[#0A0A0A] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-white text-4xl font-black uppercase mb-4">Our Service Areas</h2>
          <div className="h-1.5 w-20 bg-bottle-green mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 text-lg">We are currently operating daily routes across Warri and Ughelli.</p>
        </div>

        {/* The Map Container */}
        <div className="h-[500px] w-full rounded-3xl overflow-hidden border border-gray-900 shadow-2xl relative z-10">
          <MapContainer 
            center={[5.5222, 5.8770]} // Center between Warri and Ughelli
            zoom={11} 
            scrollWheelZoom={false}
            className="h-full w-full grayscale invert hue-rotate-180 brightness-90" // This creates the DARK LOOK
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {locations.map((loc, i) => (
              <Marker key={i} position={loc.coords}>
                <Popup>
                  <div className="text-black">
                    <strong className="text-bottle-green">{loc.name}</strong><br />
                    {loc.desc}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </section>
  );
}
