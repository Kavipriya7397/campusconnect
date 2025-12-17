import React from 'react';
import { Users, FileCheck, PartyPopper, MessageSquare } from 'lucide-react';
import StatCard from '@/components/dashboard/StatCard';

const AdminDashboard: React.FC = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      <p className="text-muted-foreground">Manage campus operations and users</p>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Total Students" value="2,450" icon={Users} variant="primary" />
      <StatCard title="Pending Requests" value="45" icon={FileCheck} variant="warning" />
      <StatCard title="Active Events" value="3" icon={PartyPopper} variant="success" />
      <StatCard title="Open Complaints" value="12" icon={MessageSquare} variant="destructive" />
    </div>
    <div className="dashboard-card">
      <h3 className="mb-4 text-lg font-semibold">Recent Activity</h3>
      <div className="space-y-3">
        {[
          { action: 'New leave request', user: 'Rahul Sharma', time: '5 min ago' },
          { action: 'Complaint resolved', user: 'Admin Team', time: '1 hour ago' },
          { action: 'Event created', user: 'Cultural Committee', time: '2 hours ago' },
          { action: 'Wi-Fi request approved', user: 'IT Admin', time: '3 hours ago' },
        ].map((a, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg bg-muted/30 p-4">
            <div>
              <p className="font-medium">{a.action}</p>
              <p className="text-sm text-muted-foreground">By: {a.user}</p>
            </div>
            <span className="text-sm text-muted-foreground">{a.time}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default AdminDashboard;
