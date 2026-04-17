import { useState, useEffect } from "react";
import {
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  LogOut,
  Filter,
  ChevronDown,
  Edit2,
  Loader2,
  BarChart3,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Textarea } from "../components/ui/textarea";

interface Complaint {
  id: string;
  text: string;
  user_name: string;
  user_email: string;
  department: string;
  status: string;
  priority: string;
  sentiment: string;
  created_at: string;
  admin_notes?: string;
  updated_at?: string;
}

interface Stats {
  total_complaints: number;
  pending: number;
  in_progress: number;
  resolved: number;
  rejected: number;
  high_priority: number;
  negative_sentiment: number;
  departments: Record<string, number>;
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState<Record<string, Complaint[]>>({});
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [editingComplaint, setEditingComplaint] = useState<Complaint | null>(null);
  const [newStatus, setNewStatus] = useState("");
  const [adminNotes, setAdminNotes] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const adminSessionId = localStorage.getItem("admin_session_id");

  useEffect(() => {
    // Verify admin is logged in
    if (!adminSessionId) {
      navigate("/admin-login");
      return;
    }

    fetchData();
  }, [adminSessionId, navigate]);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch complaints grouped by department
      const complaintRes = await fetch("http://localhost:5000/admin/complaints", {
        headers: {
          Authorization: `Bearer ${adminSessionId}`,
        },
      });

      // Fetch statistics
      const statsRes = await fetch("http://localhost:5000/admin/stats", {
        headers: {
          Authorization: `Bearer ${adminSessionId}`,
        },
      });

      if (!complaintRes.ok || !statsRes.ok) {
        throw new Error("Failed to fetch data");
      }

      const complaintData = await complaintRes.json();
      const statsData = await statsRes.json();

