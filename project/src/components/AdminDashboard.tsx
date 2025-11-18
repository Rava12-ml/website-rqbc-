import { useEffect, useState } from 'react';

type Program = {
  id: number;
  title: string;
  description: string | null;
  active: number;
};

function getToken() {
  return localStorage.getItem('admin_token');
}

export default function AdminDashboard() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  useEffect(() => {
    const token = getToken();
    if (!token) {
      window.location.href = '/admin/login';
      return;
    }
    fetchPrograms();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchPrograms() {
    setLoading(true);
    try {
      const token = getToken();
      const res = await fetch('/api/admin/programs', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        if (res.status === 401) {
          localStorage.removeItem('admin_token');
          window.location.href = '/admin/login';
          return;
        }
        throw new Error('Failed to load');
      }
      const data = await res.json();
      setPrograms(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function createProgram(e: React.FormEvent) {
    e.preventDefault();
    try {
      const token = getToken();
      const res = await fetch('/api/admin/programs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description: desc, active: true }),
      });
      if (!res.ok) throw new Error('create failed');
      setTitle('');
      setDesc('');
      fetchPrograms();
    } catch (err) {
      console.error(err);
    }
  }

  function logout() {
    localStorage.removeItem('admin_token');
    window.location.href = '/';
  }

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
        <div>
          <button onClick={logout} className="px-3 py-1 bg-red-600 text-white rounded">Logout</button>
        </div>
      </div>

      <section className="mb-8 p-4 bg-white rounded shadow">
        <h2 className="font-semibold mb-3">Create Program</h2>
        <form onSubmit={createProgram} className="grid grid-cols-1 gap-2">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="px-3 py-2 border rounded" required />
          <textarea value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" className="px-3 py-2 border rounded" />
          <div>
            <button className="px-4 py-2 bg-green-600 text-white rounded">Create</button>
          </div>
        </form>
      </section>

      <section className="p-4 bg-white rounded shadow">
        <h2 className="font-semibold mb-3">Programs</h2>
        {loading ? (
          <div>Loading...</div>
        ) : (
          <ul>
            {programs.map((p) => (
              <li key={p.id} className="mb-3 border-b pb-2">
                <ProgramItem program={p} onDeleted={fetchPrograms} onUpdated={fetchPrograms} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function ProgramItem({ program, onDeleted, onUpdated }: { program: Program; onDeleted: () => void; onUpdated: () => void }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(program.title);
  const [desc, setDesc] = useState(program.description || '');
  const [active, setActive] = useState(Boolean(program.active));

  function getToken() {
    return localStorage.getItem('admin_token');
  }

  async function save() {
    try {
      const token = getToken();
      const res = await fetch(`/api/admin/programs/${program.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description: desc, active }),
      });
      if (!res.ok) throw new Error('update failed');
      setEditing(false);
      onUpdated();
    } catch (err) {
      console.error(err);
    }
  }

  async function remove() {
    if (!confirm('Delete this program?')) return;
    try {
      const token = getToken();
      const res = await fetch(`/api/admin/programs/${program.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('delete failed');
      onDeleted();
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div>
      {!editing ? (
        <div className="flex justify-between items-start">
          <div>
            <div className="font-semibold">{program.title}</div>
            <div className="text-sm text-gray-600">{program.description}</div>
          </div>
          <div className="flex items-center space-x-3">
            <div className="text-sm text-gray-500">{program.active ? 'Active' : 'Inactive'}</div>
            <button onClick={() => setEditing(true)} className="px-2 py-1 text-sm bg-yellow-400 rounded">Edit</button>
            <button onClick={remove} className="px-2 py-1 text-sm bg-red-600 text-white rounded">Delete</button>
          </div>
        </div>
      ) : (
        <div className="grid gap-2">
          <input value={title} onChange={(e) => setTitle(e.target.value)} className="px-2 py-1 border rounded" />
          <textarea value={desc} onChange={(e) => setDesc(e.target.value)} className="px-2 py-1 border rounded" />
          <label className="flex items-center space-x-2">
            <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} />
            <span className="text-sm">Active</span>
          </label>
          <div className="flex space-x-2">
            <button onClick={save} className="px-3 py-1 bg-green-600 text-white rounded">Save</button>
            <button onClick={() => setEditing(false)} className="px-3 py-1 bg-gray-300 rounded">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
