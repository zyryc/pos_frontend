import { computed } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useRouter } from 'vue-router';

export function useAuth() {
    const authStore = useAuthStore();
    const router = useRouter();

    const user = computed(() => authStore.user);
    const isAuthenticated = computed(() => authStore.isAuthenticated);
    const isLoading = computed(() => authStore.isLoading);

    async function login(credentials) {
        try {
            await authStore.login(credentials);
            router.push('/');
        } catch (error) {
            throw error;
        }
    }

    async function logout() {
        await authStore.logout();
        router.push('/login');
    }

    return {
        user,
        isAuthenticated,
        isLoading,
        login,
        logout
    };
}
