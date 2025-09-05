'use client';

import React from 'react';
import { Video } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="mb-8">
      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-3">
        <Video className="text-blue-600" />
        Learning Videos Platform
      </h1>
      <p className="text-gray-600 mt-2">Watch and manage your educational content</p>
    </header>
  );
};

export default Header;