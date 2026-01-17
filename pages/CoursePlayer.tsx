import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, CheckCircle, MessageSquare, FileText, Play, Lock, Send, X, Download, Upload, FileUp, AlertCircle, Check, MoreVertical, ThumbsUp, Sparkles, Monitor, Edit3, Bookmark, Trash, RotateCcw } from 'lucide-react';
import { COURSES } from '../services/mockData';
import { askAiAssistant, summarizeLesson } from '../services/geminiService';
import { Button } from '../components/Common';
import { useApp } from '../context/Store';
import { Note, Comment, QuizQuestion } from '../types';

const CoursePlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useApp();
  const course = COURSES.find(c => c.id === id);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // State
  const [activeLesson, setActiveLesson] = useState(course?.sections[0]?.lessons[0]);
  const [activeTab, setActiveTab] = useState<'overview' | 'qa' | 'notes' | 'discussion'>('overview');
  
  // AI Chat State
  const [showAiChat, setShowAiChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [summary, setSummary] = useState('');
  const [loadingSummary, setLoadingSummary] = useState(false);

  // Notes State
  const [notes, setNotes] = useState<Note[]>([]);
  const [currentNote, setCurrentNote] = useState('');

  // Discussion State
  const [comments, setComments] = useState<Comment[]>([
    { id: '1', userId: 'u2', userName: 'Jane Doe', avatar: 'https://picsum.photos/205/205', text: 'This lesson was super clear! Thanks.', date: '2 hours ago', likes: 5 },
    { id: '2', userId: 'u3', userName: 'Bob Smith', avatar: 'https://picsum.photos/206/206', text: 'I got stuck at 4:20, can anyone explain?', date: '5 hours ago', likes: 2 }
  ]);
  const [newComment, setNewComment] = useState('');

  // Assignment State
  const [assignmentFile, setAssignmentFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'success'>('idle');

  // Quiz State
  const [quizScore, setQuizScore] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<number[]>([]);

  // Load persistence
  useEffect(() => {
    if (activeLesson?.id) {
        // Load notes
        const savedNotes = localStorage.getItem(`notes_${activeLesson.id}`);
        if(savedNotes) setNotes(JSON.parse(savedNotes));

        // Load video progress
        const savedTime = localStorage.getItem(`progress_${activeLesson.id}`);
        if(savedTime && videoRef.current) {
            videoRef.current.currentTime = parseFloat(savedTime);
        }

        // Reset states
        setSummary('');
        setQuizSubmitted(false);
        setQuizScore(0);
        setSelectedOptions(activeLesson.quizData ? new Array(activeLesson.quizData.length).fill(-1) : []);
        setAssignmentFile(null);
        setSubmissionStatus('idle');
    }
  }, [activeLesson]);

  if (!course) return <div className="p-8 text-center text-white">Course not found</div>;

  // --- Handlers ---

  const handleTimeUpdate = () => {
      if(videoRef.current) {
          localStorage.setItem(`progress_${activeLesson?.id}`, videoRef.current.currentTime.toString());
      }
  };

  const togglePiP = async () => {
    try {
        if (document.pictureInPictureElement) {
            await document.exitPictureInPicture();
        } else if (videoRef.current) {
            await videoRef.current.requestPictureInPicture();
        }
    } catch (error) {
        console.error(error);
    }
  };

  const handleSendMessage = async () => {
    if(!chatInput.trim()) return;
    const userMsg = chatInput;
    setChatInput('');
    setChatHistory(prev => [...prev, {role: 'user', text: userMsg}]);
    setIsTyping(true);
    const answer = await askAiAssistant(`Current Lesson: ${activeLesson?.title}.`, userMsg);
    setIsTyping(false);
    setChatHistory(prev => [...prev, {role: 'ai', text: answer || 'Sorry, I missed that.'}]);
  };

  const handleGenerateSummary = async () => {
    setLoadingSummary(true);
    const text = await summarizeLesson(activeLesson?.title || '');
    setSummary(text);
    setLoadingSummary(false);
  };

  const addNote = () => {
      if(!currentNote.trim()) return;
      const newNote: Note = {
          id: Date.now().toString(),
          timestamp: videoRef.current ? Math.floor(videoRef.current.currentTime) : 0,
          text: currentNote,
          lessonId: activeLesson?.id || ''
      };
      const updated = [newNote, ...notes];
      setNotes(updated);
      localStorage.setItem(`notes_${activeLesson?.id}`, JSON.stringify(updated));
      setCurrentNote('');
  };

  const jumpToTime = (seconds: number) => {
      if(videoRef.current) {
          videoRef.current.currentTime = seconds;
          videoRef.current.play();
      }
  };

  const postComment = () => {
      if(!newComment.trim() || !user) return;
      const comment: Comment = {
          id: Date.now().toString(),
          userId: user.id,
          userName: user.name,
          avatar: user.avatar || '',
          text: newComment,
          date: 'Just now',
          likes: 0
      };
      setComments([comment, ...comments]);
      setNewComment('');
  };

  const handleQuizSubmit = () => {
    if (!activeLesson?.quizData) return;
    let score = 0;
    activeLesson.quizData.forEach((q, idx) => {
        if (selectedOptions[idx] === q.correctIndex) score++;
    });
    setQuizScore(score);
    setQuizSubmitted(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
     if (e.target.files && e.target.files[0]) {
        setAssignmentFile(e.target.files[0]);
        setSubmissionStatus('idle');
     }
  };

  const handleUploadAssignment = () => {
     if (!assignmentFile) return;
     setUploading(true);
     setTimeout(() => {
        setUploading(false);
        setSubmissionStatus('success');
     }, 2000);
  };

  const formatTime = (seconds: number) => {
      const min = Math.floor(seconds / 60);
      const sec = Math.floor(seconds % 60);
      return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white overflow-hidden">
      {/* Header */}
      <div className="h-16 border-b border-gray-800 flex items-center justify-between px-6 flex-shrink-0 bg-gray-900 z-10">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-800 rounded-full transition-colors">
            <ChevronLeft />
          </button>
          <h1 className="font-bold text-lg truncate max-w-xl hidden md:block">{course.title}</h1>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-400">
          <Button variant="ghost" onClick={() => setShowAiChat(!showAiChat)} className={`text-xs ${showAiChat ? 'bg-primary text-white' : ''}`}>
             <Sparkles size={16} /> <span className="hidden sm:inline">AI Help</span>
          </Button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Main Player Area */}
        <div className="flex-1 flex flex-col relative">
          <div className="flex-1 bg-black flex items-center justify-center relative overflow-hidden group">
             
             {/* CONTENT RENDERER */}
             {activeLesson?.type === 'video' && (
               <>
                  <video 
                    ref={videoRef}
                    className="w-full h-full object-contain"
                    src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
                    controls
                    onTimeUpdate={handleTimeUpdate}
                  />
                   {/* PiP Button Overlay */}
                   <button 
                     onClick={togglePiP}
                     className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/80 rounded text-white opacity-0 group-hover:opacity-100 transition-opacity z-20"
                     title="Picture in Picture"
                   >
                       <Monitor size={20} />
                   </button>
               </>
             )}

             {activeLesson?.type === 'assignment' && (
                <div className="w-full h-full bg-gray-900 flex flex-col items-center justify-center p-8">
                   <div className="max-w-xl w-full bg-gray-800 rounded-xl p-8 border border-gray-700 shadow-2xl">
                      <div className="text-center mb-8">
                         <div className="w-16 h-16 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                            <FileUp size={32} />
                         </div>
                         <h2 className="text-2xl font-bold mb-2">Upload Assignment</h2>
                         <p className="text-gray-400">Please upload your solution for <span className="text-white font-semibold">"{activeLesson.title}"</span>.</p>
                      </div>

                      {submissionStatus === 'success' ? (
                         <div className="text-center py-8 animate-in fade-in zoom-in">
                            <div className="w-16 h-16 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                               <Check size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-green-500 mb-2">Submission Successful!</h3>
                            <Button variant="outline" onClick={() => setSubmissionStatus('idle')} className="border-gray-600 text-gray-300 hover:text-white">Upload Again</Button>
                         </div>
                      ) : (
                         <div className="space-y-6">
                            <div className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center hover:border-primary transition-colors cursor-pointer relative group">
                               <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" onChange={handleFileChange} />
                               <Upload size={32} className="mx-auto text-gray-500 mb-4 group-hover:text-primary transition-colors" />
                               {assignmentFile ? <p className="font-bold text-white">{assignmentFile.name}</p> : <p className="font-medium text-gray-300">Click to upload</p>}
                            </div>
                            <Button onClick={handleUploadAssignment} disabled={!assignmentFile || uploading} className="w-full">
                               {uploading ? 'Uploading...' : 'Submit Assignment'}
                            </Button>
                         </div>
                      )}
                   </div>
                </div>
             )}

             {activeLesson?.type === 'quiz' && (
                <div className="w-full h-full bg-gray-900 flex items-center justify-center p-4">
                   <div className="max-w-2xl w-full bg-white text-gray-900 rounded-xl shadow-2xl overflow-hidden">
                       <div className="bg-primary p-6 text-white flex justify-between items-center">
                           <h2 className="text-2xl font-bold">Quiz: {activeLesson.title}</h2>
                           {quizSubmitted && <span className="bg-white text-primary px-3 py-1 rounded-full font-bold">Score: {quizScore}/{activeLesson.quizData?.length}</span>}
                       </div>
                       
                       <div className="p-8 max-h-[60vh] overflow-y-auto">
                           {activeLesson.quizData && activeLesson.quizData.length > 0 ? (
                               <div className="space-y-8">
                                   {activeLesson.quizData.map((q, qIdx) => (
                                       <div key={q.id}>
                                           <p className="font-bold text-lg mb-4">{qIdx + 1}. {q.question}</p>
                                           <div className="space-y-2">
                                               {q.options.map((opt, oIdx) => {
                                                   let btnClass = "w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors";
                                                   if (quizSubmitted) {
                                                       if (oIdx === q.correctIndex) btnClass = "w-full text-left p-3 rounded-lg border border-green-500 bg-green-50 text-green-700 font-bold";
                                                       else if (selectedOptions[qIdx] === oIdx && oIdx !== q.correctIndex) btnClass = "w-full text-left p-3 rounded-lg border border-red-500 bg-red-50 text-red-700";
                                                   } else if (selectedOptions[qIdx] === oIdx) {
                                                       btnClass = "w-full text-left p-3 rounded-lg border border-primary bg-indigo-50 text-primary font-bold";
                                                   }
                                                   return (
                                                       <button 
                                                        key={oIdx}
                                                        disabled={quizSubmitted}
                                                        onClick={() => {
                                                            const newOpts = [...selectedOptions];
                                                            newOpts[qIdx] = oIdx;
                                                            setSelectedOptions(newOpts);
                                                        }}
                                                        className={btnClass}
                                                       >
                                                           {opt}
                                                       </button>
                                                   );
                                               })}
                                           </div>
                                       </div>
                                   ))}
                               </div>
                           ) : (
                               <div className="text-center py-10">No questions available for this quiz.</div>
                           )}
                       </div>
                       
                       <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
                           {quizSubmitted ? (
                               <Button onClick={() => { setQuizSubmitted(false); setSelectedOptions([]); setQuizScore(0); }}>Retry Quiz <RotateCcw size={16}/></Button>
                           ) : (
                               <Button onClick={handleQuizSubmit} disabled={selectedOptions.includes(-1)}>Submit Answers</Button>
                           )}
                       </div>
                   </div>
                </div>
             )}

          </div>
          
          {/* Tabs under content */}
          <div className="h-72 bg-gray-900 border-t border-gray-800 flex flex-col">
             <div className="flex border-b border-gray-800 px-6 overflow-x-auto">
                 {['overview', 'notes', 'discussion', 'resources'].map(tab => (
                     <button 
                        key={tab}
                        onClick={() => setActiveTab(tab as any)} 
                        className={`py-4 mr-6 text-sm font-bold border-b-2 capitalize whitespace-nowrap ${activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-gray-400 hover:text-white'}`}
                    >
                        {tab}
                     </button>
                 ))}
             </div>
             
             <div className="flex-1 overflow-y-auto p-6">
                {activeTab === 'overview' && (
                   <div>
                      <div className="flex justify-between items-start mb-4">
                        <h2 className="text-xl font-bold">{activeLesson?.title}</h2>
                        {activeLesson?.type === 'video' && (
                            <Button variant="outline" onClick={handleGenerateSummary} disabled={loadingSummary} className="text-xs py-1 h-8">
                                {loadingSummary ? 'Thinking...' : <><Sparkles size={14}/> AI Summarize</>}
                            </Button>
                        )}
                      </div>
                      
                      {summary && (
                          <div className="mb-6 p-4 bg-gray-800/50 rounded-lg border border-primary/30">
                              <h4 className="text-xs font-bold text-primary mb-2 uppercase flex items-center gap-1"><Sparkles size={12}/> AI Summary</h4>
                              <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">{summary}</p>
                          </div>
                      )}

                      <p className="text-gray-400 text-sm leading-relaxed">
                        In this lesson, we will cover the fundamental concepts necessary to proceed with the advanced modules. Make sure to take notes and complete the quiz at the end.
                      </p>
                   </div>
                )}

                {activeTab === 'notes' && (
                    <div className="h-full flex flex-col">
                         <div className="flex gap-2 mb-4">
                             <input 
                                type="text" 
                                value={currentNote}
                                onChange={(e) => setCurrentNote(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && addNote()}
                                placeholder={`Add note at ${videoRef.current ? formatTime(videoRef.current.currentTime) : '0:00'}...`}
                                className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-sm outline-none focus:border-primary text-white"
                             />
                             <Button onClick={addNote} disabled={!currentNote.trim()}><Edit3 size={16}/></Button>
                         </div>
                         <div className="space-y-3">
                             {notes.filter(n => n.lessonId === activeLesson?.id).length === 0 && (
                                 <p className="text-gray-500 text-sm text-center mt-4">No notes taken yet.</p>
                             )}
                             {notes.filter(n => n.lessonId === activeLesson?.id).map(note => (
                                 <div key={note.id} onClick={() => jumpToTime(note.timestamp)} className="bg-gray-800 p-3 rounded-lg cursor-pointer hover:bg-gray-700 transition-colors group">
                                     <div className="flex justify-between items-start">
                                         <span className="text-primary text-xs font-bold font-mono bg-primary/10 px-1.5 py-0.5 rounded">{formatTime(note.timestamp)}</span>
                                         <button onClick={(e) => { e.stopPropagation(); setNotes(notes.filter(n => n.id !== note.id)); localStorage.setItem(`notes_${activeLesson?.id}`, JSON.stringify(notes.filter(n => n.id !== note.id))); }} className="text-gray-500 hover:text-red-400 opacity-0 group-hover:opacity-100"><Trash size={12}/></button>
                                     </div>
                                     <p className="text-sm mt-1">{note.text}</p>
                                 </div>
                             ))}
                         </div>
                    </div>
                )}

                {activeTab === 'discussion' && (
                    <div>
                        <div className="mb-6 flex gap-3">
                             <img src={user?.avatar || 'https://via.placeholder.com/40'} className="w-10 h-10 rounded-full" />
                             <div className="flex-1">
                                 <textarea 
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder="Add a comment..." 
                                    className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 text-sm outline-none focus:border-primary text-white resize-none h-20"
                                 />
                                 <div className="flex justify-end mt-2">
                                     <Button onClick={postComment} disabled={!newComment.trim()} className="py-1 px-4 text-xs">Post</Button>
                                 </div>
                             </div>
                        </div>
                        <div className="space-y-6">
                            {comments.map(comment => (
                                <div key={comment.id} className="flex gap-3">
                                    <img src={comment.avatar} className="w-10 h-10 rounded-full" />
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-bold text-sm">{comment.userName}</span>
                                            <span className="text-xs text-gray-500">{comment.date}</span>
                                        </div>
                                        <p className="text-sm text-gray-300">{comment.text}</p>
                                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                                            <button className="flex items-center gap-1 hover:text-white"><ThumbsUp size={12}/> {comment.likes}</button>
                                            <button className="hover:text-white">Reply</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
             </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="w-80 border-l border-gray-800 bg-gray-900 flex flex-col hidden lg:flex">
          <div className="p-4 border-b border-gray-800 font-bold text-gray-200">
             Course Content
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
             {course.sections.map((section, idx) => (
                <div key={section.id}>
                   <div className="bg-gray-800/50 px-4 py-3 text-sm font-semibold text-gray-300">
                      Section {idx + 1}: {section.title}
                   </div>
                   <div>
                      {section.lessons.map(lesson => (
                         <div 
                           key={lesson.id} 
                           onClick={() => setActiveLesson(lesson)}
                           className={`px-4 py-3 flex items-start gap-3 cursor-pointer hover:bg-gray-800 transition-colors ${activeLesson?.id === lesson.id ? 'bg-gray-800 border-l-4 border-primary' : ''}`}
                         >
                            <div className="mt-1">
                               {lesson.isCompleted ? <CheckCircle size={16} className="text-green-500" /> : <div className="w-4 h-4 rounded-full border border-gray-500"></div>}
                            </div>
                            <div>
                               <p className={`text-sm ${activeLesson?.id === lesson.id ? 'text-white' : 'text-gray-400'}`}>{lesson.title}</p>
                               <span className="text-xs text-gray-600 flex items-center gap-1 mt-1">
                                 {lesson.type === 'video' && <Play size={10}/>}
                                 {lesson.type === 'assignment' && <FileUp size={10}/>}
                                 {lesson.type === 'quiz' && <AlertCircle size={10}/>}
                                 <span className="ml-1">{lesson.duration}</span>
                               </span>
                            </div>
                         </div>
                      ))}
                   </div>
                </div>
             ))}
          </div>
        </div>
      </div>

      {/* AI Chat Modal */}
      {showAiChat && (
        <div className="absolute right-4 bottom-20 w-80 h-96 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-xl shadow-2xl flex flex-col overflow-hidden animate-slide-up z-50">
           <div className="bg-primary text-white p-3 flex justify-between items-center">
              <span className="font-bold text-sm flex items-center gap-2"><Sparkles size={16}/> AI Tutor</span>
              <button onClick={() => setShowAiChat(false)}><X size={16}/></button>
           </div>
           <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-gray-900">
              {chatHistory.length === 0 && (
                <div className="text-center text-gray-500 text-xs mt-4">
                   Ask anything about this lesson!
                </div>
              )}
              {chatHistory.map((msg, i) => (
                 <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-lg p-2 text-sm ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700 dark:text-white'}`}>
                       {msg.text}
                    </div>
                 </div>
              ))}
              {isTyping && <div className="text-xs text-gray-400 italic">AI is thinking...</div>}
           </div>
           <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
              <div className="flex gap-2">
                 <input 
                  type="text" 
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask a question..." 
                  className="flex-1 text-sm border border-gray-300 dark:border-gray-600 rounded-md px-2 py-1 outline-none focus:border-primary bg-transparent text-gray-900 dark:text-white"
                 />
                 <button onClick={handleSendMessage} className="p-1.5 bg-primary text-white rounded-md hover:bg-indigo-700">
                    <Send size={16} />
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default CoursePlayer;