import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X, Plus, Video, CheckCircle, AlertCircle, FileVideo, Film, Save, ArrowLeft, Image as ImageIcon, Trash2, HelpCircle, Sparkles } from 'lucide-react';
import { Button } from '../components/Common';
import { generateQuiz } from '../services/geminiService';
import { QuizQuestion, Course } from '../types';
import { useApp } from '../context/Store';

// --- Mock Backend API Service ---
const api = {
  uploadAsset: async (file: File, type: 'video' | 'image', onProgress: (p: number) => void): Promise<{ url: string; id: string }> => {
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 10;
        if (progress > 100) progress = 100;
        onProgress(Math.floor(progress));

        if (progress === 100) {
          clearInterval(interval);
          setTimeout(() => {
            resolve({
              url: URL.createObjectURL(file),
              id: Math.random().toString(36).substr(2, 9)
            });
          }, 800); 
        }
      }, 300);
    });
  }
};

interface LessonDraft {
  id: string;
  title: string;
  type: 'video' | 'quiz';
  videoFile: File | null;
  videoUrl: string | null;
  uploadProgress: number;
  status: 'idle' | 'uploading' | 'processing' | 'done' | 'error';
  quizData?: QuizQuestion[];
}

const CourseCreator = () => {
  const navigate = useNavigate();
  const { user, addCourse } = useApp();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [lessons, setLessons] = useState<LessonDraft[]>([
    { id: '1', title: '', type: 'video', videoFile: null, videoUrl: null, uploadProgress: 0, status: 'idle' }
  ]);
  const [isPublishing, setIsPublishing] = useState(false);
  const [generatingQuiz, setGeneratingQuiz] = useState<string | null>(null);

  const addLesson = () => {
    setLessons([
      ...lessons,
      { id: Date.now().toString(), title: '', type: 'video', videoFile: null, videoUrl: null, uploadProgress: 0, status: 'idle' }
    ]);
  };

  const removeLesson = (id: string) => {
    setLessons(lessons.filter(l => l.id !== id));
  };

  const updateLesson = (id: string, updates: Partial<LessonDraft>) => {
    setLessons(lessons.map(l => l.id === id ? { ...l, ...updates } : l));
  };

  const handleVideoSelect = async (id: string, file: File) => {
    if (!file.type.startsWith('video/')) {
      alert('Please select a valid video file (MP4, MOV, etc.)');
      return;
    }
    updateLesson(id, { videoFile: file, status: 'uploading', uploadProgress: 0 });

    try {
      const result = await api.uploadAsset(file, 'video', (progress) => {
        updateLesson(id, { uploadProgress: progress });
      });
      updateLesson(id, { videoUrl: result.url, status: 'done' });
    } catch (error) {
      updateLesson(id, { status: 'error' });
    }
  };

  const handleGenerateQuiz = async (id: string, topic: string) => {
      if(!topic) return alert("Please enter a lesson title first.");
      setGeneratingQuiz(id);
      const questions = await generateQuiz(topic);
      // Map AI response to internal ID structure
      const formattedQuestions: QuizQuestion[] = questions.map((q: any, i: number) => ({
          id: `q-${Date.now()}-${i}`,
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex
      }));
      updateLesson(id, { quizData: formattedQuestions });
      setGeneratingQuiz(null);
  };

  const handlePublish = async () => {
    if(!title || !user) return;
    setIsPublishing(true);

    // Convert draft lessons to Course schema
    const newCourse: Course = {
      id: `c-${Date.now()}`,
      title: title,
      instructor: user.name,
      instructorId: user.id,
      description: description,
      category: 'Development', // Hardcoded for now, could be a dropdown
      level: 'Beginner',
      price: 49.99,
      rating: 0,
      students: 0,
      thumbnail: 'https://picsum.photos/600/400?random=' + Math.floor(Math.random() * 100),
      isBestSeller: false,
      sections: [
        {
          id: `s-${Date.now()}`,
          title: 'Section 1',
          lessons: lessons.map(l => ({
            id: l.id,
            title: l.title,
            type: l.type as any,
            duration: '10:00', // Mock
            videoUrl: l.videoUrl || undefined,
            quizData: l.quizData,
            isCompleted: false
          }))
        }
      ]
    };

    try {
      await addCourse(newCourse);
      setIsPublishing(false);
      navigate('/instructor/dashboard');
    } catch (e) {
      console.error(e);
      alert('Failed to publish course');
      setIsPublishing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-full transition-colors">
              <ArrowLeft size={24} className="text-gray-600 dark:text-gray-300" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create New Course</h1>
              <p className="text-sm text-gray-500">Upload videos and organize your curriculum.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate(-1)}>Cancel</Button>
            <Button onClick={handlePublish} disabled={isPublishing}>
              {isPublishing ? 'Publishing...' : 'Publish Course'}
            </Button>
          </div>
        </div>

        {/* Basic Info */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
            <Film size={20} className="text-primary" /> Course Details
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Course Title</label>
              <input 
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Advanced React Patterns"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-transparent text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="What will students learn in this course?"
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-transparent text-gray-900 dark:text-white"
              />
            </div>
          </div>
        </div>

        {/* Curriculum Builder */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-800 dark:text-gray-200">Curriculum</h2>
            <Button variant="outline" onClick={addLesson} className="text-sm">
              <Plus size={16} /> Add Lesson
            </Button>
          </div>

          {lessons.map((lesson, index) => (
            <div key={lesson.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 transition-all hover:shadow-md">
              <div className="flex justify-between items-start mb-4 gap-4">
                <div className="flex-1 space-y-3">
                  <div className="flex gap-4">
                      <div className="flex-1">
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Lesson Title</label>
                          <input 
                            type="text" 
                            value={lesson.title}
                            onChange={(e) => updateLesson(lesson.id, { title: e.target.value })}
                            placeholder="Enter lesson title"
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-1 focus:ring-primary outline-none bg-transparent text-gray-900 dark:text-white"
                          />
                      </div>
                      <div className="w-40">
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Type</label>
                          <select 
                            value={lesson.type}
                            onChange={(e) => updateLesson(lesson.id, { type: e.target.value as any })}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-1 focus:ring-primary outline-none bg-transparent text-gray-900 dark:text-white"
                          >
                              <option value="video">Video Lesson</option>
                              <option value="quiz">Quiz</option>
                          </select>
                      </div>
                  </div>
                </div>
                <button onClick={() => removeLesson(lesson.id)} className="text-gray-400 hover:text-red-500 transition-colors mt-6">
                  <Trash2 size={20} />
                </button>
              </div>

              {/* Video Upload UI */}
              {lesson.type === 'video' && (
                  <div className="bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                    {lesson.status === 'idle' && (
                      <div className="text-center relative">
                        <input 
                          type="file" 
                          accept="video/*"
                          onChange={(e) => e.target.files?.[0] && handleVideoSelect(lesson.id, e.target.files[0])}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="flex flex-col items-center py-4">
                          <div className="w-12 h-12 bg-indigo-100 text-primary rounded-full flex items-center justify-center mb-2">
                            <Video size={24} />
                          </div>
                          <p className="font-medium text-gray-700 dark:text-gray-300">Upload Video Lesson</p>
                          <p className="text-xs text-gray-500">MP4, MOV up to 2GB</p>
                        </div>
                      </div>
                    )}
                    {(lesson.status === 'uploading' || lesson.status === 'processing' || lesson.status === 'done') && (
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-3 overflow-hidden">
                            <FileVideo size={24} className="text-primary flex-shrink-0" />
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{lesson.videoFile?.name}</span>
                          </div>
                          <span className="text-xs font-bold text-gray-500">
                            {lesson.status === 'done' ? 'Completed' : `${lesson.uploadProgress}%`}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 h-2 rounded-full overflow-hidden">
                          <div className={`h-full transition-all duration-300 ${lesson.status === 'done' ? 'bg-green-500' : 'bg-primary'}`} style={{ width: `${lesson.uploadProgress}%` }}></div>
                        </div>
                      </div>
                    )}
                  </div>
              )}

              {/* Quiz Builder UI */}
              {lesson.type === 'quiz' && (
                  <div className="bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 p-4">
                      {(!lesson.quizData || lesson.quizData.length === 0) ? (
                          <div className="text-center py-8">
                               <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                   <HelpCircle size={24} />
                               </div>
                               <h3 className="text-gray-900 dark:text-white font-bold mb-2">Quiz Builder</h3>
                               <p className="text-gray-500 text-sm mb-6">Create questions manually or generate them with AI.</p>
                               <div className="flex justify-center gap-3">
                                   <Button variant="outline" onClick={() => updateLesson(lesson.id, { quizData: [{ id: '1', question: 'New Question', options: ['A','B'], correctIndex: 0 }] })}>Manual Create</Button>
                                   <Button onClick={() => handleGenerateQuiz(lesson.id, lesson.title)} disabled={generatingQuiz === lesson.id}>
                                       {generatingQuiz === lesson.id ? 'Generating...' : <><Sparkles size={16}/> Generate with AI</>}
                                   </Button>
                               </div>
                          </div>
                      ) : (
                          <div className="space-y-4">
                              {lesson.quizData.map((q, qIdx) => (
                                  <div key={q.id} className="bg-white dark:bg-gray-800 p-4 rounded border border-gray-200 dark:border-gray-700">
                                      <p className="font-bold text-gray-900 dark:text-white mb-2">{qIdx + 1}. {q.question}</p>
                                      <ul className="text-sm text-gray-500 pl-4 list-disc">
                                          {q.options.map((opt, oIdx) => (
                                              <li key={oIdx} className={oIdx === q.correctIndex ? 'text-green-600 font-bold' : ''}>{opt}</li>
                                          ))}
                                      </ul>
                                  </div>
                              ))}
                              <Button variant="ghost" onClick={() => updateLesson(lesson.id, { quizData: [] })} className="text-xs text-red-500">Reset Quiz</Button>
                          </div>
                      )}
                  </div>
              )}

            </div>
          ))}
          
          {lessons.length === 0 && (
             <div className="text-center py-10 text-gray-500 bg-white dark:bg-gray-800 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                <p>No lessons added yet. Click "Add Lesson" to start building your curriculum.</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseCreator;