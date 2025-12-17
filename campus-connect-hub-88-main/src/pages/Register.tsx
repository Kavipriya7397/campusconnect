import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  GraduationCap, 
  Briefcase, 
  ArrowLeft, 
  ArrowRight, 
  Check,
  Eye,
  EyeOff,
  UserPlus
} from 'lucide-react';
import { useAuth, UserRole } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const departments = [
  'BME',
  'CSE',
  'ECE',
  'EEE',
  'MI',
  'AI&DS',
  'AIML',
  'CSBS',
  'Cyber Security',
  'ME',
];

const years = ['1st Year', '2nd Year', '3rd Year', '4th Year'];
const sections = ['A', 'B', 'C', 'D'];
const designations = ['Assistant Professor', 'Associate Professor', 'Professor', 'HOD', 'Dean'];

const Register: React.FC = () => {
  const [step, setStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState<'student' | 'teacher' | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    // Student
    registerNumber: '',
    branch: '',
    department: '',
    year: '',
    section: '',
    // Teacher
    employeeId: '',
    designation: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { register } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const updateFormData = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors: Record<string, string> = {};
    
    if (selectedRole === 'student') {
      if (!formData.registerNumber.trim()) {
        newErrors.registerNumber = 'Register number is required';
      }
      if (!formData.branch) {
        newErrors.branch = 'Branch is required';
      }
      if (!formData.department) {
        newErrors.department = 'Department is required';
      }
      if (!formData.year) {
        newErrors.year = 'Year is required';
      }
      if (!formData.section) {
        newErrors.section = 'Section is required';
      }
    } else {
      if (!formData.employeeId.trim()) {
        newErrors.employeeId = 'Employee ID is required';
      }
      if (!formData.department) {
        newErrors.department = 'Department is required';
      }
      if (!formData.designation) {
        newErrors.designation = 'Designation is required';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const role = params.get('role');
    const branch = params.get('branch');
    if (role === 'student' || role === 'teacher') {
      setSelectedRole(role);
    }
    if (branch) {
      setFormData((prev) => ({ ...prev, branch }));
    }
  }, [location.search]);

  const handleNext = () => {
    if (step === 1 && !selectedRole) {
      toast({
        title: 'Please select a role',
        description: 'Choose whether you are a student or teacher.',
        variant: 'destructive',
      });
      return;
    }
    if (step === 2 && !validateStep2()) return;
    setStep(step + 1);
  };

  const handleSubmit = async () => {
    if (!validateStep3()) return;
    
    setIsLoading(true);
    
    try {
      await register({
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: selectedRole as UserRole,
        department: formData.department,
        registerNumber: formData.registerNumber,
        branch: formData.branch,
        year: formData.year,
        section: formData.section,
        employeeId: formData.employeeId,
        designation: formData.designation,
      });
      
      toast({
        title: 'Account created!',
        description: 'Welcome to CollegeConnect.',
      });
      
      navigate(selectedRole === 'student' ? '/student' : '/teacher');
    } catch (error) {
      toast({
        title: 'Registration failed',
        description: 'Please try again later.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <div className="mb-8 flex items-center justify-center gap-2">
      {[1, 2, 3].map((s) => (
        <React.Fragment key={s}>
          <div
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-all",
              step >= s
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}
          >
            {step > s ? <Check className="h-5 w-5" /> : s}
          </div>
          {s < 3 && (
            <div
              className={cn(
                "h-1 w-12 rounded-full transition-all",
                step > s ? "bg-primary" : "bg-muted"
              )}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="animate-fade-in">
      <h2 className="text-center text-2xl font-bold">Select Your Role</h2>
      <p className="mt-2 text-center text-muted-foreground">
        Choose the role that best describes you
      </p>
      
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setSelectedRole('student')}
          className={cn(
            "group rounded-xl border-2 p-6 text-center transition-all duration-200",
            selectedRole === 'student'
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/50"
          )}
        >
          <div className={cn(
            "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl transition-colors",
            selectedRole === 'student'
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
          )}>
            <GraduationCap className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-semibold">Student</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Access assignments, attendance, and connect with peers
          </p>
        </button>

        <button
          type="button"
          onClick={() => setSelectedRole('teacher')}
          className={cn(
            "group rounded-xl border-2 p-6 text-center transition-all duration-200",
            selectedRole === 'teacher'
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/50"
          )}
        >
          <div className={cn(
            "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-xl transition-colors",
            selectedRole === 'teacher'
              ? "bg-primary text-primary-foreground"
              : "bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
          )}>
            <Briefcase className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-semibold">Teacher</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Manage classes, post assignments, and track students
          </p>
        </button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="animate-fade-in space-y-4">
      <h2 className="text-center text-2xl font-bold">Basic Details</h2>
      <p className="mb-6 text-center text-muted-foreground">
        Tell us a bit about yourself
      </p>
      
      <div>
        <Label htmlFor="fullName">Full Name</Label>
        <Input
          id="fullName"
          value={formData.fullName}
          onChange={(e) => updateFormData('fullName', e.target.value)}
          placeholder="Enter your full name"
          className={cn("mt-1.5", errors.fullName && "border-destructive")}
        />
        {errors.fullName && <p className="mt-1 text-sm text-destructive">{errors.fullName}</p>}
      </div>

      <div>
        <Label htmlFor="email">Email Address</Label>
        <Input
          id="email"
          type="email"
          value={formData.email}
          onChange={(e) => updateFormData('email', e.target.value)}
          placeholder="you@college.edu"
          className={cn("mt-1.5", errors.email && "border-destructive")}
        />
        {errors.email && <p className="mt-1 text-sm text-destructive">{errors.email}</p>}
      </div>

      <div>
        <Label htmlFor="password">Password</Label>
        <div className="relative mt-1.5">
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={(e) => updateFormData('password', e.target.value)}
            placeholder="Create a password"
            className={cn(errors.password && "border-destructive")}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        {errors.password && <p className="mt-1 text-sm text-destructive">{errors.password}</p>}
      </div>

      <div>
        <Label htmlFor="confirmPassword">Confirm Password</Label>
        <Input
          id="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={(e) => updateFormData('confirmPassword', e.target.value)}
          placeholder="Confirm your password"
          className={cn("mt-1.5", errors.confirmPassword && "border-destructive")}
        />
        {errors.confirmPassword && <p className="mt-1 text-sm text-destructive">{errors.confirmPassword}</p>}
      </div>

      <div>
        <Label htmlFor="phone">Phone Number</Label>
        <Input
          id="phone"
          value={formData.phone}
          onChange={(e) => updateFormData('phone', e.target.value)}
          placeholder="+91 9876543210"
          className={cn("mt-1.5", errors.phone && "border-destructive")}
        />
        {errors.phone && <p className="mt-1 text-sm text-destructive">{errors.phone}</p>}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="animate-fade-in space-y-4">
      <h2 className="text-center text-2xl font-bold">
        {selectedRole === 'student' ? 'Student Details' : 'Teacher Details'}
      </h2>
      <p className="mb-6 text-center text-muted-foreground">
        Complete your profile information
      </p>
      
      {selectedRole === 'student' ? (
        <>
          <div>
            <Label htmlFor="registerNumber">Register Number</Label>
            <Input
              id="registerNumber"
              value={formData.registerNumber}
              onChange={(e) => updateFormData('registerNumber', e.target.value)}
              placeholder="e.g., CS2021001"
              className={cn("mt-1.5", errors.registerNumber && "border-destructive")}
            />
            {errors.registerNumber && <p className="mt-1 text-sm text-destructive">{errors.registerNumber}</p>}
          </div>

          <div>
            <Label>Branch</Label>
            <select
              value={formData.branch}
              onChange={(e) => updateFormData('branch', e.target.value)}
              className={cn(
                "mt-1.5 flex h-11 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary",
                errors.branch && "border-destructive"
              )}
            >
              <option value="">Select Branch</option>
              <option value="B.Tech">B.Tech</option>
              <option value="B.E">B.E</option>
            </select>
            {errors.branch && <p className="mt-1 text-sm text-destructive">{errors.branch}</p>}
          </div>

          <div>
            <Label>Department</Label>
            <select
              value={formData.department}
              onChange={(e) => updateFormData('department', e.target.value)}
              className={cn(
                "mt-1.5 flex h-11 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary",
                errors.department && "border-destructive"
              )}
            >
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            {errors.department && <p className="mt-1 text-sm text-destructive">{errors.department}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Year</Label>
              <select
                value={formData.year}
                onChange={(e) => updateFormData('year', e.target.value)}
                className={cn(
                  "mt-1.5 flex h-11 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary",
                  errors.year && "border-destructive"
                )}
              >
                <option value="">Select Year</option>
                {years.map((year) => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
              {errors.year && <p className="mt-1 text-sm text-destructive">{errors.year}</p>}
            </div>
            <div>
              <Label>Section</Label>
              <select
                value={formData.section}
                onChange={(e) => updateFormData('section', e.target.value)}
                className={cn(
                  "mt-1.5 flex h-11 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary",
                  errors.section && "border-destructive"
                )}
              >
                <option value="">Section</option>
                {sections.map((section) => (
                  <option key={section} value={section}>{section}</option>
                ))}
              </select>
              {errors.section && <p className="mt-1 text-sm text-destructive">{errors.section}</p>}
            </div>
          </div>
        </>
      ) : (
        <>
          <div>
            <Label htmlFor="employeeId">Employee ID</Label>
            <Input
              id="employeeId"
              value={formData.employeeId}
              onChange={(e) => updateFormData('employeeId', e.target.value)}
              placeholder="e.g., EMP001"
              className={cn("mt-1.5", errors.employeeId && "border-destructive")}
            />
            {errors.employeeId && <p className="mt-1 text-sm text-destructive">{errors.employeeId}</p>}
          </div>

          <div>
            <Label>Department</Label>
            <select
              value={formData.department}
              onChange={(e) => updateFormData('department', e.target.value)}
              className={cn(
                "mt-1.5 flex h-11 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary",
                errors.department && "border-destructive"
              )}
            >
              <option value="">Select Department</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            {errors.department && <p className="mt-1 text-sm text-destructive">{errors.department}</p>}
          </div>

          <div>
            <Label>Designation</Label>
            <select
              value={formData.designation}
              onChange={(e) => updateFormData('designation', e.target.value)}
              className={cn(
                "mt-1.5 flex h-11 w-full rounded-lg border border-input bg-background px-4 py-2.5 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary",
                errors.designation && "border-destructive"
              )}
            >
              <option value="">Select Designation</option>
              {designations.map((des) => (
                <option key={des} value={des}>{des}</option>
              ))}
            </select>
            {errors.designation && <p className="mt-1 text-sm text-destructive">{errors.designation}</p>}
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="flex min-h-screen">
      {/* Left side - Decorative */}
      <div className="relative hidden lg:block lg:flex-1">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-primary/10 to-background" />
        <div className="absolute inset-0 flex flex-col items-center justify-center p-12">
          <div className="max-w-md text-center">
            <div className="mb-8 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
              <UserPlus className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-bold">Join CollegeConnect</h3>
            <p className="mt-4 text-muted-foreground">
              Create your account and start managing your academic life with ease. 
              Connect with students, teachers, and stay updated with campus activities.
            </p>
          </div>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
        <div className="mx-auto w-full max-w-md">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <span className="text-xl font-bold text-primary-foreground">C</span>
            </div>
            <span className="text-2xl font-bold">
              College<span className="text-primary">Connect</span>
            </span>
          </Link>

          <div className="mt-8">
            {renderStepIndicator()}
            
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}

            {/* Navigation Buttons */}
            <div className="mt-8 flex gap-3">
              {step > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setStep(step - 1)}
                  className="flex-1"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back
                </Button>
              )}
              {step < 3 ? (
                <Button
                  type="button"
                  onClick={handleNext}
                  className="flex-1"
                >
                  Continue
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleSubmit}
                  className="flex-1"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                  ) : (
                    <>
                      Create Account
                      <Check className="ml-2 h-4 w-4" />
                    </>
                  )}
                </Button>
              )}
            </div>

            {/* Login Link */}
            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-primary hover:text-primary/80">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
