"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import DashboardSidebar from "./dashboard/DashboardSidebar";
import DashboardHeader from "./dashboard/DashboardHeader";
import BalanceCards from "./dashboard/BalanceCards";
import TransactionChart from "./dashboard/TransactionChart";
import PaymentChannelChart from "./dashboard/PaymentChannelChart";
import MerchantsTable from "./dashboard/MerchantsTable";

export default function DashboardPreview() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Transform scroll progress: Dashboard langsung muncul dari bawah saat scroll dimulai
  const y = useTransform(scrollYProgress, [0, 0.4, 0.7], ["100vh", "0vh", "0vh"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.5], [0, 1, 1]);

  return (
    <div ref={containerRef} className="relative h-full z-20 top-50">
      {/* Sticky container untuk dashboard */}
      <div className="h-screen flex items-center justify-center overflow-hidden px-4 z-20">
        <motion.div style={{ y, opacity }} className="w-full max-w-7xl mx-auto">
          {/* Blue Border Container dengan spacing - Glassmorphism */}
          <div className="relative p-3 rounded-3xl border-2 border-blue-400/30 bg-white/10 backdrop-blur-xl shadow-2xl pointer-events-none select-none">
            {/* Background glow effect */}
            <div className="absolute -inset-8 bg-blue-500/20 blur-3xl opacity-50 rounded-3xl" />

            {/* Main Dashboard Container */}
            <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex h-[950px]">
              {/* Sidebar */}
              <DashboardSidebar />

              {/* Main Content Area */}
              <div className="flex-1 flex flex-col bg-white">
                {/* Header */}
                <DashboardHeader />

                {/* Dashboard Content */}
                <div className="flex-1 px-10 py-10 space-y-4 overflow-hidden">
                  {/* Welcome Section */}
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h1 className="text-xl font-semibold text-gray-900">Hi, [Username]</h1>
                      <p className="text-sm text-gray-500 mt-0.5">Welcome to [Merchant Name] Internal Dashboard</p>
                    </div>
                    <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded hover:bg-gray-50 transition">
                      View Profile
                    </button>
                  </div>

                  {/* Balance Overview Cards */}
                  <BalanceCards />

                  {/* Transaction Chart */}
                  <TransactionChart />

                  {/* Bottom Section: Merchants Table + Payment Channel Chart */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                    {/* Merchants Table - Takes 2 columns */}
                    <MerchantsTable />

                    {/* Payment Channel Chart - Takes 1 column */}
                    <PaymentChannelChart />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}



