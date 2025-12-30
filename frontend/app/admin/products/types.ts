export interface Product {
  id: number;
  name: string;
  categoryId: number;
  categoryName: string;
  description?: string;
  price: number;
  originalPrice: number;
  stock: number;
  status: 'on' | 'off';  // on-上架 off-下架
  images: string[];
  mainImage: string;
  sales: number;
  createTime: string;
  updateTime: string;
}

export interface ProductSpec {
  id: number;
  productId: number;
  name: string;  // 如：颜色、尺寸
  values: string[];  // 如：['红色', '蓝色'] 或 ['S', 'M', 'L']
}

export interface ProductSku {
  id: number;
  productId: number;
  specs: Record<string, string>;  // { 颜色: '红色', 尺寸: 'L' }
  price: number;
  stock: number;
  code: string;  // SKU编码
} 