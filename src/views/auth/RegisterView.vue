<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 to-primary-700 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-2xl w-full">
      <div class="card">
        <!-- Header -->
        <div class="text-center mb-8">
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
          <p class="text-gray-600">Join our POS system and start selling</p>
        </div>

        <!-- Progress Steps -->
        <div class="mb-8">
          <div class="flex items-center justify-between">
            <div
              v-for="(step, index) in steps"
              :key="index"
              class="flex-1"
            >
              <div class="flex items-center">
                <div
                  :class="[
                    'w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all',
                    currentStep >= index + 1
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  ]"
                >
                  <CheckIcon v-if="currentStep > index + 1" class="w-6 h-6" />
                  <span v-else>{{ index + 1 }}</span>
                </div>
                <div
                  v-if="index < steps.length - 1"
                  :class="[
                    'flex-1 h-1 mx-2',
                    currentStep > index + 1 ? 'bg-primary-600' : 'bg-gray-200'
                  ]"
                ></div>
              </div>
              <p class="text-xs text-center mt-2 text-gray-600">{{ step }}</p>
            </div>
          </div>
        </div>

        <!-- Form -->
        <form @submit.prevent="handleSubmit">
          <!-- Step 1: Personal Information -->
          <div v-show="currentStep === 1" class="space-y-4">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Personal Information</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  First Name <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="form.first_name"
                  type="text"
                  required
                  class="input"
                  placeholder="John"
                  :class="{ 'border-red-500': errors.first_name }"
                />
                <p v-if="errors.first_name" class="text-xs text-red-500 mt-1">
                  {{ errors.first_name }}
                </p>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Last Name <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="form.last_name"
                  type="text"
                  required
                  class="input"
                  placeholder="Doe"
                  :class="{ 'border-red-500': errors.last_name }"
                />
                <p v-if="errors.last_name" class="text-xs text-red-500 mt-1">
                  {{ errors.last_name }}
                </p>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Phone Number <span class="text-red-500">*</span>
              </label>
              <div class="flex">
                <span class="inline-flex items-center px-3 rounded-l-md border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-sm">
                  +254
                </span>
                <input
                  v-model="form.phone"
                  type="tel"
                  required
                  class="input rounded-l-none"
                  placeholder="712345678"
                  maxlength="9"
                  :class="{ 'border-red-500': errors.phone }"
                />
              </div>
              <p v-if="errors.phone" class="text-xs text-red-500 mt-1">
                {{ errors.phone }}
              </p>
              <p class="text-xs text-gray-500 mt-1">Format: 712345678 (9 digits)</p>
            </div>
          </div>

          <!-- Step 2: Account Details -->
          <div v-show="currentStep === 2" class="space-y-4">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Account Details</h3>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Username <span class="text-red-500">*</span>
              </label>
              <input
                v-model="form.username"
                type="text"
                required
                class="input"
                placeholder="johndoe"
                @blur="checkUsername"
                :class="{ 'border-red-500': errors.username, 'border-green-500': usernameAvailable }"
              />
              <p v-if="errors.username" class="text-xs text-red-500 mt-1">
                {{ errors.username }}
              </p>
              <p v-else-if="usernameAvailable" class="text-xs text-green-600 mt-1">
                ✓ Username is available
              </p>
              <p v-else class="text-xs text-gray-500 mt-1">
                Letters, numbers, and underscores only
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Email Address <span class="text-red-500">*</span>
              </label>
              <input
                v-model="form.email"
                type="email"
                required
                class="input"
                placeholder="john@example.com"
                :class="{ 'border-red-500': errors.email }"
              />
              <p v-if="errors.email" class="text-xs text-red-500 mt-1">
                {{ errors.email }}
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Password <span class="text-red-500">*</span>
              </label>
              <div class="relative">
                <input
                  v-model="form.password"
                  :type="showPassword ? 'text' : 'password'"
                  required
                  class="input pr-10"
                  placeholder="••••••••"
                  @input="checkPasswordStrength"
                  :class="{ 'border-red-500': errors.password }"
                />
                <button
                  type="button"
                  @click="showPassword = !showPassword"
                  class="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  <EyeIcon v-if="!showPassword" class="h-5 w-5 text-gray-400" />
                  <EyeSlashIcon v-else class="h-5 w-5 text-gray-400" />
                </button>
              </div>
              
              <!-- Password Strength Indicator -->
              <div v-if="form.password" class="mt-2">
                <div class="flex gap-1">
                  <div
                    v-for="i in 4"
                    :key="i"
                    :class="[
                      'h-1 flex-1 rounded',
                      i <= passwordStrength ? strengthColor : 'bg-gray-200'
                    ]"
                  ></div>
                </div>
                <p :class="['text-xs mt-1', strengthColor.replace('bg-', 'text-')]">
                  {{ strengthText }}
                </p>
              </div>
              
              <p v-if="errors.password" class="text-xs text-red-500 mt-1">
                {{ errors.password }}
              </p>
              <p v-else class="text-xs text-gray-500 mt-1">
                Minimum 8 characters, include uppercase, lowercase, and number
              </p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Confirm Password <span class="text-red-500">*</span>
              </label>
              <input
                v-model="form.password_confirm"
                type="password"
                required
                class="input"
                placeholder="••••••••"
                :class="{ 'border-red-500': errors.password_confirm }"
              />
              <p v-if="errors.password_confirm" class="text-xs text-red-500 mt-1">
                {{ errors.password_confirm }}
              </p>
            </div>
          </div>

          <!-- Step 3: Organization -->
          <div v-show="currentStep === 3" class="space-y-4">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Organization Details</h3>
            
            <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
              <div class="flex items-start">
                <InformationCircleIcon class="w-5 h-5 text-blue-600 mt-0.5 mr-2" />
                <div class="text-sm text-blue-800">
                  <p class="font-medium mb-1">Demo Organization Available</p>
                  <p>You can use our demo organization to get started quickly, or create your own.</p>
                </div>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Organization <span class="text-red-500">*</span>
              </label>
              <select
                v-model="form.organization_id"
                required
                class="input"
                :class="{ 'border-red-500': errors.organization_id }"
              >
                <option value="">Select Organization</option>
                <option value="42d1b5e9-8a81-4b9a-955b-e431ab8528bc">Demo Store (Recommended)</option>
                <option value="new">Create New Organization</option>
              </select>
              <p v-if="errors.organization_id" class="text-xs text-red-500 mt-1">
                {{ errors.organization_id }}
              </p>
            </div>

            <!-- Create New Organization -->
            <div v-if="form.organization_id === 'new'" class="space-y-4 pl-4 border-l-2 border-primary-500">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Organization Name <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="form.org_name"
                  type="text"
                  required
                  class="input"
                  placeholder="My Store"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Business Type
                </label>
                <select v-model="form.org_type" class="input">
                  <option value="">Select Type</option>
                  <option value="retail">Retail Store</option>
                  <option value="restaurant">Restaurant</option>
                  <option value="supermarket">Supermarket</option>
                  <option value="pharmacy">Pharmacy</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">
                Branch <span class="text-red-500">*</span>
              </label>
              <select
                v-model="form.branch_id"
                required
                class="input"
                :class="{ 'border-red-500': errors.branch_id }"
              >
                <option value="">Select Branch</option>
                <option v-if="form.organization_id === '42d1b5e9-8a81-4b9a-955b-e431ab8528bc'" value="branch-demo-001">
                  Main Branch
                </option>
                <option value="new">Create New Branch</option>
              </select>
              <p v-if="errors.branch_id" class="text-xs text-red-500 mt-1">
                {{ errors.branch_id }}
              </p>
            </div>

            <!-- Terms & Conditions -->
            <div class="mt-6 pt-6 border-t">
              <label class="flex items-start">
                <input
                  v-model="form.accept_terms"
                  type="checkbox"
                  required
                  class="rounded border-gray-300 text-primary-600 mt-1"
                />
                <span class="ml-2 text-sm text-gray-600">
                  I agree to the 
                  <a href="#" class="text-primary-600 hover:text-primary-700 font-medium">Terms of Service</a>
                  and
                  <a href="#" class="text-primary-600 hover:text-primary-700 font-medium">Privacy Policy</a>
                  <span class="text-red-500">*</span>
                </span>
              </label>
            </div>
          </div>

          <!-- Navigation Buttons -->
          <div class="flex justify-between mt-8 pt-6 border-t">
            <button
              v-if="currentStep > 1"
              type="button"
              @click="currentStep--"
              class="btn btn-secondary"
            >
              <ChevronLeftIcon class="w-5 h-5 mr-1" />
              Previous
            </button>
            <div v-else></div>

            <button
              v-if="currentStep < 3"
              type="button"
              @click="nextStep"
              class="btn btn-primary"
            >
              Next
              <ChevronRightIcon class="w-5 h-5 ml-1" />
            </button>
            <button
              v-else
              type="submit"
              :disabled="isLoading || !form.accept_terms"
              class="btn btn-success"
            >
              <LoadingSpinner v-if="isLoading" size="sm" color="white" :centered="false" />
              <span v-else>Create Account</span>
            </button>
          </div>
        </form>

        <!-- Login Link -->
        <div class="mt-6 text-center text-sm text-gray-600">
          Already have an account?
          <router-link to="/login" class="text-primary-600 hover:text-primary-700 font-medium">
            Sign in here
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { authService } from '@/services/auth.service';
import { useToast } from '@/composables/useToast';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import {
  CheckIcon,
  EyeIcon,
  EyeSlashIcon,
  InformationCircleIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/vue/24/outline';

const router = useRouter();
const { success, error: showError } = useToast();

const currentStep = ref(1);
const steps = ['Personal Info', 'Account', 'Organization'];
const showPassword = ref(false);
const isLoading = ref(false);
const usernameAvailable = ref(false);

const form = ref({
  first_name: '',
  last_name: '',
  phone: '',
  username: '',
  email: '',
  password: '',
  password_confirm: '',
  organization_id: '',
  branch_id: '',
  org_name: '',
  org_type: '',
  accept_terms: false
});

const errors = ref({});
const passwordStrength = ref(0);

const strengthColor = computed(() => {
  const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500'];
  return colors[passwordStrength.value - 1] || 'bg-gray-200';
});

const strengthText = computed(() => {
  const texts = ['Weak', 'Fair', 'Good', 'Strong'];
  return texts[passwordStrength.value - 1] || '';
});

function checkPasswordStrength() {
  const password = form.value.password;
  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[@$!%*?&#]/.test(password)) strength++;

  passwordStrength.value = strength;
}

async function checkUsername() {
  const username = form.value.username;
  if (!username || username.length < 3) return;

  // Validate format
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    errors.value.username = 'Username can only contain letters, numbers, and underscores';
    usernameAvailable.value = false;
    return;
  }

  // TODO: Check availability with API
  // For now, just validate format
  errors.value.username = '';
  usernameAvailable.value = true;
}

function validateStep(step) {
  errors.value = {};

  if (step === 1) {
    if (!form.value.first_name) {
      errors.value.first_name = 'First name is required';
      return false;
    }
    if (!form.value.last_name) {
      errors.value.last_name = 'Last name is required';
      return false;
    }
    if (!form.value.phone || form.value.phone.length !== 9) {
      errors.value.phone = 'Please enter a valid 9-digit phone number';
      return false;
    }
  }

  if (step === 2) {
    if (!form.value.username || form.value.username.length < 3) {
      errors.value.username = 'Username must be at least 3 characters';
      return false;
    }
    if (!/^[a-zA-Z0-9_]+$/.test(form.value.username)) {
      errors.value.username = 'Username can only contain letters, numbers, and underscores';
      return false;
    }
    if (!form.value.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
      errors.value.email = 'Please enter a valid email address';
      return false;
    }
    if (!form.value.password || form.value.password.length < 8) {
      errors.value.password = 'Password must be at least 8 characters';
      return false;
    }
    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.value.password)) {
      errors.value.password = 'Password must include uppercase, lowercase, and number';
      return false;
    }
    if (form.value.password !== form.value.password_confirm) {
      errors.value.password_confirm = 'Passwords do not match';
      return false;
    }
  }

  if (step === 3) {
    if (!form.value.organization_id) {
      errors.value.organization_id = 'Please select an organization';
      return false;
    }
    if (!form.value.branch_id) {
      errors.value.branch_id = 'Please select a branch';
      return false;
    }
    if (!form.value.accept_terms) {
      showError('Please accept the terms and conditions');
      return false;
    }
  }

  return true;
}

