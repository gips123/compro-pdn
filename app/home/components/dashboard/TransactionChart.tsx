"use client";

import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";

const ApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
  loading: () => (
    <div className="h-[200px] flex items-center justify-center text-gray-400 text-sm">
      Loading chart...
    </div>
  ),
});

export default function TransactionChart() {
  const series = [
    {
      name: "Paid",
      data: [5, 8, 15, 10, 3, 2, 18, 25, 28, 15, 22, 5],
    },
    {
      name: "Settled",
      data: [20, 22, 30, 18, 15, 25, 20, 25, 12, 25, 20, 22],
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "area",
      toolbar: {
        show: false,
      },
      zoom: {
        enabled: false,
      },
      animations: {
        enabled: true,
        speed: 1200,
        animateGradually: {
          enabled: true,
          delay: 200,
        },
        dynamicAnimation: {
          enabled: true,
          speed: 500,
        },
      },
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: "smooth",
      width: 2,
    },
    fill: {
      type: "gradient",
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.4,
        opacityTo: 0.1,
        stops: [0, 90, 100],
      },
    },
    colors: ["#10b981", "#3b82f6"],
    xaxis: {
      categories: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr"],
      labels: {
        style: {
          colors: "#9ca3af",
          fontSize: "12px",
        },
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      labels: {
        style: {
          colors: "#9ca3af",
          fontSize: "12px",
        },
        formatter: (value) => `${value}k`,
      },
    },
    grid: {
      borderColor: "#f3f4f6",
      strokeDashArray: 3,
    },
    legend: {
      position: "bottom",
      horizontalAlign: "center",
      fontSize: "12px",
      itemMargin: {
        horizontal: 16,
      },
    },
    tooltip: {
      shared: true,
      intersect: false,
      y: {
        formatter: (value) => `${value}k transactions`,
      },
    },
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-gray-900">Transaction Highlight</h3>
        <select className="px-3 py-1.5 text-sm border border-gray-300 rounded bg-white hover:border-gray-400 focus:outline-none">
          <option>1 month</option>
          <option>3 months</option>
          <option>6 months</option>
          <option>1 year</option>
        </select>
      </div>

      <div className="[&_.apexcharts-legend]:!flex-row [&_.apexcharts-legend]:!flex [&_.apexcharts-legend]:!justify-center [&_.apexcharts-legend]:!pt-2">
        <ApexChart options={options} series={series} type="area" height={180} />
      </div>
    </div>
  );
}

