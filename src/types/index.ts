// Definição da interface WasteType
export interface WasteType {
  id: number;
  name: string;
  description: string;
  icon: string;
}

// Definição da interface CollectionPoint
export interface CollectionPoint {
  id: number;
  name: string;
  description: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  latitude: number;
  longitude: number;
  phone: string;
  email: string;
  image: string;
  wasteTypes: WasteType[];
  icon: string;
}

// Definição da interface MapPosition
export interface MapPosition {
  latitude: number;
  longitude: number;
}