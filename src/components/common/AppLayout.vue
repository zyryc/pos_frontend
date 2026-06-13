<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Sidebar -->
    <Sidebar :open="uiStore.sidebarOpen" @close="uiStore.toggleSidebar" />
    
    <!-- Main Content -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Navbar -->
      <Navbar @toggle-sidebar="uiStore.toggleSidebar" />
      
      <!-- Page Content -->
      <main class="flex-1 overflow-x-hidden overflow-y-auto bg-gray-50 p-6">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import { useUIStore } from '@/stores/ui';
import Navbar from './Navbar.vue';
import Sidebar from './Sidebar.vue';

const uiStore = useUIStore();
</script>
