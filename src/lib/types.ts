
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

export type GarmentCategory = 
  | 'Vestidos'
  | 'Uniformes'
  | 'Bordados'
  | 'Arreglos'
  | 'Ropa infantil'
  | 'Trajes típicos'
  | 'Ropa casual'
  | 'Ropa empresarial'
  | 'Otro';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
}

export interface CatalogItem {
  id: string;
  title: string;
  description: string;
  category: GarmentCategory;
  images: string[];
  videos?: string[];
  publishedAt: string;
  tags: string[];
  isFeatured?: boolean;
}

export interface ProjectOrder {
  id: string;
  orderNumber: string;
  clientId: string;
  type: string;
  description: string;
  urgency: UrgencyLevel;
  status: RequestStatus;
  createdAt: string;
  deliveryDate?: string;
  assignedAdminId?: string;
  attachments: Attachment[];
  history: HistoryEvent[];
}

export interface Attachment {
  id: string;
  type: 'image' | 'video' | 'pdf';
  url: string;
  name: string;
}

export interface HistoryEvent {
  id: string;
  status: RequestStatus;
  timestamp: string;
  note?: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
  attachments?: Attachment[];
}
