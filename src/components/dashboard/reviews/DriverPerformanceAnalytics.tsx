'use client';

import React, { useState } from 'react';
import { TrendingUp, AlertCircle, Users, MapPin, ChevronDown } from 'lucide-react';

// Types
interface AnalyticsData {
  topDrivers: { name: string; rating: number }[];
  reportedDrivers: { name: string; reports: number }[];
  completionRate: number;
  zoneRatings: { urban: number; subUrban: number };
  avgRating: number;
  totalReviews: number;
  weeklyData: { day: string; rating: number }[];
  improvement: number;
}

export default function DriverPerformanceAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('This week');

  const analyticsData: AnalyticsData = {
    topDrivers: [
      { name: 'John Smith', rating: 4.9 },
      { name: 'Chukwu Martins', rating: 4.8 },
    ],
    reportedDrivers: [{ name: 'Udoh Daniel', reports: 3 }],
    completionRate: 96,
    zoneRatings: { urban: 4.6, subUrban: 4.2 },
    avgRating: 53,
    totalReviews: 1245,
    weeklyData: [
      { day: 'Mon', rating: 2 },
      { day: 'Tue', rating: 1.5 },
      { day: 'Wed', rating: 3 },
      { day: 'Thur', rating: 2 },
      { day: 'Fri', rating: 2.5 },
      { day: 'Sat', rating: 4.8 },
      { day: 'Sun', rating: 2.5 },
    ],
    improvement: 8.9,
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto p-4 md:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-6">
        {/* Left Panel - Driver Performance Analytics */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8">
            Driver Performance Analytics
          </h2>

          {/* Top Rated Drivers */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Top Rated Drivers
              </h3>
            </div>
            <p className="text-gray-600 text-base ml-[52px]">
              {analyticsData.topDrivers.map((driver, index) => (
                <span key={driver.name}>
                  {driver.name} ({driver.rating}⭐)
                  {index < analyticsData.topDrivers.length - 1 && ', '}
                </span>
              ))}
            </p>
          </div>

          {/* Most Reported Drivers */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-red-50 flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Most Reported Drivers
              </h3>
            </div>
            <p className="text-gray-600 text-base ml-[52px]">
              {analyticsData.reportedDrivers[0].name} (
              {analyticsData.reportedDrivers[0].reports} reports)
            </p>
          </div>

          {/* Trip Completion Rate */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Trip Completion Rate
              </h3>
            </div>
            <p className="text-gray-900 text-2xl font-semibold ml-[52px]">
              {analyticsData.completionRate}%
            </p>
          </div>

          {/* Average Ratings by Zone */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900">
                Average Ratings by Zone
              </h3>
            </div>
            <p className="text-gray-600 text-base ml-[52px]">
              Urban {analyticsData.zoneRatings.urban} | Sub-urban{' '}
              {analyticsData.zoneRatings.subUrban}
            </p>
          </div>

          {/* Divider */}
          <div className="border-t border-gray-200 my-8"></div>

          {/* Statistics */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="text-4xl font-bold text-orange-500 mb-2">
                {analyticsData.avgRating}
              </div>
              <div className="text-gray-600 text-base">Avg Rating</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-500 mb-2">
                {analyticsData.totalReviews.toLocaleString()}
              </div>
              <div className="text-gray-600 text-base">Total Review</div>
            </div>
          </div>
        </div>

        {/* Right Panel - Ratings Trend */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-900">
              Ratings Trend
            </h2>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors text-gray-700 text-base">
              {selectedPeriod}
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>

          {/* Chart */}
          <div className="relative h-[400px] mb-8">
            <svg className="w-full h-full" viewBox="0 0 800 400">
              {/* Grid lines */}
              {[1, 2, 3, 4, 5].map((line) => (
                <line
                  key={line}
                  x1="0"
                  y1={400 - line * 80}
                  x2="800"
                  y2={400 - line * 80}
                  stroke="#e5e7eb"
                  strokeWidth="1"
                  strokeDasharray="5,5"
                />
              ))}

              {/* Y-axis labels */}
              {[1, 2, 3, 4, 5].map((label) => (
                <text
                  key={label}
                  x="10"
                  y={410 - label * 80}
                  fill="#6b7280"
                  fontSize="14"
                >
                  {label}
                </text>
              ))}

              {/* Line path */}
              <polyline
                points="100,320 200,360 300,240 400,320 500,300 600,64 700,300"
                fill="none"
                stroke="#1e3a8a"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Data points */}
              {[
                { x: 100, y: 320 },
                { x: 200, y: 360 },
                { x: 300, y: 240 },
                { x: 400, y: 320 },
                { x: 500, y: 300 },
                { x: 600, y: 64 },
                { x: 700, y: 300 },
              ].map((point, index) => (
                <circle
                  key={index}
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  fill="#1e3a8a"
                />
              ))}

              {/* X-axis labels */}
              {analyticsData.weeklyData.map((data, index) => (
                <text
                  key={data.day}
                  x={100 + index * 100}
                  y="395"
                  fill="#6b7280"
                  fontSize="14"
                  textAnchor="middle"
                >
                  {data.day}
                </text>
              ))}
            </svg>
          </div>

          {/* Insight Box */}
          <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-gray-700" />
            <p className="text-gray-900 text-base">
              Ratings have improved by {analyticsData.improvement}% this week
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}