'use client';

import React from 'react';
import { Trash2, Play, Video, Eye } from 'lucide-react';
import { VideoListProps } from '@/types/video';
import Pagination from './Pagination';


const VideoList: React.FC<VideoListProps> = ({
  videos,
  currentVideoId,
  currentPage,
  videosPerPage,
  onWatch,
  onDelete,
  onPageChange,
  onPrevPage,
  onNextPage,
}) => {
  const totalPages = Math.ceil(videos.length / videosPerPage);
  const startIndex = (currentPage - 1) * videosPerPage;
  const endIndex = startIndex + videosPerPage;
  const currentVideos = videos.slice(startIndex, endIndex);

  return (
    <div className="mt-8">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-4 sm:px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Video Library</h2>
          {videos.length > 0 && (
            <p className="text-sm text-gray-600">
              Showing {startIndex + 1}-{Math.min(endIndex, videos.length)} of {videos.length} videos
            </p>
          )}
        </div>
        
        {videos.length === 0 ? (
        <div className="p-8 text-center text-gray-500">
        <Video className="w-12 h-12 mx-auto mb-4 text-gray-300" />
        <p>No videos added yet. Use the form above to add your first video!</p>
        </div>
        ) : (
        <>
        {/* Mobile Card View */}
        <div className="block md:hidden">
        <div className="divide-y divide-gray-200">
        {currentVideos.map((video) => {
        const isCurrentlyPlaying = video.youtubeId === currentVideoId;
        
        return (
        <div key={video.id} className="p-4 hover:bg-gray-50">
        <div className="flex flex-col space-y-3">
        <div>
        <h3 className="text-sm font-medium text-gray-900 break-words">
        {video.name}
        </h3>
        <p className="text-sm text-gray-600 mt-1 line-clamp-2">
        {video.description}
        </p>
        </div>
        <div className="flex gap-2">
        <button
        onClick={() => onWatch(video.youtubeId)}
        className={`flex-1 inline-flex items-center justify-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
        isCurrentlyPlaying
        ? 'bg-orange-600 hover:bg-orange-700 focus:ring-orange-500'
        : 'bg-green-600 hover:bg-green-700 focus:ring-green-500'
        }`}
        >
        {isCurrentlyPlaying ? (
        <>
        <Eye className="w-4 h-4 mr-2" />
        Playing
        </>
        ) : (
        <>
        <Play className="w-4 h-4 mr-2" />
        Watch
        </>
        )}
        </button>
        <button
        onClick={() => onDelete(video.id)}
        className="px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-200"
        >
        <Trash2 className="w-4 h-4" />
        </button>
        </div>
        </div>
        </div>
        );
        })}
        </div>
        </div>
        
        {/* Desktop Table View */}
        <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
        <tr>
        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
        Name
        </th>
        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
        Description
        </th>
        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
        Actions
        </th>
        </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
        {currentVideos.map((video) => {
        const isCurrentlyPlaying = video.youtubeId === currentVideoId;
        
        return (
        <tr key={video.id} className="hover:bg-gray-50">
        <td className="px-6 py-4">
        <div className="text-sm font-medium text-gray-900 break-words">
        {video.name}
        </div>
        </td>
        <td className="px-6 py-4">
        <div className="text-sm text-gray-600 max-w-xs truncate">
        {video.description}
        </div>
        </td>
        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
        <div className="flex gap-2">
        <button
        onClick={() => onWatch(video.youtubeId)}
        className={`inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-white transition duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
        isCurrentlyPlaying
        ? 'bg-orange-600 hover:bg-orange-700 focus:ring-orange-500'
        : 'bg-green-600 hover:bg-green-700 focus:ring-green-500'
        }`}
        >
        {isCurrentlyPlaying ? (
        <>
        <Eye className="w-3 h-3 mr-1" />
        Now Playing
        </>
        ) : (
        <>
        <Play className="w-3 h-3 mr-1" />
        Watch
        </>
        )}
        </button>
        <button
        onClick={() => onDelete(video.id)}
        className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition duration-200"
        >
        <Trash2 className="w-3 h-3 mr-1" />
        Delete
        </button>
        </div>
        </td>
        </tr>
        );
        })}
        </tbody>
        </table>
        </div>
        
        <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        onPrevPage={onPrevPage}
        onNextPage={onNextPage}
        />
        </>
        )}
      </div>
    </div>
  );
};

export default VideoList;