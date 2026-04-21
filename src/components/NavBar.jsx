import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';

export default function NavBar() {
  const navigate = useNavigate();
  const logout = () => { localStorage.removeItem('auth'); navigate('/login'); };
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-bold text-gray-800">Admin Dashboard</h1>
      <div className="flex items-center gap-6">
        <a href="/" className="text-gray-600 hover:text-blue-600">Dashboard</a>
        <a href="/users" className="text-gray-600 hover:text-blue-600">Users</a>
        <a href="/roles" className="text-gray-600 hover:text-blue-600">Roles</a>
        <a href="/permissions" className="text-gray-600 hover:text-blue-600">Permissions</a>
        <a href="/hierarchy" className="text-gray-600 hover:text-blue-600">Hierarchy</a>
        <button onClick={logout} className="flex items-center gap-1 bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600">
          <LogOut size={16}/> Logout
        </button>
      </div>
    </nav>
  );
}
