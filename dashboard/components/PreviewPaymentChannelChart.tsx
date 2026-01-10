"use client";

import { Card, CardContent } from "@/components/ui/card";
import { PREVIEW_PAYMENT_CHANNELS } from "../data/preview-mock-data";
import {
  calculateDonutPath,
  getTextPosition,
  calculateChannelAngles,
} from "@/app/(protected)/dashboards/core/helpers";

interface PreviewPaymentChannelChartProps {
  size?: 'small' | 'medium' | 'large';
  showTitle?: boolean;
  className?: string;
}

export function PreviewPaymentChannelChart({ 
  size = 'medium', 
  showTitle = true, 
  className = '' 
}: PreviewPaymentChannelChartProps) {
  const sizeConfig = {
    small: {
      outerRadius: 40,
      innerRadius: 28,
      centerX: 50,
      centerY: 50,
      svgSize: 80,
      viewBox: "0 0 100 100",
      titleSize: "text-[10px]",
      textSize: "text-[6px]",
      legendSize: "text-[9px]",
      dotSize: "w-2 h-2",
      padding: "p-2",
      gap: "gap-1",
      margin: "mb-1"
    },
    medium: {
      outerRadius: 60,
      innerRadius: 42,
      centerX: 75,
      centerY: 75,
      svgSize: 120,
      viewBox: "0 0 150 150",
      titleSize: "text-xs",
      textSize: "text-[7px]",
      legendSize: "text-[11px]",
      dotSize: "w-2.5 h-2.5",
      padding: "p-3",
      gap: "gap-2",
      margin: "mb-2"
    },
    large: {
      outerRadius: 80,
      innerRadius: 60,
      centerX: 100,
      centerY: 100,
      svgSize: 160,
      viewBox: "0 0 200 200",
      titleSize: "text-sm",
      textSize: "text-[9px]",
      legendSize: "text-xs",
      dotSize: "w-3 h-3",
      padding: "p-4",
      gap: "gap-3",
      margin: "mb-3"
    }
  };

  const config = sizeConfig[size];
  
  const DONUT_CONFIG = {
    outerRadius: config.outerRadius,
    innerRadius: config.innerRadius,
    centerX: config.centerX,
    centerY: config.centerY,
  };

  const channelAngles = calculateChannelAngles(PREVIEW_PAYMENT_CHANNELS);
  
  const channelPaths = PREVIEW_PAYMENT_CHANNELS.map((channel, index) => {
    const startAngle = channelAngles[index];
    const { pathData, newAngle } = calculateDonutPath({
      value: channel.value,
      index,
      currentAngle: startAngle,
      outerRadius: DONUT_CONFIG.outerRadius,
      innerRadius: DONUT_CONFIG.innerRadius,
      centerX: DONUT_CONFIG.centerX,
      centerY: DONUT_CONFIG.centerY,
    });
    
    const midAngle = startAngle + (channel.value / 100) * 360 / 2;
    const textPos = getTextPosition(
      channel.value,
      midAngle,
      DONUT_CONFIG.outerRadius,
      DONUT_CONFIG.innerRadius,
      DONUT_CONFIG.centerX,
      DONUT_CONFIG.centerY
    );

    return { pathData, newAngle, channel, textPos };
  });

  return (
    <div className={`col-span-1 ${className}`}>
      <Card className="h-full flex flex-col">
        <CardContent className={`${config.padding} flex-1 flex flex-col`}>
          {showTitle && (
            <div className={`flex justify-between items-center ${config.margin}`}>
              <h3 className={`${config.titleSize} font-semibold text-gray-900`}>
                Top Payment Channel
              </h3>
            </div>
          )}

          <div className={`w-full flex items-center justify-between ${config.gap} ${showTitle ? 'border-t border-gray-200 pt-2' : ''} flex-1`}>
            <div className="flex items-center justify-center">
              <div className="relative">
                <svg
                  width={config.svgSize}
                  height={config.svgSize}
                  viewBox={config.viewBox}
                  className="overflow-visible"
                >
                  {channelPaths.map((item, index) => (
                    <g key={index}>
                      <path
                        d={item.pathData}
                        fill={item.channel.color}
                        stroke="#ffffff"
                        strokeWidth="2"
                        className="transition-all duration-200"
                      />
                      <text
                        x={item.textPos.x}
                        y={item.textPos.y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className={`fill-white ${config.textSize} font-semibold pointer-events-none`}
                      >
                        {item.channel.value}%
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>

            <div className={`flex flex-col ${config.gap} flex-1`}>
              {PREVIEW_PAYMENT_CHANNELS.map((item, index) => (
                <div key={index} className={`flex items-center ${config.gap}`}>
                  <div
                    className={`${config.dotSize} rounded-full flex-shrink-0`}
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className={`${config.legendSize} text-gray-600`}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}