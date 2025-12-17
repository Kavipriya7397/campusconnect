import React from 'react';
import { 
  FileText, 
  Calendar, 
  Users, 
  FileCheck, 
  Award, 
  Building2, 
  MessageSquare, 
  Wifi, 
  PartyPopper, 
  UserPlus,
  LayoutDashboard
} from 'lucide-react';
import DashboardLayout, { SidebarItem } from '@/components/layout/DashboardLayout';

const studentSidebarItems: SidebarItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/student' },
  { icon: FileText, label: 'Assignments', path: '/student/assignments' },
  { icon: Calendar, label: 'Attendance', path: '/student/attendance' },
  { icon: Users, label: 'Groups', path: '/student/groups' },
  { icon: FileCheck, label: 'Leave / On-Duty', path: '/student/leave' },
  { icon: Award, label: 'Marks', path: '/student/marks' },
  { icon: Building2, label: 'Hostel Services', path: '/student/hostel' },
  { icon: MessageSquare, label: 'Complaints', path: '/student/complaints' },
  { icon: Wifi, label: 'Wi-Fi Request', path: '/student/wifi' },
  { icon: PartyPopper, label: 'Events', path: '/student/events' },
  { icon: UserPlus, label: 'Alumni & Teachers', path: '/student/connect' },
];

const StudentLayout: React.FC = () => {
  return <DashboardLayout sidebarItems={studentSidebarItems} basePath="/student" />;
};

export default StudentLayout;
