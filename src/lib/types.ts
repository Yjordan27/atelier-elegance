
export type Role = 'ADMIN' | 'CLIENT';

export type RequestStatus = 
  | 'Pendiente'
  | 'Revisando solicitud'
  | 'Confirmado'
  | 'Diseño aprobado'
  | 'Materiales preparados'
  | 'En confección'
  | 'En acabados'
  | 'Control de calidad'
  | 'Listo para entrega'
  | 'Entregado'
  | 'Cancelado';

export type UrgencyLevel = 'Normal' | 'Urgente' | 'Muy urgente';

export type GarmentCategoryType = 
  | 'Vestidos'
  | 'Uniformes'
  | 'Bordados'
  | 'Arreglos'
  | 'Ropa infantil'
  | 'Trajes típicos'
  | 'Ropa casual'
  | 'Ropa empresarial'
  | 'Otro';

export interface Fabric {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

export interface CatalogItem {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  category: string;
  subCategory?: string;
  priceTag?: string;
}

export interface SubCategory {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  items: CatalogItem[];
  fabrics: Fabric[];
}

export interface MainCategory {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  subCategories: SubCategory[];
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  avatarUrl?: string;
}

export interface Order {
  id?: string;
  orderNumber?: string;
  clientId: string;
  clientName: string;
  type: string;
  description: string;
  urgency: UrgencyLevel;
  status: RequestStatus;
  createdAt: any;
  replicatedFrom?: string;
}
