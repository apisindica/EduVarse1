import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, Search, Bell, ShoppingCart, User as UserIcon, LogOut, Video, BookOpen, BarChart2, Shield, LayoutDashboard, Calendar, FileText, CheckCircle, Award, Radio, Settings, CreditCard, Moon, Sun } from 'lucide-react';
import { useApp } from '../context/Store';
import { UserRole } from '../types';
import { NOTIFICATIONS } from '../services/mockData';

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'outline' | 'ghost' }> = ({ 
  children, variant = 'primary', className = '', ...props 
}) => {
  const base = "px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center justify-center gap-2";
  const variants = {
    primary: "bg-primary text-white hover:bg-indigo-700",
    secondary: "bg-secondary text-white hover:bg-emerald-600",
    outline: "border border-gray-300 text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800",
    ghost: "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Navbar = () => {
  const { user, isAuthenticated, logout, cart, toggleSidebar, theme, toggleTheme } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 h-16 flex items-center justify-between px-4 lg:px-6 shadow-sm transition-colors duration-200">
      <div className="flex items-center gap-4">
        {isAuthenticated && (
          <button onClick={toggleSidebar} className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md text-gray-700 dark:text-gray-200">
            <Menu size={24} />
          </button>
        )}
        <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-purple-600 rounded-lg flex items-center justify-center text-white shadow-md">
            <BookOpen size={20} />
          </div>
          <span className="hidden md:block text-gray-900 dark:text-white">EduVarse</span>
        </Link>
      </div>

      <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
        <input 
          type="text" 
          placeholder="Search for anything..." 
          className="w-full pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border border-transparent rounded-full focus:ring-2 focus:ring-primary focus:bg-white dark:focus:bg-gray-700 focus:border-primary transition-all text-gray-900 dark:text-gray-100 outline-none"
        />
        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
      </div>

      <div className="flex items-center gap-4">
        <button onClick={toggleTheme} className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>

        {isAuthenticated ? (
          <>
            <button className="relative p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
              <Bell size={20} />
              {NOTIFICATIONS.filter(n => !n.read).length > 0 && (
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
              )}
            </button>
            {user?.role === UserRole.STUDENT && (
              <button 
                onClick={() => navigate('/cart')} 
                className="relative p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              >
                <ShoppingCart size={20} />
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-secondary text-white text-xs flex items-center justify-center rounded-full">
                    {cart.length}
                  </span>
                )}
              </button>
            )}
            <div className="relative group cursor-pointer flex items-center gap-2">
              <img src={user?.avatar} alt="User" className="w-9 h-9 rounded-full border-2 border-gray-100 object-cover" />
              <div className="hidden md:block text-left">
                  <p className="text-sm font-bold text-gray-800 dark:text-gray-200 leading-none">{user?.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{user?.role}</p>
              </div>
              
              <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 p-2 hidden group-hover:block animate-in fade-in slide-in-from-top-2">
                <button onClick={() => navigate(`/${user?.role}/profile`)} className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg flex items-center gap-2">
                  <UserIcon size={16} /> My Profile
                </button>
                <button onClick={() => navigate(`/${user?.role}/settings`)} className="w-full text-left px-3 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg flex items-center gap-2">
                  <Settings size={16} /> Settings
                </button>
                 <div className="h-px bg-gray-100 dark:bg-gray-700 my-1"></div>
                 <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg flex items-center gap-2 font-medium">
                  <LogOut size={16} /> Logout
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex gap-2">
            <Button variant="ghost" onClick={() => navigate('/auth')}>Log In</Button>
            <Button onClick={() => navigate('/auth')}>Sign Up</Button>
          </div>
        )}
      </div>
    </nav>
  );
};

export const Sidebar = () => {
  const { user, sidebarOpen, toggleSidebar } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  if (!user) return null;

  const baseLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, path: `/${user.role}/dashboard` },
  ];

  const studentLinks = [
    { name: 'My Courses', icon: BookOpen, path: '/student/courses' },
    { name: 'Live Classes', icon: Video, path: '/student/live' },
    { name: 'Certificates', icon: Award, path: '/student/certificates' },
    { name: 'AI Study Plan', icon: CheckCircle, path: '/student/ai-plan' },
    { name: 'My Wallet', icon: CreditCard, path: '/student/wallet' },
  ];

  const instructorLinks = [
    { name: 'My Courses', icon: BookOpen, path: '/instructor/courses' },
    { name: 'Create Course', icon: FileText, path: '/instructor/create' },
    { name: 'Live Sessions', icon: Radio, path: '/instructor/live' },
    { name: 'Students', icon: UserIcon, path: '/instructor/students' },
    { name: 'Analytics', icon: BarChart2, path: '/instructor/analytics' },
    { name: 'Earnings', icon: CreditCard, path: '/instructor/earnings' },
  ];

  const adminLinks = [
    { name: 'Users', icon: UserIcon, path: '/admin/users' },
    { name: 'Courses', icon: BookOpen, path: '/admin/courses' },
    { name: 'Content Moderation', icon: Shield, path: '/admin/moderation' },
    { name: 'Reports', icon: FileText, path: '/admin/reports' },
    { name: 'Settings', icon: Settings, path: '/admin/settings' },
  ];

  let links = baseLinks;
  if (user.role === UserRole.STUDENT) links = [...baseLinks, ...studentLinks];
  if (user.role === UserRole.INSTRUCTOR) links = [...baseLinks, ...instructorLinks];
  if (user.role === UserRole.ADMIN) links = [...baseLinks, ...adminLinks];

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={toggleSidebar}></div>
      )}
      
      {/* Sidebar */}
      <aside className={`fixed top-16 left-0 bottom-0 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 z-40 transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 flex flex-col h-full overflow-y-auto">
          <div className="space-y-1">
            {links.map((link) => {
              const isActive = location.pathname.includes(link.path);
              return (
                <button
                  key={link.path}
                  onClick={() => { navigate(link.path); if(window.innerWidth < 1024) toggleSidebar(); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${isActive ? 'bg-primary text-white shadow-md shadow-primary/30' : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'}`}
                >
                  <link.icon size={18} />
                  {link.name}
                </button>
              );
            })}
          </div>
          
          <div className="mt-auto pt-6 border-t border-gray-100 dark:border-gray-800">
             <div className="bg-gradient-to-br from-indigo-900 to-primary rounded-xl p-5 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-2 -mr-2 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
                <p className="text-sm font-bold mb-1">EduVarse Pro</p>
                <p className="text-xs text-indigo-100 mb-3 opacity-90">Get AI Tutor, Unlimited Courses & Certificates.</p>
                <button className="w-full py-2 bg-white text-primary text-xs font-bold rounded-lg hover:bg-indigo-50 transition-colors shadow-sm">
                  Upgrade Now
                </button>
             </div>
          </div>
        </div>
      </aside>
    </>
  );
};