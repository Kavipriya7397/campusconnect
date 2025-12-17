import React from 'react';
import { PartyPopper, Users, FileCheck, MessageSquare, Building2, LayoutDashboard } from 'lucide-react';
import DashboardLayout, { SidebarItem } from '@/components/layout/DashboardLayout';

const adminSidebarItems: SidebarItem[] = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
  { icon: PartyPopper, label: 'Events', path: '/admin/events' },
  { icon: Users, label: 'Manage Users', path: '/admin/users' },
  { icon: FileCheck, label: 'Approve Requests', path: '/admin/requests' },
  { icon: Building2, label: 'Hostel Management', path: '/admin/hostel' },
  { icon: MessageSquare, label: 'Complaints', path: '/admin/complaints' },
];

const AdminLayout: React.FC = () => <DashboardLayout sidebarItems={adminSidebarItems} basePath="/admin" />;

export default AdminLayout;
