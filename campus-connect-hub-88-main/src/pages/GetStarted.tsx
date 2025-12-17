import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

const GetStarted: React.FC = () => {
  const [branch, setBranch] = useState<'B.Tech' | 'B.E'>('B.Tech');
  const [role, setRole] = useState<'student' | 'teacher'>('student');

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-xl">
        <h1 className="mb-4 text-3xl font-bold">Get Started</h1>

        {/* Role split */}
        <div className="mb-6">
          <Label className="mb-2 block">I am a</Label>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setRole('student')}
              className={cn(
                'rounded-lg border px-4 py-2 text-sm font-medium',
                role === 'student' ? 'border-primary bg-primary/5 text-primary' : 'border-border'
              )}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => setRole('teacher')}
              className={cn(
                'rounded-lg border px-4 py-2 text-sm font-medium',
                role === 'teacher' ? 'border-primary bg-primary/5 text-primary' : 'border-border'
              )}
            >
              Teacher
            </button>
          </div>
        </div>

        {/* Branch shown only when role is student */}
        {role === 'student' && (
          <div className="mb-6">
            <Label className="mb-2 block">Select your branch</Label>
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value as 'B.Tech' | 'B.E')}
              className="mt-1.5 block w-full rounded-lg border px-3 py-2 text-sm"
            >
              <option value="B.Tech">B.Tech</option>
              <option value="B.E">B.E</option>
            </select>
          </div>
        )}

        <p className="mb-6 text-sm text-muted-foreground">
          {role === 'student' ? (
            <>Selected: <strong className="text-foreground">{role} — {branch}</strong></>
          ) : (
            <>Selected: <strong className="text-foreground">{role}</strong></>
          )}
        </p>

        <div className="flex gap-3">
          <Button asChild>
            <Link to={`/register?role=${encodeURIComponent(role)}${role === 'student' ? `&branch=${encodeURIComponent(branch)}` : ''}`}>
              Continue to Create Account
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link to="/login">Sign in instead</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default GetStarted;