      setComplaints(complaintData);
      setStats(statsData);
    } catch (err) {
      setError("Failed to load admin data. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_session_id");
    localStorage.removeItem("admin");
    navigate("/");
  };

  const handleEditComplaint = (complaint: Complaint) => {
    setEditingComplaint(complaint);
    setNewStatus(complaint.status);
    setAdminNotes(complaint.admin_notes || "");
  };

  const handleSaveStatus = async () => {
    if (!editingComplaint || !newStatus) return;

    setUpdatingId(editingComplaint.id);

    try {
      const response = await fetch(
        `http://localhost:5000/admin/complaints/${editingComplaint.id}/status`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${adminSessionId}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status: newStatus,
            notes: adminNotes,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update status");
      }

      setEditingComplaint(null);
      setNewStatus("");
      setAdminNotes("");
      fetchData(); // Refresh data
    } catch (err) {
      alert("Failed to update status");
      console.error(err);
    } finally {
      setUpdatingId("");
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Resolved":
        return "bg-green-100 text-green-700 border-green-200";
      case "Pending":
        return "bg-gray-100 text-gray-700 border-gray-200";
      case "In Progress":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Rejected":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-blue-100 text-blue-700 border-blue-200";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700";
      case "Medium":
        return "bg-yellow-100 text-yellow-700";
      case "Low":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "Negative":
        return "bg-red-100 text-red-700";
      case "Positive":
        return "bg-green-100 text-green-700";
      default:
        return "bg-blue-100 text-blue-700";
    }
  };

  // Get departments for filter
  const departments = Object.keys(complaints);
  const displayedComplaints =
    selectedDepartment === "all"
      ? Object.values(complaints).flat()
      : complaints[selectedDepartment] || [];

  const filteredComplaints = displayedComplaints.filter((complaint) => {
    const matchesSearch =
      complaint.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      complaint.user_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      complaint.text.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Admin Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-slate-300 text-sm">Manage all grievances and complaints</p>
          </div>
          <Button
            onClick={handleLogout}
            className="gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold h-10 px-4 rounded-lg transition-all shadow-md hover:shadow-lg"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </div>

      <div className="flex-1 py-8">
        <div className="max-w-7xl mx-auto px-6">
          {error && (
            <Card className="bg-red-50 border-red-200 mb-8">
              <CardContent className="p-4 text-red-700">{error}</CardContent>
            </Card>
          )}

          {/* Stats Grid */}
          {stats && (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Total Complaints</p>
                      <p className="text-3xl font-bold text-gray-900">{stats.total_complaints}</p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                      <FileText className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Pending</p>
                      <p className="text-3xl font-bold text-gray-900">{stats.pending}</p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-yellow-100 text-yellow-600 flex items-center justify-center">
                      <Clock className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Resolved</p>
                      <p className="text-3xl font-bold text-gray-900">{stats.resolved}</p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-green-100 text-green-600 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">High Priority</p>
                      <p className="text-3xl font-bold text-gray-900">{stats.high_priority}</p>
                    </div>
                    <div className="w-12 h-12 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                      <AlertCircle className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Department Stats */}
          {stats && Object.keys(stats.departments).length > 0 && (
            <Card className="mb-8 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Complaints by Department
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Object.entries(stats.departments).map(([dept, count]) => (
                    <div
                      key={dept}
                      className="p-4 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg border border-slate-200 cursor-pointer hover:border-blue-300 hover:shadow-md transition-all"
                      onClick={() => {
                        setSelectedDepartment(dept);
                        window.scrollTo({ top: 500, behavior: "smooth" });
                      }}
                    >
                      <h4 className="font-semibold text-gray-900">{dept}</h4>
                      <p className="text-2xl font-bold text-blue-600 mt-2">{count}</p>
                      <p className="text-xs text-gray-600 mt-1">
                        {stats && stats.total_complaints > 0 ? ((count / stats.total_complaints) * 100).toFixed(1) : 0}% of total
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Filters */}
          <Card className="mb-8 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                <Label className="mb-2 block text-sm font-semibold text-gray-900">Department/Category</Label>
                <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                  <SelectTrigger className="h-11 bg-white border-2 border-gray-300 hover:border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 text-gray-900 font-medium">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border border-gray-300 shadow-lg">
                    <SelectItem value="all" className="text-gray-900 font-medium cursor-pointer hover:bg-blue-50">
                      All Departments
                    </SelectItem>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept} className="text-gray-900 cursor-pointer hover:bg-blue-50">
                        {dept}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
                <div>
                  <Label className="mb-2 block text-sm font-semibold text-gray-900">Search</Label>
                  <Input
                    placeholder="Search by ID, name, or text..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full h-11 bg-white border-2 border-gray-300 hover:border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 text-gray-900 placeholder:text-gray-500 font-medium"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Complaints List */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>
                Complaints {selectedDepartment !== "all" && `- ${selectedDepartment}`}
              </CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                Showing {filteredComplaints.length} complaint(s)
              </p>
            </CardHeader>
            <CardContent className="p-0">
              {filteredComplaints.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500">No complaints found</p>
                </div>
              ) : (
                <div className="space-y-3 p-6">
                  {filteredComplaints.map((complaint) => (
                    <div
                      key={complaint.id}
                      className="p-5 border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-md bg-white transition-all duration-200"
                    >
                      <div className="grid md:grid-cols-4 gap-4 items-start mb-4">
                        {/* Left - Basic Info */}
                        <div className="md:col-span-1">
                          <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Complaint ID</p>
                          <p className="font-mono text-sm text-gray-900 font-bold break-all">
                            {complaint.id.substring(0, 12)}...
                          </p>
                          <p className="text-xs text-gray-600 mt-3 font-medium">From:</p>
                          <p className="text-xs text-gray-800">{complaint.user_name}</p>
                          <p className="text-xs text-gray-500 mt-1">{complaint.user_email}</p>
                        </div>

                        {/* Middle - Text & Stats */}
                        <div className="md:col-span-2">
                          <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Complaint</p>
                          <p className="text-sm text-gray-900 line-clamp-2 mb-3 leading-relaxed">
                            {complaint.text}
                          </p>
                          <div className="flex gap-2 flex-wrap">
                            <Badge className={`${getPriorityColor(complaint.priority)} text-xs font-medium`}>
                              {complaint.priority} Priority
                            </Badge>
                            <Badge className={`${getSentimentColor(complaint.sentiment)} text-xs font-medium`}>
                              {complaint.sentiment}
                            </Badge>
                            <Badge className="bg-indigo-100 text-indigo-700 text-xs font-medium">
                              {complaint.department}
                            </Badge>
                          </div>
                        </div>

                        {/* Right - Status & Date */}
                        <div className="md:col-span-1 md:text-right">
                          <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Status</p>
                          <Badge className={`${getStatusColor(complaint.status)} text-xs font-semibold w-full md:w-fit justify-center`}>
                            {complaint.status}
                          </Badge>
                          <p className="text-xs text-gray-600 mt-3">
                            <span className="font-medium">Created:</span>
                          </p>
                          <p className="text-xs text-gray-700">
                            {new Date(complaint.created_at).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                          {complaint.updated_at && (
                            <>
                              <p className="text-xs text-gray-600 mt-2">
                                <span className="font-medium">Updated:</span>
                              </p>
                              <p className="text-xs text-gray-700">
                                {new Date(complaint.updated_at).toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </p>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Admin Notes */}
                      {complaint.admin_notes && (
                        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="text-xs font-bold text-blue-900 mb-1">📝 Admin Notes:</p>
                          <p className="text-sm text-blue-800">{complaint.admin_notes}</p>
                        </div>
                      )}

                      {/* Actions */}
                      <div className="mt-4 flex gap-2 justify-start">
                        <Button
                          onClick={() => handleEditComplaint(complaint)}
                          size="sm"
                          className="gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold h-9 px-4 rounded-lg transition-all shadow-md hover:shadow-lg"
                        >
                          <Edit2 className="w-4 h-4" />
                          Update Status
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Edit Status Dialog */}
      {editingComplaint && (
        <Dialog open={!!editingComplaint} onOpenChange={() => setEditingComplaint(null)}>
          <DialogContent className="sm:max-w-md bg-white">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Update Complaint Status</DialogTitle>
              <DialogDescription className="text-gray-600 mt-2">
                Complaint ID: <span className="font-mono font-semibold text-gray-900">{editingComplaint.id.substring(0, 12)}...</span>
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-5 py-4 min-h-full">
              <div>
                <Label className="mb-3 block text-sm font-semibold text-gray-900">New Status</Label>
                <Select value={newStatus} onValueChange={setNewStatus}>
                  <SelectTrigger className="h-11 bg-white border-2 border-gray-300 hover:border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 text-gray-900 font-medium">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white border border-gray-300 shadow-lg">
                    <SelectItem value="Pending" className="text-gray-900 cursor-pointer hover:bg-yellow-50">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-gray-400"></span>
                        Pending
                      </span>
                    </SelectItem>
                    <SelectItem value="In Progress" className="text-gray-900 cursor-pointer hover:bg-blue-50">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                        In Progress
                      </span>
                    </SelectItem>
                    <SelectItem value="Resolved" className="text-gray-900 cursor-pointer hover:bg-green-50">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-400"></span>
                        Resolved
                      </span>
                    </SelectItem>
                    <SelectItem value="Rejected" className="text-gray-900 cursor-pointer hover:bg-red-50">
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-400"></span>
                        Rejected
                      </span>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="admin-notes" className="mb-3 block text-sm font-semibold text-gray-900">
                  Admin Notes
                </Label>
                <Textarea
                  id="admin-notes"
                  placeholder="Add notes about this complaint (e.g., 'Forwarding to water dept', 'Need verification')..."
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  className="h-28 p-3 bg-white border-2 border-gray-300 hover:border-blue-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 text-gray-900 placeholder:text-gray-500 font-medium resize-none"
                />
              </div>
            </div>

            <DialogFooter className="gap-3 flex justify-end mt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingComplaint(null)}
                className="px-5 py-2 border-2 border-gray-300 text-gray-700 hover:bg-gray-100 hover:border-gray-400 font-semibold rounded-lg transition-all"
              >
                Cancel
              </Button>
              <Button
                type="button"
                onClick={handleSaveStatus}
                disabled={updatingId === editingComplaint.id}
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold gap-2 rounded-lg transition-all shadow-md hover:shadow-lg disabled:opacity-60"
              >
                {updatingId === editingComplaint.id ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Save Changes
                  </>
                )}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      <Footer />
    </div>
  );
}
