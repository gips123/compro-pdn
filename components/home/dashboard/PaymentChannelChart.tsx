"use client";

export default function PaymentChannelChart() {
  const channels = [
    { label: "QRIS", value: 8, color: "#3b82f6" },
    { label: "VA BCA", value: 35, color: "#10b981" },
    { label: "DANA", value: 20, color: "#f59e0b" },
    { label: "ShopeePay", value: 12, color: "#ef4444" },
    { label: "VA Permata", value: 25, color: "#8b5cf6" },
  ];

  // Calculate percentages
  const total = channels.reduce((sum, ch) => sum + ch.value, 0);
  
  // Function to create donut path
  const createDonutPath = (startAngle: number, endAngle: number, outerRadius: number, innerRadius: number) => {
    const startRadians = (startAngle - 90) * Math.PI / 180;
    const endRadians = (endAngle - 90) * Math.PI / 180;
    
    const x1 = 50 + outerRadius * Math.cos(startRadians);
    const y1 = 50 + outerRadius * Math.sin(startRadians);
    const x2 = 50 + outerRadius * Math.cos(endRadians);
    const y2 = 50 + outerRadius * Math.sin(endRadians);
    
    const x3 = 50 + innerRadius * Math.cos(endRadians);
    const y3 = 50 + innerRadius * Math.sin(endRadians);
    const x4 = 50 + innerRadius * Math.cos(startRadians);
    const y4 = 50 + innerRadius * Math.sin(startRadians);
    
    const largeArc = endAngle - startAngle > 180 ? 1 : 0;
    
    return [
      `M ${x1} ${y1}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${x2} ${y2}`,
      `L ${x3} ${y3}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4}`,
      'Z'
    ].join(' ');
  };

  return (
    <div className="lg:col-span-1 bg-white rounded-lg border border-gray-200 p-5">
      <h3 className="text-base font-semibold text-gray-900 mb-4">Top Payment Channel</h3>

      <div className="flex items-center justify-between gap-4">
        {/* Donut Chart */}
        <div className="relative flex-shrink-0">
          <svg width="120" height="120" viewBox="0 0 100 100">
            {(() => {
              let currentAngle = 0;
              return channels.map((channel, index) => {
                const percent = (channel.value / total) * 100;
                const angle = (percent / 100) * 360;
                const startAngle = currentAngle;
                const endAngle = currentAngle + angle;
                
                const pathData = createDonutPath(startAngle, endAngle, 35, 20);
                currentAngle = endAngle;

                return (
                  <path
                    key={index}
                    d={pathData}
                    fill={channel.color}
                    stroke="white"
                    strokeWidth="1"
                  />
                );
              });
            })()}
          </svg>
        </div>

        {/* Legend */}
        <div className="flex flex-col gap-2 flex-1">
          {channels.map((channel, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: channel.color }}
              />
              <span className="text-xs text-gray-600">{channel.label}</span>
              <span className="text-xs font-semibold text-gray-900 ml-auto">{channel.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

