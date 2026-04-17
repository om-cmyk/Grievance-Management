import { useState } from "react";
import { Sparkles, CheckCircle, Loader2, AlertCircle } from "lucide-react";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

export default function LodgeComplaintPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [complaintId, setComplaintId] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [aiSuggestions, setAiSuggestions] = useState({
    category: "",
    department: "",
    priority: "",
    sentiment: "",
  });

  // 🔥 REAL AI CALL
  const analyzeComplaint = async () => {
    if (!description.trim() || description.length < 20) {
      setError("Description must be at least 20 characters");
      return;
    }

    setError("");
    setIsAnalyzing(true);
    setHasAnalyzed(false);

    try {
      const response = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: title + " " + description,
        }),
      });

      if (!response.ok) {
        throw new Error("Backend returned an error");
      }

      const data = await response.json();

      setAiSuggestions({
        category: data.category || data.department,
        department: data.department,
        priority: data.priority,
        sentiment: data.sentiment,
      });

      setHasAnalyzed(true);
    } catch (error) {
      setError("Error analyzing complaint. Make sure backend is running on port 5000");
      console.error("Error analyzing:", error);
    }

    setIsAnalyzing(false);
  };

  // 🔥 SUBMIT TO BACKEND
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    try {
      const response = await fetch("http://localhost:5000/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: title + " " + description,
          user_name: user.name || "Anonymous",
          user_email: user.email || "",
          location: "Not specified",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit complaint");
      }

      const data = await response.json();

      setComplaintId(data.id);
      setSuccess(true);
      setTitle("");
      setDescription("");
      setHasAnalyzed(false);

      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      setError("Error submitting complaint. Make sure backend is running");
      console.error("Submit error:", error);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "bg-red-100 text-red-700 border-red-200";
      case "Medium":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Low":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case "Negative":
        return "bg-red-100 text-red-700 border-red-200";
      case "Positive":
        return "bg-green-100 text-green-700 border-green-200";
      case "Neutral":
        return "bg-blue-100 text-blue-700 border-blue-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <div className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Lodge a Complaint</h1>
            <p className="text-lg text-gray-600 max-w-2xl">
              Share your grievance in detail and let AI analyze and categorize it for faster resolution
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* LEFT FORM */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                <div className="border-b border-gray-200 px-8 py-6">
                  <h2 className="text-2xl font-bold text-gray-900">Complaint Details</h2>
                </div>
                
                <div className="p-8">
                  {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg flex gap-3 border border-red-200">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <p className="text-sm">{error}</p>
                    </div>
                  )}

                  {success && (
                    <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-lg flex gap-3 border border-green-200">
                      <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-semibold">Complaint submitted successfully!</p>
                        <p className="mt-1"><b>ID: {complaintId}</b></p>
                      </div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-8">

                    <div>
                      <Label className="text-base font-semibold text-gray-900 mb-3 block">Complaint Title</Label>
                      <Input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Brief summary of your complaint"
                        className="h-12 border-gray-300 focus:border-blue-400 focus:ring-blue-100"
                      />
                    </div>

                    <div>
                      <Label className="text-base font-semibold text-gray-900 mb-3 block">Description</Label>
                      <Textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Provide detailed information about your complaint..."
                        rows={10}
                        className="border-gray-300 focus:border-blue-400 focus:ring-blue-100 resize-none"
                      />
                    </div>

                    <div className="flex gap-4 pt-4">
                      <Button
                        type="button"
                        onClick={analyzeComplaint}
                        disabled={isAnalyzing}
                        className="flex-1 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold shadow-md hover:shadow-lg transition-all"
                      >
                        {isAnalyzing ? (
                          <Loader2 className="animate-spin mr-2 w-5 h-5" />
                        ) : (
                          <Sparkles className="mr-2 w-5 h-5" />
                        )}
                        Analyze with AI
                      </Button>

                      <Button
                        type="submit"
                        disabled={!hasAnalyzed}
                        className="flex-1 h-12 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold shadow-md hover:shadow-lg transition-all disabled:opacity-50"
                      >
                        <CheckCircle className="mr-2 w-5 h-5" />
                        Submit Complaint
                      </Button>
                    </div>

                  </form>
                </div>
              </div>
            </div>

            {/* RIGHT AI PANEL */}
            <div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-200 shadow-sm p-8 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-6">AI Analysis Results</h3>

                {hasAnalyzed ? (
                  <div className="space-y-6">
                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Category</p>
                      <p className="text-lg font-semibold text-gray-900">{aiSuggestions.category}</p>
                    </div>

                    <div className="bg-white rounded-lg p-4 border border-gray-200">
                      <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Department</p>
                      <p className="text-lg font-semibold text-gray-900">{aiSuggestions.department}</p>
                    </div>

                    <div className="flex gap-3">
                      <div className="flex-1 bg-white rounded-lg p-4 border border-gray-200">
                        <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Priority</p>
                        <Badge className={`${getPriorityColor(aiSuggestions.priority)} text-center justify-center w-full`}>
                          {aiSuggestions.priority}
                        </Badge>
                      </div>

                      <div className="flex-1 bg-white rounded-lg p-4 border border-gray-200">
                        <p className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Sentiment</p>
                        <Badge className={`${getSentimentColor(aiSuggestions.sentiment)} text-center justify-center w-full`}>
                          {aiSuggestions.sentiment}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white rounded-lg p-6 border border-gray-300 text-center">
                    <Sparkles className="w-8 h-8 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600 text-sm leading-relaxed">
                      Write your complaint and click "Analyze with AI" to see intelligent categorization and priority assessment
                    </p>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}