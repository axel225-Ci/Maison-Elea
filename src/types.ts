export interface Room {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: 'Chambre' | 'Suite';
  priceFcfa: number;
  priceEur: number;
  surface: number; // in m²
  capacity: {
    adults: number;
    children: number;
  };
  bedType: string;
  view: string;
  floor: string;
  badge?: string;
  shortDesc: string;
  fullDesc: string;
  images: string[];
  amenities: {
    icon: string;
    label: string;
  }[];
  bathroomDetails: string[];
  servicesIncluded: string[];
}

export interface Experience {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  timing: string;
  description: string;
  highlight: string;
  image: string;
  details: string[];
}

export interface MenuItem {
  name: string;
  description: string;
  priceFcfa: number;
  dietary?: string; // e.g. "Signature", "Végétarien", "Pêche locale"
}

export interface MenuCategory {
  title: string;
  subtitle: string;
  items: MenuItem[];
}

export interface Review {
  id: string;
  author: string;
  location: string;
  date: string;
  rating: number;
  stayedRoom: string;
  comment: string;
  avatar: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'hotel' | 'rooms' | 'restaurant' | 'pool' | 'spa' | 'experiences';
  image: string;
  caption: string;
  orientation?: 'landscape' | 'portrait' | 'wide';
}

export interface BookingState {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomsCount: number;
  selectedRoomId: string;
  civility: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests: string;
  arrivalTime: string;
  airportTransfer: boolean;
  breakfastIncluded: boolean;
}

export interface ConfirmedBooking extends BookingState {
  reference: string;
  nights: number;
  roomRateFcfa: number;
  totalRoomFcfa: number;
  servicesTotalFcfa: number;
  taxesFcfa: number;
  totalFcfa: number;
  totalEur: number;
  createdAt: string;
}
