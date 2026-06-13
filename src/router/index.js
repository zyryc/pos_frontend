import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/stores/auth';

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {
            path: '/login',
            name: 'login',
            component: () => import('@/views/auth/LoginView.vue'),
            meta: { requiresAuth: false, layout: 'auth' }
        },
        {
            path: '/register',
            name: 'register',
            component: () => import('@/views/auth/RegisterView.vue'),
            meta: { requiresAuth: false, layout: 'auth' }
        },
        {
            path: '/',
            name: 'dashboard',
            component: () => import('@/views/DashboardView.vue'),
            meta: { requiresAuth: true }
        },
        {
            path: '/sales',
            name: 'sales',
            component: () => import('@/views/SalesView.vue'),
            meta: {
                requiresAuth: true,
                permission: 'sale:create'
            }
        },
        {
            path: '/products',
            name: 'products',
            component: () => import('@/views/ProductsView.vue'),
            meta: {
                requiresAuth: true,
                permission: 'product:read'
            }
        },
        {
            path: '/inventory',
            name: 'inventory',
            component: () => import('@/views/InventoryView.vue'),
            meta: {
                requiresAuth: true,
                permission: 'inventory:read'
            }
        },
        {
            path: '/customers',
            name: 'customers',
            component: () => import('@/views/CustomersView.vue'),
            meta: {
                requiresAuth: true,
                permission: 'user:read'
            }
        },
        {
            path: '/reports',
            name: 'reports',
            component: () => import('@/views/ReportsView.vue'),
            meta: {
                requiresAuth: true,
                permission: 'report:sales'
            }
        },
        {
            path: '/settings',
            name: 'settings',
            component: () => import('@/views/SettingsView.vue'),
            meta: { requiresAuth: true }
        },
        {
            path: '/:pathMatch(.*)*',
            name: 'not-found',
            component: () => import('@/views/NotFoundView.vue')
        }
    ]
});

// Navigation guard
router.beforeEach(async (to, from, next) => {
    const authStore = useAuthStore();

    // Check if route requires authentication
    if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        next({ name: 'login', query: { redirect: to.fullPath } });
        return;
    }

    // Redirect to dashboard if already authenticated and trying to access login
    if (to.name === 'login' && authStore.isAuthenticated) {
        next({ name: 'dashboard' });
        return;
    }

    // Check permissions
    if (to.meta.permission && authStore.isAuthenticated) {
        if (!authStore.hasPermission(to.meta.permission)) {
            next({ name: 'dashboard' });
            return;
        }
    }

    next();
});

export default router;