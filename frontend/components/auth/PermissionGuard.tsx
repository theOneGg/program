'use client';

import { ReactNode } from 'react';
import { ROLE_PERMISSIONS, Role } from 'shared';

interface Props {
  permission: string;
  userRole?: Role;
  children: ReactNode;
  fallback?: ReactNode;
}

export default function PermissionGuard({ 
  permission, 
  userRole = 'operator', 
  children, 
  fallback = null 
}: Props) {
  const rolePermissions = ROLE_PERMISSIONS.find((rp: { role: Role }) => rp.role === userRole);
  const hasPermission = rolePermissions?.permissions.includes(permission);

  return hasPermission ? <>{children}</> : <>{fallback}</>;
} 