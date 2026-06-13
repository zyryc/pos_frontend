import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { authService } from '@/services/auth.service';

export const useAuthStore = defineStore('auth', () => {
    // State
    const user = ref(null);
    const accessToken = ref(localStorage.getItem('access_token') || null);
    const refreshToken = ref(localStorage.getItem('refresh_token') || null);
    const isLoading = ref(false);

    // Getters
    const isAuthenticated = computed(() => !!accessToken.value);
    const userPermissions = computed(() => user.value?.permissions || []);
    const userRoles = computed(() => user.value?.roles || []);
    const userName = computed(() => {
        if (!user.value) return '';
        return `${user.value.first_name} ${user.value.last_name}`;
    });

    // Actions
    async function login(credentials) {
        isLoading.value = true;
        try {
            const response = await authService.login(credentials);
            const { user: userData, tokens } = response.data;

            user.value = userData;
            accessToken.value = tokens.access_token;
            refreshToken.value = tokens.refresh_token;

            localStorage.setItem('access_token', tokens.access_token);
            localStorage.setItem('refresh_token', tokens.refresh_token);
            localStorage.setItem('user', JSON.stringify(userData));

            return response;
        } finally {
            isLoading.value = false;
        }
    }

    async function logout() {
        try {
            await authService.logout();
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            user.value = null;
            accessToken.value = null;
            refreshToken.value = null;

            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            localStorage.removeItem('user');
        }
    }

    async function fetchUser() {
        if (!accessToken.value) return;

        try {
            const response = await authService.getMe();
            user.value = response.data;
            localStorage.setItem('user', JSON.stringify(response.data));
        } catch (error) {
            console.error('Fetch user error:', error);
            logout();
        }
    }

    function setAccessToken(token) {
        accessToken.value = token;
        localStorage.setItem('access_token', token);
    }

    function hasPermission(permission) {
        return userPermissions.value.includes(permission);
    }

    function hasAnyPermission(permissions) {
        return permissions.some(p => userPermissions.value.includes(p));
    }

    function hasRole(role) {
        return userRoles.value.some(r => r.code === role);
    }

    // Initialize from localStorage
    function initialize() {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            try {
                user.value = JSON.parse(storedUser);
            } catch (error) {
                console.error('Failed to parse stored user:', error);
            }
        }
    }

    initialize();

    return {
        user,
        accessToken,
        refreshToken,
        isLoading,
        isAuthenticated,
        userPermissions,
        userRoles,
        userName,
        login,
        logout,
        fetchUser,
        setAccessToken,
        hasPermission,
        hasAnyPermission,
        hasRole
    };
});
