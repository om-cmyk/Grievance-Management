import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Mail, Lock, ArrowRight, Phone, Loader2, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function LoginPage() {
  const navigate = useNavigate();
  const [loginMethod, setLoginMethod] = useState<"email" | "otp">("email");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // Login Form State
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register Form State
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");

  // Handle Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    if (!loginEmail || !loginPassword) {
      setError("Email and password are required");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: loginEmail,
          password: loginPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed");
        setIsLoading(false);
        return;
      }

      // Save session
      localStorage.setItem("session_id", data.session_id);
      localStorage.setItem("user", JSON.stringify(data.user));

      // Redirect to dashboard
      navigate("/dashboard");
    } catch (err) {
      setError("Network error. Make sure backend is running on port 5000");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Register
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!regName || !regEmail || !regPassword || !regPhone) {
      setError("All fields are required");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: regName,
          email: regEmail,
          phone: regPhone,
          password: regPassword,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Registration failed");
        setIsLoading(false);
        return;
      }

      setError("");
      alert("Registration successful! Please login.");
      setRegName("");
      setRegEmail("");
      setRegPhone("");
      setRegPassword("");
    } catch (err) {
      setError("Network error. Make sure backend is running on port 5000");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-white">
      {/* Left Side - Illustration */}
      <div className="hidden md:flex bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 relative overflow-hidden items-center justify-center p-12">
        {/* Subtle background elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="text-center text-white relative z-10">
          <div className="mb-8">
            <div className="w-24 h-24 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-lg">
              <span className="text-5xl font-bold text-white">SG</span>
            </div>
            <h1 className="text-5xl font-bold mb-6">Grievance Made Simple</h1>
            <p className="text-xl text-blue-100 max-w-md mx-auto leading-relaxed">
              Access your grievance dashboard and track complaints with transparency and ease
            </p>
          </div>
          <div className="mt-16">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1762330471287-be883db470c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsb2dpbiUyMHNjcmVlbiUyMGlsbHVzdHJhdGlvbnxlbnwxfHx8fDE3NzQ5Nzg2NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Login illustration"
              className="w-full max-w-sm mx-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center p-6 md:p-8 bg-white">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl">
            {/* Mobile Logo */}
            <div className="md:hidden flex items-center justify-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-md">
                <span className="text-white text-xl font-bold">SG</span>
              </div>
              <span className="text-lg font-bold text-gray-900">loksamadhan</span>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Welcome Back</h2>
              <p className="text-gray-600">Connect with us to track and manage your concerns</p>
            </div>

            <Tabs defaultValue="login" className="mb-6">
              <TabsList className="grid w-full grid-cols-2 mb-8 bg-gray-50">
                <TabsTrigger value="login" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Login</TabsTrigger>
                <TabsTrigger value="register" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Register</TabsTrigger>
              </TabsList>

              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-6">
                  {error && (
                    <div className="p-4 bg-red-50 text-red-700 rounded-lg flex gap-3 border border-red-200">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <p className="text-sm">{error}</p>
                    </div>
                  )}

                  {/* Login Method Toggle */}
                  <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setLoginMethod("email")}
                      className={`flex-1 py-2 px-4 rounded-md transition-all font-medium $\{
                        loginMethod === "email"
                          ? "bg-white shadow-sm text-gray-900"
                          : "text-gray-600"
                      }`}
                    >
                      Email
                    </button>
                    <button
                      type="button"
                      onClick={() => setLoginMethod("otp")}
                      className={`flex-1 py-2 px-4 rounded-md transition-all font-medium $\{
                        loginMethod === "otp"
                          ? "bg-white shadow-sm text-gray-900"
                          : "text-gray-600"
                      }`}
                    >
                      OTP
                    </button>
                  </div>

                  {loginMethod === "email" ? (
                    <>
                      <div>
                        <Label className="text-sm font-semibold text-gray-900 mb-2 block">Email Address</Label>
                        <div className="relative">
                          <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            className="pl-12 h-11 border-gray-300 focus:border-blue-400 focus:ring-blue-100"
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-semibold text-gray-900 mb-2 block">Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            className="pl-12 h-11 border-gray-300 focus:border-blue-400 focus:ring-blue-100"
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" className="rounded border-gray-300" />
                          <span className="text-gray-700">Remember me</span>
                        </label>
                        <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                          Forgot password?
                        </a>
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <Label className="text-sm font-semibold text-gray-900 mb-2 block">Phone Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                          <Input
                            id="phone"
                            type="tel"
                            placeholder="+91 XXXXX XXXXX"
                            className="pl-12 h-11 border-gray-300 focus:border-blue-400 focus:ring-blue-100"
                          />
                        </div>
                      </div>

                      <Button type="button" variant="outline" className="w-full h-11 border-gray-300 hover:bg-gray-50">
                        Send OTP
                      </Button>

                      <div>
                        <Label className="text-sm font-semibold text-gray-900 mb-2 block">Enter OTP</Label>
                        <Input
                          id="otp"
                          type="text"
                          placeholder="Enter 6-digit OTP"
                          className="h-11 border-gray-300 focus:border-blue-400 focus:ring-blue-100"
                          maxLength={6}
                        />
                      </div>
                    </>
                  )}

                  <Button type="submit" disabled={isLoading} className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-md hover:shadow-lg transition-all">
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                        Signing In...
                      </>
                    ) : (
                      <>
                        Sign In
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="register">
                <form onSubmit={handleRegister} className="space-y-6">
                  {error && (
                    <div className="p-4 bg-red-50 text-red-700 rounded-lg flex gap-3 border border-red-200">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <p className="text-sm">{error}</p>
                    </div>
                  )}

                  <div>
                    <Label className="text-sm font-semibold text-gray-900 mb-2 block">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="John Doe"
                      className="h-11 border-gray-300 focus:border-blue-400 focus:ring-blue-100"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-semibold text-gray-900 mb-2 block">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="reg-email"
                        type="email"
                        placeholder="you@example.com"
                        className="pl-12 h-11 border-gray-300 focus:border-blue-400 focus:ring-blue-100"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-semibold text-gray-900 mb-2 block">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="reg-phone"
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        className="pl-12 h-11 border-gray-300 focus:border-blue-400 focus:ring-blue-100"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-sm font-semibold text-gray-900 mb-2 block">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="reg-password"
                        type="password"
                        placeholder="••••••••"
                        className="pl-12 h-11 border-gray-300 focus:border-blue-400 focus:ring-blue-100"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="text-sm text-gray-600">
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input type="checkbox" className="mt-1 rounded border-gray-300" />
                      <span>
                        I agree to the{" "}
                        <a href="#" className="text-blue-600 hover:underline">
                          Terms of Service
                        </a>{" "}
                        and{" "}
                        <a href="#" className="text-blue-600 hover:underline">
                          Privacy Policy
                        </a>
                      </span>
                    </label>
                  </div>

                  <Button type="submit" disabled={isLoading} className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-md hover:shadow-lg transition-all">
                    {isLoading ? (
                      <>
                        <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                        Creating Account...
                      </>
                    ) : (
                      <>
                        Create Account
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="text-center py-6 border-t border-gray-200">
              <Link to="/" className="text-sm text-gray-600 hover:text-blue-600 font-medium">
                ← Back to Home
              </Link>
            </div>

            {/* Admin Access Section */}
            <div className="pt-6 border-t border-gray-200">
              <p className="text-center text-xs text-gray-600 font-medium mb-4 uppercase tracking-wider">Admin Access</p>
              <Link to="/admin-login">
                <Button className="w-full h-12 bg-gradient-to-r from-slate-900 to-slate-800 hover:from-slate-800 hover:to-slate-700 text-white font-semibold rounded-lg transition-all shadow-md hover:shadow-lg">
                  Admin Portal
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
