// This component will handle the different colored badges in the support ticket table.

import React from 'react';

interface StatusBadgeProps {
  status: 'New Ticket' | 'Completed' | 'Open';
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  let bgColorClass: string;
  let textColorClass: string;

  switch (status) {
    case 'New Ticket':
      bgColorClass = 'bg-[#FFEDE1]';
      textColorClass = 'text-[#FB8B30]';
      break;
    case 'Completed':
      bgColorClass = 'bg-[#E1FFF0]';
      textColorClass = 'text-[#00B257]';
      break;
    case 'Open':
      bgColorClass = 'bg-[#E1F3FF]';
      textColorClass = 'text-[#0081DF]';
      break;
    default:
      bgColorClass = 'bg-gray-200';
      textColorClass = 'text-gray-800';
  }

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${bgColorClass} ${textColorClass}`}
    >
      {status}
    </span>
  );
}