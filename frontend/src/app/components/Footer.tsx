import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-gray-300 mt-auto relative overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">L</span>
              </div>
              <span className="font-bold text-white text-lg">loksamadhan</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              An AI-powered platform empowering citizens to lodge, track, and resolve grievances efficiently with transparent governance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-6 flex items-center gap-2">
              Quick Links
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-0.5 bg-blue-500 group-hover:w-4 transition-all"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/lodge-complaint" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-0.5 bg-blue-500 group-hover:w-4 transition-all"></span>
                  Lodge Complaint
                </Link>
              </li>
              <li>
                <Link to="/track-complaint" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-0.5 bg-blue-500 group-hover:w-4 transition-all"></span>
                  Track Status
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-gray-400 hover:text-blue-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 h-0.5 bg-blue-500 group-hover:w-4 transition-all"></span>
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-white mb-6 flex items-center gap-2">
              Support
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">FAQs</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-6 flex items-center gap-2">
              Contact Us
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 group">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 font-medium">Toll Free</p>
                  <p className="text-gray-400 group-hover:text-blue-400 transition-colors cursor-pointer">1800-XXXX-XXXX</p>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 font-medium">Email</p>
                  <p className="text-gray-400 group-hover:text-blue-400 transition-colors cursor-pointer">grievance@gov.in</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-gray-300 font-medium">Location</p>
                  <p className="text-gray-400">New Delhi, India</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800"></div>

        {/* Bottom Section */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-gray-400 text-center md:text-left">
            © 2026 loksamadhan. All rights reserved. | Government of India Initiative
          </p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Terms</a>
            <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
