"use client";

import { LayoutDashboard, Users, CreditCard, Settings, ChevronDown } from "lucide-react";

export default function DashboardSidebar() {
  const menuItems = [
    {
      title: "Home",
      icon: LayoutDashboard,
      children: ["Dashboard"],
    },
    {
      title: "Transaction History",
      icon: CreditCard,
    },
    {
      title: "Balance",
      icon: Users,
    },
    {
      title: "Settlement",
      icon: CreditCard,
    },
    {
      title: "Export History",
      icon: LayoutDashboard,
    },
    {
      title: "Account",
      icon: Settings,
    },
  ];

  return (
    <div className="w-56 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="flex items-center px-4 py-3 border-b border-gray-200">
        <div className="text-lg font-bold text-blue-600">PayDashNet</div>
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto py-2">
        <div className="space-y-0.5 px-2">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = item.title === "Home";
            
            return (
              <div key={index} className="space-y-0.5">
                <div
                  className={`flex items-center gap-2 px-2 py-1.5 rounded-lg ${
                    isActive && !item.children
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-blue-600" : "text-gray-600"}`} />
                  <span className={`text-xs font-medium flex-1 ${isActive && !item.children ? "text-blue-600" : "text-gray-700"}`}>
                    {item.title}
                  </span>
                  {item.children && (
                    <ChevronDown className="w-3 h-3 text-gray-400" />
                  )}
                </div>

                {/* Submenu */}
                {item.children && isActive && (
                  <div className="ml-6 space-y-0.5 border-l border-gray-300 pl-3">
                    {item.children.map((child, childIndex) => (
                      <div
                        key={childIndex}
                        className="px-2 py-1 text-xs font-medium bg-blue-50 text-blue-600 rounded"
                      >
                        {child}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

