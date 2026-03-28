export interface Project {
  id: string;
  name: string;
  description: string;
  location: string;
  createdAt: string;
  imageIds: string[];
  mapCenter: [number, number];
  mapZoom: number;
  thumbnail?: string;
}

export interface Measurement {
  id: string;
  name: string;
  points: [number, number][];
  distance: number; // meters
  createdAt: string;
}
