'use client';

import React, { useState } from 'react';
import { Flag, MessageSquare, UserX, Ban } from 'lucide-react';

// Types
interface RecentAction {
  id: string;
  driverName: string;
  action: string;
  timestamp: string;
}

export default function RecentReviewTakeAction() {
  const [reason, setReason] = useState('');
  const [selectedDriver] = useState({
    name: 'Udoh Daniel',
    reports: 3,
  });

  const recentActions: RecentAction[] = [
    {
      id: '1',
      driverName: 'Ahmed Hassan',
      action: 'Warning issued',
      timestamp: '2 days ago',
    },
    {
      id: '2',
      driverName: 'Tony Stark',
      action: 'Suspended (7 days)',
      timestamp: '1 week ago',
    },
  ];

  const handleWarn = () => {
    console.log('Warn driver:', selectedDriver.name);
    console.log('Reason:', reason);
    alert(`Warning issued to ${selectedDriver.name}`);
  };

  const handleSuspend = () => {
    console.log('Suspend driver:', selectedDriver.name);
    console.log('Reason:', reason);
    alert(`${selectedDriver.name} has been suspended`);
  };

  const handleBan = () => {
    console.log('Ban driver:', selectedDriver.name);
    console.log('Reason:', reason);
    alert(`${selectedDriver.name} has been banned`);
  };

  return (
    <div className="w-full max-w-[1440px] mx-auto p-4 md:p-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Take Action
          </h2>
          <p className="text-gray-600 text-base">
            Review driver feedback and perform moderation actions
          </p>
        </div>

        {/* Selected Driver Section */}
        <div className="bg-gray-50 rounded-xl p-6 mb-8 flex justify-between items-center">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              Selected Driver
            </h3>
            <p className="text-gray-700 text-base">{selectedDriver.name}</p>
          </div>
          <div className="flex items-center gap-2 text-red-500">
            <Flag className="w-5 h-5" />
            <span className="text-lg font-semibold">
              {selectedDriver.reports} Reports
            </span>
          </div>
        </div>

        {/* Reason for Action */}
        <div className="mb-8">
          <label className="block text-gray-900 text-base mb-3">
            Reason for action{' '}
            <span className="text-gray-500">(admin only)</span>
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Enter the reason for taking action against this driver..."
            className="w-full h-56 px-4 py-3 border border-gray-300 rounded-xl text-base text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 mb-12">
          <button
            onClick={handleWarn}
            className="flex items-center gap-2 px-6 py-3 border-2 border-yellow-500 text-yellow-600 rounded-lg hover:bg-yellow-50 transition-colors text-base font-medium"
          >
            <MessageSquare className="w-5 h-5" />
            Warn Driver
          </button>
          <button
            onClick={handleSuspend}
            className="flex items-center gap-2 px-6 py-3 border-2 border-orange-500 text-orange-600 rounded-lg hover:bg-orange-50 transition-colors text-base font-medium"
          >
            <UserX className="w-5 h-5" />
            Suspend Driver
          </button>
          <button
            onClick={handleBan}
            className="flex items-center gap-2 px-6 py-3 border-2 border-red-500 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-base font-medium"
          >
            <Ban className="w-5 h-5" />
            Ban Driver
          </button>
        </div>

        {/* Recent Actions */}
        <div className="border-t border-gray-200 pt-8">
          <h3 className="text-xl font-semibold text-gray-900">
            Recent Actions
          </h3>
          <div className="space-y-4">
            {recentActions.map((action) => (
              <div
                key={action.id}
                className="flex justify-between items-center"
              >
                <p className="text-gray-900 text-base">
                  {action.driverName}- {action.action}
                </p>
                <p className="text-gray-500 text-base">{action.timestamp}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}