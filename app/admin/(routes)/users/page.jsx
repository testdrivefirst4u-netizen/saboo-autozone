'use client';

import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Plus, Pencil, Trash2, Loader2, ShieldCheck, Headset } from 'lucide-react';
import Modal from '../../../components/Modal';
import { SkeletonTableRows } from '../../../components/Skeleton';

const ROLE_META = {
  admin: { label: 'Admin', icon: ShieldCheck, className: 'bg-[#9E2A31]/10 text-[#9E2A31]' },
  leads: { label: 'Leads Staff', icon: Headset, className: 'bg-blue-50 text-blue-600' },
};

const emptyForm = { name: '', email: '', password: '', role: 'leads' };

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/users');
      const data = await res.json();
      if (res.ok) {
        setUsers(data.data || []);
        setCurrentUserId(data.currentUserId);
      } else {
        toast.error(data.error || 'Failed to load users');
      }
    } catch {
      toast.error('Network error loading users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const openCreate = () => {
    setEditingUser(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (user) => {
    setEditingUser(user);
    setForm({ name: user.name, email: user.email, password: '', role: user.role });
    setModalOpen(true);
  };

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(editingUser ? `/api/users/${editingUser._id}` : '/api/users', {
        method: editingUser ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        toast.success(editingUser ? 'User updated' : 'User created');
        setModalOpen(false);
        fetchUsers();
      } else {
        toast.error(data.error || 'Something went wrong');
      }
    } catch {
      toast.error('Network error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Remove "${name}"? They will lose admin panel access.`)) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/users/${id}`, { method: 'DELETE' });
      if (res.ok) {
        toast.success('User removed');
        setUsers((prev) => prev.filter((u) => u._id !== id));
      } else {
        const data = await res.json().catch(() => ({}));
        toast.error(data.error || 'Failed to delete');
      }
    } catch {
      toast.error('Network error');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className='p-6'>
      <div className='flex items-center justify-between mb-6'>
        <div>
          <h1 className='text-3xl font-extrabold text-gray-900'>Admin Users</h1>
          <p className='text-gray-500 mt-1'>
            Manage who can log in — Admins see everything, Leads Staff only see the lead pages.
          </p>
        </div>
        <button
          onClick={openCreate}
          className='inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-indigo-700 transition'
        >
          <Plus size={18} /> Add User
        </button>
      </div>

      {loading ? (
        <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
          <table className='w-full text-sm'>
            <thead className='bg-gray-50 text-gray-500 uppercase text-xs'>
              <tr>
                <th className='text-left px-4 py-3'>Name</th>
                <th className='text-left px-4 py-3'>Email</th>
                <th className='text-left px-4 py-3'>Role</th>
                <th className='text-left px-4 py-3'>Added</th>
                <th className='text-right px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <SkeletonTableRows rows={4} cols={5} />
          </table>
        </div>
      ) : users.length === 0 ? (
        <div className='text-center py-20 text-gray-400'>
          No users yet.{' '}
          <button onClick={openCreate} className='text-indigo-600 font-medium'>
            Add your first one
          </button>
          .
        </div>
      ) : (
        <div className='bg-white rounded-xl border border-gray-200 overflow-hidden'>
          <table className='w-full text-sm'>
            <thead className='bg-gray-50 text-gray-500 uppercase text-xs'>
              <tr>
                <th className='text-left px-4 py-3'>Name</th>
                <th className='text-left px-4 py-3'>Email</th>
                <th className='text-left px-4 py-3'>Role</th>
                <th className='text-left px-4 py-3'>Added</th>
                <th className='text-right px-4 py-3'>Actions</th>
              </tr>
            </thead>
            <tbody className='divide-y divide-gray-100'>
              {users.map((u) => {
                const meta = ROLE_META[u.role] || ROLE_META.leads;
                const RoleIcon = meta.icon;
                const isSelf = u._id === currentUserId;

                return (
                  <tr key={u._id} className='hover:bg-gray-50'>
                    <td className='px-4 py-3 font-medium text-gray-800'>
                      {u.name}
                      {isSelf && <span className='ml-2 text-xs text-gray-400'>(you)</span>}
                    </td>
                    <td className='px-4 py-3 text-gray-500'>{u.email}</td>
                    <td className='px-4 py-3'>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${meta.className}`}
                      >
                        <RoleIcon size={12} /> {meta.label}
                      </span>
                    </td>
                    <td className='px-4 py-3 text-gray-500'>
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-IN') : '—'}
                    </td>
                    <td className='px-4 py-3'>
                      <div className='flex items-center justify-end gap-3'>
                        <button
                          onClick={() => openEdit(u)}
                          aria-label='Edit'
                          className='text-indigo-600 hover:text-indigo-800'
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(u._id, u.name)}
                          disabled={isSelf || deletingId === u._id}
                          aria-label='Delete'
                          title={isSelf ? "You can't remove your own account" : undefined}
                          className='text-red-500 hover:text-red-700 disabled:opacity-30 disabled:cursor-not-allowed'
                        >
                          {deletingId === u._id ? (
                            <Loader2 size={16} className='animate-spin' />
                          ) : (
                            <Trash2 size={16} />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} className='max-w-md'>
        <form onSubmit={submit} className='p-6'>
          <h2 className='text-xl font-bold text-gray-900 mb-1'>
            {editingUser ? 'Edit User' : 'Add User'}
          </h2>
          <p className='text-sm text-gray-500 mb-5'>
            {editingUser
              ? 'Update their details, role, or reset their password.'
              : 'Create a new admin panel login.'}
          </p>

          <div className='space-y-4'>
            <div>
              <label className='block text-sm font-medium'>Name</label>
              <input
                required
                className='w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none'
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              />
            </div>
            <div>
              <label className='block text-sm font-medium'>Email</label>
              <input
                required
                type='email'
                disabled={Boolean(editingUser)}
                className='w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:bg-gray-100 disabled:text-gray-400'
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
              />
            </div>
            <div>
              <label className='block text-sm font-medium'>
                {editingUser ? 'New Password' : 'Password'}{' '}
                {editingUser && (
                  <span className='text-gray-400 font-normal'>(leave blank to keep current)</span>
                )}
              </label>
              <input
                required={!editingUser}
                type='password'
                minLength={6}
                className='w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none'
                value={form.password}
                onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              />
            </div>
            <div>
              <label className='block text-sm font-medium'>Role</label>
              <select
                disabled={editingUser?._id === currentUserId}
                className='w-full border border-gray-300 rounded-lg px-3 py-2 mt-1 focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:bg-gray-100 disabled:text-gray-400'
                value={form.role}
                onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
              >
                <option value='leads'>Leads Staff — only lead pages</option>
                <option value='admin'>Admin — full access</option>
              </select>
              {editingUser?._id === currentUserId && (
                <p className='text-xs text-gray-400 mt-1'>You can&apos;t change your own role.</p>
              )}
            </div>
          </div>

          <button
            type='submit'
            disabled={saving}
            className='w-full mt-6 inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 disabled:opacity-50 transition shadow-sm'
          >
            {saving && <Loader2 size={18} className='animate-spin' />}
            {saving ? 'Saving...' : editingUser ? 'Save Changes' : 'Create User'}
          </button>
        </form>
      </Modal>
    </div>
  );
}
