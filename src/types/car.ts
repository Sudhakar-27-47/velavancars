export interface Car {
  id: string;
  name: string;
  category: string;
  price: number;
  duration: string;
  includedKm: number;
  extraKmPrice: number;
  /** Omit until a real photo exists; the UI shows a "photo coming soon" panel. */
  image?: string;
  alt: string;
}
