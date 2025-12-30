export interface Order {
  id: number;
  orderNo: string;
  userId: number;
  userName: string;
  status: 'pending' | 'paid' | 'shipped' | 'completed' | 'cancelled' | 'refunded';
  totalAmount: number;
  paymentMethod: 'alipay' | 'wechat' | 'card';
  paymentStatus: 'unpaid' | 'paid' | 'refunded';
  shippingAddress: string;
  createTime: string;
  updateTime: string;
  products: {
    id: number;
    name: string;
    price: number;
    quantity: number;
    specs?: {
      color?: string;
      size?: string;
    };
  }[];
} 