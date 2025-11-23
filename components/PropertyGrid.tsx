import React, { useState } from 'react';
import { Property, PropertyStatus } from '../types';
import { MapPin, Bed, Bath, Maximize, Heart, Search, Filter, SlidersHorizontal, MessageSquare } from 'lucide-react';
import { CURRENCY_SYMBOL } from '../constants';

interface PropertyGridProps {
  properties: Property[];
  onViewDetails?: (property: Property) => void;
  onMessage?: (propertyId: string) => void;
}

const PropertyGrid: React.FC<PropertyGridProps> = ({ properties, onViewDetails, onMessage }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cityFilter, setCityFilter] = useState('All');

  const filteredProperties = properties.filter(property => {
    const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          property.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCity = cityFilter === 'All' || property.city === cityFilter;
    return matchesSearch && matchesCity;
  });

  const cities = ['All', ...new Set(properties.map(p => p.city))];

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center">
         <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by location, name, or street..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
            />
         </div>
         <div className="flex gap-2 w-full md:w-auto">
             <div className="relative min-w-[140px]">
               <select 
                 value={cityFilter}
                 onChange={(e) => setCityFilter(e.target.value)}
                 className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-2.5 px-4 pr-8 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
               >
                 {cities.map(city => <option key={city} value={city}>{city}</option>)}
               </select>
               <MapPin className="absolute right-3 top-3 h-4 w-4 text-slate-400 pointer-events-none" />
             </div>
             <button className="flex items-center justify-center px-4 py-2.5 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 font-medium">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                Filters
             </button>
         </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProperties.length > 0 ? (
          filteredProperties.map((property) => (
            <div key={property.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-all duration-300 group">
              <div className="relative h-56 overflow-hidden cursor-pointer" onClick={() => onViewDetails && onViewDetails(property)}>
                <img 
                  src={property.imageUrl} 
                  alt={property.title} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full cursor-pointer hover:text-red-500 hover:bg-white transition-colors shadow-sm">
                  <Heart className="w-5 h-5" />
                </div>
                <div className="absolute top-3 left-3">
                  <span className={`
                    px-3 py-1 text-xs font-bold uppercase tracking-wide rounded-md shadow-sm
                    ${property.status === PropertyStatus.AVAILABLE ? 'bg-green-500 text-white' : 
                      property.status === PropertyStatus.OCCUPIED ? 'bg-slate-800 text-white' : 'bg-amber-500 text-white'}
                  `}>
                    {property.status}
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-5 pt-12">
                  <p className="text-white font-bold text-xl">{CURRENCY_SYMBOL} {property.price.toLocaleString()}<span className="text-sm font-medium text-white/80">/mo</span></p>
                </div>
              </div>
              
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-800 mb-1 truncate leading-tight group-hover:text-primary-600 transition-colors cursor-pointer" onClick={() => onViewDetails && onViewDetails(property)}>
                    {property.title}
                </h3>
                <div className="flex items-center text-slate-500 text-sm mb-4">
                  <MapPin className="w-4 h-4 mr-1 text-primary-500" />
                  {property.address}, {property.city}
                </div>
                
                <div className="flex justify-between items-center py-4 border-t border-slate-100">
                  <div className="flex flex-col items-center text-slate-600 text-xs">
                    <div className="flex items-center font-semibold text-sm mb-1 text-slate-800">
                       <Bed className="w-4 h-4 mr-1.5" /> {property.bedrooms}
                    </div>
                    Beds
                  </div>
                  <div className="w-px h-8 bg-slate-100"></div>
                  <div className="flex flex-col items-center text-slate-600 text-xs">
                    <div className="flex items-center font-semibold text-sm mb-1 text-slate-800">
                       <Bath className="w-4 h-4 mr-1.5" /> {property.bathrooms}
                    </div>
                    Baths
                  </div>
                  <div className="w-px h-8 bg-slate-100"></div>
                  <div className="flex flex-col items-center text-slate-600 text-xs">
                     <div className="flex items-center font-semibold text-sm mb-1 text-slate-800">
                        <Maximize className="w-4 h-4 mr-1.5" /> {property.sqft}
                     </div>
                     Sqft
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                   <button 
                     onClick={() => onViewDetails && onViewDetails(property)}
                     className="flex-1 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20"
                   >
                     View Details
                   </button>
                   <button 
                     onClick={() => onMessage && onMessage(property.id)}
                     className="px-3 py-2.5 border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 flex items-center justify-center"
                   >
                     <MessageSquare className="w-4 h-4" />
                   </button>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center">
             <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
               <Search className="w-10 h-10 text-slate-300" />
             </div>
             <h3 className="text-lg font-medium text-slate-900">No properties found</h3>
             <p className="text-slate-500">Try adjusting your search filters.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PropertyGrid;