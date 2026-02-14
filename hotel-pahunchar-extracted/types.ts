// Import React to resolve 'Cannot find namespace React' error
import React from 'react';

export interface ServiceType {
  title: string;
  // Reference React.ReactNode for icon type
  icon: React.ReactNode;
  description: string;
}

export interface GalleryItem {
  id: number;
  url: string;
  category: string;
}