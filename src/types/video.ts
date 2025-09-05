export interface VideoData {
  id: string;
  name: string;
  description: string;
  youtubeId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface FormData {
  name: string;
  description: string;
  youtubeUrl: string;
}


export interface VideoListProps {
  videos: VideoData[];
  currentVideoId: string;
  currentPage: number;
  videosPerPage: number;
  onWatch: (youtubeId: string) => void;
  onDelete: (id: string) => void;
  onPageChange: (page: number) => void;
  onPrevPage: () => void;
  onNextPage: () => void;
}