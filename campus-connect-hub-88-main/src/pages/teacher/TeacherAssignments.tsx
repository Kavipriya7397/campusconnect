import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';

const TeacherAssignments: React.FC = () => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState<any[]>([]);
  const [form, setForm] = useState({ subject: '', assignmentNumber: 1, title: '', description: '', deadline: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchList(); }, []);

  const fetchList = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch('/api/teacher/assignments', { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    setAssignments(data.data || []);
  };

  const handleCreate = async () => {
    if (!form.subject || !form.title || !form.deadline) return alert('Please fill required fields');
    setLoading(true);
    const token = localStorage.getItem('token');
    const res = await fetch('/api/teacher/assignment/create', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify(form) });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return alert('Create failed: ' + (data.error || res.statusText));
    alert('Created');
    setForm({ subject: '', assignmentNumber: 1, title: '', description: '', deadline: '' });
    fetchList();
  };

  const viewSubmissions = async (id: string) => {
    const token = localStorage.getItem('token');
    const res = await fetch(`/api/teacher/assignment/${id}/submissions`, { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    if (!res.ok) return alert('Failed: ' + (data.error || res.statusText));
    alert('Submissions fetched in console');
    console.log('Submissions for', id, data.data);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Teacher — Assignments</h1>
        <p className="text-muted-foreground">Create and manage assignments</p>
      </div>

      <div className="dashboard-card p-4">
        <h3 className="font-medium mb-3">Create Assignment</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <Label>Subject</Label>
            <Input value={form.subject} onChange={(e) => setForm(f => ({ ...f, subject: e.target.value }))} />
          </div>
          <div>
            <Label>Assignment Number</Label>
            <Input type="number" min={1} max={2} value={form.assignmentNumber} onChange={(e) => setForm(f => ({ ...f, assignmentNumber: Number(e.target.value) }))} />
          </div>
          <div>
            <Label>Title</Label>
            <Input value={form.title} onChange={(e) => setForm(f => ({ ...f, title: e.target.value }))} />
          </div>
          <div>
            <Label>Deadline (date & time)</Label>
            <Input type="datetime-local" value={form.deadline} onChange={(e) => setForm(f => ({ ...f, deadline: e.target.value }))} />
          </div>
        </div>
        <div className="mt-3">
          <Label>Description</Label>
          <textarea value={form.description} onChange={(e) => setForm(f => ({ ...f, description: e.target.value }))} className="mt-1 w-full rounded-lg border p-2" rows={3} />
        </div>
        <div className="mt-3">
          <Button onClick={handleCreate} disabled={loading}>{loading ? 'Creating...' : 'Create Assignment'}</Button>
        </div>
      </div>

      <div className="grid gap-4">
        {assignments.map(a => (
          <div key={a._id} className="dashboard-card p-4">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-medium">{a.subject} — Assignment {a.assignmentNumber}</h4>
                <div className="text-sm text-muted-foreground">{a.title} — Deadline: {new Date(a.deadline).toLocaleString()}</div>
              </div>
              <div>
                <Button onClick={() => viewSubmissions(a._id)}>View Submissions</Button>
              </div>
            </div>
            {a.analytics && (
              <div className="mt-3 text-sm">Submitted: {a.analytics.submitted} • Late: {a.analytics.late} • Total Submitted: {a.analytics.totalSubmitted}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeacherAssignments;
