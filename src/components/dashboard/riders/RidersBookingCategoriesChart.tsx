"use client";

import React from "react";

interface BookingCategory {
  name: string;
  value: number;
  color: string;
}

interface BookingCategoriesProps {
  categories: BookingCategory[];
  totalDrivers: string;
}

export default function RidersBookingCategoriesChart({
  categories,
  totalDrivers,
}: BookingCategoriesProps) {
  const total = categories.reduce((sum, cat) => sum + cat.value, 0);
  let currentAngle = 0;
  const gapAngle = 2; // small gap between each arc

  const segments = categories.map((category) => {
    const percentage = (category.value / total) * 100;
    const angle = (percentage / 100) * 360 - gapAngle;
    const segment = {
      ...category,
      percentage,
      startAngle: currentAngle,
      endAngle: currentAngle + angle,
    };
    currentAngle += angle + gapAngle;
    return segment;
  });

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm max-width-[1200px]">
      <h3 className="text-gray-900 text-lg font-semibold mb-5">
        Booking Categories
      </h3>

      <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-4">
        {/* Legend */}
        <div className="flex flex-col gap-3 order-2 md:order-1">
          {categories.map((category, index) => (
            <div key={index} className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
                <span className="text-gray-700 text-sm font-medium">
                  {category.name}
                </span>
              </div>
              <span className="text-gray-400 text-xs ml-5">
                {category.value.toLocaleString()}
              </span>
            </div>
          ))}
        </div>

        {/* Donut Chart */}
        <div className="relative w-48 h-48 md:w-56 md:h-56 flex-shrink-0 order-1 md:order-2">
          <svg viewBox="0 0 200 200" className="transform -rotate-90">
            {/* Donut Segments */}
            {segments.map((segment, index) => {
              const startAngle = (segment.startAngle * Math.PI) / 180;
              const endAngle = (segment.endAngle * Math.PI) / 180;
              const outerRadius = 80;
              const innerRadius = 55;

              const x1 = 100 + outerRadius * Math.cos(startAngle);
              const y1 = 100 + outerRadius * Math.sin(startAngle);
              const x2 = 100 + outerRadius * Math.cos(endAngle);
              const y2 = 100 + outerRadius * Math.sin(endAngle);
              const x3 = 100 + innerRadius * Math.cos(endAngle);
              const y3 = 100 + innerRadius * Math.sin(endAngle);
              const x4 = 100 + innerRadius * Math.cos(startAngle);
              const y4 = 100 + innerRadius * Math.sin(startAngle);

              const largeArc = segment.endAngle - segment.startAngle > 180 ? 1 : 0;

              const pathData = [
                `M ${x1} ${y1}`,
                `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${x2} ${y2}`,
                `L ${x3} ${y3}`,
                `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4}`,
                "Z",
              ].join(" ");

              return <path key={index} d={pathData} fill={segment.color} />;
            })}

            {/* Connector lines + labels */}
            {segments.map((segment, index) => {
              const midAngle =
                ((segment.startAngle + segment.endAngle) / 2) * (Math.PI / 180);
              const lineStartRadius = 80; // from donut edge
              const lineEndRadius = 95; // where line stops
              const textRadius = 105; // label position

              const x1 = 100 + lineStartRadius * Math.cos(midAngle);
              const y1 = 100 + lineStartRadius * Math.sin(midAngle);
              const x2 = 100 + lineEndRadius * Math.cos(midAngle);
              const y2 = 100 + lineEndRadius * Math.sin(midAngle);
              const xText = 100 + textRadius * Math.cos(midAngle);
              const yText = 100 + textRadius * Math.sin(midAngle);

              return (
                <g key={`connector-${index}`}>
                  {/* Connector line */}
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={segment.color}
                    strokeWidth="1.5"
                  />
                  {/* Horizontal guide line */}
                  <line
                    x1={x2}
                    y1={y2}
                    x2={x2 + (x2 > 100 ? 10 : -10)}
                    y2={y2}
                    stroke={segment.color}
                    strokeWidth="1.5"
                  />
                  {/* Label */}
                  <text
                    x={xText + (x2 > 100 ? 14 : -14)}
                    y={yText + 3}
                    textAnchor={x2 > 100 ? "start" : "end"}
                    className="text-[9px] md:text-[10px] fill-gray-700 font-medium"
                  >
                    {segment.name}
                  </text>
                  <text
                    x={xText + (x2 > 100 ? 14 : -14)}
                    y={yText + 14}
                    textAnchor={x2 > 100 ? "start" : "end"}
                    className="text-[8px] fill-gray-400"
                  >
                    {segment.value.toLocaleString()}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-gray-900">
              {totalDrivers}
            </span>
            <span className="text-xs text-gray-600">Drivers</span>
          </div>
        </div>
      </div>
    </div>
  );
}
