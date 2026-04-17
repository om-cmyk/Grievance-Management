import { useState, useEffect } from "react";
import { FileText, Clock, CheckCircle, Filter, Download, Eye, Loader2, RefreshCw } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";

export default function UserDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [complaints, setComplaints] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved":
        return "bg-green-100 text-green-700 border-green-200";
      case "Pending":
        return "bg-gray-100 text-gray-700 border-gray-200";
      case "In Progress":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      default:
        return "bg-blue-100 text-blue-700 border-blue-200";
    }
  };

  // Fetch complaints from backend
  const fetchComplaints = async (isBackground = false) => {
    try {
      if (!isBackground) setLoading(true);
      else setRefreshing(true);

      // Get user email from localStorage
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      const userEmail = user.email || "";

      if (!userEmail) {
        setError("User not authenticated. Please login first.");
        setLoading(false);
        return;
      }

      // Fetch user-specific complaints
      const response = await fetch(`http://localhost:5000/complaints/user/${userEmail}`);
      if (!response.ok) throw new Error("Failed to fetch complaints");
      
      const data = await response.json();
      const formattedComplaints = (data || []).map((complaint: any) => ({
        id: complaint.id || "N/A",
        title: complaint.text ? complaint.text.substring(0, 50) : "No title",
        category: complaint.department || complaint.category || "Unknown",
        status: complaint.status || "Pending",
        priority: complaint.priority || "Medium",
        date: new Date(complaint.created_at || Date.now()).toLocaleDateString(),
        sentiment: complaint.sentiment || "Neutral",
        statusColor: getStatusColor(complaint.status || "Pending"),
      }));
      setComplaints(formattedComplaints);
      setLastUpdated(new Date());
      setError("");
    } catch (err) {
      if (!isBackground) {
        setError("Failed to load complaints. Make sure backend is running.");
      }
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Fetch on component mount and set up auto-refresh interval
  useEffect(() => {
    // Initial fetch
    fetchComplaints(false);

    // Set up auto-refresh every 10 seconds
    const interval = setInterval(() => {
      fetchComplaints(true);
    }, 10000); // 10 seconds

    // Cleanup interval on unmount
    return () => clearInterval(interval);
  }, []);

  const stats = [
    {
      title: "Total Complaints",
      value: complaints.length,
      icon: FileText,
      color: "bg-blue-50 text-blue-600",
      bgColor: "bg-blue-500",
    },
    {
      title: "Pending",
      value: complaints.filter((c) => c.status === "Pending" || c.status === "In Progress").length,
      icon: Clock,
      color: "bg-yellow-50 text-yellow-600",
      bgColor: "bg-yellow-500",
    },
    {
      title: "Resolved",
      value: complaints.filter((c) => c.status === "Resolved").length,
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
      bgColor: "bg-green-500",
    },
  ];

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesSearch =
      complaint.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      complaint.id.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || complaint.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <div className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Page Header */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">My Complaints Dashboard</h1>
            <p className="text-lg text-gray-600 max-w-2xl">
              Track, manage, and monitor all your grievances in one centralized dashboard
            </p>
          </div>

          {error && (
            <div className="mb-8 p-4 bg-red-50 text-red-700 rounded-lg border border-red-200">
              {error}
            </div>
          )}

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="text-center">
                <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
                <p className="text-gray-600 font-medium">Loading your complaints...</p>
              </div>
            </div>
          ) : (
            <>
              {/* Stats Cards */}
              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {stats.map((stat, index) => {
                  const Icon = stat.icon;
                  return (
                    <div key={index} className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <p className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-2">{stat.title}</p>
                            <p className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">{stat.value}</p>
                          </div>
                          <div className={`w-16 h-16 rounded-xl ${stat.color} flex items-center justify-center`}>
                            <Icon className="w-8 h-8" />
                          </div>
                        </div>
                        <div className={`h-1.5 w-full ${stat.bgColor} rounded-full`}></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Complaints Section */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
                {/* Header */}
                <div className="border-b border-gray-200 bg-gradient-to-r from-gray-50 to-blue-50 px-8 py-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">My Complaints</h2>
                      {lastUpdated && (
                        <p className="text-xs text-gray-500 mt-1">
                          Last updated: {lastUpdated.toLocaleTimeString()} 
                          {refreshing && " (refreshing...)"}
                        </p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        onClick={() => fetchComplaints(false)}
                        disabled={refreshing}
                        variant="outline"
                        className="border-gray-300 text-gray-700 hover:bg-gray-50"
                      >
                        <RefreshCw className={`w-5 h-5 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
                        Refresh
                      </Button>
                      <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md hover:shadow-lg transition-all">
                        <Download className="w-5 h-5 mr-2" />
                        Export
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Filters and Search */}
                <div className="border-b border-gray-200 p-6">
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="flex-1 relative">
                      <FileText className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <Input
                        placeholder="Search by ID or title..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-12 h-11 border-gray-300 focus:border-blue-400 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  {/* Status Filters */}
                  <div className="flex flex-wrap gap-3">
                    {["all", "Pending", "In Progress", "Resolved"].map((status) => (
                      <button
                        key={status}
                        onClick={() => setStatusFilter(status)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                          statusFilter === status
                            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        }`}
                      >
                        {status === "all" ? "All Complaints" : status}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Complaints List */}
                <div className="divide-y divide-gray-200">
                  {filteredComplaints.length === 0 ? (
                    <div className="p-12 text-center">
                      <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-600 font-medium">No complaints found</p>
                    </div>
                  ) : (
                    filteredComplaints.map((complaint, index) => (
                      <div key={index} className="p-6 hover:bg-blue-50 transition-colors">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <p className="text-sm text-gray-600 font-semibold uppercase tracking-wider mb-2">ID: {complaint.id}</p>
                            <p className="font-semibold text-gray-900 text-lg mb-2">{complaint.title}</p>
                            <div className="flex flex-wrap gap-2">
                              <Badge className="bg-blue-100 text-blue-700 border-blue-200">{complaint.category}</Badge>
                              <Badge className={complaint.statusColor}>{complaint.status}</Badge>
                              <Badge className="bg-purple-100 text-purple-700 border-purple-200">{complaint.priority}</Badge>
                            </div>
                          </div>
                          <Button variant="ghost" size="sm" className="text-blue-600 hover:bg-blue-50">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                        <p className="text-xs text-gray-600 mt-3">Submitted on {complaint.date}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
