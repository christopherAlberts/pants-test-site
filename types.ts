export enum RoomType {
  OUTSIDE = 'OUTSIDE',
  LIVING_ROOM = 'LIVING_ROOM', // Home/Intro
  WARDROBE = 'WARDROBE',       // Products
  LIBRARY = 'LIBRARY',         // About Us
  OFFICE = 'OFFICE'            // Contact
}

export interface Product {
  id: string;
  name: string;
  price: number;
  color: string;
  description: string;
  fit: 'short' | 'long';
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'The Weekender Short',
    price: 85,
    color: '#C2B280', // Sand
    description: 'Breezy linen shorts cut above the knee. Perfect for morning espresso.',
    fit: 'short'
  },
  {
    id: '2',
    name: 'Island Roamer Long',
    price: 120,
    color: '#6B8E23', // Olive
    description: 'Full length, relaxed fit. Ideal for sunset walks or casual dining.',
    fit: 'long'
  },
  {
    id: '3',
    name: 'Midnight Breeze',
    price: 110,
    color: '#2F4F4F', // Dark Slate
    description: 'Deep hues for the evening bonfire. Lightweight yet structured.',
    fit: 'long'
  },
  {
    id: '4',
    name: 'Coral Drift Short',
    price: 85,
    color: '#E9967A', // Dark Salmon
    description: 'A pop of retro color. Faded wash for that lived-in feel.',
    fit: 'short'
  }
];

export const CAMERA_POSITIONS: Record<RoomType, { position: [number, number, number]; target: [number, number, number] }> = {
  [RoomType.OUTSIDE]: { position: [0, 5, 22], target: [0, 2, 0] },
  [RoomType.LIVING_ROOM]: { position: [0, 3, 9], target: [0, 2, 0] },
  [RoomType.WARDROBE]: { position: [-12, 2.5, 4], target: [-15, 2, 0] },
  [RoomType.LIBRARY]: { position: [12, 2.5, 4], target: [15, 2, 0] },
  [RoomType.OFFICE]: { position: [0, 2.5, -5], target: [0, 1.5, -12] }
};