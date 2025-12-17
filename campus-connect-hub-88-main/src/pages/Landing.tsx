import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, 
  Users, 
  Calendar, 
  FileText, 
  Bell, 
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: FileText,
    title: 'Assignment Management',
    description: 'Submit and track assignments with ease. Never miss a deadline again.',
  },
  {
    icon: Calendar,
    title: 'Attendance Tracking',
    description: 'Monitor your attendance in real-time with detailed analytics.',
  },
  {
    icon: Users,
    title: 'Group Collaboration',
    description: 'Create study groups and collaborate with classmates seamlessly.',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Stay updated with personalized alerts and announcements.',
  },
  {
    icon: MessageCircle,
    title: 'Alumni Network',
    description: 'Connect with alumni and mentors for career guidance.',
  },
  {
    icon: GraduationCap,
    title: 'Academic Records',
    description: 'Access your marks, grades, and academic history anytime.',
  },
];

const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 z-50 w-full border-b border-border/50 bg-card/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <span className="text-lg font-bold text-primary-foreground">C</span>
            </div>
            <span className="text-xl font-bold">
              College<span className="text-primary">Connect</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" asChild>
              <Link to="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link to="/register">Create Account</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
        <div className="absolute top-20 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-20 right-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
        
        <div className="container mx-auto px-4 text-center">
          <div className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm">
            <Sparkles className="h-4 w-4 text-primary" />
            <span>Simplifying campus life for everyone</span>
          </div>
          
          <h1 className="animate-slide-up mt-8 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            One app for{' '}
            <span className="text-gradient">students, teachers,</span>
            <br />
            and campus life
          </h1>
          
          <p className="animate-slide-up mx-auto mt-6 max-w-2xl text-lg text-muted-foreground" style={{ animationDelay: '0.1s' }}>
            CollegeConnect brings together everything you need for a seamless academic experience. 
            Manage assignments, track attendance, connect with peers, and more.
          </p>
          
          <div className="animate-slide-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" style={{ animationDelay: '0.2s' }}>
            <Button size="xl" asChild className="group">
              <Link to="/register">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" asChild>
              <Link to="/login">Sign in to your account</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="animate-slide-up mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4" style={{ animationDelay: '0.3s' }}>
            {[
              { value: '10K+', label: 'Students' },
              { value: '500+', label: 'Teachers' },
              { value: '50+', label: 'Departments' },
              { value: '99%', label: 'Uptime' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl font-bold text-primary sm:text-4xl">{stat.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl font-bold sm:text-4xl">
              Everything you need in one place
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              From assignments to alumni connections, CollegeConnect provides all the tools 
              for a successful academic journey.
            </p>
          </div>

          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group rounded-xl border border-border/50 bg-card p-6 transition-all duration-300 hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5"
                >
                  <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground sm:px-16">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-foreground/10 via-transparent to-transparent" />
            <div className="relative">
              <h2 className="text-3xl font-bold sm:text-4xl">
                Ready to transform your campus experience?
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-primary-foreground/80">
                Join thousands of students and teachers who are already using CollegeConnect 
                to make their academic life easier.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="lg" variant="secondary" asChild className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                  <Link to="/register">
                    Start for Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-sm text-primary-foreground/80">
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Free to use</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Instant access</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-bold text-primary-foreground">C</span>
              </div>
              <span className="font-semibold">CollegeConnect</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 CollegeConnect. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
