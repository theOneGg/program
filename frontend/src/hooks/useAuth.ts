import { useState, useEffect } from 'react';
import { Permission, authService } from '@/services/auth';

export function useAuth() {
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPermissions = async () => {
      try {
        const data = await authService.getCurrentPermissions();
        setPermissions(data);
      } catch (error) {
        console.error('Failed to load permissions:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPermissions();
  }, []);

  const hasPermission = (code: string) => {
    return permissions.some(p => p.code === code);
  };

  return {
    permissions,
    loading,
    hasPermission
  };
} 