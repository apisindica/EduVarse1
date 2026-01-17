import React from 'react';
import { Users, AlertTriangle, CheckCircle, BarChart2 } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, Tooltip } from 'recharts';

const AdminDashboard = () => {
  const data = [
    { name: 'Jan', users: 4000, revenue: 2400 },
    { name: 'Feb', users: 3000, revenue: 1398 },
    { name: 'Mar', users: 2000, revenue: 9800 },
    { name: 'Apr', users: 2780, revenue: 3908 },
    { name: 'May', users: 1890, revenue: 4800 },
    { name: 'Jun', users: 2390, revenue: 3800 },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Admin Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-primary">
           <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">Total Users</h3>
           <p className="text-3xl font-bold text-gray-900">24,593</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-green-500">
           <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">Total Revenue</h3>
           <p className="text-3xl font-bold text-gray-900">$142,300</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-red-500">
           <h3 className="text-gray-500 text-sm font-bold uppercase mb-2">Pending Reports</h3>
           <p className="text-3xl font-bold text-gray-900">12</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
         <h3 className="text-lg font-bold mb-6">Platform Growth</h3>
         <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
               <LineChart data={data}>
                  <XAxis dataKey="name" stroke="#9CA3AF" />
                  <Tooltip contentStyle={{ borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="users" stroke="#4F46E5" strokeWidth={2} dot={{r: 4}} />
                  <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} dot={{r: 4}} />
               </LineChart>
            </ResponsiveContainer>
         </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
         <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-bold">Recent Course Approvals</h3>
         </div>
         <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-500 text-xs uppercase">
               <tr>
                  <th className="px-6 py-4">Course</th>
                  <th className="px-6 py-4">Instructor</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Action</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-sm">
               <tr>
                  <td className="px-6 py-4 font-medium">Intro to Quantum Physics</td>
                  <td className="px-6 py-4">Dr. Sheldon C.</td>
                  <td className="px-6 py-4">Science</td>
                  <td className="px-6 py-4 text-orange-500 font-bold">Pending</td>
                  <td className="px-6 py-4 flex gap-2">
                     <button className="text-green-600 hover:bg-green-50 p-1 rounded"><CheckCircle size={18}/></button>
                     <button className="text-red-600 hover:bg-red-50 p-1 rounded"><AlertTriangle size={18}/></button>
                  </td>
               </tr>
               <tr>
                  <td className="px-6 py-4 font-medium">Advanced Pottery</td>
                  <td className="px-6 py-4">Martha S.</td>
                  <td className="px-6 py-4">Art</td>
                  <td className="px-6 py-4 text-orange-500 font-bold">Pending</td>
                   <td className="px-6 py-4 flex gap-2">
                     <button className="text-green-600 hover:bg-green-50 p-1 rounded"><CheckCircle size={18}/></button>
                     <button className="text-red-600 hover:bg-red-50 p-1 rounded"><AlertTriangle size={18}/></button>
                  </td>
               </tr>
            </tbody>
         </table>
      </div>
    </div>
  );
};

export default AdminDashboard;