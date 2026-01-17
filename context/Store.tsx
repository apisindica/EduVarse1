import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { User, UserRole, Course } from '../types';
import { db } from '../services/db';

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  cart: string[]; // Course IDs
  courses: Course[]; // Dynamic Courses list
  isLoading: boolean;
}

interface AppContextType extends AppState {
  login: (email: string, role?: UserRole) => Promise<boolean>;
  signup: (user: User) => Promise<void>;
  logout: () => void;
  toggleSidebar: () => void;
  toggleTheme: () => void;
  addToCart: (courseId: string) => void;
  removeFromCart: (courseId: string) => void;
  clearCart: () => void;
  refreshCourses: () => Promise<void>;
  addCourse: (course: Course) => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [courses, setCourses] = useState<Course[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [cart, setCart] = useState<string[]>([]);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isLoading, setIsLoading] = useState(true);

  // Initial Load from DB & LocalStorage
  useEffect(() => {
    const init = async () => {
      // Theme
      const savedTheme = localStorage.getItem('eduvarse_theme') as 'light' | 'dark';
      if (savedTheme) {
          setTheme(savedTheme);
          if (savedTheme === 'dark') document.documentElement.classList.add('dark');
      }
      
      // Cart
      const savedCart = localStorage.getItem('eduvarse_cart');
      if (savedCart) setCart(JSON.parse(savedCart));

      // Check Session (Simulated by ID in localStorage)
      const savedUserId = localStorage.getItem('eduvarse_user_id');
      if (savedUserId) {
        const foundUser = await db.users.get(savedUserId);
        if (foundUser) {
          setUser(foundUser);
          setIsAuthenticated(true);
        }
      }

      // Load Courses from DB
      await refreshCourses();
      
      setIsLoading(false);
    };

    init();
  }, []);

  const refreshCourses = async () => {
    const allCourses = await db.courses.toArray();
    setCourses(allCourses);
  };

  const addCourse = async (course: Course) => {
    await db.courses.add(course);
    await refreshCourses();
  };

  const login = async (email: string, role?: UserRole): Promise<boolean> => {
    // In a real app, verify password here.
    // For Dexie, we just check if user exists.
    const foundUser = await db.users.where('email').equals(email).first();
    
    if (foundUser) {
      setUser(foundUser);
      setIsAuthenticated(true);
      localStorage.setItem('eduvarse_user_id', foundUser.id);
      return true;
    } 
    return false;
  };

  const signup = async (newUser: User) => {
    await db.users.add(newUser);
    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem('eduvarse_user_id', newUser.id);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('eduvarse_user_id');
  };

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  const toggleTheme = () => {
      setTheme(prev => {
          const newTheme = prev === 'light' ? 'dark' : 'light';
          localStorage.setItem('eduvarse_theme', newTheme);
          if (newTheme === 'dark') {
              document.documentElement.classList.add('dark');
          } else {
              document.documentElement.classList.remove('dark');
          }
          return newTheme;
      });
  };

  const addToCart = (courseId: string) => {
    if (!cart.includes(courseId)) {
      const newCart = [...cart, courseId];
      setCart(newCart);
      localStorage.setItem('eduvarse_cart', JSON.stringify(newCart));
    }
  };

  const removeFromCart = (courseId: string) => {
      const newCart = cart.filter(id => id !== courseId);
      setCart(newCart);
      localStorage.setItem('eduvarse_cart', JSON.stringify(newCart));
  };

  const clearCart = () => {
      setCart([]);
      localStorage.removeItem('eduvarse_cart');
  };

  return (
    <AppContext.Provider value={{
      user,
      isAuthenticated,
      theme,
      sidebarOpen,
      cart,
      courses,
      isLoading,
      login,
      signup,
      logout,
      toggleSidebar,
      toggleTheme,
      addToCart,
      removeFromCart,
      clearCart,
      refreshCourses,
      addCourse
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};