import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { CheckCircle2, BarChart3, Lock, Zap } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-3xl space-y-8">
          <h1 className="text-5xl md:text-6xl font-bold bg-[var(--gradient-primary)] bg-clip-text text-transparent animate-in fade-in slide-in-from-bottom-4 duration-1000">
            Manage Your Tasks Efficiently
          </h1>
          <p className="text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-5 duration-1000 delay-150">
            A modern, secure task management application built with React and powered by advanced backend technology
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
            <Button 
              size="lg" 
              onClick={() => navigate(user ? "/dashboard" : "/auth")}
              className="text-lg px-8"
            >
              {user ? "Go to Dashboard" : "Get Started"}
            </Button>
            {!user && (
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => navigate("/auth")}
                className="text-lg px-8"
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center space-y-4 p-6 rounded-lg bg-card shadow-[var(--shadow-elegant)] hover:scale-105 transition-transform">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">CRUD Operations</h3>
            <p className="text-muted-foreground">Create, read, update, and delete tasks with ease</p>
          </div>

          <div className="text-center space-y-4 p-6 rounded-lg bg-card shadow-[var(--shadow-elegant)] hover:scale-105 transition-transform">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Lock className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Secure Authentication</h3>
            <p className="text-muted-foreground">JWT-based authentication for maximum security</p>
          </div>

          <div className="text-center space-y-4 p-6 rounded-lg bg-card shadow-[var(--shadow-elegant)] hover:scale-105 transition-transform">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <BarChart3 className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Advanced Filtering</h3>
            <p className="text-muted-foreground">Search and filter tasks by status and priority</p>
          </div>

          <div className="text-center space-y-4 p-6 rounded-lg bg-card shadow-[var(--shadow-elegant)] hover:scale-105 transition-transform">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Zap className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold">Responsive Design</h3>
            <p className="text-muted-foreground">Works seamlessly on desktop and mobile</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="mx-auto max-w-2xl space-y-6 p-12 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 shadow-[var(--shadow-elegant)]">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to boost your productivity?
          </h2>
          <p className="text-lg text-muted-foreground">
            Join now and start organizing your tasks efficiently
          </p>
          <Button 
            size="lg" 
            onClick={() => navigate("/auth")}
            className="text-lg px-8"
          >
            Start Free Today
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Index;
