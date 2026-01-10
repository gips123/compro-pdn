"use client";

import { KeenIcon } from "@/components/keenicons";
import Image from "next/image";
import { MENU_SIDEBAR } from "@/config/menu.config";

export function PreviewSidebar() {
  return (
    <div className="w-56 bg-white border-r border-gray-200 flex flex-col">
      <div className="flex items-center relative justify-between px-4 py-3 shrink-0 border-b border-gray-200">
        <Image
          src="/assets/image/g4.png"
          width={120}
          height={22}
          className="w-16"
          alt="Logo"
          priority
          unoptimized
        />
        <div className="size-6 absolute start-full top-2/4 -translate-x-2/4 -translate-y-2/4 bg-gray-100 rounded border border-gray-200 flex items-center justify-center">
          <KeenIcon icon="left" style="outline" className="text-gray-600 text-[10px]" />
        </div>
      </div>
      
      <div className="flex-1 overflow-hidden py-2">
        <div className="space-y-0.5 px-2">
          {MENU_SIDEBAR.map((menuItem, index) => {
            const isDashboards = menuItem.title === "Dashboards";
            const isExpanded = true;
            return (
              <div key={index} className="space-y-0.5">
                <div
                  className={`flex items-center gap-2 px-2 py-1.5 rounded-lg ${
                    isDashboards
                      ? "bg-gray-100 text-primary"
                      : "text-gray-700"
                  }`}
                >
                  <KeenIcon
                    icon={typeof menuItem.icon === "string" ? menuItem.icon : "element-11"}
                    style="outline"
                    className={`text-sm ${isDashboards ? "text-primary" : "text-gray-600"}`}
                  />
                  <span className={`text-xs font-medium flex-1 ${isDashboards ? "text-primary" : "text-gray-700"}`}>
                    {menuItem.title}
                  </span>
                  {menuItem.children && (
                    <KeenIcon
                      icon="minus"
                      style="outline"
                      className="text-gray-400 text-[10px]"
                    />
                  )}
                </div>
                
                {menuItem.children && (
                  <div className="ml-6 space-y-0.5 border-l border-gray-300 pl-3">
                    {menuItem.children.map((child, childIndex) => (
                      <div
                        key={childIndex}
                        className={`px-2 py-1 text-xs font-medium ${
                          isDashboards ? "text-primary" : "text-gray-600"
                        }`}
                      >
                        {child.title}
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