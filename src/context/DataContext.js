import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000';
const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [hierarchy, setHierarchy] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/users`),
      axios.get(`${API}/roles`),
      axios.get(`${API}/permissions`),
      axios.get(`${API}/hierarchy`)
    ]).then(([u, r, p, h]) => {
      setUsers(u.data);
      setRoles(r.data);
      setPermissions(p.data);
      setHierarchy(h.data);
      setLoading(false);
    }).catch(err => {
      console.error("API error", err);
      setLoading(false);
    });
  }, []);

  const getRoleName = (id) => roles.find(r => r.id === id)?.name || 'None';
  const getHierarchyName = (id) => hierarchy.find(h => h.id === id)?.name || 'None';
  const getParentName = (pid) => pid ? hierarchy.find(h => h.id === pid)?.name || 'None' : 'Root';

  const addUser = async (user) => {
    const res = await axios.post(`${API}/users`, { ...user, id: Date.now().toString() });
    setUsers([...users, res.data]);
  };
  const updateUser = async (id, data) => {
    const res = await axios.put(`${API}/users/${id}`, { ...data, id });
    setUsers(users.map(u => u.id === id ? res.data : u));
  };
  const deleteUser = async (id) => {
    await axios.delete(`${API}/users/${id}`);
    setUsers(users.filter(u => u.id !== id));
  };
  const addRole = async (role) => {
    const res = await axios.post(`${API}/roles`, { ...role, id: Date.now().toString(), permissionIds: role.permissionIds || [] });
    setRoles([...roles, res.data]);
  };
  const updateRole = async (id, data) => {
    const res = await axios.put(`${API}/roles/${id}`, { ...data, id });
    setRoles(roles.map(r => r.id === id ? res.data : r));
  };
  const deleteRole = async (id) => {
    await axios.delete(`${API}/roles/${id}`);
    setRoles(roles.filter(r => r.id !== id));
    setUsers(users.map(u => u.roleId === id ? { ...u, roleId: null } : u));
  };
  const addPermission = async (perm) => {
    const res = await axios.post(`${API}/permissions`, { ...perm, id: Date.now().toString() });
    setPermissions([...permissions, res.data]);
  };
  const updatePermission = async (id, data) => {
    const res = await axios.put(`${API}/permissions/${id}`, { ...data, id });
    setPermissions(permissions.map(p => p.id === id ? res.data : p));
  };
  const deletePermission = async (id) => {
    await axios.delete(`${API}/permissions/${id}`);
    setPermissions(permissions.filter(p => p.id !== id));
    const updatedRoles = roles.map(r => ({ ...r, permissionIds: r.permissionIds.filter(pid => pid !== id) }));
    setRoles(updatedRoles);
    await Promise.all(updatedRoles.map(r => axios.put(`${API}/roles/${r.id}`, r)));
  };
  const addHierarchy = async (node) => {
    const res = await axios.post(`${API}/hierarchy`, { ...node, id: Date.now().toString() });
    setHierarchy([...hierarchy, res.data]);
  };
  const updateHierarchy = async (id, data) => {
    const res = await axios.put(`${API}/hierarchy/${id}`, { ...data, id });
    setHierarchy(hierarchy.map(h => h.id === id ? res.data : h));
  };
  const deleteHierarchy = async (id) => {
    await axios.delete(`${API}/hierarchy/${id}`);
    setHierarchy(hierarchy.filter(h => h.id !== id));
    setUsers(users.map(u => u.hierarchyId === id ? { ...u, hierarchyId: null } : u));
  };

  return (
    <DataContext.Provider value={{
      users, roles, permissions, hierarchy, loading,
      getRoleName, getHierarchyName, getParentName,
      addUser, updateUser, deleteUser,
      addRole, updateRole, deleteRole,
      addPermission, updatePermission, deletePermission,
      addHierarchy, updateHierarchy, deleteHierarchy
    }}>
      {children}
    </DataContext.Provider>
  );
};
