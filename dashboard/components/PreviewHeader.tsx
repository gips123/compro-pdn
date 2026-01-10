"use client";

export function PreviewHeader() {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between">
      <h1 className="text-gray-900 font-semibold text-base">Dashboards</h1>
      <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center">
        <span className="text-gray-600 font-semibold text-[10px]">U</span>
      </div>
    </div>
  );
}