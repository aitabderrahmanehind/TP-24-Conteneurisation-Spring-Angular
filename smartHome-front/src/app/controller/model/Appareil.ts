import {Categorie} from "./Categorie";

export class Appareil {
  id?: number
  deviceName?: string; // Renamed from label to match Backend
  description?: string;
  status?: boolean // Renamed from state to match Backend
  photo?: string;
  categorie?: Categorie;
}

