export type InventoryAvailabilityStatus =
  | 'available'
  | 'limited'
  | 'reserved'
  | 'sold_out'
  | 'hidden';

export interface ProjectInventory {
  id: string;
  projectId: string;
  unitType: string; // e.g. "3 BHK Grand Residence"
  configuration: string; // "2 BHK", "3 BHK", "4 BHK", "Villa", "Plot"
  bhk: string;
  carpetAreaSqFt: number;
  builtUpAreaSqFt?: number;
  floorRange?: string; // e.g. "5th to 18th Floor"
  tower?: string; // e.g. "Tower 1 & 2"
  unitCount: number;
  availableCount: number;
  priceFrom: number;
  priceTo?: number;
  priceRangeDisplay?: string;
  parking: 'Covered' | 'Open' | 'None' | 'Multiple';
  furnishing: 'Furnished' | 'Semi-Furnished' | 'Unfurnished';
  possessionStatus: 'Ready to Move' | 'Under Construction';
  availabilityStatus: InventoryAvailabilityStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PublicInventoryItem {
  id: string;
  unitType: string;
  configuration: string;
  bhk: string;
  carpetAreaSqFt: number;
  priceRangeDisplay?: string;
  parking: string;
  furnishing: string;
  possessionStatus: string;
  availabilityStatus: InventoryAvailabilityStatus;
}
