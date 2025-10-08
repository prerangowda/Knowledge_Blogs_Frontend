export interface Blog {
  id?: number;
  title: string;
  content: string;
  categoryId: number;
  category?: Category;
  createdDate: Date;
  author?: string;
  imageUrl?: string;
}

export interface Category {
  id?: number;
  name: string;
  description?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
}