import { useState } from "react";
import { Search, Clock, AlertCircle, FileText, User } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

export default function TrackComplaintPage() {
  const [complaintId, setComplaintId] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  // 🔥 REAL TRACK API
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!complaintId.trim()) return;

    setLoading(true);

    try {
      const response = await fetch(
        `http://localhost:5000/track/${complaintId}`
      );

      const data = await response.json();

      setResult(data);
    } catch (error) {
      console.error("Error fetching:", error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <div className="flex-1 py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-6">

          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Track Your Complaint
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Enter your complaint ID to view real-time status and updates
            </p>
          </div>

          {/* Search Card */}
          <div className="mb-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 shadow-sm overflow-hidden">
            <div className="p-8">
              <form onSubmit={handleSearch} className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    placeholder="Enter Complaint ID (e.g., C12345)"
                    value={complaintId}
                    onChange={(e) => setComplaintId(e.target.value)}
                    className="h-12 text-base pl-12 border-gray-300 focus:border-blue-400 focus:ring-blue-100"
                  />
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-md hover:shadow-lg transition-all px-8"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Track
                </Button>
              </form>
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex justify-center py-12">
              <div className="text-center">
                <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-gray-600 font-medium">Loading complaint details...</p>
              </div>
            </div>
          )}

          {/* Result */}
          {result && !result.error && (
            <div className="space-y-6">

              {/* Complaint Card */}
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow overflow-hidden">
                <div className="border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50 px-8 py-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    Complaint Details
                  </h2>
                </div>

                <div className="p-8 space-y-8">

                  <div>
                    <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Complaint ID</p>
                    <p className="font-mono text-lg font-semibold text-gray-900 bg-gray-50 p-3 rounded-lg border border-gray-200">{result.id}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-3">Description</p>
                    <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg border border-gray-200">{result.text}</p>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
                      <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-2">Department</p>
                      <p className="font-semibold text-gray-900">{result.department}</p>
                    </div>

                    <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
                      <p className="text-xs font-semibold text-green-700 uppercase tracking-wider mb-2">Status</p>
                      <p className="font-semibold text-gray-900">{result.status}</p>
                    </div>

                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
                      <p className="text-xs font-semibold text-orange-700 uppercase tracking-wider mb-2">Priority</p>
                      <p className="font-semibold text-gray-900">{result.priority}</p>
                    </div>

                    <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
                      <p className="text-xs font-semibold text-purple-700 uppercase tracking-wider mb-2">Sentiment</p>
                      <p className="font-semibold text-gray-900">{result.sentiment}</p>
                    </div>

                  </div>

                </div>
              </div>

            </div>
          )}

          {/* Error */}
          {result && result.error && (
            <div className="bg-red-50 rounded-2xl border-2 border-red-300 p-8 text-center">
              <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
              <p className="text-lg font-semibold text-red-700 mb-2">Complaint Not Found</p>
              <p className="text-red-600">Please check the complaint ID and try again</p>
            </div>
          )}

          {/* Empty State */}
          {!result && !loading && (
            <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-2xl border border-gray-200 p-12 text-center">
              <Search className="w-16 h-16 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Enter Your Complaint ID to Track
              </h3>
              <p className="text-gray-600 text-lg max-w-md mx-auto">
                Use the complaint ID you received after submitting your complaint to view real-time status updates
              </p>
            </div>
          )}

        </div>
      </div>

      <Footer />
    </div>
  );
}