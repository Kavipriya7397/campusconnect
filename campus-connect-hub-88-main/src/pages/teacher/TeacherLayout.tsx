import React from 'react';
import { FileText, Users, Bell, ClipboardList, LayoutDashboard } from 'lucide-react';
import DashboardLayout, { SidebarItem } from '@/components/layout/DashboardLayout';

const teacherSidebarItems: SidebarItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/teacher' },
  { icon: FileText, label: 'Assignments', path: '/teacher/assignments' },
  { icon: ClipboardList, label: 'Attendance', path: '/teacher/attendance' },
  { icon: Users, label: 'Groups', path: '/teacher/groups' },
  { icon: Bell, label: 'Announcements', path: '/teacher/announcements' },
];

const TeacherLayout: React.FC = () => <DashboardLayout sidebarItems={teacherSidebarItems} basePath="/teacher" />;

export default TeacherLayout;
