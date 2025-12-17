import React from 'react';
import { Search, UserPlus, Linkedin, Mail } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const people = [
  { id: '1', name: 'Dr. Priya Menon', role: 'Associate Professor', dept: 'Computer Science', type: 'teacher' },
  { id: '2', name: 'Arun Kumar', role: 'Software Engineer @ Google', dept: 'CS Batch 2020', type: 'alumni' },
  { id: '3', name: 'Prof. Amit Singh', role: 'Professor & HOD', dept: 'Computer Science', type: 'teacher' },
  { id: '4', name: 'Neha Sharma', role: 'Product Manager @ Microsoft', dept: 'CS Batch 2019', type: 'alumni' },
];

const StudentConnect: React.FC = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-bold">Alumni & Teachers</h1>
      <p className="text-muted-foreground">Connect with alumni and faculty members</p>
    </div>
    <div className="relative max-w-md">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input placeholder="Search by name, department..." className="pl-10" />
    </div>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {people.map((p) => (
        <div key={p.id} className="dashboard-card">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold">
              {p.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <h4 className="font-semibold">{p.name}</h4>
              <p className="text-sm text-muted-foreground">{p.role}</p>
              <span className="text-xs text-primary">{p.dept}</span>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button size="sm" className="flex-1"><UserPlus className="mr-1 h-3.5 w-3.5" />Connect</Button>
            <Button size="sm" variant="outline"><Mail className="h-4 w-4" /></Button>
            <Button size="sm" variant="outline"><Linkedin className="h-4 w-4" /></Button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default StudentConnect;
