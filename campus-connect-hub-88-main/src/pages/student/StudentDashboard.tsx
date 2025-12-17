import React, { useEffect, useState } from 'react';
import { FileText, Calendar, ClipboardList, TrendingUp } from 'lucide-react';
import StatCard from '@/components/dashboard/StatCard';
import AnnouncementCard from '@/components/dashboard/AnnouncementCard';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const dummyAnnouncements = [
  {
    id: '1',
    title: 'Mid-Semester Examinations',
    description: 'Mid-semester exams will commence from 15th December. Detailed schedule will be shared soon.',
    date: 'Dec 10, 2024',
    priority: 'high' as const,
  },
  {
    id: '2',
    title: 'Annual Tech Fest Registration',
    description: 'Register for TechVista 2024 - our annual technical festival. Various competitions and workshops.',
    date: 'Dec 8, 2024',
    priority: 'medium' as const,
  },
  {
    id: '3',
    title: 'Library Timing Update',
    description: 'Library will remain open till 10 PM during exam weeks. Make use of extended hours.',
    date: 'Dec 5, 2024',
    priority: 'low' as const,
  },
];

const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const [unauthorizedMsg, setUnauthorizedMsg] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const msg = sessionStorage.getItem('unauthorizedMessage');
    if (msg) {
      setUnauthorizedMsg(msg);
      sessionStorage.removeItem('unauthorizedMessage');
      // optionally auto-dismiss after a few seconds
      setTimeout(() => setUnauthorizedMsg(null), 5000);
    }
  }, []);

  const role = user?.role || localStorage.getItem('userRole');
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, Rahul! 👋</h1>
        <p className="text-muted-foreground">Here's what's happening with your academics today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Attendance"
          value="85%"
          subtitle="Overall attendance"
          icon={Calendar}
          variant="primary"
          trend={{ value: 2, isPositive: true }}
        />
        <StatCard
          title="Pending Assignments"
          value="3"
          subtitle="Due this week"
          icon={FileText}
          variant="warning"
        />
        <StatCard
          title="Completed Tasks"
          value="12"
          subtitle="This semester"
          icon={ClipboardList}
          variant="success"
        />
        <StatCard
          title="Current CGPA"
          value="8.5"
          subtitle="Out of 10"
          icon={TrendingUp}
          variant="primary"
        />
      </div>

      {/* Quick Actions & Announcements */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Quick Actions */}
        <div className="lg:col-span-1">
          <div className="dashboard-card">
            <h3 className="mb-4 text-lg font-semibold">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { label: 'Submit Assignment', icon: FileText },
                { label: 'Apply for Leave', icon: Calendar },
                { label: 'View Attendance', icon: ClipboardList },
              ].map((action, index) => {
                const Icon = action.icon;
                const disabled = role !== 'student';
                return (
                  <div key={index}>
                    <button
                      key={index}
                      disabled={disabled}
                      onClick={() => {
                        if (disabled) return;
                        // route to pages
                        if (action.label === 'Submit Assignment') navigate('/student/assignments');
                        if (action.label === 'Apply for Leave') navigate('/student/leave');
                        if (action.label === 'View Attendance') navigate('/student/attendance');
                      }}
                      className={`flex w-full items-center gap-3 rounded-lg border border-border/50 p-3 text-left transition-all duration-200 hover:border-primary/20 hover:bg-accent ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <div className="rounded-lg bg-primary/10 p-2 text-primary">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-medium">{action.label}</span>
                    </button>
                    {disabled && index === 0 && (
                      <p className="mt-2 text-sm text-muted-foreground">Only student accounts can access this feature.</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Announcements */}
        <div className="lg:col-span-2">
          <AnnouncementCard announcements={dummyAnnouncements} />
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <div className="dashboard-card">
        <h3 className="mb-4 text-lg font-semibold">Upcoming Deadlines</h3>
        <div className="space-y-3">
          {[
            { subject: 'Data Structures', title: 'Assignment 3 - Trees & Graphs', due: 'Dec 12', status: 'pending' },
            { subject: 'Database Systems', title: 'Lab Report - SQL Queries', due: 'Dec 14', status: 'pending' },
            { subject: 'Computer Networks', title: 'Project Submission', due: 'Dec 18', status: 'in-progress' },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between rounded-lg bg-muted/30 p-4 transition-colors hover:bg-muted/50"
            >
              <div>
                <p className="font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">{item.subject}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-primary">Due: {item.due}</p>
                <span
                  className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                    item.status === 'pending'
                      ? 'bg-warning/10 text-warning'
                      : 'bg-primary/10 text-primary'
                  }`}
                >
                  {item.status === 'pending' ? 'Pending' : 'In Progress'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
