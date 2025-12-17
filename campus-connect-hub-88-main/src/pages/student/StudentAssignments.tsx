import React, { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';

interface Assignment {
  _id: string;
  subject: string;
  assignmentNumber: number;
  title: string;
  description?: string;
  deadline: string;
  studentSubmission?: any;
}

const StudentAssignments: React.FC = () => {
  const { user } = useAuth();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadingFor, setUploadingFor] = useState<string | null>(null);

  useEffect(() => {
    fetchList();
  }, []);

  const fetchList = async () => {
    const token = localStorage.getItem('token');
    const res = await fetch('/api/student/assignments', { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    setAssignments(data.data || []);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files && e.target.files[0];
    if (f && f.type !== 'application/pdf' && !f.name.toLowerCase().endsWith('.pdf')) {
      alert('Only PDF allowed');
      return;
    }
    setSelectedFile(f || null);
  };

  const handleUpload = async (assignmentId: string) => {
    if (!selectedFile) return alert('Select a PDF file');
    const token = localStorage.getItem('token');
    const fd = new FormData();
    fd.append('file', selectedFile);
    setUploadingFor(assignmentId);
    const res = await fetch(`/api/student/assignment/${assignmentId}/upload`, { method: 'POST', body: fd, headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    if (!res.ok) return alert('Upload failed: ' + (data.error || res.statusText));
    alert('Uploaded');
    setSelectedFile(null);
    setUploadingFor(null);
    fetchList();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Assignments</h1>
        <p className="text-muted-foreground">View and submit assignments</p>
      </div>

      <div className="grid gap-4">
        {assignments.map((a) => {
          const sub = a.studentSubmission;
          const status = sub ? (sub.status === 'late' ? 'Late' : 'Submitted') : 'Pending';
          return (
            <div key={a._id} className="dashboard-card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{a.subject} — Assignment {a.assignmentNumber}: {a.title}</h3>
                  <p className="text-sm text-muted-foreground">Deadline: {new Date(a.deadline).toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <div className="mb-2 text-sm">Status: <strong>{status}</strong></div>
                  {!sub && (
                    <div className="flex items-center gap-2">
                      <input type="file" accept="application/pdf" onChange={handleFileChange} />
                      <Button onClick={() => handleUpload(a._id)} disabled={uploadingFor === a._id}>{uploadingFor === a._id ? 'Uploading...' : 'Upload'}</Button>
                    </div>
                  )}
                  {sub && (
                    <div className="text-sm">Submitted: {new Date(sub.submittedAt).toLocaleString()}</div>
                  )}
                </div>
              </div>
              {a.description && <p className="mt-3 text-sm text-muted-foreground">{a.description}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudentAssignments;
import React, { useState, useEffect } from 'react';
import { Upload, Calendar, FileText, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface Assignment {
  id: string;
  title: string;
  subject: string;
  teacher: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded' | 'late';
  grade?: string;
  submittedAt?: string;
}

const dummyAssignments: Assignment[] = [
  {
    id: '1',
    title: 'Trees & Graphs Implementation',
    subject: 'Data Structures',
    teacher: 'Dr. Priya Menon',
    dueDate: 'Dec 12, 2024',
    status: 'pending',
  },
  {
    id: '2',
    title: 'SQL Query Optimization Report',
    subject: 'Database Systems',
    teacher: 'Prof. Amit Kumar',
    dueDate: 'Dec 14, 2024',
    status: 'pending',
  },
  {
    id: '3',
    title: 'Network Topology Analysis',
    subject: 'Computer Networks',
    teacher: 'Dr. Rajesh Singh',
    dueDate: 'Dec 10, 2024',
    status: 'submitted',
    submittedAt: 'Dec 9, 2024',
  },
  {
    id: '4',
    title: 'OOP Concepts Assignment',
    subject: 'Object Oriented Programming',
    teacher: 'Prof. Sneha Gupta',
    dueDate: 'Dec 5, 2024',
    status: 'graded',
    grade: 'A',
    submittedAt: 'Dec 4, 2024',
  },
  {
    id: '5',
    title: 'System Design Document',
    subject: 'Software Engineering',
    teacher: 'Dr. Vikram Patel',
    dueDate: 'Dec 1, 2024',
    status: 'late',
    submittedAt: 'Dec 3, 2024',
    grade: 'B-',
  },
];

const statusConfig = {
  pending: { icon: Clock, label: 'Pending', color: 'text-warning bg-warning/10' },
  submitted: { icon: CheckCircle, label: 'Submitted', color: 'text-primary bg-primary/10' },
  graded: { icon: CheckCircle, label: 'Graded', color: 'text-success bg-success/10' },
  late: { icon: AlertCircle, label: 'Late', color: 'text-destructive bg-destructive/10' },
};

const StudentAssignments: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const role = user?.role || localStorage.getItem('userRole');
    if (role !== 'student') {
      // store message for dashboard and redirect
      sessionStorage.setItem('unauthorizedMessage', 'Only student accounts can access this feature.');
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const [filter, setFilter] = useState<'all' | 'pending' | 'submitted' | 'graded'>('all');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [submittingAssignmentId, setSubmittingAssignmentId] = useState<string | null>(null);

  const handleSubmitClick = (assignmentId: string) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Not authenticated. Please login.');
      return;
    }
    setSubmittingAssignmentId(assignmentId);
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const file = files[0];
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Not authenticated. Please login.');
      return;
    }
    const assignmentId = submittingAssignmentId;
    if (!assignmentId) return;
    const form = new FormData();
    form.append('file', file);
    form.append('assignment_id', assignmentId);
    try {
      const res = await fetch('http://localhost:5000/api/student/submit-assignment', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: form,
      });
      if (!res.ok) {
        const err = await res.json();
        alert('Upload failed: ' + (err.error || res.statusText));
        return;
      }
      await res.json();
      alert('Submitted successfully');
      setSubmittingAssignmentId(null);
    } catch (err) {
      alert('Upload error: ' + String(err));
    }
  };

  const filteredAssignments = dummyAssignments.filter((a) => 
    filter === 'all' ? true : a.status === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Assignments</h1>
          <p className="text-muted-foreground">View and submit your assignments</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(['all', 'pending', 'submitted', 'graded'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium transition-all",
              filter === status
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {/* Assignments List */}
      <input ref={fileInputRef} type="file" accept="*/*" onChange={handleFileChange} style={{ display: 'none' }} />
      <div className="space-y-4">
        {filteredAssignments.map((assignment) => {
          const StatusIcon = statusConfig[assignment.status].icon;
          return (
            <div
              key={assignment.id}
              className="dashboard-card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <div className="rounded-lg bg-primary/10 p-3 text-primary">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{assignment.title}</h3>
                  <p className="text-sm text-muted-foreground">{assignment.subject}</p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    By: {assignment.teacher}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      Due: {assignment.dueDate}
                    </span>
                    {assignment.submittedAt && (
                      <span className="text-muted-foreground">
                        Submitted: {assignment.submittedAt}
                      </span>
                    )}
                    {assignment.grade && (
                      <span className="font-medium text-success">
                        Grade: {assignment.grade}
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium",
                    statusConfig[assignment.status].color
                  )}
                >
                  <StatusIcon className="h-3.5 w-3.5" />
                  {statusConfig[assignment.status].label}
                </span>
                {assignment.status === 'pending' && (
                  <Button size="sm" onClick={() => handleSubmitClick(assignment.id)}>
                    <Upload className="mr-1.5 h-4 w-4" />
                    Submit
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudentAssignments;
