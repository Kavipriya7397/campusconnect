import React from 'react';
import { MessageSquare, Plus, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const complaints = [
  { id: '1', category: 'Infrastructure', title: 'Classroom projector not working', status: 'resolved', date: 'Dec 5' },
  { id: '2', category: 'IT Services', title: 'Wi-Fi connectivity issues in library', status: 'pending', date: 'Dec 10' },
  { id: '3', category: 'Hostel', title: 'Water heater malfunction', status: 'in-progress', date: 'Dec 8' },
];

const StudentComplaints: React.FC = () => (
  <div className="space-y-6">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold">Complaints</h1>
        <p className="text-muted-foreground">Report issues and track resolution</p>
      </div>
      <Button><Plus className="mr-1.5 h-4 w-4" />New Complaint</Button>
    </div>
    <div className="space-y-4">
      {complaints.map((c) => (
        <div key={c.id} className="dashboard-card flex items-start gap-4">
          <div className="rounded-lg bg-primary/10 p-2 text-primary"><MessageSquare className="h-5 w-5" /></div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs bg-muted px-2 py-0.5 rounded">{c.category}</span>
              <span className={cn("flex items-center gap-1 text-xs rounded-full px-2 py-0.5", c.status === 'resolved' ? 'bg-success/10 text-success' : c.status === 'in-progress' ? 'bg-primary/10 text-primary' : 'bg-warning/10 text-warning')}>
                {c.status === 'resolved' ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}{c.status}
              </span>
            </div>
            <h4 className="mt-1 font-medium">{c.title}</h4>
            <p className="text-sm text-muted-foreground">Submitted: {c.date}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default StudentComplaints;
