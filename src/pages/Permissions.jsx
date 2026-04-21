import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import NavBar from '../components/NavBar';
import Modal from '../components/Modal';
import { Shield, Plus, Edit, Trash2 } from 'lucide-react';

export default function PermissionsPage() {
  const { permissions, addPermission, updatePermission, deletePermission, loading } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', description: '' });
  if (loading) return <div className="p-6">Loading...</div>;
  const handleSave = async () => {
    if (editing) await updatePermission(editing.id, form);
    else await addPermission(form);
    setShowModal(false); setEditing(null); setForm({ name: '', description: '' });
  };
  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar />
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2"><Shield size={20}/> Permissions</h2>
            <button onClick={() => { setEditing(null); setForm({ name: '', description: '' }); setShowModal(true); }} className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"><Plus size={16}/> Add Permission</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50"><tr><th className="px-4 py-2 text-left">Name</th><th className="px-4 py-2 text-left">Description</th><th className="px-4 py-2 text-left">Actions</th></tr></thead>
              <tbody>
                {permissions.map(p => (
                  <tr key={p.id} className="border-t">
                    <td className="px-4 py-2">{p.name}</td><td className="px-4 py-2">{p.description}</td>
                    <td className="px-4 py-2 flex gap-2">
                      <button onClick={() => { setEditing(p); setForm({ name: p.name, description: p.description }); setShowModal(true); }} className="text-blue-600"><Edit size={18}/></button>
                      <button onClick={() => deletePermission(p.id)} className="text-red-600"><Trash2 size={18}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {showModal && (
        <Modal title={editing ? 'Edit Permission' : 'Add Permission'} onClose={() => setShowModal(false)} onSave={handleSave}>
          <div className="space-y-3">
            <input placeholder="Name (e.g., manage_users)" className="w-full border rounded px-3 py-2" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            <textarea placeholder="Description" className="w-full border rounded px-3 py-2" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
          </div>
        </Modal>
      )}
    </div>
  );
}
