import React, { useState, useEffect } from 'react';
import { Calendar, Clock, FileText, Plus, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

interface LeaveRequest {
  id: string;
  type: 'leave' | 'onduty';
  reason: string;
  fromDate: string;
  toDate: string;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  approvedBy?: string;
}

const dummyRequests: LeaveRequest[] = [
  {
    id: '1',
    type: 'leave',
    reason: 'Family function',
    fromDate: 'Dec 20, 2024',
    toDate: 'Dec 22, 2024',
    status: 'pending',
    submittedAt: 'Dec 10, 2024',
  },
  {
    id: '2',
    type: 'onduty',
    reason: 'Hackathon participation at IIT Delhi',
    fromDate: 'Dec 15, 2024',
    toDate: 'Dec 16, 2024',
    status: 'approved',
    submittedAt: 'Dec 5, 2024',
    approvedBy: 'Dr. Priya Menon',
  },
  {
    id: '3',
    type: 'leave',
    reason: 'Medical appointment',
    fromDate: 'Nov 28, 2024',
    toDate: 'Nov 28, 2024',
    status: 'approved',
    submittedAt: 'Nov 25, 2024',
    approvedBy: 'Prof. Amit Kumar',
  },
  {
    id: '4',
    type: 'onduty',
    reason: 'Sports competition',
    fromDate: 'Nov 15, 2024',
    toDate: 'Nov 16, 2024',
    status: 'rejected',
    submittedAt: 'Nov 10, 2024',
  },
];

const statusConfig = {
  pending: { icon: AlertCircle, label: 'Pending', color: 'text-warning bg-warning/10' },
  approved: { icon: CheckCircle, label: 'Approved', color: 'text-success bg-success/10' },
  rejected: { icon: XCircle, label: 'Rejected', color: 'text-destructive bg-destructive/10' },
};

const StudentLeave: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const role = user?.role || localStorage.getItem('userRole');
    if (role !== 'student') {
      sessionStorage.setItem('unauthorizedMessage', 'Only student accounts can access this feature.');
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const [showForm, setShowForm] = useState(false);
  const [requestType, setRequestType] = useState<'leave' | 'onduty'>('leave');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [reason, setReason] = useState('');
  const [studentType, setStudentType] = useState<'dayscholar' | 'hosteller'>('dayscholar');
  const [periods, setPeriods] = useState<number[]>([]);
  const [requests, setRequests] = useState<LeaveRequest[]>(dummyRequests);

  const handleTogglePeriod = (p: number) => {
    setPeriods((prev) => (prev.includes(p) ? prev.filter(x => x !== p) : [...prev, p].sort((a,b)=>a-b)));
  };

  const handleSubmitRequest = async () => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Not authenticated. Please login.');
    if (requestType === 'onduty' && periods.length === 0) return alert('Select at least one period for on-duty');
    try {
      const res = await fetch('http://localhost:5000/api/student/request-leave', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          requestType,
          reason,
          details: '',
          departureDate: fromDate,
          returnDate: toDate || null,
          studentType,
          periods: requestType === 'onduty' ? periods : [],
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        alert('Request failed: ' + (err.error || res.statusText));
        return;
      }
      const data = await res.json();
      alert('Leave request submitted');
      // optimistic update
      const newRequest: LeaveRequest = {
        id: String(data.id),
        type: requestType,
        reason,
        fromDate,
        toDate,
        status: 'pending',
        submittedAt: new Date().toLocaleDateString(),
        approvedBy: undefined,
      };
      setRequests((prev) => [newRequest, ...prev]);
      setShowForm(false);
      setFromDate('');
      setToDate('');
      setReason('');
      setPeriods([]);
    } catch (err) {
      alert('Error: ' + String(err));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Leave / On-Duty</h1>
          <p className="text-muted-foreground">Apply for leave or on-duty requests</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="mr-1.5 h-4 w-4" />
          New Request
        </Button>
      </div>

      {/* Application Form */}
      {showForm && (
        <div className="dashboard-card animate-scale-in">
          <h3 className="mb-4 text-lg font-semibold">New Request</h3>
          
          {/* Type Selection */}
          <div className="mb-4 flex gap-2">
            {(['leave', 'onduty'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setRequestType(type)}
                className={cn(
                  "rounded-lg px-4 py-2 text-sm font-medium transition-all",
                  requestType === type
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {type === 'leave' ? 'Leave' : 'On-Duty'}
              </button>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label>From Date</Label>
              <Input value={fromDate} onChange={(e) => setFromDate((e.target as HTMLInputElement).value)} type="date" className="mt-1.5" />
            </div>
            <div>
              <Label>To Date</Label>
              <Input value={toDate} onChange={(e) => setToDate((e.target as HTMLInputElement).value)} type="date" className="mt-1.5" />
            </div>
          </div>
          <div className="mt-4">
            <Label>Student Type</Label>
            <div className="mt-1.5 flex gap-2">
              <button
                onClick={() => setStudentType('dayscholar')}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-all",
                  studentType === 'dayscholar' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                Dayscholar
              </button>
              <button
                onClick={() => setStudentType('hosteller')}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition-all",
                  studentType === 'hosteller' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                Hosteller
              </button>
            </div>
          </div>

          {requestType === 'onduty' && (
            <div className="mt-4">
              <Label>Periods (select one or more)</Label>
              <div className="mt-2 flex flex-wrap gap-2">
                {Array.from({ length: 7 }).map((_, i) => {
                  const p = i + 1;
                  const checked = periods.includes(p);
                  return (
                    <button
                      key={p}
                      onClick={() => handleTogglePeriod(p)}
                      className={cn(
                        "rounded-md px-3 py-1 text-sm font-medium",
                        checked ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      )}
                    >
                      P{p}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
          <div className="mt-4">
            <Label>Reason</Label>
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-input bg-background p-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary"
              rows={3}
              placeholder="Enter your reason..."
            />
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
            <Button onClick={handleSubmitRequest}>Submit Request</Button>
          </div>
        </div>
      )}

      {/* Request History */}
      <div className="dashboard-card">
        <h3 className="mb-4 text-lg font-semibold">Request History</h3>
        <div className="space-y-4">
          {requests.map((request) => {
            const StatusIcon = statusConfig[request.status].icon;
            return (
              <div
                key={request.id}
                className="flex flex-col gap-4 rounded-lg bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className={cn(
                    "rounded-lg p-2",
                    request.type === 'leave' ? 'bg-primary/10 text-primary' : 'bg-success/10 text-success'
                  )}>
                    {request.type === 'leave' ? (
                      <Calendar className="h-5 w-5" />
                    ) : (
                      <FileText className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium capitalize">{request.type}</h4>
                      <span className={cn(
                        "flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                        statusConfig[request.status].color
                      )}>
                        <StatusIcon className="h-3 w-3" />
                        {statusConfig[request.status].label}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{request.reason}</p>
                    <div className="mt-2 flex flex-wrap gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {request.fromDate} - {request.toDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        Applied: {request.submittedAt}
                      </span>
                    </div>
                    {request.approvedBy && (
                      <p className="mt-1 text-sm text-success">
                        Approved by: {request.approvedBy}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default StudentLeave;
