import React, { useEffect, useState } from 'react';
import { AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface AttendanceData {
  subject: string;
  code: string;
  totalClasses: number;
  attended: number;
  percentage: number;
}

const fallbackData: AttendanceData[] = [
  { subject: 'Data Structures', code: 'CS301', totalClasses: 45, attended: 42, percentage: 93 },
  { subject: 'Database Systems', code: 'CS302', totalClasses: 40, attended: 36, percentage: 90 },
  { subject: 'Computer Networks', code: 'CS303', totalClasses: 38, attended: 32, percentage: 84 },
  { subject: 'Object Oriented Programming', code: 'CS304', totalClasses: 42, attended: 35, percentage: 83 },
  { subject: 'Software Engineering', code: 'CS305', totalClasses: 35, attended: 28, percentage: 80 },
  { subject: 'Operating Systems', code: 'CS306', totalClasses: 40, attended: 30, percentage: 75 },
  { subject: 'Mathematics III', code: 'MA301', totalClasses: 36, attended: 25, percentage: 69 },
];

const StudentAttendance: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const role = user?.role || localStorage.getItem('userRole');
    if (role !== 'student') {
      sessionStorage.setItem('unauthorizedMessage', 'Only student accounts can access this feature.');
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const [attendanceData, setAttendanceData] = useState<AttendanceData[]>(fallbackData);

  useEffect(() => {
    const fetchAttendance = async () => {
      const token = localStorage.getItem('token');
      if (!token) return; // not authenticated
      try {
        const res = await fetch('http://localhost:5000/api/student/attendance', {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) return; // keep fallback
        const rows = await res.json();
        // If backend supplies structured attendance, use it. Otherwise keep fallback.
        // rows expected to be [{ id, student_id, date, status }, ...]
        // For now, we don't try to map them into subject-wise percentages.
      } catch (err) {
        // ignore errors and retain fallback
      }
    };
    fetchAttendance();
  }, []);

  const overallAttendance = Math.round(
    attendanceData.reduce((acc, curr) => acc + curr.percentage, 0) / attendanceData.length
  );

  const getProgressColor = (percentage: number) => {
    if (percentage >= 85) return 'bg-success';
    if (percentage >= 75) return 'bg-warning';
    return 'bg-destructive';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Attendance</h1>
        <p className="text-muted-foreground">Track your attendance across all subjects</p>
      </div>

      {/* Overall Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="dashboard-card">
          <p className="text-sm font-medium text-muted-foreground">Overall Attendance</p>
          <p className="mt-2 text-4xl font-bold text-primary">{overallAttendance}%</p>
          <div className="mt-2 flex items-center gap-1 text-sm text-success">
            <TrendingUp className="h-4 w-4" />
            <span>+2% from last month</span>
          </div>
        </div>
        <div className="dashboard-card">
          <p className="text-sm font-medium text-muted-foreground">Total Classes</p>
          <p className="mt-2 text-4xl font-bold">
            {attendanceData.reduce((acc, curr) => acc + curr.totalClasses, 0)}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">This semester</p>
        </div>
        <div className="dashboard-card">
          <p className="text-sm font-medium text-muted-foreground">Classes Attended</p>
          <p className="mt-2 text-4xl font-bold text-success">
            {attendanceData.reduce((acc, curr) => acc + curr.attended, 0)}
          </p>
          <p className="mt-2 text-sm text-muted-foreground">Out of total</p>
        </div>
      </div>

      {/* Low Attendance Warning */}
      {attendanceData.some((d) => d.percentage < 75) && (
        <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4">
          <AlertTriangle className="h-5 w-5 text-destructive" />
          <div>
            <h4 className="font-medium text-destructive">Attendance Warning</h4>
            <p className="mt-1 text-sm text-muted-foreground">
              Your attendance is below 75% in some subjects. Maintain at least 75% attendance to be eligible for exams.
            </p>
          </div>
        </div>
      )}

      {/* Subject-wise Attendance */}
      <div className="dashboard-card">
        <h3 className="mb-4 text-lg font-semibold">Subject-wise Attendance</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border text-left text-sm text-muted-foreground">
                <th className="pb-3 font-medium">Subject</th>
                <th className="pb-3 font-medium">Code</th>
                <th className="pb-3 font-medium">Attended / Total</th>
                <th className="pb-3 font-medium">Percentage</th>
                <th className="pb-3 font-medium">Progress</th>
              </tr>
            </thead>
            <tbody>
              {attendanceData.map((item, index) => (
                <tr key={index} className="table-row">
                  <td className="py-4 font-medium">{item.subject}</td>
                  <td className="py-4 text-muted-foreground">{item.code}</td>
                  <td className="py-4">
                    {item.attended} / {item.totalClasses}
                  </td>
                  <td className="py-4">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1 font-medium",
                        item.percentage >= 85
                          ? "text-success"
                          : item.percentage >= 75
                          ? "text-warning"
                          : "text-destructive"
                      )}
                    >
                      {item.percentage < 75 && <TrendingDown className="h-4 w-4" />}
                      {item.percentage}%
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="w-32">
                      <Progress 
                        value={item.percentage} 
                        className="h-2"
                      />
                    </div>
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

export default StudentAttendance;
