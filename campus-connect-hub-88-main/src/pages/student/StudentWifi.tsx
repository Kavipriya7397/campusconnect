import React from 'react';
import { Wifi, Plus, Clock, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const requests = [
  { id: '1', device: 'Laptop - Dell XPS', reason: 'Project work', status: 'approved', date: 'Dec 1' },
  { id: '2', device: 'Mobile - iPhone 14', reason: 'Online classes', status: 'pending', date: 'Dec 10' },
];

const StudentWifi: React.FC = () => (
  <div className="space-y-6">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold">Wi-Fi Request</h1>
        <p className="text-muted-foreground">Request internet access for your devices</p>
      </div>
      <Button><Plus className="mr-1.5 h-4 w-4" />New Request</Button>
    </div>
    <div className="space-y-4">
      {requests.map((r) => (
        <div key={r.id} className="dashboard-card flex items-start gap-4">
          <div className="rounded-lg bg-primary/10 p-2 text-primary"><Wifi className="h-5 w-5" /></div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-medium">{r.device}</h4>
              <span className={cn("flex items-center gap-1 text-xs rounded-full px-2 py-0.5", r.status === 'approved' ? 'bg-success/10 text-success' : 'bg-warning/10 text-warning')}>
                {r.status === 'approved' ? <CheckCircle className="h-3 w-3" /> : <Clock className="h-3 w-3" />}{r.status}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">Reason: {r.reason}</p>
            <p className="text-sm text-muted-foreground">Requested: {r.date}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default StudentWifi;
