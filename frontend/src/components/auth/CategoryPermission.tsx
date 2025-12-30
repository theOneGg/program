'use client';

import { ReactNode } from 'react';
import { useAuth } from '@/hooks/useAuth';

interface CategoryPermissionProps {
  children: ReactNode;
  action: 'view' | 'create' | 'update' | 'delete' | 'import' | 'export';
}

export function CategoryPermission({ children, action }: CategoryPermissionProps) {
  const { hasPermission } = useAuth();
  
  const checkPermission = () => {
    switch (action) {
      case 'view':
        return hasPermission('category.view');
      case 'create':
        return hasPermission('category.create');
      case 'update':
        return hasPermission('category.update');
      case 'delete':
        return hasPermission('category.delete');
      case 'import':
        return hasPermission('category.import');
      case 'export':
        return hasPermission('category.export');
      default:
        return false;
    }
  };

  return checkPermission() ? <>{children}</> : null;
} 