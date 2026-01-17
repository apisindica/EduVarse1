import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from 'recharts';
import { BookOpen, Award, Flame, PlayCircle, Video, ArrowRight, Download, Calendar } from 'lucide-react';
import { useApp } from '../context/Store';
import { CERTIFICATES, LIVE_SESSIONS } from '../services/mockData';
import { Button } from '../components/Common';
import { generateStudyPlan } from '../services/geminiService';

const COLORS = ['#4F46E5', '#10B981', '#F59E0B', '#EF4444'];

const StudentDashboard = () => {
  const { user, courses } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('courses');

  // AI Planner State
  const [topic, setTopic] = useState('');
  const [plan, setPlan] = useState('');
  const [loadingPlan, setLoadingPlan] = useState(false);

  const handleGeneratePlan = async () => {
    if(!topic) return;
    setLoadingPlan(true);
    const result = await generateStudyPlan(topic, 'Master basics', '4 weeks');
    setPlan(result);
    setLoadingPlan(false);
  };

  const activityData = [
    { name: 'Mon', hours: 2 },
    { name: 'Tue', hours: 3.5 },
    { name: 'Wed', hours: 1 },
    { name: 'Thu', hours: 4 },
    { name: 'Fri', hours: 2.5 },
    { name: 'Sat', hours: 5 },
    { name: 'Sun', hours: 3 },
  ];

  const progressData = [
    { name: 'Completed', value: 1 },
    { name: 'In Progress', value: 3 },
    { name: 'Not Started', value: 0 },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Welcome & Stats */}
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-2xl font-bold mb-2">Welcome back, {user?.name}!</h1>
            <p className="opacity-90 mb-6">You've learned for <span className="font-bold text-yellow-300">24 hours</span> this week. Keep up the great work!</p>
            <Button onClick={() => setActiveTab('courses')} variant="secondary" className="shadow-lg">
              Resume Learning
            </Button>
          </div>
          <Award className="absolute right-4 bottom-4 text-white/10 w-32 h-32" />
        </div>
        
        <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0">
           <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 min-w-[140px] flex flex-col items-center justify-center">
              <div className="bg-orange-100 p-2 rounded-full text-orange-600 mb-2">
                <Flame size={20} />
              </div>
              <span className="text-2xl font-bold text-gray-800 dark:text-white">{user?.stats?.streak}</span>
              <span className="text-xs text-gray-500 font-medium uppercase">Day Streak</span>
           </div>
           <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 min-w-[140px] flex flex-col items-center justify-center">
              <div className="bg-blue-100 p-2 rounded-full text-blue-600 mb-2">
                <BookOpen size={20} />
              </div>
              <span className="text-2xl font-bold text-gray-800 dark:text-white">{user?.stats?.coursesEnrolled}</span>
              <span className="text-xs text-gray-500 font-medium uppercase">Courses</span>
           </div>
            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 min-w-[140px] flex flex-col items-center justify-center">
              <div className="bg-green-100 p-2 rounded-full text-green-600 mb-2">
                <Award size={20} />
              </div>
              <span className="text-2xl font-bold text-gray-800 dark:text-white">{user?.stats?.badges}</span>
              <span className="text-xs text-gray-500 font-medium uppercase">Badges</span>
           </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="flex-1 space-y-6">
          {/* Tabs */}
          <div className="flex border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-t-xl px-4 pt-4 overflow-x-auto">
             <button onClick={() => setActiveTab('courses')} className={`pb-3 px-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'courses' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>My Courses</button>
             <button onClick={() => setActiveTab('ai-plan')} className={`pb-3 px-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'ai-plan' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>AI Study Plan</button>
             <button onClick={() => setActiveTab('live')} className={`pb-3 px-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'live' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Live Classes</button>
             <button onClick={() => setActiveTab('certificates')} className={`pb-3 px-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeTab === 'certificates' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700'}`}>Certificates</button>
          </div>

          {/* Courses Tab */}
          {activeTab === 'courses' && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-b-xl rounded-tr-xl shadow-sm border border-gray-100 dark:border-gray-700 border-t-0 space-y-6">
               <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2"><PlayCircle size={20} className="text-primary"/> Continue Watching</h3>
                  {courses.length > 0 ? (
                    <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-xl border border-gray-100 dark:border-gray-700 flex gap-4 items-center group cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors" onClick={() => navigate(`/course/${courses[0].id}`)}>
                       <div className="w-40 h-24 rounded-lg overflow-hidden relative flex-shrink-0">
                          <img src={courses[0].thumbnail} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                             <PlayCircle className="text-white opacity-80 group-hover:scale-110 transition-transform" size={32} />
                          </div>
                          <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-700">
                             <div className="h-full bg-red-500" style={{width: '65%'}}></div>
                          </div>
                       </div>
                       <div className="flex-1">
                          <h4 className="font-bold text-gray-900 dark:text-white mb-1">{courses[0].title}</h4>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Lesson: {courses[0].sections?.[0]?.lessons?.[0]?.title || 'Intro'}</p>
                          <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded font-bold">Resume</span>
                       </div>
                    </div>
                  ) : <p className="text-gray-500">No courses enrolled.</p>}
               </div>

               <div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">All Enrolled Courses</h3>
                  <div className="space-y-4">
                     {courses.slice(0, 3).map(course => (
                       <div key={course.id} className="flex gap-4 border-b border-gray-100 dark:border-gray-700 pb-4 last:border-0 last:pb-0 group">
                          <div className="w-24 h-16 rounded-lg overflow-hidden flex-shrink-0 relative">
                            <img src={course.thumbnail} className="w-full h-full object-cover" alt={course.title} />
                          </div>
                          <div className="flex-1">
                             <h3 className="font-bold text-sm text-gray-900 dark:text-white group-hover:text-primary cursor-pointer" onClick={() => navigate(`/course/${course.id}`)}>{course.title}</h3>
                             <div className="w-full bg-gray-200 dark:bg-gray-700 h-1.5 rounded-full mt-2 overflow-hidden">
                                <div className="bg-secondary h-full rounded-full" style={{ width: `${Math.random() * 100}%` }}></div>
                             </div>
                          </div>
                       </div>
                     ))}
                  </div>
               </div>
            </div>
          )}

          {/* AI Plan Tab */}
          {activeTab === 'ai-plan' && (
             <div className="bg-white dark:bg-gray-800 p-6 rounded-b-xl rounded-tr-xl shadow-sm border border-gray-100 dark:border-gray-700 border-t-0">
                <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">Generate Your Personalized Study Path</h3>
                <div className="flex gap-2 mb-4">
                   <input 
                    type="text" 
                    value={topic} 
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="What do you want to learn? e.g. Advanced TypeScript" 
                    className="flex-1 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 outline-none focus:border-primary bg-transparent text-gray-900 dark:text-white"
                  />
                  <Button onClick={handleGeneratePlan} disabled={loadingPlan}>
                    {loadingPlan ? 'Thinking...' : 'Generate Plan'}
                  </Button>
                </div>
                {plan && (
                  <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded-lg text-sm whitespace-pre-line border border-gray-200 dark:border-gray-700 max-h-96 overflow-y-auto text-gray-800 dark:text-gray-300">
                    {plan}
                  </div>
                )}
             </div>
          )}

          {/* Live Classes Tab */}
          {activeTab === 'live' && (
            <div className="bg-white dark:bg-gray-800 p-6 rounded-b-xl rounded-tr-xl shadow-sm border border-gray-100 dark:border-gray-700 border-t-0">
               <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-white"><Video size={20} className="text-red-500" /> Upcoming Live Sessions</h3>
               <div className="space-y-4">
                  {LIVE_SESSIONS.map(session => (
                     <div key={session.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex items-center justify-between hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-red-600 font-bold flex-col leading-none">
                              <span className="text-xs">DEC</span>
                              <span className="text-lg">15</span>
                           </div>
                           <div>
                              <h4 className="font-bold text-gray-900 dark:text-white">{session.title}</h4>
                              <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                                 <span>{session.instructorName}</span> • <span>{session.duration}</span>
                              </p>
                           </div>
                        </div>
                        <Button onClick={() => navigate(`/live/${session.id}`)} variant={session.status === 'upcoming' ? 'outline' : 'primary'}>
                           {session.status === 'upcoming' ? 'Remind Me' : 'Join Now'}
                        </Button>
                     </div>
                  ))}
               </div>
            </div>
          )}

          {/* Certificates Tab */}
          {activeTab === 'certificates' && (
             <div className="bg-white dark:bg-gray-800 p-6 rounded-b-xl rounded-tr-xl shadow-sm border border-gray-100 dark:border-gray-700 border-t-0">
                <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">My Certificates</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   {CERTIFICATES.map(cert => (
                      <div key={cert.id} className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 bg-gray-50 dark:bg-gray-900 relative overflow-hidden group">
                         <Award className="absolute -right-4 -bottom-4 text-gray-200 dark:text-gray-700 w-24 h-24" />
                         <div className="relative z-10">
                            <h4 className="font-bold text-gray-900 dark:text-white mb-1 line-clamp-1">{cert.courseName}</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">Issued: {cert.issueDate}</p>
                            <Button variant="outline" className="w-full text-xs" onClick={() => navigate(`/certificate/${cert.id}`)}>
                               <Download size={14} /> View & Download
                            </Button>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          )}
        </div>

        {/* Analytics Sidebar */}
        <div className="w-full lg:w-80 space-y-6">
           <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-bold text-gray-800 dark:text-white mb-4">Weekly Activity</h3>
              <div className="h-48 w-full">
                 <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={activityData}>
                       <XAxis dataKey="name" fontSize={10} tickLine={false} axisLine={false} />
                       <Tooltip cursor={{fill: '#F3F4F6'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} />
                       <Bar dataKey="hours" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                    </BarChart>
                 </ResponsiveContainer>
              </div>
           </div>

           <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-bold text-gray-800 dark:text-white mb-4">Course Progress</h3>
              <div className="h-48 w-full flex justify-center">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                       <Pie data={progressData} innerRadius={40} outerRadius={70} paddingAngle={5} dataKey="value">
                          {progressData.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                       </Pie>
                    </PieChart>
                 </ResponsiveContainer>
              </div>
              <div className="flex justify-center gap-4 text-xs text-gray-500 dark:text-gray-400 mt-2">
                 <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-indigo-600"></div> Completed</div>
                 <div className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> In Progress</div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;