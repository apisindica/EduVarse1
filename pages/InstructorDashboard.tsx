import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { DollarSign, Users, BookOpen, Plus, TrendingUp } from 'lucide-react';
import { useApp } from '../context/Store';
import { Button } from '../components/Common';

const InstructorDashboard = () => {
  const { user } = useApp();

  const earningsData = [
    { month: 'Jan', amount: 1200 },
    { month: 'Feb', amount: 1900 },
    { month: 'Mar', amount: 1500 },
    { month: 'Apr', amount: 2800 },
    { month: 'May', amount: 2400 },
    { month: 'Jun', amount: 3500 },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
         <div>
            <h1 className="text-2xl font-bold text-gray-900">Instructor Dashboard</h1>
            <p className="text-gray-500">Manage your courses and track performance.</p>
         </div>
         <Button className="shadow-lg shadow-primary/30">
            <Plus size={18} /> Create New Course
         </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
               <div className="p-2 bg-green-100 text-green-600 rounded-lg"><DollarSign size={24} /></div>
               <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center gap-1"><TrendingUp size={12} /> +12%</span>
            </div>
            <p className="text-gray-500 text-sm">Total Earnings</p>
            <h3 className="text-2xl font-bold text-gray-900">${user?.stats?.totalEarnings?.toLocaleString()}</h3>
         </div>
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
               <div className="p-2 bg-blue-100 text-blue-600 rounded-lg"><Users size={24} /></div>
            </div>
            <p className="text-gray-500 text-sm">Total Students</p>
            <h3 className="text-2xl font-bold text-gray-900">{user?.stats?.coursesEnrolled?.toLocaleString()}</h3>
         </div>
         <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
               <div className="p-2 bg-purple-100 text-purple-600 rounded-lg"><BookOpen size={24} /></div>
            </div>
            <p className="text-gray-500 text-sm">Active Courses</p>
            <h3 className="text-2xl font-bold text-gray-900">8</h3>
         </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-4">
               <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg"><TrendingUp size={24} /></div>
            </div>
            <p className="text-gray-500 text-sm">Course Rating</p>
            <h3 className="text-2xl font-bold text-gray-900">4.8</h3>
         </div>
      </div>

      {/* Earnings Chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <h3 className="text-lg font-bold text-gray-900 mb-6">Revenue Analytics</h3>
         <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={earningsData}>
                  <defs>
                     <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                     </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#6B7280'}} tickFormatter={(val) => `$${val}`} />
                  <Tooltip 
                    contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}} 
                    formatter={(value: number) => [`$${value}`, 'Revenue']}
                  />
                  <Area type="monotone" dataKey="amount" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
               </AreaChart>
            </ResponsiveContainer>
         </div>
      </div>

      {/* Recent Courses Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">Your Courses</h3>
            <Button variant="ghost" className="text-primary text-sm">View All</Button>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                  <tr>
                     <th className="px-6 py-4">Course Name</th>
                     <th className="px-6 py-4">Students</th>
                     <th className="px-6 py-4">Price</th>
                     <th className="px-6 py-4">Status</th>
                     <th className="px-6 py-4">Actions</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-gray-100">
                  <tr>
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded bg-gray-200"></div>
                           <span className="font-medium text-gray-900">Complete React Developer 2024</span>
                        </div>
                     </td>
                     <td className="px-6 py-4 text-gray-600">12,050</td>
                     <td className="px-6 py-4 font-bold text-gray-900">$49.99</td>
                     <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Published</span></td>
                     <td className="px-6 py-4"><button className="text-primary hover:underline text-sm font-medium">Edit</button></td>
                  </tr>
                  <tr>
                     <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded bg-gray-200"></div>
                           <span className="font-medium text-gray-900">Advanced Node.js Backend</span>
                        </div>
                     </td>
                     <td className="px-6 py-4 text-gray-600">5,320</td>
                     <td className="px-6 py-4 font-bold text-gray-900">$59.99</td>
                     <td className="px-6 py-4"><span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">Draft</span></td>
                     <td className="px-6 py-4"><button className="text-primary hover:underline text-sm font-medium">Edit</button></td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
};

export default InstructorDashboard;