import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

import StudentLayout from "./pages/student/StudentLayout";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentAssignments from "./pages/student/StudentAssignments";
import StudentAttendance from "./pages/student/StudentAttendance";
import StudentGroups from "./pages/student/StudentGroups";
import StudentLeave from "./pages/student/StudentLeave";
import StudentMarks from "./pages/student/StudentMarks";
import StudentHostel from "./pages/student/StudentHostel";
import StudentComplaints from "./pages/student/StudentComplaints";
import StudentWifi from "./pages/student/StudentWifi";
import StudentEvents from "./pages/student/StudentEvents";
import StudentConnect from "./pages/student/StudentConnect";
import StudentDept from "./pages/student/StudentDept";

import TeacherLayout from "./pages/teacher/TeacherLayout";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";

import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Student Routes */}
            <Route path="/student" element={<StudentLayout />}>
              <Route index element={<StudentDashboard />} />
              <Route path="assignments" element={<StudentAssignments />} />
              <Route path="attendance" element={<StudentAttendance />} />
              <Route path="groups" element={<StudentGroups />} />
              <Route path="leave" element={<StudentLeave />} />
              <Route path="marks" element={<StudentMarks />} />
              <Route path="hostel" element={<StudentHostel />} />
              <Route path="complaints" element={<StudentComplaints />} />
              <Route path="wifi" element={<StudentWifi />} />
              <Route path="events" element={<StudentEvents />} />
              <Route path="connect" element={<StudentConnect />} />
              <Route path="dept" element={<StudentDept />} />
            </Route>

            {/* Teacher Routes */}
            <Route path="/teacher" element={<TeacherLayout />}>
              <Route index element={<TeacherDashboard />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
