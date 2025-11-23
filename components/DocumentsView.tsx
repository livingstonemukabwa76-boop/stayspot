import React from 'react';
import { FileText, Download, Eye, File, Calendar } from 'lucide-react';
import { MOCK_DOCUMENTS } from '../constants';

const DocumentsView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
         <div>
            <h2 className="text-2xl font-bold text-slate-800">My Documents</h2>
            <p className="text-slate-500">Access your leases, receipts, and contracts</p>
         </div>
         <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800">Upload Document</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {MOCK_DOCUMENTS.map(doc => (
           <div key={doc.id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-all group">
             <div className="flex items-start justify-between mb-4">
               <div className={`p-3 rounded-xl ${doc.type === 'Lease' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                 <FileText className="w-6 h-6" />
               </div>
               <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md font-medium">{doc.type}</span>
             </div>
             
             <h3 className="font-bold text-slate-800 mb-1">{doc.title}</h3>
             <div className="flex items-center text-xs text-slate-400 mb-4">
                <Calendar className="w-3 h-3 mr-1" /> {doc.dateUploaded}
             </div>

             <div className="flex gap-2 mt-auto">
               <button className="flex-1 py-2 rounded-lg border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 flex items-center justify-center">
                  <Eye className="w-4 h-4 mr-2" /> View
               </button>
               <button className="flex-1 py-2 rounded-lg bg-primary-50 text-primary-600 text-sm font-medium hover:bg-primary-100 flex items-center justify-center">
                  <Download className="w-4 h-4 mr-2" /> Download
               </button>
             </div>
           </div>
         ))}
         
         {/* Placeholder for upload */}
         <div className="border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center p-6 text-slate-400 hover:border-primary-400 hover:text-primary-500 hover:bg-primary-50/50 transition-all cursor-pointer min-h-[200px]">
            <UploadIcon className="w-8 h-8 mb-2" />
            <p className="font-medium">Upload New File</p>
            <p className="text-xs">PDF, JPG, or PNG</p>
         </div>
      </div>
    </div>
  );
};

const UploadIcon = ({className}: {className?: string}) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

export default DocumentsView;