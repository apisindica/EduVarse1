import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/Store';
import { UserRole, User } from '../types';
import { Button } from '../components/Common';
import { Mail, Lock, User as UserIcon, Github, Facebook } from 'lucide-react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('demo@eduvarse.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');

  const { login, signup } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (isLogin) {
        // DB Login
        const success = await login(email, role);
        if (success) {
           navigate('/'); // Go home, the logic there or dashboard will redirect based on role
        } else {
           setError('Invalid credentials or user not found. Try signing up.');
        }
      } else {
        // DB Signup
        const newUser: User = {
          id: `u-${Date.now()}`,
          name: name,
          email: email,
          role: role,
          avatar: `https://ui-avatars.com/api/?name=${name}`,
          stats: {
             coursesEnrolled: 0,
             completedCourses: 0,
             totalEarnings: 0,
             hoursLearned: 0,
             badges: 0,
             streak: 0
          }
        };
        await signup(newUser);
        navigate('/');
      }
    } catch (err) {
      setError('An unexpected error occurred.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col transition-colors">
        <div className="p-8 text-center bg-primary text-white">
          <h2 className="text-3xl font-bold mb-2">EduVarse</h2>
          <p className="text-indigo-100">Welcome to the future of learning.</p>
        </div>

        <div className="p-8 flex-1">
          <div className="flex gap-4 mb-6 justify-center">
            <button 
              onClick={() => setIsLogin(true)}
              className={`pb-2 text-sm font-medium border-b-2 ${isLogin ? 'border-primary text-primary' : 'border-transparent text-gray-400'}`}
            >
              Log In
            </button>
            <button 
               onClick={() => setIsLogin(false)}
               className={`pb-2 text-sm font-medium border-b-2 ${!isLogin ? 'border-primary text-primary' : 'border-transparent text-gray-400'}`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative">
                <UserIcon className="absolute left-3 top-3 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-transparent text-gray-900 dark:text-white" 
                  required 
                />
              </div>
            )}
            
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
              <input 
                type="email" 
                placeholder="Email Address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-transparent text-gray-900 dark:text-white" 
                required 
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-3 top-3 text-gray-400" size={18} />
              <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none bg-transparent text-gray-900 dark:text-white" 
                required 
              />
            </div>

            <div className="mb-4">
               <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">I am a:</label>
               <div className="flex gap-2">
                 {[UserRole.STUDENT, UserRole.INSTRUCTOR, UserRole.ADMIN].map(r => (
                   <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`flex-1 py-1 text-xs uppercase font-bold rounded border ${role === r ? 'bg-primary text-white border-primary' : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-200 border-gray-300 dark:border-gray-600'}`}
                   >
                     {r}
                   </button>
                 ))}
               </div>
            </div>

            {error && <p className="text-red-500 text-sm text-center">{error}</p>}

            <Button type="submit" className="w-full py-2.5">
              {isLogin ? 'Log In' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white dark:bg-gray-800 text-gray-500">Or continue with</span>
              </div>
            </div>

            <div className="mt-6 flex gap-4">
              <button className="w-full flex items-center justify-center gap-2 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-200">
                <span className="text-red-500 font-bold">G</span> Google
              </button>
              <button className="w-full flex items-center justify-center gap-2 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-200">
                 <Facebook size={18} className="text-blue-600" /> Facebook
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;