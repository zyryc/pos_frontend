<template>
  <div id="app" class="min-h-screen">
    <router-view />
    <ToastContainer />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { useCashRegisterStore } from '@/stores/cashRegister';
import ToastContainer from '@/components/common/Toast.vue';

const authStore = useAuthStore();
const cashRegisterStore = useCashRegisterStore();

onMounted(async () => {
  // Fetch user data if authenticated
  if (authStore.isAuthenticated) {
    try {
      await authStore.fetchUser();
      
      // Fetch current cash register session
      try {
        await cashRegisterStore.fetchCurrentSession();
      } catch (error) {
        // No open session, that's okay
      }
    } catch (error) {
      console.error('Failed to initialize app:', error);
    }
  }
});
</script>

<style>
#app {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
</style>