export interface Category {
  id: number;
  name: string;
  description?: string;
  status: 'active' | 'inactive';
  createTime: string;
  sort: number;
  icon?: string;
  stats?: CategoryStats;
  parentId?: number;  // 父分类ID
  children?: Category[];  // 子分类
  level: number;  // 分类层级：1-一级分类，2-二级分类
}

export interface CategoryStats {
  productCount: number;
  salesCount: number;
  salesAmount: number;
}

export interface OperationLog {
  id: number;
  operatorId: number;
  operatorName: string;
  action: 'create' | 'update' | 'delete' | 'enable' | 'disable';
  targetId: number;
  targetName: string;
  details: string;
  createTime: string;
}

export interface CategoryHistory {
  id: number;
  categoryId: number;
  categoryName: string;
  changeType: 'create' | 'update' | 'delete' | 'move' | 'status';
  oldValue?: string;
  newValue?: string;
  operator: string;
  createTime: string;
}

// 添加历史记录查看组件
export interface HistoryModalProps {
  visible: boolean;
  onCancel: () => void;
  categoryId: number;
} 