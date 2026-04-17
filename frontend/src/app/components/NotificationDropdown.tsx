import { CheckCircle, Clock, AlertCircle, X } from "lucide-react";
import { useEffect, useRef } from "react";

interface NotificationDropdownProps {
  onClose: () => void;
}

export function NotificationDropdown({ onClose }: NotificationDropdownProps) {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  const notifications = [
    {
      id: 1,
      type: "success",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-50",
      title: "Complaint Resolved",
      message: "Your complaint #GRV-2024-001 has been successfully resolved.",
      time: "2 hours ago",
    },
    {
      id: 2,
      type: "info",
      icon: Clock,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
      title: "Complaint Assigned",
      message: "Your complaint has been assigned to Water Department.",
      time: "5 hours ago",
    },
    {
      id: 3,
      type: "warning",
      icon: AlertCircle,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
      title: "Action Required",
      message: "Please provide additional details for complaint #GRV-2024-003.",
      time: "1 day ago",
    },
  ];

  return (
    <div
      ref={dropdownRef}
      className="absolute right-0 top-12 w-96 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden"
    >
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">Notifications</h3>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {notifications.map((notification) => {
          const Icon = notification.icon;
          return (
            <div
              key={notification.id}
              className="p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <div className="flex gap-3">
                <div className={`${notification.bgColor} rounded-full p-2 h-fit`}>
                  <Icon className={`w-5 h-5 ${notification.color}`} />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 text-sm">{notification.title}</h4>
                  <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                  <span className="text-xs text-gray-400 mt-2 block">{notification.time}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="p-3 text-center border-t border-gray-200">
        <button className="text-sm text-[#1E3A8A] hover:underline font-medium">
          View All Notifications
        </button>
      </div>
    </div>
  );
}
