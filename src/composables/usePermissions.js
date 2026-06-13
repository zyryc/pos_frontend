import { computed } from 'vue';
import { useAuthStore } from '@/stores/auth';

export function usePermissions() {
    const authStore = useAuthStore();

    const hasPermission = (permission) => {
        return authStore.hasPermission(permission);
    };

    const hasAnyPermission = (permissions) => {
        return authStore.hasAnyPermission(permissions);
    };

    const hasAllPermissions = (permissions) => {
        return permissions.every(p => authStore.hasPermission(p));
    };

    const hasRole = (role) => {
        return authStore.hasRole(role);
    };

    const can = hasPermission;
    const canAny = hasAnyPermission;
    const canAll = hasAllPermissions;
    const is = hasRole;

    return {
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
        hasRole,
        can,
        canAny,
        canAll,
        is
    };
}