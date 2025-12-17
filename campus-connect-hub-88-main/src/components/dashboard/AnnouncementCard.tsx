import React from 'react';
import { Bell, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Announcement {
  id: string;
  title: string;
  description: string;
  date: string;
  priority: 'low' | 'medium' | 'high';
}

interface AnnouncementCardProps {
  announcements: Announcement[];
}

const priorityStyles = {
  low: 'border-l-muted-foreground',
  medium: 'border-l-warning',
  high: 'border-l-destructive',
};

const AnnouncementCard: React.FC<AnnouncementCardProps> = ({ announcements }) => {
  return (
    <div className="dashboard-card">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold">Latest Announcements</h3>
        <Bell className="h-5 w-5 text-muted-foreground" />
      </div>
      <div className="space-y-3">
        {announcements.map((announcement) => (
          <div
            key={announcement.id}
            className={cn(
              "rounded-lg border-l-4 bg-muted/30 p-3 transition-colors hover:bg-muted/50",
              priorityStyles[announcement.priority]
            )}
          >
            <h4 className="font-medium">{announcement.title}</h4>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {announcement.description}
            </p>
            <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
              <Calendar className="h-3 w-3" />
              <span>{announcement.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementCard;
