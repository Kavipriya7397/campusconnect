import React from 'react';
import { PartyPopper, MapPin, Calendar, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

const events = [
  { id: '1', title: 'TechVista 2024', date: 'Dec 20-22', venue: 'Main Auditorium', registered: 245, description: 'Annual technical festival with coding competitions, workshops, and guest lectures.' },
  { id: '2', title: 'Cultural Night', date: 'Dec 25', venue: 'Open Air Theatre', registered: 180, description: 'Annual cultural celebration with music, dance, and drama performances.' },
  { id: '3', title: 'Sports Meet', date: 'Jan 5-7', venue: 'Sports Complex', registered: 320, description: 'Inter-department sports competition featuring various athletic events.' },
];

const StudentEvents: React.FC = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-bold">Events</h1>
      <p className="text-muted-foreground">Discover and register for campus events</p>
    </div>
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => (
        <div key={event.id} className="dashboard-card">
          <div className="mb-4 flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-primary/5">
            <PartyPopper className="h-12 w-12 text-primary" />
          </div>
          <h3 className="text-lg font-semibold">{event.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{event.description}</p>
          <div className="mt-4 space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2"><Calendar className="h-4 w-4" />{event.date}</div>
            <div className="flex items-center gap-2"><MapPin className="h-4 w-4" />{event.venue}</div>
            <div className="flex items-center gap-2"><Users className="h-4 w-4" />{event.registered} registered</div>
          </div>
          <Button className="mt-4 w-full">Register</Button>
        </div>
      ))}
    </div>
  </div>
);

export default StudentEvents;
