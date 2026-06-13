<template>
  <AppLayout>
    <h1 class="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

    <!-- Settings Tabs -->
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <!-- Sidebar -->
      <div class="lg:col-span-1">
        <div class="card">
          <nav class="space-y-1">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              @click="activeTab = tab.id"
              :class="[
                'w-full text-left px-4 py-3 rounded-lg transition-colors',
                activeTab === tab.id
                  ? 'bg-primary-50 text-primary-600 font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              ]"
            >
              {{ tab.name }}
            </button>
          </nav>
        </div>
      </div>

      <!-- Content -->
      <div class="lg:col-span-3">
        <!-- Profile -->
        <div v-if="activeTab === 'profile'" class="card">
          <h2 class="text-lg font-semibold mb-4">Profile Settings</h2>
          <form class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input type="text" :value="authStore.user?.first_name" class="input" />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input type="text" :value="authStore.user?.last_name" class="input" />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" :value="authStore.user?.email" class="input" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
              <input type="tel" :value="authStore.user?.phone" class="input" />
            </div>
            <button type="submit" class="btn btn-primary">Save Changes</button>
          </form>
        </div>

        <!-- Security -->
        <div v-if="activeTab === 'security'" class="card">
          <h2 class="text-lg font-semibold mb-4">Security Settings</h2>
          <form class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
              <input type="password" class="input" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">New Password</label>
              <input type="password" class="input" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
              <input type="password" class="input" />
            </div>
            <button type="submit" class="btn btn-primary">Change Password</button>
          </form>

          <div class="mt-6 pt-6 border-t">
            <h3 class="text-sm font-semibold mb-3">Two-Factor Authentication</h3>
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm text-gray-600">Add extra security to your account</p>
              </div>
              <button class="btn btn-secondary">Enable 2FA</button>
            </div>
          </div>
        </div>

        <!-- Store Settings -->
        <div v-if="activeTab === 'store'" class="card">
          <h2 class="text-lg font-semibold mb-4">Store Settings</h2>
          <form class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Store Name</label>
              <input type="text" value="My Store" class="input" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Currency</label>
              <select class="input">
                <option value="KES">KES - Kenyan Shilling</option>
                <option value="USD">USD - US Dollar</option>
                <option value="EUR">EUR - Euro</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Tax Rate (%)</label>
              <input type="number" value="16" step="0.01" class="input" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Low Stock Threshold</label>
              <input type="number" value="10" class="input" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Receipt Footer</label>
              <textarea rows="3" class="input" placeholder="Thank you for shopping with us!"></textarea>
            </div>
            <button type="submit" class="btn btn-primary">Save Settings</button>
          </form>
        </div>

        <!-- Notifications -->
        <div v-if="activeTab === 'notifications'" class="card">
          <h2 class="text-lg font-semibold mb-4">Notification Preferences</h2>
          <div class="space-y-4">
            <div class="flex items-center justify-between py-3 border-b">
              <div>
                <p class="font-medium">Low Stock Alerts</p>
                <p class="text-sm text-gray-600">Get notified when products are running low</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked class="sr-only peer">
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
            <div class="flex items-center justify-between py-3 border-b">
              <div>
                <p class="font-medium">Daily Sales Report</p>
                <p class="text-sm text-gray-600">Receive daily sales summary via email</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" class="sr-only peer">
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
            <div class="flex items-center justify-between py-3">
              <div>
                <p class="font-medium">New Customer</p>
                <p class="text-sm text-gray-600">Get notified when a new customer registers</p>
              </div>
              <label class="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" checked class="sr-only peer">
                <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '@/stores/auth';
import AppLayout from '@/components/common/AppLayout.vue';

const authStore = useAuthStore();
const activeTab = ref('profile');

const tabs = [
  { id: 'profile', name: 'Profile' },
  { id: 'security', name: 'Security' },
  { id: 'store', name: 'Store Settings' },
  { id: 'notifications', name: 'Notifications' }
];
</script>