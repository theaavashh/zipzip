"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const NearbyStores = () => {
  const [userLocation, setUserLocation] = useState("");
  const [stores, setStores] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const distributors = [
    { id: 1, name: "Shanghai Distributor", address: "Pudong, Shanghai, China", region: "China", phone: "+86-21-123456", hours: "9:00 AM - 6:00 PM", availability: ["Achar", "Sukuti", "Tea"], rating: 4.7, lat: 31.2304, lng: 121.4737 },
    { id: 2, name: "Singapore Distributor", address: "Jurong, Singapore", region: "Singapore", phone: "+65-6123-4567", hours: "9:00 AM - 6:00 PM", availability: ["Achar", "Masala"], rating: 4.6, lat: 1.3521, lng: 103.8198 },
    { id: 3, name: "Tokyo Distributor", address: "Shinjuku, Tokyo, Japan", region: "Japan", phone: "+81-3-1234-5678", hours: "9:00 AM - 6:00 PM", availability: ["Achar", "Tea"], rating: 4.8, lat: 35.6762, lng: 139.6503 },
    { id: 4, name: "Delhi Distributor", address: "Connaught Place, Delhi, India", region: "India", phone: "+91-11-2345-6789", hours: "9:00 AM - 6:00 PM", availability: ["Achar", "Sukuti"], rating: 4.5, lat: 28.6139, lng: 77.2090 },
    { id: 5, name: "Dubai Distributor", address: "Business Bay, Dubai, UAE", region: "UAE", phone: "+971-4-123-4567", hours: "9:00 AM - 6:00 PM", availability: ["Achar", "Masala"], rating: 4.6, lat: 25.2048, lng: 55.2708 },
    { id: 6, name: "London Distributor", address: "Canary Wharf, London, UK", region: "UK", phone: "+44-20-1234-5678", hours: "9:00 AM - 6:00 PM", availability: ["Achar", "Tea"], rating: 4.7, lat: 51.5074, lng: -0.1278 },
    { id: 7, name: "New York Distributor", address: "Manhattan, New York, USA", region: "USA", phone: "+1-212-555-1234", hours: "9:00 AM - 6:00 PM", availability: ["Achar", "Sukuti", "Masala"], rating: 4.7, lat: 40.7128, lng: -74.0060 },
    { id: 8, name: "Sydney Distributor", address: "CBD, Sydney, Australia", region: "Australia", phone: "+61-2-1234-5678", hours: "9:00 AM - 6:00 PM", availability: ["Achar"], rating: 4.5, lat: -33.8688, lng: 151.2093 }
  ];

  useEffect(() => {
    setStores(distributors);
  }, []);

  const handleSearch = () => {
    if (!userLocation.trim()) return;
    setIsLoading(true);
    setTimeout(() => {
      const q = userLocation.toLowerCase();
      const results = distributors.filter((d) => (d.name + " " + d.address + " " + d.region).toLowerCase().includes(q));
      setStores(results);
      setIsLoading(false);
    }, 500);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  };

  return (
    <section className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-2 mb-4">
           
            <span className="text-orange-500 font-semibold uppercase tracking-wider text-sm">
              Find Distributors
            </span>
          </motion.div>
          
          <motion.h2 
            variants={itemVariants}
            className="text-4xl md:text-5xl font-black text-gray-800 mb-6"
          >
            Our Distributor <span className="text-orange-500">Network</span>
          </motion.h2>
          
          <motion.p 
            variants={itemVariants}
            className="text-lg text-gray-600 max-w-2xl mx-auto mb-10"
          >
            Discover where our distributors operate worldwide. Enter a city or country to search.
          </motion.p>
          
          {/* Location Search */}
          <motion.div variants={itemVariants} className="max-w-2xl mx-auto mb-16">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                value={userLocation}
                onChange={(e) => setUserLocation(e.target.value)}
                placeholder="Enter city or country (e.g., Shanghai, London)"
                className="flex-grow px-6 py-4 rounded-full text-black border-2 border-orange-200 focus:border-orange-500 focus:outline-none text-lg"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSearch}
                disabled={isLoading}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg transition-colors disabled:opacity-70"
              >
                {isLoading ? "Searching..." : "Search"}
              </motion.button>
            </div>
            <p className="text-gray-500 text-sm mt-3 text-left">
              Try: Shanghai, Singapore, London, New York, Dubai, Sydney
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className=" p-8 shadow-xl border border-orange-100 mb-16"
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Stores Worldwide</h3>
          <div className="relative rounded-2xl h-96 overflow-hidden">
            {(() => {
              const worldCenter = [20, 0] as any;
              return (
                <MapContainer
                  {...({ center: worldCenter, zoom: 2, style: { height: "100%", width: "100%" } } as any)}
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  {distributors.map((store, index) => (
                    <CircleMarker
                      key={store.id}
                      {...({ center: [store.lat, store.lng], radius: 8, pathOptions: { color: "#f97316", fillColor: "#f97316", fillOpacity: 0.8 } } as any)}
                    >
                      <Popup>
                        <div className="font-bold">{store.name}</div>
                        <div className="text-sm">{store.address}</div>
                      </Popup>
                    </CircleMarker>
                  ))}
                </MapContainer>
              );
            })()}
          </div>
         
        </motion.div>

        {/* Map Visualization - Conditional display for search results */}
        {stores.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-3xl p-8 shadow-xl border border-orange-100 mb-16"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">Our Distributors</h3>
            
            {/* Stores List */}
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {stores.map((store, index) => (
                <motion.div
                  key={store.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-3xl p-8 shadow-xl border border-orange-100 hover:border-orange-300 transition-all"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">{store.name}</h3>
                      <p className="text-gray-600 flex items-start">
                        <span className="mr-2 mt-1">📍</span>
                        <span>{store.address}</span>
                      </p>
                    </div>
                    <div className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-bold">
                      {store.region}
                    </div>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center">
                      <span className="text-gray-500 w-24">📞 Contact:</span>
                      <span className="font-medium">{store.phone}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <span className="text-gray-500 w-24">🕒 Hours:</span>
                      <span>{store.hours}</span>
                    </div>
                    
                    <div className="flex items-center">
                      <span className="text-gray-500 w-24">⭐ Rating:</span>
                      <div className="flex items-center">
                        <span className="font-bold mr-1">{store.rating}</span>
                        <span className="text-yellow-500">★</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-bold text-gray-700 mb-3">Available Products:</h4>
                    <div className="flex flex-wrap gap-2">
                      {store.availability.map((item: string, idx: number) => (
                        <span 
                          key={idx} 
                          className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-full font-semibold transition-colors"
                  >
                    Contact Distributor
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
        
        {/* Empty State */}
        {stores.length === 0 && !isLoading && userLocation && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="text-6xl mb-6">😢</div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">No Distributors Found</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              We couldn't find any distributors near "{userLocation}". Try another location or contact us for more information.
            </p>
          </motion.div>
        )}
        
        {/* Suggestion for popular searches */}
        {stores.length === 0 && !userLocation && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-8 bg-white/50 rounded-2xl max-w-3xl mx-auto"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-4">Popular Search Locations</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {["Shanghai", "Singapore", "London", "New York", "Dubai", "Sydney"].map((location, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setUserLocation(location);
                    setTimeout(() => handleSearch(), 300);
                  }}
                  className="bg-orange-100 hover:bg-orange-200 text-orange-800 px-4 py-2 rounded-full text-sm font-medium transition-colors"
                >
                  {location}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default NearbyStores;
