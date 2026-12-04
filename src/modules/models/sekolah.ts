export class Sekolah {
  id: string = "";
  npsn: string = "";
  nama: string = "";
  email: string = "";
  alamat: string = "";
  telepon?: string;
  latitude: string = "";
  longitude: string = "";
  created_at?: string;
  updated_at?: string;
}

export interface SekolahValidationErrors {
  message: string;
  errors: {
    nama: string[];
    npsn: string[];
    email: string[];
    telepon: string[];
    alamat: string[];
    latitude: string[];
    longitude: string[];
  };
}
