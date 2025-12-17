import React from 'react';
import { 
  Building2, 
  Wrench, 
  UtensilsCrossed, 
  Bed, 
  Plus,
  CheckCircle,
  Clock,
  Bell
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface ServiceRequest {
  id: string;
  type: 'maintenance' | 'cleaning' | 'food';
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  createdAt: string;
  room: string;
}

const serviceRequests: ServiceRequest[] = [
  {
    id: '1',
    type: 'maintenance',
    description: 'AC not cooling properly',
    status: 'in-progress',
    createdAt: 'Dec 10, 2024',
    room: 'Room 301',
  },
  {
    id: '2',
    type: 'cleaning',
    description: 'Deep cleaning required',
    status: 'pending',
    createdAt: 'Dec 12, 2024',
    room: 'Room 301',
  },
  {
    id: '3',
    type: 'food',
    description: 'Meal preference update',
    status: 'completed',
    createdAt: 'Dec 5, 2024',
    room: 'Room 301',
  },
];

const announcements = [
  { id: '1', title: 'Water supply maintenance', date: 'Dec 15', description: 'Water supply will be interrupted from 10 AM to 2 PM' },
  { id: '2', title: 'Hostel day celebration', date: 'Dec 20', description: 'Annual hostel day celebrations with cultural events' },
];

const serviceTypes = [
  { type: 'maintenance', icon: Wrench, label: 'Maintenance', color: 'bg-warning/10 text-warning' },
  { type: 'cleaning', icon: Bed, label: 'Cleaning', color: 'bg-primary/10 text-primary' },
  { type: 'food', icon: UtensilsCrossed, label: 'Food', color: 'bg-success/10 text-success' },
];

const StudentHostel: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Hostel Services</h1>
          <p className="text-muted-foreground">Manage your hostel service requests</p>
        </div>
        <Button>
          <Plus className="mr-1.5 h-4 w-4" />
          New Request
        </Button>
      </div>

      {/* Room Info */}
      <div className="dashboard-card">
        <div className="flex items-center gap-4">
          <div className="rounded-xl bg-primary/10 p-3 text-primary">
            <Building2 className="h-8 w-8" />
          </div>
          <div>
            <h3 className="text-lg font-semibold">Room 301, Block A</h3>
            <p className="text-muted-foreground">Boys Hostel - Single Occupancy</p>
          </div>
        </div>
      </div>

      {/* Service Categories */}
      <div className="grid gap-4 sm:grid-cols-3">
        {serviceTypes.map((service) => {
          const Icon = service.icon;
          return (
            <button
              key={service.type}
              className="dashboard-card flex items-center gap-4 text-left transition-all hover:border-primary/20"
            >
              <div className={cn("rounded-lg p-3", service.color)}>
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-medium">{service.label}</h4>
                <p className="text-sm text-muted-foreground">Request service</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Announcements */}
      <div className="dashboard-card">
        <div className="mb-4 flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">Hostel Announcements</h3>
        </div>
        <div className="space-y-3">
          {announcements.map((ann) => (
            <div key={ann.id} className="rounded-lg bg-muted/30 p-4">
              <div className="flex items-start justify-between">
                <h4 className="font-medium">{ann.title}</h4>
                <span className="text-sm text-muted-foreground">{ann.date}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{ann.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Service Requests */}
      <div className="dashboard-card">
        <h3 className="mb-4 text-lg font-semibold">Your Requests</h3>
        <div className="space-y-4">
          {serviceRequests.map((request) => {
            const serviceType = serviceTypes.find((s) => s.type === request.type);
            const Icon = serviceType?.icon || Wrench;
            
            return (
              <div
                key={request.id}
                className="flex flex-col gap-4 rounded-lg bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className={cn("rounded-lg p-2", serviceType?.color)}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-medium capitalize">{request.type}</h4>
                    <p className="text-sm text-muted-foreground">{request.description}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{request.room}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium",
                    request.status === 'completed' ? 'bg-success/10 text-success' :
                    request.status === 'in-progress' ? 'bg-primary/10 text-primary' :
                    'bg-warning/10 text-warning'
                  )}>
                    {request.status === 'completed' ? <CheckCircle className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1).replace('-', ' ')}
                  </span>
                  <span className="text-sm text-muted-foreground">{request.createdAt}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StudentHostel;
