export interface EnquiryDetails {
  carName: string;
  name: string;
  pickupDate: string;
  returnDate: string;
}

export interface EnquiryErrors {
  name?: string;
  pickupDate?: string;
  returnDate?: string;
}
