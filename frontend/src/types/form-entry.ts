export interface FormEntry {
  id: number;
  field1: string;
  field2: string;
  userId: number;
  createdAt: string;
  updatedAt: string;
  user: {
    id: number;
    name: string;
    email?: string;
  };
}

export interface CreateFormEntryRequest {
  field1: string;
  field2: string;
  userId?: number;
}