'use client';

import React from 'react';
import { Video } from 'lucide-react';

interface VideoPlayerProps {
  currentVideoId: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ currentVideoId }) => {
  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800">Video Player</h2>
        <div className="aspect-video bg-gray-900 rounded-lg overflow-hidden">
          <iframe
            width="100%"
            height="100%"
            src={`https://www.youtube.com/embed/${currentVideoId}`}
            title="Learning Video Player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;