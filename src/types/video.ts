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