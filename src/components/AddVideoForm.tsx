'use client';

import React, { useState } from 'react';
import { Plus, Loader2 } from 'lucide-react';
import { FormData, VideoData } from '@/types/video';

// Character limits
const MAX_VIDEO_NAME_LENGTH = 100;
const MAX_DESCRIPTION_LENGTH = 500;

interface AddVideoFormProps {
  onVideoAdded: (video: VideoData) => void;
  onError: (title: string, message: string) => void;
  onSuccess: (title: string, message: string) => void;
}

const AddVideoForm: React.FC<AddVideoFormProps> = ({ onVideoAdded, onError, onSuccess }) => {
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    description: '',
    youtubeUrl: ''
  });
  const [formErrors, setFormErrors] = useState<Partial<FormData>>({});

  const extractYouTubeId = (url: string): string => {
    const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/;
    const match = url.match(regex);
    return match ? match[1] : url;
  };

  const isValidYouTubeUrl = (url: string): boolean => {
    const patterns = [
      /^https?:\/\/(www\.)?youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})(&.*)?$/,
      /^https?:\/\/(www\.)?youtu\.be\/([a-zA-Z0-9_-]{11})(\?.*)?$/,
      /^https?:\/\/(www\.)?youtube\.com\/embed\/([a-zA-Z0-9_-]{11})(\?.*)?$/,
      /^https?:\/\/(www\.)?m\.youtube\.com\/watch\?v=([a-zA-Z0-9_-]{11})(&.*)?$/
    ];
    
    return patterns.some(pattern => pattern.test(url.trim()));
  };

  const validateForm = (): boolean => {
    const errors: Partial<FormData> = {};
    
    // Video name validation
    if (!formData.name.trim()) {
      errors.name = 'Video name is required';
    } else if (formData.name.trim().length < 3) {
      errors.name = 'Video name must be at least 3 characters';
    } else if (formData.name.trim().length > MAX_VIDEO_NAME_LENGTH) {
      errors.name = `Video name must be less than ${MAX_VIDEO_NAME_LENGTH} characters`;
    }
    
    // Description validation
    if (!formData.description.trim()) {
      errors.description = 'Description is required';
    } else if (formData.description.trim().length < 10) {
      errors.description = 'Description must be at least 10 characters';
    } else if (formData.description.trim().length > MAX_DESCRIPTION_LENGTH) {
      errors.description = `Description must be less than ${MAX_DESCRIPTION_LENGTH} characters`;
    }
    
    // YouTube URL validation
    if (!formData.youtubeUrl.trim()) {
      errors.youtubeUrl = 'YouTube URL is required';
    } else if (!isValidYouTubeUrl(formData.youtubeUrl.trim())) {
      errors.youtubeUrl = 'Please enter a valid YouTube URL (e.g., https://www.youtube.com/watch?v=...)';
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setSubmitting(true);
    try {
      const youtubeId = extractYouTubeId(formData.youtubeUrl);
      const response = await fetch('/api/videos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          description: formData.description.trim(),
          youtubeId: youtubeId
        }),
      });

      if (response.ok) {
        const newVideo = await response.json();
        onVideoAdded(newVideo);
        setFormData({ name: '', description: '', youtubeUrl: '' });
        setFormErrors({});
        
        // Show success toast
        onSuccess(
          'Video Added Successfully!',
          `"${newVideo.name}" has been added to your library.`
        );
      } else {
        const errorData = await response.json();
        onError(
          'Failed to Add Video',
          errorData.error || 'Something went wrong. Please try again.'
        );
      }
    } catch (error) {
      console.error('Error adding video:', error);
      onError(
        'Network Error',
        'Unable to connect to the server. Please check your connection.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    
    // Apply character limits
    let limitedValue = value;
    if (name === 'name' && value.length > MAX_VIDEO_NAME_LENGTH) {
      limitedValue = value.slice(0, MAX_VIDEO_NAME_LENGTH);
    } else if (name === 'description' && value.length > MAX_DESCRIPTION_LENGTH) {
      limitedValue = value.slice(0, MAX_DESCRIPTION_LENGTH);
    }
    
    setFormData({
      ...formData,
      [name]: limitedValue
    });
    
    // Clear error for this field when user starts typing
    if (formErrors[name as keyof FormData]) {
      setFormErrors({
        ...formErrors,
        [name]: undefined
      });
    }
  };

  return (
    <div className="w-full">
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <h2 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
          <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
          Add New Video
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Video Name
              <span className="text-xs text-gray-500 ml-2">
                ({formData.name.length}/{MAX_VIDEO_NAME_LENGTH})
              </span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                formErrors.name ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter video name"
              disabled={submitting}
            />
            {formErrors.name && (
              <p className="mt-1 text-sm text-red-600">{formErrors.name}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
              Description
              <span className="text-xs text-gray-500 ml-2">
                ({formData.description.length}/{MAX_DESCRIPTION_LENGTH})
              </span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none ${
                formErrors.description ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="Enter video description"
              disabled={submitting}
            />
            {formErrors.description && (
              <p className="mt-1 text-sm text-red-600">{formErrors.description}</p>
            )}
          </div>
          
          <div>
            <label htmlFor="youtubeUrl" className="block text-sm font-medium text-gray-700 mb-1">
              YouTube URL
            </label>
            <input
              type="url"
              id="youtubeUrl"
              name="youtubeUrl"
              value={formData.youtubeUrl}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                formErrors.youtubeUrl ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="https://www.youtube.com/watch?v=..."
              disabled={submitting}
            />
            {formErrors.youtubeUrl && (
              <p className="mt-1 text-sm text-red-600">{formErrors.youtubeUrl}</p>
            )}
            <p className="mt-1 text-xs text-gray-500">
              Supported formats: youtube.com/watch?v=..., youtu.be/..., youtube.com/embed/...
            </p>
          </div>
          
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Adding Video...
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                Add Video
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddVideoForm;