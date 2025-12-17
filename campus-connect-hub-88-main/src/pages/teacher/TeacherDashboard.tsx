import React from 'react';
import { Users, FileText, Clock } from 'lucide-react';
import StatCard from '@/components/dashboard/StatCard';

const TeacherDashboard: React.FC = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-bold">Welcome, Dr. Priya! 👋</h1>
      <p className="text-muted-foreground">Here's your teaching overview for today.</p>
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <StatCard title="Classes Today" value="4" subtitle="Remaining: 2" icon={Clock} variant="primary" />
      <StatCard title="Pending Evaluations" value="23" subtitle="Assignments" icon={FileText} variant="warning" />
      <StatCard title="Total Students" value="180" subtitle="Across 4 sections" icon={Users} variant="success" />
      <StatCard title="Attendance Avg" value="82%" subtitle="This month" icon={Users} variant="primary" />
    </div>
    <div className="dashboard-card">
      <h3 className="mb-4 text-lg font-semibold">Today's Schedule</h3>
      <div className="space-y-3">
        {[
          { time: '9:00 AM', subject: 'Data Structures', section: 'CS-A', room: 'LH-101' },
          { time: '11:00 AM', subject: 'Data Structures', section: 'CS-B', room: 'LH-102' },
          { time: '2:00 PM', subject: 'Algorithms Lab', section: 'CS-A', room: 'Lab-3' },
          { time: '4:00 PM', subject: 'Project Review', section: 'Final Year', room: 'Seminar Hall' },
        ].map((c, i) => (
          <div key={i} className="flex items-center justify-between rounded-lg bg-muted/30 p-4">
            <div>
              <p className="font-medium">{c.subject}</p>
              <p className="text-sm text-muted-foreground">{c.section} • {c.room}</p>
            </div>
            <span className="text-sm font-medium text-primary">{c.time}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default TeacherDashboard;
