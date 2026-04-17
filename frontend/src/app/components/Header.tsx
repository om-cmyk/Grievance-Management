import { Link, useLocation } from "react-router";
import { Bell, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { NotificationDropdown } from "./NotificationDropdown";
import { useState } from "react";

export function Header() {
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  
  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center shadow-md">
              <span className="text-white text-lg font-bold">L</span>
            </div>
            <span className="text-lg font-bold text-gray-900 hidden sm:inline">loksamadhan</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-12">
            <Link 
              to="/" 
              className={`text-sm font-medium transition-colors relative group ${isActive('/') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}
            >
              Home
              <span className={`absolute bottom-0 left-0 h-0.5 bg-blue-600 transition-all ${isActive('/') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
            <Link 
              to="/lodge-complaint" 
              className={`text-sm font-medium transition-colors relative group ${isActive('/lodge-complaint') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}
            >
              Lodge Complaint
              <span className={`absolute bottom-0 left-0 h-0.5 bg-blue-600 transition-all ${isActive('/lodge-complaint') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
            <Link 
              to="/track-complaint" 
              className={`text-sm font-medium transition-colors relative group ${isActive('/track-complaint') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}
            >
              Track Complaint
              <span className={`absolute bottom-0 left-0 h-0.5 bg-blue-600 transition-all ${isActive('/track-complaint') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
            <Link 
              to="/dashboard" 
              className={`text-sm font-medium transition-colors relative group ${isActive('/dashboard') ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'}`}
            >
              Dashboard
              <span className={`absolute bottom-0 left-0 h-0.5 bg-blue-600 transition-all ${isActive('/dashboard') ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            {/* Notification */}
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative"
              >
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              {showNotifications && <NotificationDropdown onClose={() => setShowNotifications(false)} />}
            </div>

            {/* Login Button */}
            <Link to="/login" className="hidden sm:block">
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium shadow-md hover:shadow-lg transition-all">
                Login
              </Button>
            </Link>

            {/* Mobile Menu */}
            <button className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Menu className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
