import React from 'react';
import { useAuth } from '@/hooks/useAuth';

interface PermissionGuardProps {
  permission: string;
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

const PermissionGuard: React.FC<PermissionGuardProps> = ({
  permission,
  children,
  fallback = null
}) => {
  const { permissions } = useAuth();
  const hasPermission = permissions.some(p => p.code === permission);

  return hasPermission ? <>{children}</> : <>{fallback}</>;
};

export default PermissionGuard; 