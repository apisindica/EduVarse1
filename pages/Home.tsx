import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Star, PlayCircle, Award, Users } from 'lucide-react';
import { Button } from '../components/Common';
import { useApp } from '../context/Store';
import { Course } from '../types';

const CourseCard: React.FC<{ course: Course }> = ({ course }) => {
  const navigate = useNavigate();
  return (
    <div className="group bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md border border-gray-100 dark:border-gray-700 overflow-hidden transition-all duration-300 cursor-pointer" onClick={() => navigate(`/course/${course.id}`)}>
      <div className="relative h-48 overflow-hidden">
        <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-gray-700">
          {course.level}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{course.category}</span>
          <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold">
            <Star size={12} fill="currentColor" /> {course.rating}
          </div>
        </div>
        <h3 className="font-bold text-gray-900 dark:text-white mb-1 line-clamp-2 leading-tight">{course.title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{course.instructor}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="font-bold text-lg text-gray-900 dark:text-white">${course.price}</span>
          <Button variant="outline" className="text-xs py-1 px-3">View</Button>
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated, user, courses } = useApp();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-dark text-white pt-20 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 z-0"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Unlock Your Potential with <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">AI-Powered</span> Learning
            </h1>
            <p className="text-lg text-gray-300 max-w-xl">
              Join EduVarse to access world-class courses, personalized AI study plans, and live mentorship. Future-proof your career today.
            </p>
            <div className="flex gap-4 pt-4">
              <Button onClick={() => navigate(isAuthenticated ? `/${user?.role}/dashboard` : '/auth')} className="py-3 px-6 text-lg">
                Get Started <ArrowRight size={20} />
              </Button>
              <Button variant="outline" className="py-3 px-6 text-lg border-gray-600 text-white hover:bg-white/10 hover:border-white">
                Explore Courses
              </Button>
            </div>
            <div className="flex items-center gap-8 pt-8 text-gray-400">
              <div className="flex items-center gap-2">
                <Users size={20} /> <span>10k+ Students</span>
              </div>
              <div className="flex items-center gap-2">
                <PlayCircle size={20} /> <span>{courses.length}+ Courses</span>
              </div>
              <div className="flex items-center gap-2">
                <Award size={20} /> <span>Certified</span>
              </div>
            </div>
          </div>
          <div className="flex-1 w-full max-w-lg relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-2xl opacity-30 animate-pulse"></div>
            <img 
              src="https://picsum.photos/seed/learning/800/600" 
              alt="Student Learning" 
              className="relative rounded-2xl shadow-2xl border border-gray-700 w-full"
            />
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Featured Courses</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2">Hand-picked by our experts for you.</p>
            </div>
            <Button variant="ghost" className="text-primary hover:text-indigo-700">View All</Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.slice(0, 8).map(course => <CourseCard key={course.id} course={course} />)}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white dark:bg-gray-800 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12 text-gray-900 dark:text-white">Why EduVarse?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Expert Instructors</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Learn from industry leaders and academic experts.</p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
               <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <PlayCircle size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Interactive Learning</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Quizzes, assignments, and live projects to build skills.</p>
            </div>
            <div className="p-6 rounded-xl bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
               <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Award size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900 dark:text-white">Recognized Certificates</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Earn certificates valid globally for your career growth.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-gray-400 py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h4 className="text-white font-bold text-lg mb-4">EduVarse</h4>
            <p className="text-sm">Empowering the world through education and technology.</p>
          </div>
          <div>
             <h4 className="text-white font-bold mb-4">Platform</h4>
             <ul className="space-y-2 text-sm">
               <li><a href="#" className="hover:text-white">Browse Courses</a></li>
               <li><a href="#" className="hover:text-white">Mentorship</a></li>
               <li><a href="#" className="hover:text-white">Pricing</a></li>
             </ul>
          </div>
          <div>
             <h4 className="text-white font-bold mb-4">Company</h4>
             <ul className="space-y-2 text-sm">
               <li><a href="#" className="hover:text-white">About Us</a></li>
               <li><a href="#" className="hover:text-white">Careers</a></li>
               <li><a href="#" className="hover:text-white">Blog</a></li>
             </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <p className="text-sm">support@eduvarse.com</p>
            <p className="text-sm">+1 (555) 123-4567</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center text-sm">
          © 2024 EduVarse LMS. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default Home;