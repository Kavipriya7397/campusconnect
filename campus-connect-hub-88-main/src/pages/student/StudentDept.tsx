import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

const StudentDept: React.FC = () => {
  const [branch, setBranch] = useState<'B.Tech' | 'B.E'>('B.Tech');

  return (
    <div className="p-6">
      <div className="mb-4">
        <Label className="mb-2 block">Select Branch</Label>
        <select
          value={branch}
          onChange={(e) => setBranch(e.target.value as 'B.Tech' | 'B.E')}
          className="mb-1 block w-48 rounded-lg border px-3 py-2 text-sm"
        >
          <option value="B.Tech">B.Tech</option>
          <option value="B.E">B.E</option>
        </select>
      </div>

      <h1 className="mb-4 text-2xl font-bold">Department / Branch</h1>

      <div className="max-w-md">
        <p className="mb-4 text-sm text-muted-foreground">
          Current selected branch: <strong className="text-foreground">{branch}</strong>
        </p>

        <Button onClick={() => alert(`Saved branch: ${branch}`)}>Save</Button>
      </div>
    </div>
  );
};

export default StudentDept;
