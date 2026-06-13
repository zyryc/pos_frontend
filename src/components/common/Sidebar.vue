<template>
  <aside
    :class="[
      'bg-gray-900 text-white transition-all duration-300',
      open ? 'w-64' : 'w-0 md:w-20'
    ]"
  >
    <div class="flex flex-col h-full">
      <!-- Logo -->
      <div class="flex items-center justify-center h-16 border-b border-gray-800">
        <span v-if="open" class="text-xl font-bold">POS System</span>
        <span v-else class="text-xl font-bold">P</span>
      </div>
      
      <!-- Navigation -->
      <nav class="flex-1 overflow-y-auto py-4">
        <router-link
          v-for="item in navigation"
          :key="item.name"
          :to="item.to"
          v-slot="{ isActive }"
          custom
        >
          <a
            :href="item.to"
            @click.prevent="$router.push(item.to)"
            :class="[
              'flex items-center px-4 py-3 text-sm font-medium transition-colors',
              isActive
                ? 'bg-primary-600 text-white'
                : 'text-gray-300 hover:bg-gray-800 hover:text-white'
            ]"
          >
            <component :is="item.icon" class="w-5 h-5" />
            <span v-if="open" class="ml-3">{{ item.name }}</span>
          </a>
        </router-link>
      </nav>
      
      <!-- User Info -->
      <div v-if="open" class="border-t border-gray-800 p-4">
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <div class="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center">
              {{ userInitials }}
            </div>
          </div>
          <div class="ml-3">
            <p class="text-sm font-medium">{{ authStore.userName }}</p>
            <p class="text-xs text-gray-400">{{ authStore.user?.email }}</p>
          </div>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue';
import { useAuthStore } from '@/stores/auth';
import {
  HomeIcon,
  ShoppingCartIcon,
  CubeIcon,
  ChartBarIcon,
  UsersIcon,
  DocumentTextIcon,
  CogIcon
} from '@heroicons/vue/24/outline';

defineProps({
  open: Boolean
});

const authStore = useAuthStore();

const userInitials = computed(() => {
  if (!authStore.user) return '?';
  const first = authStore.user.first_name?.[0] || '';
  const last = authStore.user.last_name?.[0] || '';
  return (first + last).toUpperCase();
});

const navigation = [
  { name: 'Dashboard', to: '/', icon: HomeIcon },
  { name: 'Sales', to: '/sales', icon: ShoppingCartIcon },
  { name: 'Products', to: '/products', icon: CubeIcon },
  { name: 'Inventory', to: '/inventory', icon: ChartBarIcon },
  { name: 'Customers', to: '/customers', icon: UsersIcon },
  { name: 'Reports', to: '/reports', icon: DocumentTextIcon },
  { name: 'Settings', to: '/settings', icon: CogIcon }
];
</script>
