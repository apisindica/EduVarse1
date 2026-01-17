import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Download, Share2, Award, CheckCircle } from 'lucide-react';
import { CERTIFICATES } from '../services/mockData';
import { Button } from '../components/Common';

const CertificateView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const cert = CERTIFICATES.find(c => c.id === id);

  if (!cert) return <div className="p-10 text-center">Certificate not found.</div>;

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <div className="max-w-4xl w-full">
         <div className="flex justify-between items-center mb-6">
            <Button variant="ghost" onClick={() => navigate(-1)}>← Back</Button>
            <div className="flex gap-2">
               <Button variant="outline"><Share2 size={16}/> Share</Button>
               <Button><Download size={16}/> Download PDF</Button>
            </div>
         </div>

         {/* Certificate Container */}
         <div className="bg-white p-1 border-8 border-double border-gray-200 shadow-2xl relative">
            <div className="border-[16px] border-primary/5 p-12 text-center relative overflow-hidden">
               {/* Background Pattern */}
               <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
                  <Award size={400} />
               </div>

               {/* Content */}
               <div className="relative z-10">
                  <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 text-white shadow-lg">
                     <Award size={40} />
                  </div>
                  
                  <h1 className="text-5xl font-serif font-bold text-gray-800 mb-2">Certificate of Completion</h1>
                  <p className="text-gray-500 uppercase tracking-widest mb-12">This is to certify that</p>
                  
                  <h2 className="text-4xl font-bold text-primary mb-2 font-serif italic border-b-2 border-gray-200 inline-block px-12 pb-2">
                     {cert.studentName}
                  </h2>
                  
                  <p className="text-gray-600 mt-8 text-lg">Has successfully completed the course</p>
                  <h3 className="text-2xl font-bold text-gray-900 mt-2 mb-12">{cert.courseName}</h3>

                  <div className="grid grid-cols-2 gap-20 max-w-2xl mx-auto mt-16 text-left">
                     <div className="text-center">
                        <div className="border-b border-gray-400 pb-2 mb-2 font-handwriting text-2xl text-gray-700">{cert.instructorName}</div>
                        <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Instructor</p>
                     </div>
                     <div className="text-center">
                        <div className="border-b border-gray-400 pb-2 mb-2 text-gray-700">{cert.issueDate}</div>
                        <p className="text-xs text-gray-500 uppercase font-bold tracking-wider">Date Issued</p>
                     </div>
                  </div>

                  <div className="mt-16 text-xs text-gray-400">
                     <p>Certificate ID: {cert.verificationCode}</p>
                     <p className="mt-1 flex items-center justify-center gap-1">
                        <CheckCircle size={10} /> Verified by EduVarse LMS
                     </p>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default CertificateView;