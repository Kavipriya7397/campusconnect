import React from 'react';
import { Users, MessageCircle, Plus, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface Group {
  id: string;
  name: string;
  description: string;
  members: number;
  lastMessage: string;
  lastActive: string;
  avatar: string;
}

const dummyGroups: Group[] = [
  {
    id: '1',
    name: 'CS301 Study Group',
    description: 'Data Structures discussion and doubt clearing',
    members: 45,
    lastMessage: 'Can someone explain AVL tree rotations?',
    lastActive: '5 min ago',
    avatar: 'DS',
  },
  {
    id: '2',
    name: 'Project Team Alpha',
    description: 'Final year project coordination',
    members: 4,
    lastMessage: 'Meeting tomorrow at 3 PM',
    lastActive: '1 hour ago',
    avatar: 'PT',
  },
  {
    id: '3',
    name: 'Placement Prep 2024',
    description: 'Interview prep and placement updates',
    members: 128,
    lastMessage: 'Amazon off-campus drive announced!',
    lastActive: '2 hours ago',
    avatar: 'PP',
  },
  {
    id: '4',
    name: 'Tech Fest Committee',
    description: 'TechVista 2024 organizing committee',
    members: 32,
    lastMessage: 'Sponsor list finalized',
    lastActive: '1 day ago',
    avatar: 'TF',
  },
];

const StudentGroups: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Groups</h1>
          <p className="text-muted-foreground">Collaborate with your classmates</p>
        </div>
        <Button>
          <Plus className="mr-1.5 h-4 w-4" />
          Create Group
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search groups..." className="pl-10" />
      </div>

      {/* Groups Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dummyGroups.map((group) => (
          <div
            key={group.id}
            className="dashboard-card cursor-pointer transition-all hover:border-primary/20"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary font-semibold">
                {group.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{group.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-1">{group.description}</p>
              </div>
            </div>
            <div className="mt-4 rounded-lg bg-muted/50 p-3">
              <p className="text-sm text-muted-foreground line-clamp-2">
                <MessageCircle className="mr-1.5 inline h-3.5 w-3.5" />
                {group.lastMessage}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between text-sm">
              <span className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-4 w-4" />
                {group.members} members
              </span>
              <span className="text-muted-foreground">{group.lastActive}</span>
            </div>
          </div>
        ))}

        {/* Join Group Card */}
        <div className="flex min-h-[200px] cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-border p-6 transition-all hover:border-primary/50 hover:bg-accent/50">
          <div className="text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
              <Plus className="h-6 w-6 text-muted-foreground" />
            </div>
            <p className="font-medium">Join a Group</p>
            <p className="mt-1 text-sm text-muted-foreground">Enter invite code</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentGroups;
