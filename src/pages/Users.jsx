import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import NavBar from '../components/NavBar';
import Modal from '../components/Modal';
import { Users as UsersIcon, Plus, Edit, Trash2 } from 'lucide-react';

export default function UsersPage() {
  const { users, roles, hierarchy, getRoleName, getHierarchyName, addUser, updateUser, deleteUser, loading } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', roleId: '', hierarchyId: '' });
  if (loading) return <div className="p-6">Loading...</div>;
  const handleSave = async () => {
    if (editing) await updateUser(editing.id, form);
    else await addUser(form);
    setShowModal(false); setEditing(null); setForm({ name: '', email: '', roleId: '', hierarchyId: '' });
  };
  const openModal = (user = null) => {
    if (user) { setEditing(user); setForm({ name: user.name, email: user.email, roleId: user.roleId || '', hierarchyId: user.hierarchyId || '' }); }
    else { setEditing(null); setForm({ name: '', email: '', roleId: '', hierarchyId: '' }); }
    setShowModal(true);
  };
  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar />
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2"><UsersIcon size={20}/> Users</h2>
            <button onClick={() => openModal()} className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"><Plus size={16}/> Add User</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50"><tr><th className="px-4 py-2 text-left">Name</th><th className="px-4 py-2 text-left">Email</th><th className="px-4 py-2 text-left">Role</th><th className="px-4 py-2 text-left">Hierarchy</th><th className="px-4 py-2 text-left">Actions</th></tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} className="border-t">
                    <td className="px-4 py-2">{u.name}</td><td className="px-4 py-2">{u.email}</td>
                    <td className="px-4 py-2">{getRoleName(u.roleId)}</td>
                    <td className="px-4 py-2">{getHierarchyName(u.hierarchyId)}</td>
                    <td className="px-4 py-2 flex gap-2">
                      <button onClick={() => openModal(u)} className="text-blue-600"><Edit size={18}/></button>
                      <button onClick={() => deleteUser(u.id)} className="text-red-600"><Trash2 size={18}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {showModal && (
        <Modal title={editing ? 'Edit User' : 'Add User'} onClose={() => setShowModal(false)} onSave={handleSave}>
          <div className="space-y-3">
            <input placeholder="Name" className="w-full border rounded px-3 py-2" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            <input placeholder="Email" className="w-full border rounded px-3 py-2" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            <select className="w-full border rounded px-3 py-2" value={form.roleId} onChange={e => setForm({...form, roleId: e.target.value})}>
              <option value="">None</option>
              {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
            <select className="w-full border rounded px-3 py-2" value={form.hierarchyId} onChange={e => setForm({...form, hierarchyId: e.target.value})}>
              <option value="">None</option>
              {hierarchy.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
            </select>
          </div>
        </Modal>
      )}
    </div>
  );
}
