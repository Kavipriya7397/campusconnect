import React, { useState } from 'react';
import { Award, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SemesterMarks {
  semester: string;
  subjects: {
    name: string;
    code: string;
    internal: number;
    external: number;
    total: number;
    grade: string;
  }[];
  gpa: number;
}

const marksData: SemesterMarks[] = [
  {
    semester: 'Semester 5',
    subjects: [
      { name: 'Data Structures', code: 'CS301', internal: 38, external: 72, total: 88, grade: 'A' },
      { name: 'Database Systems', code: 'CS302', internal: 35, external: 68, total: 82, grade: 'A-' },
      { name: 'Computer Networks', code: 'CS303', internal: 40, external: 75, total: 92, grade: 'A+' },
      { name: 'OOP', code: 'CS304', internal: 32, external: 65, total: 78, grade: 'B+' },
      { name: 'Software Engineering', code: 'CS305', internal: 36, external: 70, total: 85, grade: 'A' },
    ],
    gpa: 8.7,
  },
  {
    semester: 'Semester 4',
    subjects: [
      { name: 'Algorithms', code: 'CS201', internal: 37, external: 70, total: 85, grade: 'A' },
      { name: 'Operating Systems', code: 'CS202', internal: 34, external: 66, total: 80, grade: 'B+' },
      { name: 'Computer Architecture', code: 'CS203', internal: 39, external: 74, total: 90, grade: 'A+' },
      { name: 'Discrete Math', code: 'MA201', internal: 30, external: 62, total: 75, grade: 'B' },
      { name: 'Digital Logic', code: 'CS205', internal: 35, external: 68, total: 82, grade: 'A-' },
    ],
    gpa: 8.4,
  },
];

const StudentMarks: React.FC = () => {
  const [selectedSemester, setSelectedSemester] = useState(0);

  const cgpa = (marksData.reduce((acc, sem) => acc + sem.gpa, 0) / marksData.length).toFixed(2);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Marks & Grades</h1>
        <p className="text-muted-foreground">View your academic performance</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="dashboard-card">
          <p className="text-sm font-medium text-muted-foreground">Current CGPA</p>
          <p className="mt-2 text-4xl font-bold text-primary">{cgpa}</p>
          <div className="mt-2 flex items-center gap-1 text-sm text-success">
            <TrendingUp className="h-4 w-4" />
            <span>+0.3 from last semester</span>
          </div>
        </div>
        <div className="dashboard-card">
          <p className="text-sm font-medium text-muted-foreground">Latest GPA</p>
          <p className="mt-2 text-4xl font-bold">{marksData[0].gpa}</p>
          <p className="mt-2 text-sm text-muted-foreground">{marksData[0].semester}</p>
        </div>
        <div className="dashboard-card">
          <p className="text-sm font-medium text-muted-foreground">Total Credits</p>
          <p className="mt-2 text-4xl font-bold">120</p>
          <p className="mt-2 text-sm text-muted-foreground">Out of 160</p>
        </div>
      </div>

      {/* Semester Selector */}
      <div className="flex flex-wrap gap-2">
        {marksData.map((sem, index) => (
          <button
            key={index}
            onClick={() => setSelectedSemester(index)}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-medium transition-all",
              selectedSemester === index
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {sem.semester}
          </button>
        ))}
      </div>

      {/* Marks Table */}
      <div className="dashboard-card">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{marksData[selectedSemester].semester} Results</h3>
          <div className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1.5">
            <Award className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              GPA: {marksData[selectedSemester].gpa}
            </span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-sm text-muted-foreground">
                <th className="pb-3 font-medium">Subject</th>
                <th className="pb-3 font-medium">Code</th>
                <th className="pb-3 font-medium text-center">Internal (40)</th>
                <th className="pb-3 font-medium text-center">External (60)</th>
                <th className="pb-3 font-medium text-center">Total (100)</th>
                <th className="pb-3 font-medium text-center">Grade</th>
              </tr>
            </thead>
            <tbody>
              {marksData[selectedSemester].subjects.map((subject, index) => (
                <tr key={index} className="table-row">
                  <td className="py-4 font-medium">{subject.name}</td>
                  <td className="py-4 text-muted-foreground">{subject.code}</td>
                  <td className="py-4 text-center">{subject.internal}</td>
                  <td className="py-4 text-center">{subject.external}</td>
                  <td className="py-4 text-center font-medium">{subject.total}</td>
                  <td className="py-4 text-center">
                    <span className={cn(
                      "rounded-full px-2 py-1 text-xs font-medium",
                      subject.grade.startsWith('A') ? 'bg-success/10 text-success' :
                      subject.grade.startsWith('B') ? 'bg-primary/10 text-primary' :
                      'bg-warning/10 text-warning'
                    )}>
                      {subject.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentMarks;
