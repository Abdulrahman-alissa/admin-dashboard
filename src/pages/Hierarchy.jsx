import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import NavBar from '../components/NavBar';
import Modal from '../components/Modal';
import { TreeDeciduous, Plus, Edit, Trash2 } from 'lucide-react';

export default function HierarchyPage() {
  const { hierarchy, addHierarchy, updateHierarchy, deleteHierarchy, getParentName, loading } = useData();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', parentId: '' });
  if (loading) return <div className="p-6">Loading...</div>;
  const handleSave = async () => {
    if (editing) await updateHierarchy(editing.id, form);
    else await addHierarchy(form);
    setShowModal(false); setEditing(null); setForm({ name: '', parentId: '' });
  };
  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar />
      <div className="p-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold flex items-center gap-2"><TreeDeciduous size={20}/> Hierarchy</h2>
            <button onClick={() => { setEditing(null); setForm({ name: '', parentId: '' }); setShowModal(true); }} className="bg-blue-600 text-white px-4 py-2 rounded flex items-center gap-2"><Plus size={16}/> Add Node</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50"><tr><th className="px-4 py-2 text-left">Name</th><th className="px-4 py-2 text-left">Parent</th><th className="px-4 py-2 text-left">Actions</th></tr></thead>
              <tbody>
                {hierarchy.map(h => (
                  <tr key={h.id} className="border-t">
                    <td className="px-4 py-2">{h.name}</td><td className="px-4 py-2">{getParentName(h.parentId)}</td>
                    <td className="px-4 py-2 flex gap-2">
                      <button onClick={() => { setEditing(h); setForm({ name: h.name, parentId: h.parentId || '' }); setShowModal(true); }} className="text-blue-600"><Edit size={18}/></button>
                      <button onClick={() => deleteHierarchy(h.id)} className="text-red-600"><Trash2 size={18}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      {showModal && (
        <Modal title={editing ? 'Edit Node' : 'Add Node'} onClose={() => setShowModal(false)} onSave={handleSave}>
          <div className="space-y-3">
            <input placeholder="Name" className="w-full border rounded px-3 py-2" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
            <select className="w-full border rounded px-3 py-2" value={form.parentId} onChange={e => setForm({...form, parentId: e.target.value})}>
              <option value="">Root (No Parent)</option>
              {hierarchy.filter(n => n.id !== editing?.id).map(n => <option key={n.id} value={n.id}>{n.name}</option>)}
            </select>
          </div>
        </Modal>
      )}
    </div>
  );
}
