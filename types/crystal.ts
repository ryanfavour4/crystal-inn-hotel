export interface Room {
  img: string;
  alt: string;
  titlePrefix: string;
  titleEm: string;
  short: string;
  copy: string;
}

export type AmenityIconKey = "bell" | "wave" | "cloche" | "wifi" | "key";

export interface Amenity {
  icon: AmenityIconKey;
  title: string;
  description: string;
}

export interface Experience {
  num: string;
  title: string;
  description: string;
  note: string;
  img: string;
  alt: string;
  flip?: boolean;
}

export interface StayState {
  checkIn: Date | null;
  checkOut: Date | null;
  adults: number;
  children: number;
  rooms: number;
}

export type BookingPopKind = "dates" | "guests" | null;
