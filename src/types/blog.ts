export interface Post {
  id: number;
  title: string;
  content: string;
  image_url?: string;
  superlikes: number;
  fires: number;
  sads: number;
  created_at: string;
}