<template>
  <header class="bg-white shadow-sm">
    <div class="flex items-center justify-between px-6 py-4">
      <!-- Left side -->
      <div class="flex items-center">
        <button
          @click="$emit('toggle-sidebar')"
          class="text-gray-500 hover:text-gray-700 focus:outline-none"
        >
          <Bars3Icon class="w-6 h-6" />
        </button>
        
        <div v-if="cashRegisterStore.hasOpenSession" class="ml-6">
          <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
            <div class="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
            Session Active
          </span>
        </div>
      </div>
      
      <!-- Right side -->
      <div class="flex items-center space-x-4">
        <!-- Notifications -->
        <button class="relative text-gray-500 hover:text-gray-700">
          <BellIcon class="w-6 h-6" />
          <span class="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
        </button>
        
        <!-- User Menu -->
        <div class="relative">
          <button
            @click="userMenuOpen = !userMenuOpen"
            class="flex items-center space-x-2 text-gray-700 hover:text-gray-900"
          >
            <div class="w-8 h-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-medium">
              {{ userInitials }}
            </div>
            <ChevronDownIcon class="w-4 h-4" />
          </button>
          
          <!-- Dropdown -->
          <div
            v-if="userMenuOpen"
            class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-50"
          >
            <router-link
              to="/settings"
              class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Settings
            </router-link>
            <button
              @click="handleLogout"
              class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useCashRegisterStore } from '@/stores/cashRegister';
import { Bars3Icon, BellIcon, ChevronDownIcon } from '@heroicons/vue/24/outline';

defineEmits(['toggle-sidebar']);

const router = useRouter();
const authStore = useAuthStore();
const cashRegisterStore = useCashRegisterStore();
const userMenuOpen = ref(false);

const userInitials = computed(() => {
  if (!authStore.user) return '?';
  const first = authStore.user.first_name?.[0] || '';
  const last = authStore.user.last_name?.[0] || '';
  return (first + last).toUpperCase();
});

async function handleLogout() {
  await authStore.logout();
  router.push('/login');
}
</script>
