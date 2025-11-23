import React, { useState } from 'react';
import { X, Upload, Home, MapPin } from 'lucide-react';
import { Property, PropertyStatus } from '../types';

interface PropertyFormProps {
  onClose: () => void;
  onSubmit: (property: Partial<Property>) => void;
  ownerId: string;
}

const PropertyForm: React.FC<PropertyFormProps> = ({ onClose, onSubmit, ownerId }) => {
  const [formData, setFormData] = useState({
    title: '',
    address: '',
    city: 'Nairobi',
    price: '',
    bedrooms: '',
    bathrooms: '',
    sqft: '',
    type: 'Apartment',
    description: '',
    amenities: '',
    imageUrl: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newProperty: Partial<Property> = {
      ...formData,
      id: Date.now().toString(),
      price: Number(formData.price),
      bedrooms: Number(formData.bedrooms),
      bathrooms: Number(formData.bathrooms),
      sqft: Number(formData.sqft),
      status: PropertyStatus.AVAILABLE,
      ownerId: ownerId,
      rating: 0,
      type: formData.type as Property['type'],
      amenities: formData.amenities.split(',').map(s => s.trim()),
      imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'
    };
    onSubmit(newProperty);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex justify-between items-center p-6 border-b border-slate-100">
          <h2 className="text-xl font-bold text-slate-800">List New Property</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X className="w-5 h-5 text-slate-500" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Property Title</label>
              <input required type="text" placeholder="e.g. Modern 2-Bed in Kilimani" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none" 
                value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">City</label>
              <select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})}>
                <option>Nairobi</option>
                <option>Mombasa</option>
                <option>Kisumu</option>
                <option>Nakuru</option>
                <option>Eldoret</option>
              </select>
            </div>

            <div>
               <label className="block text-sm font-semibold text-slate-700 mb-2">Address</label>
               <input required type="text" placeholder="Street Name" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                 value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
            </div>

            <div>
               <label className="block text-sm font-semibold text-slate-700 mb-2">Price (KES/mo)</label>
               <input required type="number" placeholder="50000" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                 value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Type</label>
              <select className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Bungalow</option>
                <option>Studio</option>
                <option>Office</option>
              </select>
            </div>

            <div className="grid grid-cols-3 gap-4 md:col-span-2">
               <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Bedrooms</label>
                  <input required type="number" className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                    value={formData.bedrooms} onChange={e => setFormData({...formData, bedrooms: e.target.value})} />
               </div>
               <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Bathrooms</label>
                  <input required type="number" className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                    value={formData.bathrooms} onChange={e => setFormData({...formData, bathrooms: e.target.value})} />
               </div>
               <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1">Sqft</label>
                  <input required type="number" className="w-full px-3 py-2 border border-slate-200 rounded-lg"
                    value={formData.sqft} onChange={e => setFormData({...formData, sqft: e.target.value})} />
               </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Image URL</label>
              <div className="flex gap-2">
                 <input type="text" placeholder="https://..." className="flex-1 px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                   value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} />
                 <button type="button" className="px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-600">
                    <Upload className="w-5 h-5" />
                 </button>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Amenities (comma separated)</label>
              <input type="text" placeholder="Gym, Pool, WiFi, Backup Generator" className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                value={formData.amenities} onChange={e => setFormData({...formData, amenities: e.target.value})} />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
              <textarea rows={3} className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none resize-none"
                value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
             <button type="button" onClick={onClose} className="px-6 py-2.5 text-slate-600 font-medium hover:bg-slate-50 rounded-lg transition-colors">Cancel</button>
             <button type="submit" className="px-6 py-2.5 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition-colors shadow-lg shadow-primary-600/20">Create Listing</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PropertyForm;