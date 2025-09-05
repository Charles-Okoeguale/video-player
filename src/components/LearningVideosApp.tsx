/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import React, { useState, useEffect } from 'react';
import { VideoData } from '@/types/video';
import ToastContainer from './ToastContainer';
import { useToast } from '@/hooks/useToast';
import Header from './Header';
import LoadingSpinner from './LoadingSpinner';
import VideoPlayer from './VideoPlayer';
import AddVideoForm from './AddVideoForm';
import VideoList from './VideoList';

const LearningVideosApp: React.FC = () => {
  const [videos, setVideos] = useState<VideoData[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentVideoId, setCurrentVideoId] = useState<string>('');
  const [currentPage, setCurrentPage] = useState(1);
  const videosPerPage = 5;

  const { toasts, removeToast, success, error } = useToast();
  const totalPages = Math.ceil(videos.length / videosPerPage);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(1);
    }
  }, [videos.length, currentPage, totalPages]);

  const fetchVideos = async () => {
    try {
      const response = await fetch('/api/videos');
      if (response.ok) {
        const data = await response.json();
        setVideos(data);
        if (data.length > 0 && currentVideoId === 'SqcY0GlETPk') {
          setCurrentVideoId(data[0].youtubeId);
        }
      }
    } catch (error) {
      console.error('Error fetching videos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleVideoAdded = (newVideo: VideoData) => {
    setVideos([newVideo, ...videos]);
    setCurrentPage(1);
  };

  const handleWatch = (youtubeId: string) => {
    setCurrentVideoId(youtubeId);
  };

  const handleDelete = async (id: string) => {
    const videoToDelete = videos.find(v => v.id === id);
    
    try {
      const response = await fetch(`/api/videos/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        const updatedVideos = videos.filter(video => video.id !== id);
        setVideos(updatedVideos);
        
        if (videoToDelete && videoToDelete.youtubeId === currentVideoId) {
          if (updatedVideos.length > 0) {
            setCurrentVideoId(updatedVideos[0].youtubeId);
          } else {
            setCurrentVideoId('SqcY0GlETPk');
          }
        }
        
        success(
          'Video Deleted',
          videoToDelete ? `"${videoToDelete.name}" has been removed from your library.` : 'Video has been deleted.',
          3000
        );
      } else {
        error(
          'Failed to Delete Video',
          'Something went wrong. Please try again.',
          4000
        );
      }
    } catch (error : any) {
      console.error('Error deleting video:', error);
      error(
        'Network Error',
        'Unable to delete video. Please check your connection.',
        4000
      );
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handleError = (title: string, message: string) => {
    error(title, message, 5000);
  };

  const handleSuccess = (title: string, message: string) => {
    success(title, message, 4000);
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6 sm:py-8">
        <Header />

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
          <div className="xl:col-span-2 order-1">
            <VideoPlayer currentVideoId={currentVideoId} />
          </div>

          <div className="xl:col-span-1 order-2">
            <AddVideoForm
              onVideoAdded={handleVideoAdded}
              onError={handleError}
              onSuccess={handleSuccess}
            />
          </div>
        </div>

        <VideoList
          videos={videos}
          currentVideoId={currentVideoId}
          currentPage={currentPage}
          videosPerPage={videosPerPage}
          onWatch={handleWatch}
          onDelete={handleDelete}
          onPageChange={handlePageChange}
          onPrevPage={handlePrevPage}
          onNextPage={handleNextPage}
        />
      </div>

      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  );
};

export default LearningVideosApp;