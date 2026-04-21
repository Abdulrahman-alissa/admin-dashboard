import React from 'react';
import { useData } from '../context/DataContext';
import NavBar from '../components/NavBar';
import { Users, Key, Shield, TreeDeciduous } from 'lucide-react';

export default function Dashboard() {
  const { users, roles, permissions, hierarchy, loading } = useData();
  if (loading) return <div className="p-6 text-center">Loading...</div>;
  const stats = [
    { title: 'Users', value: users.length, icon: Users, link: '/users', color: 'bg-blue-500' },
    { title: 'Roles', value: roles.length, icon: Key, link: '/roles', color: 'bg-green-500' },
    { title: 'Permissions', value: permissions.length, icon: Shield, link: '/permissions', color: 'bg-yellow-500' },
    { title: 'Hierarchy', value: hierarchy.length, icon: TreeDeciduous, link: '/hierarchy', color: 'bg-purple-500' }
  ];
  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar />
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <a href={s.link} key={i}>
              <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div><p className="text-gray-500 text-sm">{s.title}</p><p className="text-3xl font-bold">{s.value}</p></div>
                  <div className={`${s.color} p-3 rounded-full text-white`}><s.icon size={24}/></div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
