export interface UpdateUserDTO {
  username?: string;
  email?: string;
  phone?: string;
  avatar?: string;
  password?: string;
}

export interface CreateOrderDTO {
  productId: string;
  quantity: number;
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  paymentMethod: string;
}

export interface OrderQueryDTO {
  page?: number;
  pageSize?: number;
  status?: string;
}

export interface ProductQueryDTO {
  page?: number;
  pageSize?: number;
  category?: string;
  keyword?: string;
}


