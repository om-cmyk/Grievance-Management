import { ArrowRight, Brain, Globe, Search, Clock } from "lucide-react";
import { Link } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import complaintImage from "../../assets/complaint.png";

export default function LandingPage() {
  const features = [
    {
      icon: Brain,
      title: "AI Complaint Classification",
      description: "Automatically categorize and route complaints to the right department using AI.",
      color: "bg-blue-50 text-blue-600",
    },
    {
      icon: Clock,
      title: "Real-Time Tracking",
      description: "Track your complaint status in real-time with transparent updates.",
      color: "bg-green-50 text-green-600",
    },
    {
      icon: Globe,
      title: "Multi-language Support",
      description: "Lodge complaints in your preferred language with automatic translation.",
      color: "bg-purple-50 text-purple-600",
    },
    {
      icon: Search,
      title: "Duplicate Detection",
      description: "Smart detection of duplicate complaints to avoid redundancy.",
      color: "bg-orange-50 text-orange-600",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 via-blue-50 to-slate-50 text-gray-900 py-24 md:py-32 relative overflow-hidden">
        {/* Subtle background elements */}
        <div className="absolute inset-0 opacity-40">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-100 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-indigo-100 px-4 py-2 rounded-full mb-6 border border-blue-200">
                <span className="text-sm font-semibold text-blue-700">✨ Trusted by Government Agencies</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Modern Grievance Management
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
                Register, track, and resolve citizen complaints efficiently with our AI-powered platform built for transparent governance
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/lodge-complaint" className="flex-1 sm:flex-none">
                  <Button size="lg" className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all">
                    Lodge Complaint
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/track-complaint" className="flex-1 sm:flex-none">
                  <Button size="lg" variant="outline" className="w-full border-2 border-gray-300 text-gray-700 hover:border-blue-400 hover:bg-blue-50 transition-all">
                    Track Status
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 pt-8 border-t border-gray-200">
                <div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">50K+</div>
                  <div className="text-sm text-gray-600 font-medium mt-2">Complaints Resolved</div>
                </div>
                <div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">95%</div>
                  <div className="text-sm text-gray-600 font-medium mt-2">Satisfaction Rate</div>
                </div>
                <div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">24h</div>
                  <div className="text-sm text-gray-600 font-medium mt-2">Avg Response Time</div>
                </div>
              </div>
            </div>

            <div className="relative hidden md:block">
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 hover:shadow-3xl transition-shadow">
                <img
                  src={complaintImage}
                  alt="Complaint Management System"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Powerful Features for Better Governance
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Leverage cutting-edge technology to streamline complaint management
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="group">
                  <Card className="border border-gray-200 shadow-sm hover:shadow-lg hover:border-blue-200 transition-all duration-300 h-full">
                    <CardContent className="p-8">
                      <div className={`w-14 h-14 rounded-xl ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-7 h-7" />
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              How It Works
            </h2>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Simple steps to lodge and track your complaint
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-8 left-1/3 right-1/3 h-1 bg-gradient-to-r from-transparent via-blue-300 to-transparent"></div>
            
            <div className="text-center relative z-10">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">
                1
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-3">Submit Complaint</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Fill out the complaint form with details, photos, and location information.
              </p>
            </div>

            <div className="text-center relative z-10">
              <div className="w-20 h-20 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">
                2
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-3">AI Processing</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Our AI automatically categorizes and assigns your complaint to the relevant department.
              </p>
            </div>

            <div className="text-center relative z-10">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">
                3
              </div>
              <h3 className="font-bold text-xl text-gray-900 mb-3">Track & Resolve</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Monitor progress in real-time and receive updates until resolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join thousands of citizens using our platform to make their voices heard and create positive change
          </p>
          <Link to="/lodge-complaint">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-gray-50 font-semibold shadow-lg hover:shadow-xl transition-all">
              Get Started Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}