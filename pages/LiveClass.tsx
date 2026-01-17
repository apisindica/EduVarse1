import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Mic, MicOff, Video, VideoOff, PhoneOff, MessageSquare, Users, Hand, Share, Settings } from 'lucide-react';
import { LIVE_SESSIONS } from '../services/mockData';

const LiveClass = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const session = LIVE_SESSIONS.find(s => s.id === id) || LIVE_SESSIONS[0]; // Fallback for demo
  
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [chatOpen, setChatOpen] = useState(true);

  return (
    <div className="h-screen bg-gray-900 flex flex-col text-white">
      {/* Header */}
      <div className="h-16 border-b border-gray-800 flex items-center justify-between px-6 bg-gray-900 z-10">
         <div className="flex items-center gap-2">
            <span className="bg-red-600 text-xs font-bold px-2 py-0.5 rounded animate-pulse">LIVE</span>
            <h1 className="font-bold text-lg">{session.title}</h1>
         </div>
         <div className="flex items-center gap-4 text-sm text-gray-400">
             <span>{session.duration}</span>
         </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
         {/* Main Video Area */}
         <div className="flex-1 bg-black relative p-4 flex items-center justify-center">
            {/* Instructor Video */}
            <div className="w-full h-full relative rounded-xl overflow-hidden bg-gray-800">
               <img src="https://picsum.photos/1200/800?grayscale" className="w-full h-full object-cover opacity-80" />
               <div className="absolute bottom-4 left-4 bg-black/60 px-3 py-1 rounded-lg text-sm font-medium">
                  {session.instructorName} (Instructor)
               </div>
               
               {/* User Video (PIP) */}
               {videoOn && (
                  <div className="absolute top-4 right-4 w-48 h-32 bg-gray-900 rounded-lg border border-gray-700 overflow-hidden shadow-xl">
                     <img src="https://picsum.photos/200/200" className="w-full h-full object-cover" />
                     <div className="absolute bottom-2 left-2 text-xs bg-black/50 px-1 rounded">You</div>
                  </div>
               )}
            </div>
         </div>

         {/* Chat/Participants Sidebar */}
         {chatOpen && (
            <div className="w-80 bg-gray-800 border-l border-gray-700 flex flex-col">
               <div className="flex border-b border-gray-700">
                  <button className="flex-1 py-3 text-sm font-bold border-b-2 border-primary">Chat</button>
                  <button className="flex-1 py-3 text-sm font-bold text-gray-400 hover:text-white">Participants (24)</button>
               </div>
               <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  <div className="flex gap-2">
                     <div className="w-8 h-8 rounded-full bg-blue-500 flex-shrink-0"></div>
                     <div>
                        <p className="text-xs text-gray-400 font-bold">John Doe <span className="text-[10px] font-normal">10:02 AM</span></p>
                        <p className="text-sm">Can you explain React.memo again?</p>
                     </div>
                  </div>
                  <div className="flex gap-2">
                     <div className="w-8 h-8 rounded-full bg-purple-500 flex-shrink-0"></div>
                     <div>
                        <p className="text-xs text-gray-400 font-bold">Instructor <span className="text-[10px] font-normal">10:05 AM</span></p>
                        <p className="text-sm">Sure, let's look at a code example.</p>
                     </div>
                  </div>
               </div>
               <div className="p-4 border-t border-gray-700">
                  <div className="relative">
                     <input type="text" placeholder="Type a message..." className="w-full bg-gray-700 rounded-full px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-primary" />
                  </div>
               </div>
            </div>
         )}
      </div>

      {/* Controls Footer */}
      <div className="h-20 bg-gray-900 border-t border-gray-800 flex items-center justify-center gap-4">
         <button onClick={() => setMicOn(!micOn)} className={`p-4 rounded-full ${micOn ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-500 hover:bg-red-600'}`}>
            {micOn ? <Mic size={20} /> : <MicOff size={20} />}
         </button>
         <button onClick={() => setVideoOn(!videoOn)} className={`p-4 rounded-full ${videoOn ? 'bg-gray-700 hover:bg-gray-600' : 'bg-red-500 hover:bg-red-600'}`}>
            {videoOn ? <Video size={20} /> : <VideoOff size={20} />}
         </button>
         <button className="p-4 rounded-full bg-gray-700 hover:bg-gray-600">
            <Hand size={20} />
         </button>
         <button className="p-4 rounded-full bg-gray-700 hover:bg-gray-600">
            <Share size={20} />
         </button>
         <button onClick={() => setChatOpen(!chatOpen)} className={`p-4 rounded-full ${chatOpen ? 'bg-primary text-white' : 'bg-gray-700 text-white'}`}>
            <MessageSquare size={20} />
         </button>
         <div className="w-px h-8 bg-gray-700 mx-2"></div>
         <button onClick={() => navigate(-1)} className="px-6 py-3 bg-red-600 hover:bg-red-700 rounded-full font-bold text-sm flex items-center gap-2">
            <PhoneOff size={18} /> Leave
         </button>
      </div>
    </div>
  );
};

export default LiveClass;