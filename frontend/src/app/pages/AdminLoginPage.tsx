import { useState } from "react";
import { useNavigate } from "react-router";
import { Mail, Lock, ArrowRight, Loader2, Shield } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Email and password are required");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Admin login failed");
        setIsLoading(false);
        return;
      }

      // Save admin session
      localStorage.setItem("admin_session_id", data.session_id);
      localStorage.setItem("admin", JSON.stringify(data.admin));

      // Redirect to admin dashboard
      navigate("/admin-dashboard");
    } catch (err) {
      setError("Network error. Make sure backend is running on port 5000");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoBack = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative w-full max-w-4xl">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Section - Illustration */}
          <div className="hidden md:flex flex-col items-center justify-center">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center shadow-2xl">
                <Shield className="w-16 h-16 text-white" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-indigo-600/20 rounded-full blur-2xl"></div>
            </div>
            <h2 className="text-white text-3xl font-bold mt-8 text-center">Admin Portal</h2>
            <p className="text-gray-400 text-center mt-4 max-w-xs">
              Manage complaints, track user issues, and maintain the grievance system
            </p>
          </div>

          {/* Right Section - Login Form */}
          <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl">
            <div className="flex items-center justify-center mb-8 md:hidden">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>

            <h1 className="text-3xl font-bold text-white mb-2">Admin Login</h1>
            <p className="text-gray-400 mb-8">Access the grievance management dashboard</p>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm font-medium">{error}</p>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email Field */}
              <div className="space-y-2">
                <Label htmlFor="admin-email" className="text-gray-300 font-medium">
                  Admin Email
                </Label>
                <div className="relative">
                  <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                  <Input
                    id="admin-email"
                    type="email"
                    placeholder="admin@grievance.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-12 h-11 bg-slate-700/60 border-2 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 focus:bg-slate-700/80 transition-all"
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <Label htmlFor="admin-password" className="text-gray-300 font-medium">
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                  <Input
                    id="admin-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-12 h-11 bg-slate-700/60 border-2 border-slate-600 text-white placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 focus:bg-slate-700/80 transition-all"
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-lg rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    Login as Admin
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </Button>

              {/* Back Button */}
              <Button
                type="button"
                onClick={handleGoBack}
                variant="outline"
                className="w-full h-11 border-2 border-slate-600 text-gray-300 hover:bg-slate-700/50 hover:border-slate-500 hover:text-white rounded-lg font-semibold transition-all"
              >
                Back to Home
              </Button>
            </form>

            {/* Security Notice */}
            <div className="mt-6 p-4 bg-blue-600/20 border-2 border-blue-500/40 rounded-lg backdrop-blur">
              <p className="text-blue-300 text-xs font-semibold flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Admin access is restricted to authorized personnel only
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