function nextStep() {
  if (validateStep(currentStep.value)) {
    currentStep.value++;
  }
}

async function handleSubmit() {
  if (!validateStep(3)) return;

  isLoading.value = true;

  try {
    const registrationData = {
      username: form.value.username,
      email: form.value.email,
      password: form.value.password,
      first_name: form.value.first_name,
      last_name: form.value.last_name,
      phone: `+254${form.value.phone}`,
      organization_id: form.value.organization_id,
      branch_id: form.value.branch_id === 'new' ? null : form.value.branch_id
    };

    // If creating new organization
    if (form.value.organization_id === 'new') {
      registrationData.new_organization = {
        name: form.value.org_name,
        business_type: form.value.org_type
      };
    }

    await authService.register(registrationData);
    
    success('Account created successfully! Please login.');
    setTimeout(() => {
      router.push('/login');
    }, 1500);
  } catch (err) {
    const errorMessage = err.response?.data?.message || 'Registration failed';
    showError(errorMessage);

    // Handle specific errors
    if (err.response?.data?.errors) {
      err.response.data.errors.forEach(error => {
        if (error.field) {
          errors.value[error.field] = error.message;
        }
      });
    }
  } finally {
    isLoading.value = false;
  }
}
</script>

<style scoped>
input:focus {
  outline: none;
}

.border-red-500 {
  border-color: #ef4444;
}

.border-green-500 {
  border-color: #10b981;
}
</style>