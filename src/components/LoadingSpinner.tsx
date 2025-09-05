'use client';

import React from 'react';
import { Video } from 'lucide-react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <Video className="w-12 h-12 mx-auto mb-4 text-blue-600 animate-pulse" />
        <p className="text-gray-600">Loading videos...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;