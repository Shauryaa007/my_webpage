export interface Course {
  id: string;
  title: string;
  description: string;
  playlistLink: string;
  thumbnail?: string;
}

export interface LinkedInPost {
  id: string;
  title: string;
  preview: string;
  date: string;
  postLink: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
