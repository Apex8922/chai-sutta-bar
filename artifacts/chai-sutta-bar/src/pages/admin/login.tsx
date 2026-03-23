import { useState } from "react";
import { useLocation } from "wouter";
import { useAdminLogin } from "@workspace/api-client-react";
import { useAppStore } from "@/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Coffee, Lock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const setAdminToken = useAppStore(state => state.setAdminToken);
  const { toast } = useToast();
  const [password, setPassword] = useState("");

  const { mutate, isPending } = useAdminLogin({
    mutation: {
      onSuccess: (data) => {
        setAdminToken(data.token);
        toast({ title: "Login Successful", description: "Welcome back, Admin." });
        setLocation("/admin/dashboard");
      },
      onError: () => {
        toast({ 
          title: "Access Denied", 
          description: "Incorrect password. Please try again.", 
          variant: "destructive" 
        });
        setPassword("");
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return;
    mutate({ data: { password } });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
      <div className="max-w-md w-full bg-card p-8 rounded-3xl shadow-2xl shadow-primary/5 border border-border">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
            <Coffee className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-display font-bold text-foreground">Admin Portal</h1>
          <p className="text-muted-foreground mt-2">Chai Sutta Bar Araria</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Lock className="w-4 h-4 text-muted-foreground" /> Master Password
            </label>
            <Input 
              type="password"
              placeholder="Enter password (20108922)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-12 bg-secondary/30 rounded-xl focus:ring-primary/20 border-border"
              required
            />
          </div>

          <Button 
            type="submit" 
            disabled={isPending}
            className="w-full h-12 text-lg rounded-xl bg-primary hover:bg-primary/90 transition-all hover:-translate-y-0.5 shadow-md shadow-primary/20"
          >
            {isPending ? "Authenticating..." : "Login to Dashboard"}
          </Button>
        </form>
        
        <div className="mt-8 text-center text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors underline underline-offset-4">
            Return to public website
          </a>
        </div>
      </div>
    </div>
  );
}
