import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import NavBar from '../components/NavBar';
import Modal from '../components/Modal';
import { Key, Plus, Edit, Trash2 } from 'lucide-react';

export default function RolesPage() {
  const { roles, permissions, addRole, updateRole, deleteRole, loading } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', description: '', permissionIds: [] });
  if (loading) return <div className="p-6">Loading...</div>;
  const handleSave = async () => {
    if (editing) await updateRole(editing.id, form);
    else await addRole(form);
    setShowModal(false); setEditing(null); setForm({ name: '', description: '', permissionIds: [] });
  };
  const togglePermission = (pid) => {
    setForm(prev => ({ ...prev, permissionIds: prev.permissionIds.includes(pid) ? prev.permissionIds.filter(p => p !== pid) : [...prev.permissionIds, pid] }));
  };
  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar />
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2"><Key size={20}/> Roles</h2>
            <button onClick={() => { setEditing(null); setForm({ name: '', description: '', permissionIds: [] }); setShowModal(true); }} className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"><Plus size={16}/> Add Role</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50"><tr><th className="px-4 py-2 text-left">Name</th><th className="px-4 py-2 text-left">Description</th><th className="px-4 py-2 text-left">Permissions</th><th className="px-4 py-2 text-left">Actions</th></tr></thead>
              <tbody>
                {roles.map(r => (
                  <tr key={r.id} className="border-t">
                    <td className="px-4 py-2">{r.name}</td><td className="px-4 py-2">{r.description}</td>
                    <td className="px-4 py-2">{r.permissionIds?.length || 0} permissions</td>
                    <td className="px-4 py-2 flex gap-2">
                      <button onClick={() => { setEditing(r); setForm({ name: r.name, description: r.description || '', permissionIds: r.permissionIds || [] }); setShowModal(true); }} className="text-blue-600"><Edit size={18}/></button>
                      <button onClick={() => deleteRole(r.id)} className="text-red-600"><Trash2 size={18}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {showModal && (
        <Modal title={editing ? 'Edit Role' : 'Add Role'} onClose={() => setShowModal(false)} onSave={handleSave}>
          <div className="space-y-3">
            <input placeholder="Name" className="w-full border rounded px-3 py-2" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            <textarea placeholder="Description" className="w-full border rounded px-3 py-2" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
            <div className="border rounded p-2 max-h-48 overflow-y-auto">
              <p className="font-medium mb-2">Permissions:</p>
              {permissions.map(p => (
                <label key={p.id} className="flex items-center gap-2 mb-1">
                  <input type="checkbox" checked={form.permissionIds.includes(p.id)} onChange={() => togglePermission(p.id)} />
                  <span className="text-sm">{p.name} – {p.description}</span>
                </label>
              ))}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
